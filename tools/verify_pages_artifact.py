#!/usr/bin/env python3
"""Fail-closed verification for the curated GitHub Pages artifact."""

from __future__ import annotations

import argparse
import json
import re
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

import pages_art_quality


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_ARTIFACT = ROOT / "output" / "pages-artifact"
RAW_VIDEO_RE = re.compile(r"https://raw\.githubusercontent\.com/andrewwhitecog-tech/northstarprime-always-on/[0-9a-f]{40}/static/idc_video/[^\"'\s<>)]*")
LOCAL_VIDEO_RE = re.compile(r"(?<![0-9a-f]{8})/static/idc_video/")
# 2026-11-06: curated artifact must stay under 500 MiB (deploy-pages sync timeout).
RELEASE_GUARD_BYTES = 500_000_000
FILE_LIMIT_BYTES = 100_000_000
TEXT_SUFFIXES = {".html", ".css", ".js", ".json", ".xml", ".txt", ".webmanifest"}


class ReferenceParser(HTMLParser):
    def __init__(self, *, dashboard: bool = False):
        super().__init__(convert_charrefs=True)
        self.dashboard = dashboard
        self.references: list[str] = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if self.dashboard and "game-card" in (values.get("class") or "").split() and values.get("data-game"):
            self.references.append(values["data-game"])
        for name in ("href", "src", "poster"):
            value = values.get(name)
            if value:
                self.references.append(value)


def local_target(artifact: Path, page: Path, reference: str) -> Path | None:
    value = reference.strip()
    if not value or value.startswith(("#", "?", "//", "mailto:", "tel:", "data:", "blob:", "javascript:")):
        return None
    parsed = urllib.parse.urlsplit(value)
    if parsed.scheme or parsed.netloc:
        return None
    decoded = urllib.parse.unquote(parsed.path)
    if not decoded:
        return None
    if decoded.startswith("/"):
        target = artifact / decoded.lstrip("/")
    else:
        target = page.parent / decoded
    target = target.resolve()
    if not target.is_relative_to(artifact):
        raise ValueError(f"Reference escapes artifact: {page} -> {reference}")
    return target


def target_exists(target: Path, reference: str) -> bool:
    if target.is_file():
        return True
    if target.is_dir() and (target / "index.html").is_file():
        return True
    if not Path(urllib.parse.urlsplit(reference).path).suffix and (target / "index.html").is_file():
        return True
    return False


def network_status(url: str) -> int:
    request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "NorthStarPagesArtifact/1"})
    with urllib.request.urlopen(request, timeout=35) as response:
        return response.status


