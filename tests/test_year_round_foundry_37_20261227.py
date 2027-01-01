#!/usr/bin/env python3
"""Static verification for /year-round-foundry/ 37-Font Major Holidays Showcase (2026-12-27)."""
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "year-round-foundry"


def test_year_round_foundry_route_fonts_zips_assets_and_a11y():
    idx = ROUTE / "index.html"
    assert idx.exists(), "Missing year-round-foundry/index.html"
    html_text = idx.read_text(encoding="utf-8")
    assert "https://northstarprime.net/year-round-foundry/" in html_text
    assert "37-Font Holiday Foundry" in html_text
    assert "OFL_1_1_LICENSE.txt" in html_text
    assert "/holiday-foundry/" in html_text
    assert (ROUTE / "OFL_1_1_LICENSE.txt").exists()

    # Zero closed-shop links, internal jargon, Georgia fallback, or local path leaks
    for forbidden in (
        "/merch/", "/store/", "gumroad.com", "Evidential Script",
        "Crucifix Atelier", "Georgia", "F:\\", "C:\\", "127.0.0.1",
    ):
        assert forbidden not in html_text, f"Forbidden string leaked in index.html: {forbidden}"

    # Zero HTML-escaped &amp; inside inline <script> JSON
    script_match = re.search(r"<script>(.*?)</script>", html_text, re.DOTALL)
    assert script_match, "Missing workbench <script>"
    assert "&amp;" not in script_match.group(1), "HTML entity &amp; leaked inside <script>!"

    # Accessibility landmarks & live regions
    assert 'aria-live="polite"' in html_text
    assert "aria-pressed" in html_text

    # Sanitized public catalog.json
    cat_raw = (ROUTE / "catalog.json").read_text(encoding="utf-8")
    for leaked in ("F:\\", "C:\\", "127.0.0.1", "ttf_path", "Crucifix Atelier"):
        assert leaked not in cat_raw, f"Internal leaked into catalog.json: {leaked}"
    cat = json.loads(cat_raw)
    assert cat["fontCount"] == 37
    assert cat["holidayCount"] == 10
    assert len(cat["holidays"]) == 10
    assert len(cat["fonts"]) == 37

    # All 37 WOFF2 files present AND all 37 @font-face rules present
    woff_files = list((ROUTE / "fonts").glob("*.woff2"))
    assert len(woff_files) == 37, f"Expected 37 WOFF2 files, found {len(woff_files)}"
    font_face_count = len(re.findall(r"@font-face\s*\{", html_text))
    assert font_face_count == 37, f"Expected 37 @font-face declarations, found {font_face_count}"

    # Full SIL OFL 1.1 license maps all 37 original families cleanly
    ofl_text = (ROUTE / "OFL_1_1_LICENSE.txt").read_text(encoding="utf-8")
    assert "SIL OPEN FONT LICENSE Version 1.1" in ofl_text
    assert "v3 Sculpted Edition" in ofl_text
    for f in cat["fonts"]:
        assert f["family"] in ofl_text, f"Missing OFL mapping for {f['family']}"

    # All 10 per-holiday desktop ZIPs exist, stay <45MB each, contain exact TTFs + byte-identical WOFF2s + identical OFL
    total_ttfs = 0
    for h in cat["holidays"]:
        zpath = ROUTE / h["zipUrl"].lstrip("./")
        assert zpath.exists(), f"Missing holiday ZIP: {zpath}"
        assert 1_000_000 < zpath.stat().st_size < 45_000_000, f"Unexpected ZIP size: {zpath} ({zpath.stat().st_size})"
        with zipfile.ZipFile(zpath, "r") as zf:
            names = zf.namelist()
            ttfs = [n for n in names if n.lower().endswith(".ttf")]
            woffs = [n for n in names if n.lower().endswith(".woff2")]
            assert len(ttfs) == h["fontCount"], f"{zpath.name}: expected {h['fontCount']} TTFs, got {len(ttfs)}"
            assert len(woffs) == h["fontCount"], f"{zpath.name}: expected {h['fontCount']} WOFF2s, got {len(woffs)}"
            assert "OFL_1_1_LICENSE.txt" in names
            assert zf.read("OFL_1_1_LICENSE.txt").decode("utf-8") == ofl_text
            for wname in woffs:
                site_woff = ROUTE / "fonts" / Path(wname).name
                assert site_woff.exists(), f"Missing site WOFF2 matching ZIP: {site_woff}"
                assert zf.read(wname) == site_woff.read_bytes(), f"WOFF2 mismatch in {zpath.name}: {wname}"
            total_ttfs += len(ttfs)
    assert total_ttfs == 37, f"Expected 37 total TTFs across 10 holiday ZIPs, got {total_ttfs}"

    # All 10 specimen plates + OG card + 2 cathedral backdrops + flagship sizzle + 5 holiday reels & posters exist
    expected_assets = {
        "cathedral-plate.jpg",
        "cathedral-cabinet-hero.jpg",
        "year-round-foundry-og-1200x630.jpg",
        "grand-10holiday-sizzle-cinema-1080p.mp4",
        "grand-10holiday-sizzle-poster.jpg",
        "valentines-foundry-cinema-1080p.mp4",
        "valentines-foundry-cinema-poster.jpg",
        "halloween-muertos-inscene-cinema-1080p.mp4",
        "halloween-muertos-cinema-poster.jpg",
        "spring-stpatricks-easter-inscene-cinema-1080p.mp4",
        "spring-foundry-cinema-poster.jpg",
        "winter-cultural-inscene-cinema-1080p.mp4",
        "winter-cultural-cinema-poster.jpg",
        "summer-harvest-july4-thanksgiving-inscene-cinema-1080p.mp4",
        "summer-harvest-cinema-poster.jpg",
    } | {Path(h["specimenPlateUrl"]).name for h in cat["holidays"]}
    for asset_name in expected_assets:
        p = ROUTE / "assets" / asset_name
        assert p.exists() and p.stat().st_size > 15_000, f"Missing/tiny asset: {p}"
