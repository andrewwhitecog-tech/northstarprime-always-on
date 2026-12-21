"""Regression tests for Track A (Everyday STEM App Decoder), Track B (Rule 69 Wave 8), and Track C (6 11x17 Wall Posters)."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REALWORLD_DIR = ROOT / "stem-trilogy" / "real-world"
POSTERS_DIR = ROOT / "stem-trilogy" / "posters"

WAVE8_HUBS = [
    ("map", "map-rule69.css"),
    ("continuity-atlas", "atlas-rule69.css"),
    ("realm", "realm-rule69.css"),
    ("quant", "quant-rule69.css"),
    ("silver-lab", "silver-lab-rule69.css"),
    ("cosmos", "cosmos-rule69.css"),
]

EXPECTED_POSTERS = [
    "NorthStar_Wing1_Math_11x17_Wall_Poster.pdf",
    "NorthStar_Wing2_Physics_Chem_11x17_Wall_Poster.pdf",
    "NorthStar_Wing3_CS_AI_11x17_Wall_Poster.pdf",
    "NorthStar_Wing4_Bio_Neuro_11x17_Wall_Poster.pdf",
    "NorthStar_Wing5_Econ_Finance_11x17_Wall_Poster.pdf",
    "NorthStar_Wing6_Data_Stats_11x17_Wall_Poster.pdf",
]


def test_realworld_decoder_files_syntax_and_18_apps() -> None:
    for fname in ("index.html", "styles.css", "decoder.js"):
        p = REALWORLD_DIR / fname
        assert p.is_file(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt

    res = subprocess.run(["node", "--check", str(REALWORLD_DIR / "decoder.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"decoder.js syntax error: {res.stderr}"

    js = (REALWORLD_DIR / "decoder.js").read_text(encoding="utf-8")
    app_codes = re.findall(r'code:\s*"APP \d+', js)
    assert len(app_codes) == 18, f"Expected 18 everyday apps, found {len(app_codes)}"
    assert "innerHTML" not in js, "decoder.js must use safe textContent DOM construction only"


def test_wave8_six_hubs_link_bespoke_rule69_css_and_valid_kit_plates() -> None:
    kit_dir = ROOT / "static" / "vorath_kit"
    for hub, css_name in WAVE8_HUBS:
        html_p = ROOT / hub / "index.html"
        css_p = ROOT / hub / css_name
        assert html_p.is_file(), f"Missing {html_p}"
        assert css_p.is_file(), f"Missing {css_p}"
        html = html_p.read_text(encoding="utf-8")
        css = css_p.read_text(encoding="utf-8")
        assert f"/{hub}/{css_name}" in html, f"/{hub}/index.html missing link to /{hub}/{css_name}"
        assert "@media (forced-colors: none)" in css
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= 2, f"{css_name} should reference painted Vorath kit plates, found {refs}"
        for plate in refs:
            assert (kit_dir / plate).is_file(), f"Missing kit plate {plate}"


def test_six_11x17_wall_posters_exist_valid_pdf_and_linked() -> None:
    stem_html = (ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    assert "/stem-trilogy/real-world/" in stem_html
    assert 'id="poster-vault"' in stem_html
    for fname in EXPECTED_POSTERS:
        p = POSTERS_DIR / fname
        assert p.is_file(), f"Missing poster PDF: {p}"
        data = p.read_bytes()
        assert data.startswith(b"%PDF-"), f"Invalid PDF header: {p}"
        assert len(data) > 100_000, f"Poster PDF unexpectedly small ({len(data)} bytes): {p}"
        assert f"/stem-trilogy/posters/{fname}" in stem_html, f"Unlinked poster in stem-trilogy/index.html: {fname}"


def test_cross_links_from_worksheets_and_education() -> None:
    ws_html = (ROOT / "stem-trilogy" / "worksheets" / "index.html").read_text(encoding="utf-8")
    edu_html = (ROOT / "education" / "index.html").read_text(encoding="utf-8")
    assert "/stem-trilogy/real-world/" in ws_html
    assert "/stem-trilogy/#poster-vault" in ws_html
    assert "/stem-trilogy/real-world/" in edu_html
    assert "/stem-trilogy/#poster-vault" in edu_html
