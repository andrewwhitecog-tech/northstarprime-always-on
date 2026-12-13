"""Verification for /public-domain/samples.json (20 1925 audio masters + 11 1928-1930 cinema sources)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PD_DIR = ROOT / "public-domain"


def test_public_domain_samples_json_schema_and_zero_leaks():
    p = PD_DIR / "samples.json"
    assert p.exists() and p.stat().st_size < 35_000
    raw = p.read_text(encoding="utf-8")
    for bad in ("c:\\", "h:\\", "f:\\", "joe felz", "american gothic", "dick tracy", "blind lemon"):
        assert bad not in raw.lower(), f"Forbidden leak {bad!r} in samples.json"
    assert not re.search(r"\bRule[- ]\d+", raw, re.I)

    js = json.loads(raw)
    assert js["total_audio_1925"] == 20
    assert js["total_cinema_1928_1930"] == 11
    assert js["total_verified_sources"] == 31
    rel = js["beatmaker_starter_pack_release"]
    assert rel["tag"] == "pd-2026-beatmaker-starter-v1"
    assert rel["download_url"].endswith("/NorthStar_1925_PD_Beatmaker_Starter_Pack_v1.zip")
    assert rel["file_count"] == 63 and rel["zip_bytes"] == 112767342
    assert len(rel["sha256"]) == 64
    assert len(js["audio_1925_masters"]) == 20
    assert len(js["cinema_1928_1930_sources"]) == 11
    for a in js["audio_1925_masters"]:
        assert a["year"] == "1925"
        assert a["ia_url"].startswith("https://archive.org/details/")
        assert 76.0 <= float(a["measured_bpm"]) <= 152.0
        assert a["measured_key"] and any(k in a["measured_key"] for k in ("Major", "Minor"))
    for c in js["cinema_1928_1930_sources"]:
        assert c["year"] in ("1928", "1929", "1930")
        assert c["ia_url"].startswith("https://archive.org/details/")


def test_public_domain_html_wires_samples_api_and_stays_under_budget():
    html = (PD_DIR / "index.html").read_text(encoding="utf-8")
    assert 'id="sample-crate"' in html
    assert "/public-domain/samples.json" in html
    assert "releases/download/pd-2026-beatmaker-starter-v1/NorthStar_1925_PD_Beatmaker_Starter_Pack_v1.zip" in html
    assert "public-domain/samples.json" in (ROOT / "llms.txt").read_text(encoding="utf-8")
    for fn in (
        "pd2026_plate01_maltese_falcon_vorath.webp",
        "pd2026_plate02_skeleton_dance_oilslick.webp",
        "pd2026_plate03_mondrian_chromatic_portal.webp",
        "pd2026_plate04_king_of_jazz_sound_portal.webp",
    ):
        assert (PD_DIR / "art" / fn).exists(), f"Missing bespoke plate: {fn}"
        assert f"/public-domain/art/{fn}" in html, f"Plate not mounted in index.html: {fn}"
    total_bytes = sum(f.stat().st_size for f in PD_DIR.rglob("*") if f.is_file())
    assert total_bytes < 450_000, f"public-domain/ exceeded 450 KB cap: {total_bytes:,} B"
