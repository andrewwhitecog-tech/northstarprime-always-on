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


def test_chronicle_of_all_time_store_card_and_jsonld() -> None:
    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert 'id="chronicle-of-all-time-shelf"' in store_html
    assert 'id="card-chronicle-of-all-time-live-atlas"' in store_html
    assert 'id="card-chronicle-of-all-time-print-vault"' in store_html
    assert f'href="{GUMROAD_URL}?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"' in store_html
    assert (ROOT / "static" / "front" / "store" / "chronicle-of-all-time-cover.webp").is_file()

    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) >= 98
    assert [e["position"] for e in entries] == list(range(1, len(entries) + 1))
    by_url = {e["item"]["url"]: e["item"] for e in entries}
    assert GUMROAD_URL in by_url
    assert by_url[GUMROAD_URL]["offers"]["price"] == 19.0

    sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/chronicle-of-all-time/" in sm
