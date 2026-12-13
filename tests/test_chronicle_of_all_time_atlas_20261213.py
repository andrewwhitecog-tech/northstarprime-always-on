"""Verify the live static /chronicle-of-all-time/ 13.8 Ga 3-Canvas Trilogy Web Atlas route."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def test_chronicle_of_all_time_static_atlas_integrity() -> None:
    atlas = ROOT / "chronicle-of-all-time"
    idx = (atlas / "index.html").read_text(encoding="utf-8")
    assert "CHRONICLE OF ALL TIME" in idx
    assert "Chronicle of All Time" in idx
    assert "AI-assisted art" in idx
    assert "5,525 YEARS" in idx and "5,526" not in idx
    assert "hand-painted" not in idx.lower()
    assert "chronicle of humanity" not in idx.lower()
    assert "unified_cosmic_master_canvas.webp" in idx
    assert "unified_evolution_master_canvas.webp" in idx
    assert "unified_history_master_canvas.webp" in idx
    assert "og-chronicle-of-all-time.jpg" in idx
    assert "https://andrewcog.gumroad.com/l/chronicle-of-all-time" not in idx
    # Ensure the 6 print preview cards in #exportsModal do not pretend /store/ lists them yet
    modal_match = re.search(r'<div id="exportsModal".*?<!-- PAINTED MURAL GALLERY MODAL -->', idx, re.S)
    assert modal_match is not None
    assert not re.search(r'<a class="ch-slice-ev"[^>]*href="/store/"', modal_match.group(0))
    assert (atlas / "og-chronicle-of-all-time.jpg").is_file()
    assert (atlas / "og-chronicle-of-all-time.webp").is_file()
    for ds in ("cosmic_dataset.json", "evolution_dataset.json", "history_dataset.json"):
        assert (atlas / "data" / ds).is_file()
    # Sweep EVERY shipped text asset (.html, .js, .css, .json) for forbidden residual strings
    for asset_p in sorted(atlas.rglob("*")):
        if asset_p.is_file() and asset_p.suffix.lower() in (".html", ".js", ".css", ".json"):
            raw = asset_p.read_text(encoding="utf-8")
            low = raw.lower()
            rel = asset_p.relative_to(atlas)
            assert "hand-painted" not in low and "hand painted" not in low, f"hand-painted found in {rel}"
            assert "chronicle of humanity" not in low, f"Chronicle of Humanity found in {rel}"
            assert not re.search(r"\brule\s+6[0-9]\b", low), f"internal Rule 6x ref in {rel}"

    # Verify the historical accuracy & region fixes in history_dataset.json
    hist = json.loads((atlas / "data" / "history_dataset.json").read_text(encoding="utf-8"))
    by_id = {ev["id"]: ev for ev in hist["events"]}
    assert by_id["ev_rosetta_deciphered"]["region"] == "europe"
    assert by_id["ev_smallpox_eradicated"]["region"] == "europe"
    assert by_id["ev_emancipation_meiji"]["region"] == "east_se_asia"
    assert "US Emancipation" not in by_id["ev_emancipation_meiji"]["title"]
    assert "Rhind Mathematical Papyrus" not in by_id["ev_hammurabi_code"]["parallel_hook"]
    assert "EXACT SAME DAY" not in by_id["ev_tokugawa_edo"]["parallel_hook"]
    assert "ratified June 1788" in by_id["ev_us_independence"]["summary"]
    assert "first 21st-century global pandemic" not in by_id["ev_covid_mrna"]["summary"]

    vcss = (atlas / "assets" / "vorath_painted_cockpit.css").read_text(encoding="utf-8")
    assert "url('/assets/" not in vcss and 'url("/assets/' not in vcss
    sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/chronicle-of-all-time/" in sm
