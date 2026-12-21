#!/usr/bin/env python3
"""Static verification for /holiday-foundry/ 28-Font Foundry Showcase (2026-12-21)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "holiday-foundry"


def test_holiday_foundry_route_and_assets():
    idx = ROUTE / "index.html"
    assert idx.exists(), "Missing holiday-foundry/index.html"
    html_text = idx.read_text(encoding="utf-8")
    assert "https://northstarprime.net/holiday-foundry/" in html_text
    assert "28-Font Foundry" in html_text
    assert "OFL_1_1_LICENSE.txt" in html_text
    assert (ROUTE / "OFL_1_1_LICENSE.txt").exists()

    xref = json.loads((ROUTE / "bilateral-xref.json").read_text(encoding="utf-8"))
    styles = xref["bilateral_styles"]
    assert len(styles) == 28
    by_id = {s["forge_id"]: s for s in styles}
    for sid, s in by_id.items():
        assert by_id[s["bilateral_twin"]]["bilateral_twin"] == sid

    for img_name in (
        "cathedral-plate.jpg",
        "creepmas-cursed-treats-6.jpg",
        "festive-baked-treats-8.jpg",
        "christmas-lights-6.jpg",
        "ornaments-chains-knit-4.jpg",
        "creepmas-death-metal-4.jpg",
        "hq-merch-lookbook.jpg",
        "holiday-foundry-og-1200x630.jpg",
    ):
        p = ROUTE / "assets" / img_name
        assert p.exists() and p.stat().st_size > 15_000, f"Missing/tiny asset {p}"

    # Verify total /holiday-foundry/ footprint stays ultra-lean (< 8 MB) for GitHub Pages headroom
    total_bytes = sum(p.stat().st_size for p in ROUTE.rglob("*") if p.is_file())
    assert total_bytes < 8_000_000, f"holiday-foundry too heavy: {total_bytes:,} B"
