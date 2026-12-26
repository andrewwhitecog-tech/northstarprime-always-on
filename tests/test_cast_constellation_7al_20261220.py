#!/usr/bin/env python3
"""Static contract, zero-leak, Kokoro voice manifest & math tests for /cast-constellation/."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "cast-constellation"
HTML_PATH = ROUTE / "index.html"


def _ord_sum(name: str) -> int:
    return sum(ord(c) - 64 for c in name.upper() if "A" <= c <= "Z")


def _rev_sum(name: str) -> int:
    return sum(27 - (ord(c) - 64) for c in name.upper() if "A" <= c <= "Z")


def test_cast_constellation_meta_fonts_and_zero_leaks() -> None:
    assert HTML_PATH.exists(), "cast-constellation/index.html missing"
    html = HTML_PATH.read_text(encoding="utf-8")

    # Canonical, OG 1440x756, Twitter, navigation landmarks
    assert '<link rel="canonical" href="https://northstarprime.net/cast-constellation/"' in html
    assert 'property="og:image" content="https://northstarprime.net/cast-constellation/assets/og-cast-constellation-1440x756.jpg"' in html
    assert 'property="og:image:width" content="1440"' in html
    assert 'property="og:image:height" content="756"' in html
    assert 'name="twitter:card" content="summary_large_image"' in html
    assert 'aria-label="NorthStar Prime Navigation"' in html

    # Custom accessible audio deck (no native controls, no LUFS jargon)
    assert "<audio controls" not in html.lower()
    assert 'id="scrub-track"' in html and 'tabindex="0"' in html and 'aria-valuenow="0"' in html
    assert "lufs" not in html.lower(), "LUFS telemetry must not appear on public page"

    # Painted plates + shipped self-hosted WOFF2 fonts
    for plate in (
        "painted_cosmic_oil_backdrop.webp",
        "painted_sky_portal_astrolabe.webp",
        "painted_cmdbar_header_frieze.webp",
        "painted_stage_cards_backdrop.webp",
        "vorath_signal_eye_crest.webp",
    ):
        assert plate in html, f"Missing painted plate ref: {plate}"
        assert (ROUTE / "assets" / plate).exists(), f"Missing painted plate file: {plate}"

    assert (ROUTE / "assets" / "fonts" / "cinzel-700-latin.woff2").exists()
    assert (ROUTE / "assets" / "fonts" / "jetbrains-mono-400-latin.woff2").exists()
    assert (ROOT / "static" / "fonts" / "space-grotesk-latin.woff2").exists()

    # Zero local drive-letter paths & zero internal studio jargon
    assert not re.search(r"[A-Za-z]:\\\\|[A-Za-z]:/NORTHSTAR_OS|[A-Za-z]:/Users/", html), (
        "Local disk path leaked into cast-constellation/index.html"
    )
    low = html.lower()
    for banned in (
        "gumroad.com",
        "aunt vorath",
        "coogi",
        "northstar_os",
        "users\\andre",
        "rule 67",
        "rule 29",
        "rule 59",
        "rule 63",
        "bottom line tenet",
        "carmine_dusk_lock",
        "house_5a",
        "iaca_1990_and_zero_stereotype",
        "private_study",
        "never a puppet",
        "internal studio ref only",
        "gta 6/7",
        "kink audit",
        "scan_receipt",
        "§7",
        "kokoro",
        "apache-2",
        "front / side",
    ):
        assert banned not in low, f"Prohibited internal/studio string leaked: {banned}"


def test_cast_constellation_roster_voices_numerology_and_budget() -> None:
    html = HTML_PATH.read_text(encoding="utf-8")
    m = re.search(r"const DATA = (\{.*?\});\n", html)
    assert m, "Embedded DATA JSON payload missing"
    data = json.loads(m.group(1).replace("<\\/", "</"))

    assert len(data["roster"]) == 22, f"Expected 22 cast members, got {len(data['roster'])}"
    assert len(data["turnarounds"]) == 2, f"Expected 2 multi-angle character model sheets, got {len(data['turnarounds'])}"
    assert len(data["synergies"]) == 12, f"Expected 12 story circuits, got {len(data['synergies'])}"
    assert "corpuses" not in data, "Raw local corpus inventory must not be shipped in public DATA"

    # Verify every portrait, audio track, and numerology Mirror == Ord + Rev
    audio_files = []
    for ch in data["roster"]:
        img_p = ROUTE / ch["image_rel"]
        assert img_p.exists() and img_p.stat().st_size > 1000, f"Missing portrait: {ch['image_rel']}"
        if ch.get("audio_rel"):
            aud_p = ROUTE / ch["audio_rel"]
            assert aud_p.exists() and aud_p.stat().st_size > 10000, f"Missing audio: {ch['audio_rel']}"
            audio_files.append(aud_p.name)

        cm = re.match(r"^([A-Z ]+) · Ord (\d+).*?Rev (\d+).*?Mirror (\d+)", ch.get("cipher", ""))
        if cm:
            nm, o, r, mir = cm.group(1).strip(), int(cm.group(2)), int(cm.group(3)), int(cm.group(4))
            assert _ord_sum(nm) == o, f"{nm}: Ord {o} != {_ord_sum(nm)}"
            assert _rev_sum(nm) == r, f"{nm}: Rev {r} != {_rev_sum(nm)}"
            assert o + r == mir, f"{nm}: Mirror {mir} != {o + r}"

    assert len(audio_files) == 12, f"Expected 12 playable voice auditions, got {len(audio_files)}"

    # Verify Apache-2.0 Kokoro-82M voice manifest exists beside audio files
    manifest_p = ROUTE / "assets" / "audio" / "VOICE_ENGINE_MANIFEST.json"
    assert manifest_p.exists(), "Missing Kokoro VOICE_ENGINE_MANIFEST.json"
    man = json.loads(manifest_p.read_text(encoding="utf-8"))
    assert man["engine"] == "hexgrad/Kokoro-82M"
    assert man["license"] == "Apache-2.0"
    assert len(man["tracks"]) == 12
    assert {t["file"] for t in man["tracks"]} == set(audio_files)

    for t in data["turnarounds"]:
        tp = ROUTE / t["image"]
        assert tp.exists() and tp.stat().st_size > 5000, f"Missing turnaround: {t['image']}"

    sf = ROUTE / data["stickerforge_preview"]
    assert sf.exists() and sf.stat().st_size > 5000, "Missing Sticker preview"
    og = ROUTE / "assets" / "og-cast-constellation-1440x756.jpg"
    assert og.exists() and og.stat().st_size > 5000, "Missing 1440x756 OG image"

    # Keep total route footprint well under 5 MB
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
