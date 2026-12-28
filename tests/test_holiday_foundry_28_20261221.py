#!/usr/bin/env python3
"""Static verification for /holiday-foundry/ 28-Font Foundry Showcase (2026-12-21)."""
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "holiday-foundry"


def test_holiday_foundry_route_fonts_downloads_and_a11y():
    idx = ROUTE / "index.html"
    assert idx.exists(), "Missing holiday-foundry/index.html"
    html_text = idx.read_text(encoding="utf-8")
    assert "https://northstarprime.net/holiday-foundry/" in html_text
    assert "28-Font Foundry" in html_text
    assert "OFL_1_1_LICENSE.txt" in html_text
    assert (ROUTE / "OFL_1_1_LICENSE.txt").exists()

    # Zero closed-shop links, internal jargon, Georgia fallback, or local path leaks
    for forbidden in (
        "/merch/", "/store/", "gumroad.com", "Evidential Script",
        "fast_food_pop_burst", "Crucifix Atelier", "Georgia", "F:\\", "127.0.0.1",
    ):
        assert forbidden not in html_text, f"Forbidden string leaked in index.html: {forbidden}"

    # Accessibility landmarks & live regions
    assert 'aria-live="polite"' in html_text
    assert "aria-pressed" in html_text

    # Sanitized public catalog.json (no bilateral-xref.json local-path leak)
    assert not (ROUTE / "bilateral-xref.json").exists(), "Legacy bilateral-xref.json must not be published"
    cat_raw = (ROUTE / "catalog.json").read_text(encoding="utf-8")
    for leaked in ("F:\\", "C:\\", "127.0.0.1", "ttf_path", "Crucifix Atelier"):
        assert leaked not in cat_raw, f"Internal leaked into catalog.json: {leaked}"
    cat = json.loads(cat_raw)
    fonts = cat["fonts"]
    assert len(fonts) == 28
    by_id = {f["id"]: f for f in fonts}
    for fid, f in by_id.items():
        assert by_id[f["twinId"]]["twinId"] == fid, f"Asymmetric twin for {fid}"

    # All 28 WOFF2 files present AND all 28 @font-face rules present
    woff_files = list((ROUTE / "fonts").glob("*.woff2"))
    assert len(woff_files) == 28, f"Expected 28 WOFF2 files, found {len(woff_files)}"
    font_face_count = len(re.findall(r"@font-face\s*\{", html_text))
    assert font_face_count == 28, f"Expected 28 @font-face declarations, found {font_face_count}"

    # Accurate v2 sculpted OFL 1.1 license maps all 28 original families cleanly
    ofl_text = (ROUTE / "OFL_1_1_LICENSE.txt").read_text(encoding="utf-8")
    assert "SIL OPEN FONT LICENSE Version 1.1" in ofl_text
    assert "v2 Sculpted Edition" in ofl_text
    assert "Vorath Acid Venom" not in ofl_text
    assert "Crucifix Atelier" not in ofl_text
    for f in fonts:
        assert f["family"] in ofl_text, f"Missing OFL mapping for {f['family']}"

    # Real downloadable 28-font desktop ZIP archive exists and contains 28 TTFs + identical OFL license
    zpath = ROUTE / "downloads" / "NorthStar-Holiday-28-Color-Fonts-OFL.zip"
    assert zpath.exists() and zpath.stat().st_size > 1_000_000, f"Missing/tiny font bundle ZIP: {zpath}"
    with zipfile.ZipFile(zpath, "r") as zf:
        names = zf.namelist()
        ttfs = [n for n in names if n.lower().endswith(".ttf")]
        assert len(ttfs) == 28, f"Expected 28 TTFs in bundle ZIP, got {len(ttfs)}"
        assert "OFL_1_1_LICENSE.txt" in names
        assert zf.read("OFL_1_1_LICENSE.txt").decode("utf-8") == ofl_text

    # All real-font specimen, Hybrid C+A cathedral hero, and cinema showcase assets exist
    assert not (ROUTE / "assets" / "hq-merch-lookbook.jpg").exists()
    for img_name in (
        "cathedral-plate.jpg",
        "cathedral-cabinet-hero.jpg",
        "holiday-foundry-cinema-poster.jpg",
        "holiday-foundry-v2-cinema-1080p.mp4",
        "christmas-creepmas-inscene-poster.jpg",
        "christmas-creepmas-inscene-cinema-1080p.mp4",
        "creepmas-cursed-treats-6.jpg",
        "festive-baked-treats-8.jpg",
        "christmas-lights-6.jpg",
        "ornaments-chains-knit-4.jpg",
        "creepmas-death-metal-4.jpg",
        "holiday-foundry-og-1200x630.jpg",
    ):
        p = ROUTE / "assets" / img_name
        assert p.exists() and p.stat().st_size > 15_000, f"Missing/tiny asset {p}"
