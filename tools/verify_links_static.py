#!/usr/bin/env python3
"""Verify the tracker-free NorthStar Prime links directory."""

from __future__ import annotations

import argparse
import json
import re
import urllib.error
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "links" / "index.html"
HOME = ROOT / "index.html"
EXPECTED = (
    "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm",
    "https://soundcloud.com/northstarprimenet",
    "https://www.tiktok.com/@northstarprimenet",
    "https://www.youtube.com/@northstarprimenet",
    "https://www.instagram.com/northstarprimenet/",
    "https://www.pinterest.com/swagblackandrew/",
    "https://x.com/xNorthstarprime",
    "https://www.facebook.com/61593232914654",
    "https://www.moltbook.com/u/GoochMane",
)
LOCAL_ROUTES = (
    "/",
    "/store/",
    "/hire/",
    "/hire/local-business-website/",
    "/hire/website-repair/",
    "/hire/docker-repair/",
    "/hire/watchdog-engineering/",
    "/brick-alchemy/",
    "/acid-voxel-halloween/",
    "/holidays/",
    "/idc-programming/",
    "/arcade/",
    "/idr/",
    "/contact/",
    "/software/",
)
STOREFRONT_LINKS = (
    "/chromatic/",
    "https://andrewcog.gumroad.com/",
)
RETIRED_LINKS = (
    "https://www.redbubble.com/people/UncleVorath420/shop",
    "https://www.patreon.com/cw/northstarprimenet",
    "https://www.patreon.com/northstarprimenet",
)
CANONICAL_SERVICE_LINK = "/hire/"


def check_retired_links_sitewide(root: Path) -> int:
    skip_dirs = {".git", "output", "__pycache__", "node_modules"}
    targets: list[Path] = []
    for path in sorted(root.rglob("*.html")):
        if skip_dirs & set(path.relative_to(root).parts):
            continue
        targets.append(path)
    llms = root / "llms.txt"
    if llms.is_file():
        targets.append(llms)
    offenders: list[str] = []
    for path in targets:
        text = path.read_text(encoding="utf-8")
        hits = [url for url in RETIRED_LINKS if url in text]
        if hits:
            offenders.append(f"{path.relative_to(root).as_posix()}: {hits}")
    if offenders:
        raise SystemExit(
            "Retired/restricted link targets must not appear on any public HTML page or llms.txt: "
            + "; ".join(offenders)
        )
    return len(targets)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--network", action="store_true")
    args = parser.parse_args()

    html = PAGE.read_text(encoding="utf-8")
    home = HOME.read_text(encoding="utf-8")
    if "<title>NorthStar Prime — Digital Downloads, Music, Games and Merch</title>" not in html:
        raise SystemExit("Links page title is missing or changed")
    expected_desc = (
        "Free 7-PDF sampler, holiday printables and music, fonts, game packs "
        "and ceramic ornaments — every NorthStar Prime link in one place."
    )
    for required_meta in (
        f'name="description" content="{expected_desc}"',
        'property="og:title" content="NorthStar Prime — Digital Downloads, Music, Games and Merch"',
        f'property="og:description" content="{expected_desc}"',
        'property="og:image" content="https://northstarprime.net/static/og/store-1376x720.jpg"',
        'property="og:image:width" content="1376"',
        'property="og:image:height" content="720"',
        'property="og:image:alt"',
        'name="twitter:card" content="summary_large_image"',
        'name="twitter:title" content="NorthStar Prime — Digital Downloads, Music, Games and Merch"',
        f'name="twitter:description" content="{expected_desc}"',
        'name="twitter:image" content="https://northstarprime.net/static/og/store-1376x720.jpg"',
        'name="twitter:image:alt"',
    ):
        if required_meta not in html:
            raise SystemExit(f"Links page missing expected social share meta: {required_meta}")
    og_image_tags = re.findall(r'<meta\b[^>]*\bproperty=["\']og:image["\'][^>]*>', html, re.I)
    if len(og_image_tags) != 1:
        raise SystemExit(f"Links page must have exactly 1 og:image meta tag, found {len(og_image_tags)}")
    if 'href="https://northstarprime.net/links/"' not in html:
        raise SystemExit("Canonical links URL is missing")
    if re.search(r"file://|[A-Z]:\\|localhost|127\.0\.0\.1", html, re.I):
        raise SystemExit("Links page contains a private/local runtime reference")
    if re.search(r"<script[^>]+src=", html, re.I):
        raise SystemExit("Links page unexpectedly depends on a remote runtime script")
    if re.search(
        r"<link(?=[^>]+rel=['\"](?:stylesheet|preload|modulepreload)['\"])(?=[^>]+href=['\"]https?://)[^>]*>",
        html,
        re.I,
    ):
        raise SystemExit("Links page unexpectedly depends on a remote runtime asset")
    if "analytics" in html.lower() or "googletagmanager" in html.lower():
        raise SystemExit("Links page contains an analytics/tracking marker")
    if 'href="/links/"' not in home:
        raise SystemExit("Homepage does not expose /links/")

    missing = [value for value in (*EXPECTED, *LOCAL_ROUTES, *STOREFRONT_LINKS) if f'href="{value}"' not in html]
    if missing:
        raise SystemExit(f"Missing expected link targets: {missing}")
    present_retired = [value for value in RETIRED_LINKS if value in html]
    if present_retired:
        raise SystemExit(f"Retired/restricted link targets must not appear on /links/: {present_retired}")
    swept_count = check_retired_links_sitewide(ROOT)
    if f'href="{CANONICAL_SERVICE_LINK}"' not in html:
        raise SystemExit("Links page does not expose the canonical service studio in the footer")

    match = re.search(
        r'<script type="application/ld\+json">\s*(.*?)\s*</script>',
        html,
        re.I | re.S,
    )
    if not match:
        raise SystemExit("Organization JSON-LD is missing")
    payload = json.loads(match.group(1))
    if payload.get("url") != "https://northstarprime.net/":
        raise SystemExit("JSON-LD canonical organization URL is wrong")
    if tuple(payload.get("sameAs", ())) != EXPECTED:
        raise SystemExit("JSON-LD social profile list does not match visible links")

    if args.network:
        for url in EXPECTED:
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 NSP mirror verifier"})
            try:
                with urllib.request.urlopen(request, timeout=20) as response:
                    if response.status >= 400:
                        raise SystemExit(f"Profile returned HTTP {response.status}: {url}")
            except urllib.error.HTTPError as exc:
                raise SystemExit(f"Profile returned HTTP {exc.code}: {url}") from exc

    print("OK: links directory is self-contained and tracker-free")
    print(f"OK: {len(EXPECTED)} verified profile targets, {len(LOCAL_ROUTES)} local routes, and canonical services")
    print(f"OK: 0 retired Redbubble/Patreon targets across {swept_count} public HTML pages + llms.txt")
    print("OK: homepage discoverability and Organization JSON-LD")


if __name__ == "__main__":
    main()