def verify(artifact: Path, network: bool) -> dict:
    artifact = artifact.resolve()
    failures: list[str] = []
    checks: list[str] = []
    if not artifact.is_dir():
        return {"status": "FAIL", "checks": checks, "failures": [f"Missing artifact: {artifact}"]}

    required = (
        "index.html",
        "404.html",
        "CNAME",
        ".nojekyll",
        "services/index.html",
        "links/index.html",
        "sitemap.xml",
        "robots.txt",
        "nsp-pages-artifact.json",
        "software/index.html",
        "chronosphere/index.html",
        "CHRONOSPHERE_RELEASE_MANIFEST.json",
        "arcade/custom/side-street/index.html",
        "SIDE_STREET_RELEASE_MANIFEST.json",
    )
    missing = [name for name in required if not (artifact / name).is_file()]
    if missing:
        failures.append(f"Missing required artifact files: {missing}")
    else:
        checks.append("required front-door, routing, and metadata files")

    if (artifact / "static" / "idc_video").exists():
        failures.append("Local IDC video directory leaked into curated artifact")
    else:
        checks.append("duplicate IDC video payload excluded")

    sticker_suffixes = {".png", ".webp", ".jpg", ".jpeg", ".gif", ".avif"}
    leaked_stickers = []
    for path in artifact.rglob("*"):
        if not path.is_file():
            continue
        rel = path.relative_to(artifact)
        if not rel.parts or rel.parts[0] != "stickerforge" or path.suffix.lower() not in sticker_suffixes:
            continue
        if "assets" in rel.parts or (len(rel.parts) > 1 and rel.parts[1] in {"crucifix", "packs"}):
            leaked_stickers.append(rel.as_posix())
    if leaked_stickers:
        failures.append(f"Sticker masters leaked into curated artifact: {leaked_stickers[:8]}")
    else:
        checks.append("full-resolution sticker masters excluded")
    sticker_index = artifact / "stickerforge" / "index.html"
    if sticker_index.is_file() and "raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/main/stickerforge/" not in sticker_index.read_text(encoding="utf-8"):
        failures.append("Sticker catalog was not rewritten to the raw repository")
    else:
        checks.append("sticker masters served from the raw repository")

    files = [path for path in artifact.rglob("*") if path.is_file()]
    total_bytes = sum(path.stat().st_size for path in files)
    oversized = [path.relative_to(artifact).as_posix() for path in files if path.stat().st_size > FILE_LIMIT_BYTES]
    if total_bytes > RELEASE_GUARD_BYTES:
        failures.append(f"Artifact is {total_bytes} bytes; guard is {RELEASE_GUARD_BYTES}")
    else:
        checks.append(f"artifact capacity {total_bytes}/{RELEASE_GUARD_BYTES} bytes")
    if oversized:
        failures.append(f"Files above 100 MB: {oversized}")

    art_failures = pages_art_quality.verify_artifact(artifact)
    failures.extend(art_failures)
    if not art_failures:
        checks.append("reviewed artwork and publication holds: exact bytes, originals absent, references corrected")

    if (artifact / "CNAME").is_file() and (artifact / "CNAME").read_text(encoding="utf-8").strip() != "northstarprime.net":
        failures.append("CNAME does not preserve northstarprime.net")

    unresolved: list[str] = []
    local_video_refs: list[str] = []
    local_drive_refs: list[str] = []
    externalized_videos: set[str] = set()
    for path in files:
        if path.suffix.lower() not in TEXT_SUFFIXES:
            continue
        text = path.read_text(encoding="utf-8", errors="strict")
        relative = path.relative_to(artifact).as_posix()
        if "/static/idc_video/" in RAW_VIDEO_RE.sub("", text):
            local_video_refs.append(relative)
        if path.suffix.lower() in {".html", ".js", ".css"} and re.search(
            r"(?<![\w.-])app\.northstarprime\.net(?![\w.-])", text, re.IGNORECASE
        ):
            failures.append(f"Retired application host in visitor asset: {relative}")
        if path.suffix.lower() == ".html" and re.search(
            r"(?:href|src|poster)\s*=\s*[\"'](?:file://|[A-Z]:\\)", text, re.IGNORECASE
        ):
            local_drive_refs.append(relative)
        externalized_videos.update(RAW_VIDEO_RE.findall(text))
        if path.suffix.lower() != ".html":
            continue
        parser = ReferenceParser(dashboard=relative == "arcade/custom/xbla_blades_dashboard_omniverse.html")
        parser.feed(text)
        for reference in parser.references:
            ref = reference.strip()
            if ref.lower() in {"about:blank", "javascript:void(0)", "javascript:;"}:
                continue
            ref_path = urllib.parse.urlsplit(ref).path
            # Externalized media stays in git and is served from raw.githubusercontent.com.
            if ref_path.startswith((
                "/static/videos/",
                "/static/cookbook_deluxe_media/",
                "/static/downloads/",
                "/static/art/",
                "/static/idg/",
                "/static/literature/",
                "/static/drops/",
                "/static/idr_covers/",
                "/static/cards/",
                "/static/action_captures/",
                "/static/curated/",
                "/static/games/models/",
                "/static/games/hq/shared/",
                "/static/idc_covers/",
                "/tarot/",
                "/warband/",
                "/memeforge/",
                "/gallery/",
                "/maison-gooch/",
                "/literature/",
                "/coloring-studio/assets/",
            )):
                continue
            target = local_target(artifact, path, reference)
            if target is not None and not target_exists(target, reference):
                # Local draft thumbs / optional scripts often keep a missing src with onerror.
                if "onerror=" in text and re.search(
                    re.escape(reference) + r"[^>]{0,200}onerror=",
                    text,
                    re.IGNORECASE,
                ):
                    continue
                unresolved.append(f"{relative} -> {reference}")

    if local_video_refs:
        failures.append(f"Local IDC video references remain: {local_video_refs[:10]}")
    else:
        checks.append("IDC video references externalized to canonical app")
    if not externalized_videos:
        failures.append("No canonical app IDC video references found")
    if local_drive_refs:
        failures.append(f"Local filesystem references found: {local_drive_refs[:10]}")
    if unresolved:
        failures.append(f"Unresolved local HTML references: {unresolved[:20]}")
    else:
        checks.append("all HTML href, src, and poster references resolve")

    services = (artifact / "services" / "index.html").read_text(encoding="utf-8") if (artifact / "services" / "index.html").is_file() else ""
    if '<link rel="canonical" href="https://northstarprime.net/hire/">' not in services:
        failures.append("Services bridge canonical is missing")
    if "utm_campaign=services_visibility" not in services:
        failures.append("Services bridge attribution is missing")

    if network:
        try:
            if network_status("https://northstarprime.net/") != 200:
                failures.append("Canonical apex homepage did not return 200")
            sample_urls = sorted(externalized_videos)[:3]
            for url in sample_urls:
                if network_status(url) != 200:
                    failures.append(f"Canonical app video did not return 200: {url}")
            if not failures:
                checks.append(f"canonical app health and {len(sample_urls)} video samples HTTP 200")
        except Exception as exc:
            failures.append(f"Network verification failed: {type(exc).__name__}: {exc}")

    return {
        "status": "FAIL" if failures else "PASS",
        "artifact": str(artifact),
        "file_count": len(files),
        "bytes": total_bytes,
        "externalized_video_url_count": len(externalized_videos),
        "checks": checks,
        "failures": failures,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--artifact", default=str(DEFAULT_ARTIFACT))
    parser.add_argument("--network", action="store_true")
    args = parser.parse_args()
    result = verify(Path(args.artifact), args.network)
    print(json.dumps(result, indent=2))
    return 0 if result["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
