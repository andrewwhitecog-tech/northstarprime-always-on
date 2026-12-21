#!/usr/bin/env python3
"""Static contract & Rule 60/63/69/70/Brand-Lock test for /cast-constellation/ (§7al)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "cast-constellation"
HTML_PATH = ROUTE / "index.html"


def test_cast_constellation_route_meta_and_rule63() -> None:
    assert HTML_PATH.exists(), "cast-constellation/index.html missing"
    html = HTML_PATH.read_text(encoding="utf-8")

    # Canonical, OG, Twitter, navigation landmarks
    assert '<link rel="canonical" href="https://northstarprime.net/cast-constellation/"' in html
    assert 'property="og:image" content="https://northstarprime.net/cast-constellation/assets/og-cast-constellation-1200x630.jpg"' in html
    assert 'name="twitter:card" content="summary_large_image"' in html
    assert 'aria-label="NorthStar Prime Navigation"' in html

    # Rule 63: zero native <audio controls>, accessible scrub slider, painted plates
    assert "<audio controls" not in html.lower()
    assert 'id="scrub-track"' in html and 'tabindex="0"' in html and 'aria-valuenow="0"' in html
    for plate in (
        "painted_cosmic_oil_backdrop.webp",
        "painted_sky_portal_astrolabe.webp",
        "painted_cmdbar_header_frieze.webp",
        "painted_stage_cards_backdrop.webp",
    ):
        assert plate in html, f"Missing painted Rule 63 plate ref: {plate}"
        assert (ROUTE / "assets" / plate).exists(), f"Missing painted plate file: {plate}"

    # Brand lock & zero prohibited strings
    low = html.lower()
    for banned in ("gumroad.com", "aunt vorath", "coogi"):
        assert banned not in low, f"Prohibited string leaked into /cast-constellation/: {banned}"


def test_cast_constellation_roster_assets_and_budget() -> None:
    html = HTML_PATH.read_text(encoding="utf-8")
    m = re.search(r"const DATA = (\{.*?\});\n", html)
    assert m, "Embedded DATA JSON payload missing"
    data = json.loads(m.group(1).replace("<\\/", "</"))

    assert len(data["roster"]) == 22, f"Expected 22 cast members, got {len(data['roster'])}"
    new_cast = [c for c in data["roster"] if c["tier"] == "NEW EXPANSION"]
    assert len(new_cast) == 12, f"Expected 12 new diverse cast members, got {len(new_cast)}"
    assert len(data["turnarounds"]) == 12, f"Expected 12 studio turnaround sheets, got {len(data['turnarounds'])}"
    assert len(data["synergies"]) == 12, f"Expected 12 synergy circuits, got {len(data['synergies'])}"
    assert len(data["corpuses"]) == 52, f"Expected 52 live corpuses, got {len(data['corpuses'])}"

    # Every portrait, turnaround, sticker preview, and audio audition exists on disk
    audio_count = 0
    for ch in data["roster"]:
        img_p = ROUTE / ch["image_rel"]
        assert img_p.exists() and img_p.stat().st_size > 1000, f"Missing portrait: {ch['image_rel']}"
        if ch.get("audio_rel"):
            aud_p = ROUTE / ch["audio_rel"]
            assert aud_p.exists() and aud_p.stat().st_size > 10000, f"Missing audio: {ch['audio_rel']}"
            audio_count += 1
    assert audio_count == 12, f"Expected 12 playable voice auditions, got {audio_count}"

    for t in data["turnarounds"]:
        tp = ROUTE / t["image"]
        assert tp.exists() and tp.stat().st_size > 5000, f"Missing turnaround: {t['image']}"

    sf = ROUTE / data["stickerforge_preview"]
    assert sf.exists() and sf.stat().st_size > 5000, "Missing StickerForge gang preview"
    og = ROUTE / "assets" / "og-cast-constellation-1200x630.jpg"
    assert og.exists() and og.stat().st_size > 5000, "Missing OG image"

    # Keep total route footprint well under 5 MB (12 WebP portraits + 10 core + 5 turnarounds + 12 96kbps audio tracks)
    total = sum(f.stat().st_size for f in ROUTE.rglob("*") if f.is_file())
    assert total < 5_000_000, f"/cast-constellation/ exceeds 5 MB budget: {total} bytes"

    # Verify all root-relative hrefs resolve inside repo
    for href in re.findall(r'href="(/[^"]*)"', html):
        if href == "/":
            assert (ROOT / "index.html").exists()
        elif href == "/favicon.svg":
            assert (ROOT / "favicon.svg").exists()
        else:
            rel = href.strip("/")
            assert (ROOT / rel / "index.html").exists() or (ROOT / rel).exists(), f"Broken local href: {href}"


def test_cast_constellation_wired_into_links_and_sitemap() -> None:
    links_html = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    assert 'href="/cast-constellation/"' in links_html
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/cast-constellation/" in sitemap
