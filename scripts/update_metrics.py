#!/usr/bin/env python3
"""Sync YouTube channel metrics into data/metrics.json.

Fetches cumulative channel statistics and the latest 3 long-form uploads
(excluding YouTube Shorts and upcoming/live broadcasts) via YouTube Data API v3
using only the Python 3 standard library. Strictly updates the `auto` section
while preserving the `manual` section untouched.
"""

from __future__ import annotations

import json
import os
import re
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

TARGET_VIDEO_COUNT = 3
SHORTS_MAX_SECONDS = 180  # YouTube Shorts can be up to 3 minutes (180s)
MAX_PLAYLIST_PAGES = 3
PLAYLIST_PAGE_SIZE = 25

ISO_DURATION_RE = re.compile(
    r"^P(?:(?P<days>\d+)D)?(?:T(?:(?P<hours>\d+)H)?(?:(?P<minutes>\d+)M)?(?:(?P<seconds>\d+)S)?)?$"
)
SHORTS_TAG_RE = re.compile(r"(?i)(?:^|\s)#(?:shorts|쇼츠)(?:\b|$)")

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


def parse_iso8601_duration(duration: str) -> int:
    """Convert YouTube ISO-8601 duration (e.g. 'PT12M34S') to total seconds."""
    if not duration:
        return 0
    match = ISO_DURATION_RE.match(duration.strip())
    if not match:
        return 0
    days = int(match.group("days") or 0)
    hours = int(match.group("hours") or 0)
    minutes = int(match.group("minutes") or 0)
    seconds = int(match.group("seconds") or 0)
    return days * 86400 + hours * 3600 + minutes * 60 + seconds


def is_longform_video(video_item: dict[str, Any], *, min_seconds: int = SHORTS_MAX_SECONDS) -> bool:
    """Return True if the video is a published long-form upload (not a Short or live/upcoming)."""
    snippet = video_item.get("snippet") or {}
    content_details = video_item.get("contentDetails") or {}

    live_state = str(snippet.get("liveBroadcastContent") or "none").lower()
    if live_state != "none":
        return False

    title = str(snippet.get("title") or "")
    if SHORTS_TAG_RE.search(title) or "#shorts" in title.lower() or "#쇼츠" in title:
        return False

    duration_sec = parse_iso8601_duration(str(content_details.get("duration") or ""))
    if duration_sec <= min_seconds:
        return False

    return True


def pick_thumbnail(thumbnails: dict[str, Any], video_id: str) -> str:
    for key in ("maxres", "standard", "high", "medium", "default"):
        entry = thumbnails.get(key)
        if isinstance(entry, dict) and entry.get("url"):
            return str(entry["url"])
    return f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"


def to_video_record(video_item: dict[str, Any]) -> dict[str, str]:
    video_id = str(video_item.get("id") or "")
    snippet = video_item.get("snippet") or {}
    return {
        "id": video_id,
        "title": str(snippet.get("title") or "").strip(),
        "thumbnail": pick_thumbnail(snippet.get("thumbnails") or {}, video_id),
        "publishedAt": str(snippet.get("publishedAt") or ""),
        "url": f"https://www.youtube.com/watch?v={video_id}",
    }


def fetch_latest_longform_videos(uploads_playlist_id: str, api_key: str) -> list[dict[str, str]]:
    """Fetch the 3 most recent long-form uploads from the channel uploads playlist."""
    longform_videos: list[dict[str, str]] = []
    seen_ids: set[str] = set()
    page_token: str | None = None

    for _ in range(MAX_PLAYLIST_PAGES):
        params: dict[str, Any] = {
            "part": "snippet",
            "playlistId": uploads_playlist_id,
            "maxResults": PLAYLIST_PAGE_SIZE,
            "key": api_key,
        }
        if page_token:
            params["pageToken"] = page_token

        playlist_resp = api_get("playlistItems", params)
        candidate_ids: list[str] = []
        for item in playlist_resp.get("items") or []:
            snippet = item.get("snippet") or {}
            video_id = (snippet.get("resourceId") or {}).get("videoId")
            if video_id and video_id not in seen_ids:
                seen_ids.add(str(video_id))
                candidate_ids.append(str(video_id))

        if candidate_ids:
            videos_resp = api_get(
                "videos",
                {
                    "part": "snippet,contentDetails",
                    "id": ",".join(candidate_ids),
                    "key": api_key,
                },
            )
            by_id = {str(v.get("id")): v for v in (videos_resp.get("items") or []) if v.get("id")}
            for vid in candidate_ids:
                video_item = by_id.get(vid)
                if not video_item:
                    continue
                if is_longform_video(video_item):
                    longform_videos.append(to_video_record(video_item))
                    if len(longform_videos) >= TARGET_VIDEO_COUNT:
                        return longform_videos[:TARGET_VIDEO_COUNT]

        page_token = playlist_resp.get("nextPageToken")
        if not page_token:
            break

    return longform_videos[:TARGET_VIDEO_COUNT]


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

    latest_videos = fetch_latest_longform_videos(uploads_playlist_id, api_key)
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
        f"latest_longform={len(auto['latestVideos'])}, updatedAt={auto['updatedAt']})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
