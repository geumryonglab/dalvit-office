#!/usr/bin/env python3
"""Sync YouTube channel metrics into data/metrics.json.

Fetches cumulative channel statistics and the latest long-form uploads
(excluding YouTube Shorts and upcoming/live broadcasts) via YouTube Data API v3
using only the Python 3 standard library.

Separates long-form videos into:
  - latestReviews (up to 3)
  - latestTop10 (up to 3)
  - latestVideos (latest 3 overall, preserved for backward compatibility)

If `data/config.json` specifies `playlists.reviews` / `playlists.top10`,
each category is fetched directly from its dedicated YouTube playlist.
Otherwise, videos are classified automatically from the channel uploads feed
using title, tags, and description curation/TOP10 signals.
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
MAX_PLAYLIST_PAGES = 6
PLAYLIST_PAGE_SIZE = 25

ISO_DURATION_RE = re.compile(
    r"^P(?:(?P<days>\d+)D)?(?:T(?:(?P<hours>\d+)H)?(?:(?P<minutes>\d+)M)?(?:(?P<seconds>\d+)S)?)?$"
)
SHORTS_TAG_RE = re.compile(r"(?i)(?:^|\s)#(?:shorts|쇼츠)(?:\b|$)")
LIVE_VOD_TITLE_RE = re.compile(r"(?i)(?:\[\s*live\s*\]|\b실시간\b|생방송|다시보기|풀영상)")
TOP10_TITLE_RE = re.compile(
    r"(?i)(?:top\s*\d+|탑\s*\d+|총정리|모음|큐레이션|라인업|추천\s*\d+|\d+\s*선|best\s*\d+|hidden\s+gems|스팀\s*신작.*정리)"
)
CHAPTER_LINE_RE = re.compile(r"(?m)^\s*\d{1,2}:\d{2}\s+")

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
            "User-Agent": "dalvit-office-metrics-bot/2.0",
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
    """Return True if the video is a published long-form upload (excluding Shorts and all live/VOD streams)."""
    snippet = video_item.get("snippet") or {}
    content_details = video_item.get("contentDetails") or {}

    # Reject active, upcoming, AND completed live stream VODs.
    # YouTube sets liveBroadcastContent='none' after a stream ends, but keeps liveStreamingDetails.
    if video_item.get("liveStreamingDetails"):
        return False

    live_state = str(snippet.get("liveBroadcastContent") or "none").lower()
    if live_state != "none":
        return False

    title = str(snippet.get("title") or "")
    if SHORTS_TAG_RE.search(title) or "#shorts" in title.lower() or "#쇼츠" in title:
        return False
    if LIVE_VOD_TITLE_RE.search(title):
        return False

    duration_sec = parse_iso8601_duration(str(content_details.get("duration") or ""))
    if duration_sec <= min_seconds:
        return False

    return True


def is_top10_curation(video_item: dict[str, Any]) -> bool:
    """Classify whether a long-form video is a TOP 10 / multi-game curation."""
    snippet = video_item.get("snippet") or {}
    title = str(snippet.get("title") or "")
    description = str(snippet.get("description") or "")
    tags = snippet.get("tags") or []

    # 1. Strongest multi-game signal: 3+ distinct Steam store app links in description.
    distinct_steam_apps = len(set(re.findall(r"store\.steampowered\.com/app/(\d+)", description)))
    if distinct_steam_apps >= 3:
        return True

    # 2. Explicit multi-game / TOP 10 curation title keywords.
    if TOP10_TITLE_RE.search(title):
        return True

    # 3. Explicit TOP 10 tags only (exclude generic channel SEO tags like '스팀 게임 추천'
    #    which also appear on single-game dedicated reviews such as '[게임명]').
    is_single_game_bracket_title = bool(re.search(r"\[[^\[\]]{2,35}\]\s*$", title.strip()))
    tag_text = " ".join(str(tag) for tag in tags)
    if not is_single_game_bracket_title and re.search(r"(?i)(?:top\s*10|탑\s*10|탑텐|신작\s*총정리)", tag_text):
        return True

    # 4. Fallback: heavy chaptered multi-game showcase with multiple Steam links.
    chapter_count = len(CHAPTER_LINE_RE.findall(description))
    if chapter_count >= 10 and distinct_steam_apps >= 2:
        return True

    return False


def pick_thumbnail(thumbnails: dict[str, Any], video_id: str) -> str:
    for key in ("maxres", "standard", "high", "medium", "default"):
        entry = thumbnails.get(key)
        if isinstance(entry, dict) and entry.get("url"):
            return str(entry["url"])
    return f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"


def to_video_record(video_item: dict[str, Any], category: str) -> dict[str, str]:
    video_id = str(video_item.get("id") or "")
    snippet = video_item.get("snippet") or {}
    return {
        "id": video_id,
        "title": str(snippet.get("title") or "").strip(),
        "thumbnail": pick_thumbnail(snippet.get("thumbnails") or {}, video_id),
        "publishedAt": str(snippet.get("publishedAt") or ""),
        "url": f"https://www.youtube.com/watch?v={video_id}",
        "category": category,
    }


def fetch_playlist_longform(
    playlist_id: str,
    api_key: str,
    *,
    limit: int = TARGET_VIDEO_COUNT,
    category: str = "review",
) -> list[dict[str, str]]:
    """Fetch up to `limit` long-form videos directly from a dedicated playlist."""
    collected: list[dict[str, str]] = []
    seen_ids: set[str] = set()
    page_token: str | None = None

    for _ in range(MAX_PLAYLIST_PAGES):
        params: dict[str, Any] = {
            "part": "snippet",
            "playlistId": playlist_id,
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
                    "part": "snippet,contentDetails,liveStreamingDetails",
                    "id": ",".join(candidate_ids),
                    "key": api_key,
                },
            )
            by_id = {str(v.get("id")): v for v in (videos_resp.get("items") or []) if v.get("id")}
            for vid in candidate_ids:
                video_item = by_id.get(vid)
                if video_item and is_longform_video(video_item):
                    collected.append(to_video_record(video_item, category))
                    if len(collected) >= limit:
                        return collected[:limit]

        page_token = playlist_resp.get("nextPageToken")
        if not page_token:
            break

    return collected[:limit]


def fetch_categorized_longform_videos(
    uploads_playlist_id: str,
    api_key: str,
    *,
    reviews_playlist_id: str = "",
    top10_playlist_id: str = "",
) -> tuple[list[dict[str, str]], list[dict[str, str]], list[dict[str, str]]]:
    """Fetch latest overall, review, and TOP 10 long-form videos (up to 3 each)."""
    latest_overall: list[dict[str, str]] = []
    latest_reviews: list[dict[str, str]] = []
    latest_top10: list[dict[str, str]] = []

    if reviews_playlist_id:
        latest_reviews = fetch_playlist_longform(
            reviews_playlist_id, api_key, limit=TARGET_VIDEO_COUNT, category="review"
        )
    if top10_playlist_id:
        latest_top10 = fetch_playlist_longform(
            top10_playlist_id, api_key, limit=TARGET_VIDEO_COUNT, category="top10"
        )

    need_reviews = not reviews_playlist_id
    need_top10 = not top10_playlist_id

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
                    "part": "snippet,contentDetails,liveStreamingDetails",
                    "id": ",".join(candidate_ids),
                    "key": api_key,
                },
            )
            by_id = {str(v.get("id")): v for v in (videos_resp.get("items") or []) if v.get("id")}
            for vid in candidate_ids:
                video_item = by_id.get(vid)
                if not video_item or not is_longform_video(video_item):
                    continue

                category = "top10" if is_top10_curation(video_item) else "review"
                record = to_video_record(video_item, category)

                if len(latest_overall) < TARGET_VIDEO_COUNT:
                    latest_overall.append(record)
                if need_top10 and category == "top10" and len(latest_top10) < TARGET_VIDEO_COUNT:
                    latest_top10.append(record)
                if need_reviews and category == "review" and len(latest_reviews) < TARGET_VIDEO_COUNT:
                    latest_reviews.append(record)

                done_overall = len(latest_overall) >= TARGET_VIDEO_COUNT
                done_reviews = (not need_reviews) or len(latest_reviews) >= TARGET_VIDEO_COUNT
                done_top10 = (not need_top10) or len(latest_top10) >= TARGET_VIDEO_COUNT
                if done_overall and done_reviews and done_top10:
                    return latest_overall, latest_reviews, latest_top10

        page_token = playlist_resp.get("nextPageToken")
        if not page_token:
            break

    return latest_overall, latest_reviews, latest_top10


def fetch_auto_metrics(
    channel_id: str,
    api_key: str,
    *,
    show_subscribers: bool = False,
    playlists: dict[str, str] | None = None,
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

    pl = playlists or {}
    latest_videos, latest_reviews, latest_top10 = fetch_categorized_longform_videos(
        uploads_playlist_id,
        api_key,
        reviews_playlist_id=str(pl.get("reviews") or "").strip(),
        top10_playlist_id=str(pl.get("top10") or "").strip(),
    )
    timestamp = (now or datetime.now(KST)).astimezone(KST).strftime("%Y-%m-%dT%H:%M:%S+09:00")

    auto_payload: dict[str, Any] = {
        "viewCount": int(stats.get("viewCount", 0)),
        "videoCount": int(stats.get("videoCount", 0)),
        "updatedAt": timestamp,
        "latestVideos": latest_videos,
        "latestReviews": latest_reviews,
        "latestTop10": latest_top10,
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
    playlists = config.get("playlists") if isinstance(config.get("playlists"), dict) else {}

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
        playlists=playlists,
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
        f"reviews={len(auto['latestReviews'])}, top10={len(auto['latestTop10'])}, "
        f"updatedAt={auto['updatedAt']})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
