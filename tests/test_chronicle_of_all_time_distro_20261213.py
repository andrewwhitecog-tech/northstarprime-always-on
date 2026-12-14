"""Verify Chronicle of All Time live web atlas route and Storefront card wiring."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GUMROAD_URL = "https://andrewcog.gumroad.com/l/chronicle-of-all-time"


def test_chronicle_of_all_time_route_and_zero_leading_asset_paths() -> None:
    atlas_dir = ROOT / "chronicle-of-all-time"
    idx = (atlas_dir / "index.html").read_text(encoding="utf-8")
    assert "CHRONICLE OF ALL TIME" in idx
    assert "AI-assisted art" in idx
    assert "hand-painted" not in idx.lower()
    assert "unified_cosmic_master_canvas.webp" in idx
    assert "unified_evolution_master_canvas.webp" in idx
    assert "unified_history_master_canvas.webp" in idx
    assert GUMROAD_URL in idx
    assert (atlas_dir / "og-chronicle-of-all-time.jpg").is_file()
    assert (atlas_dir / "og-chronicle-of-all-time.webp").is_file()
    assert (atlas_dir / "data" / "cosmic_dataset.json").is_file()
    assert (atlas_dir / "data" / "evolution_dataset.json").is_file()
    assert (atlas_dir / "data" / "history_dataset.json").is_file()
    cos_txt = (atlas_dir / "data" / "cosmic_dataset.json").read_text(encoding="utf-8")
    assert "MoM-z14" in cos_txt and "14.44" in cos_txt
    assert "Earliest Confirmed Luminous Galaxy" not in cos_txt
    assert "z ≈ 0.62" in cos_txt and "Dark Energy Overtakes Matter — Cosmic Acceleration Begins" not in cos_txt
    tjs = (atlas_dir / "js" / "timeline_app.js").read_text(encoding="utf-8")
    assert "Bronze Age Collapse" in tjs and 'cat.kind.split(" ")[0]' not in tjs
    # Ensure subdirectory-safe relative CSS URLs (no leading /assets/ 404s)
    vcss = (atlas_dir / "assets" / "vorath_painted_cockpit.css").read_text(encoding="utf-8")
    assert "url('/assets/" not in vcss and 'url("/assets/' not in vcss

