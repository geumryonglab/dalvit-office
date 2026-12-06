#!/usr/bin/env python3
"""Sync YouTube channel metrics into data/metrics.json.

Fetches cumulative channel statistics and the latest 3 uploads via YouTube Data
API v3 using only the Python 3 standard library. Strictly updates the `auto`
section while preserving the `manual` section untouched.
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

API_BASE = "https://www.googleapis.com/youtube/v3"
KST = timezone(timedelta(hours=9))
ROOT_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT_DIR / "data" / "config.json"
METRICS_PATH = ROOT_DIR / "data" / "metrics.json"

DEFAULT_MANUAL = {
    "watchTimeHours": "1,800h+",
    "topCurationViews": "35,000+",
    "browseTrafficPct": "67.5%",
}


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as fp:
        return json.load(fp)


def api_get(endpoint: str, params: dict[str, Any]) -> dict[str, Any]:
    query = urllib.parse.urlencode(params)
    url = f"{API_BASE}/{endpoint}?{query}"
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": "dalvit-office-metrics-bot/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        # Never expose the API key in logs.
        raise RuntimeError(f"YouTube API HTTP {exc.code} on {endpoint}: {body}") from None
    except urllib.error.URLError as exc:
        raise RuntimeError(f"YouTube API network error on {endpoint}: {exc.reason}") from None


def pick_thumbnail(thumbnails: dict[str, Any], video_id: str) -> str:
    for key in ("maxres", "standard", "high", "medium", "default"):
        entry = thumbnails.get(key)
        if isinstance(entry, dict) and entry.get("url"):
            return str(entry["url"])
    return f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"


def fetch_auto_metrics(
    channel_id: str,
    api_key: str,
    *,
    show_subscribers: bool = False,
    now: datetime | None = None,
) -> dict[str, Any]:
    channel_resp = api_get(
        "channels",
        {
            "part": "statistics,contentDetails",
            "id": channel_id,
            "key": api_key,
        },
    )

    items = channel_resp.get("items") or []
    if not items:
        raise RuntimeError(f"No YouTube channel found for channelId={channel_id}")

    channel = items[0]
    stats = channel.get("statistics") or {}
    uploads_playlist_id = (
        (channel.get("contentDetails") or {})
        .get("relatedPlaylists", {})
        .get("uploads")
    )
    if not uploads_playlist_id:
        raise RuntimeError(f"Missing uploads playlist ID for channelId={channel_id}")

    playlist_resp = api_get(
        "playlistItems",
        {
            "part": "snippet",
            "playlistId": uploads_playlist_id,
            "maxResults": 3,
            "key": api_key,
        },
    )

    latest_videos: list[dict[str, str]] = []
    for item in (playlist_resp.get("items") or [])[:3]:
        snippet = item.get("snippet") or {}
        video_id = (snippet.get("resourceId") or {}).get("videoId")
        if not video_id:
            continue
        latest_videos.append(
            {
                "id": str(video_id),
                "title": str(snippet.get("title") or "").strip(),
                "thumbnail": pick_thumbnail(snippet.get("thumbnails") or {}, str(video_id)),
                "publishedAt": str(snippet.get("publishedAt") or ""),
                "url": f"https://www.youtube.com/watch?v={video_id}",
            }
        )

    timestamp = (now or datetime.now(KST)).astimezone(KST).strftime("%Y-%m-%dT%H:%M:%S+09:00")

    auto_payload: dict[str, Any] = {
        "viewCount": int(stats.get("viewCount", 0)),
        "videoCount": int(stats.get("videoCount", 0)),
        "updatedAt": timestamp,
        "latestVideos": latest_videos,
    }

    if show_subscribers and not stats.get("hiddenSubscriberCount", False) and "subscriberCount" in stats:
        auto_payload["subscriberCount"] = int(stats["subscriberCount"])

    return auto_payload


def sync_metrics(
    config_path: Path = CONFIG_PATH,
    metrics_path: Path = METRICS_PATH,
    api_key: str | None = None,
) -> dict[str, Any]:
    resolved_key = (api_key if api_key is not None else os.environ.get("YOUTUBE_API_KEY", "")).strip()
    if not resolved_key:
        raise RuntimeError("YOUTUBE_API_KEY environment variable is required.")

    config = load_json(config_path)
    channel_id = str(config.get("channelId") or "").strip()
    if not channel_id:
        raise RuntimeError(f"channelId is missing in {config_path}")

    show_subscribers = bool(config.get("showSubscribers", False))

    existing_metrics: dict[str, Any] = {}
    if metrics_path.exists():
        existing_metrics = load_json(metrics_path)

    # Strictly preserve existing manual metrics untouched.
    preserved_manual = existing_metrics.get("manual")
    if not isinstance(preserved_manual, dict):
        preserved_manual = dict(DEFAULT_MANUAL)

    auto_metrics = fetch_auto_metrics(
        channel_id=channel_id,
        api_key=resolved_key,
        show_subscribers=show_subscribers,
    )

    updated_payload = {
        "auto": auto_metrics,
        "manual": preserved_manual,
    }

    metrics_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = metrics_path.with_suffix(".json.tmp")
    with tmp_path.open("w", encoding="utf-8") as fp:
        json.dump(updated_payload, fp, indent=2, ensure_ascii=False)
        fp.write("\n")
    tmp_path.replace(metrics_path)

    return updated_payload


def main() -> int:
    try:
        result = sync_metrics()
    except Exception as exc:
        print(f"[ERROR] Failed to update metrics: {exc}", file=sys.stderr)
        return 1

    auto = result["auto"]
    print(
        f"[OK] Updated data/metrics.json "
        f"(views={auto['viewCount']}, videos={auto['videoCount']}, "
        f"latest={len(auto['latestVideos'])}, updatedAt={auto['updatedAt']})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
