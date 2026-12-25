"""Regression tests for Track A (STEM Formula Constellation Atlas), Track B (Rule 69 Wave 11), and Track C (6 International STEM Gateways)."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATLAS_DIR = ROOT / "stem-trilogy" / "atlas"

WAVE11_HUBS = [
    ("county-line", "county-line-rule69.css"),
    ("chronosphere", "chronosphere-rule69.css"),
    ("mature", "mature-rule69.css"),
    ("meta", "meta-rule69.css"),
]

I18N_LANGS = ["es", "ja", "ko", "zh", "ru", "cs"]


def test_stem_concept_atlas_files_syntax_and_24_nodes() -> None:
    for fname in ("index.html", "styles.css", "atlas.js"):
        p = ATLAS_DIR / fname
        assert p.is_file(), f"Missing {p}"
        assert "createOscillator" not in p.read_text(encoding="utf-8")

    js = (ATLAS_DIR / "atlas.js").read_text(encoding="utf-8")
    assert "innerHTML" not in js, "atlas.js must use safe DOM / SVG creation only"
    nodes = re.findall(r'wing:\s*"(?:math|science|cs|bio|econ|stats)"', js)
    assert len(nodes) == 24, f"Expected 24 constellation concept nodes, found {len(nodes)}"
    res = subprocess.run(["node", "--check", str(ATLAS_DIR / "atlas.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"atlas.js syntax error: {res.stderr}"


def test_wave11_six_hubs_link_bespoke_rule69_css_and_valid_kit_plates() -> None:
    kit_dir = ROOT / "static" / "vorath_kit"
    for hub, css_name in WAVE11_HUBS:
        html_p = ROOT / hub / "index.html"
        css_p = ROOT / hub / css_name
        assert html_p.is_file() and css_p.is_file()
        html = html_p.read_text(encoding="utf-8")
        css = css_p.read_text(encoding="utf-8")
        assert f"/{hub}/{css_name}" in html
        assert "@media (forced-colors: none)" in css
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= 2
        for plate in refs:
            assert (kit_dir / plate).is_file(), f"Missing kit plate {plate}"


def test_six_international_portals_have_rule69_and_stem_gateways() -> None:
    css_p = ROOT / "static" / "i18n-stem-gateway.css"
    assert css_p.is_file()
    for lang in I18N_LANGS:
        html = (ROOT / lang / "index.html").read_text(encoding="utf-8")
        assert "/static/i18n-stem-gateway.css" in html
        assert 'id="nsp-i18n-stem-gateway"' in html
        assert "/stem-trilogy/" in html
        assert "/stem-trilogy/atlas/" in html
        assert "NorthStar_6Wing_STEM_Educator_Bundle_2026.zip" in html


def test_atlas_cross_links_live() -> None:
    for rel in ("stem-trilogy/index.html", "education/index.html"):
        assert "/stem-trilogy/atlas/" in (ROOT / rel).read_text(encoding="utf-8")


def test_atlas_has_no_false_prerequisite_edges() -> None:
    js = (ATLAS_DIR / "atlas.js").read_text(encoding="utf-8")
    for bad in (
        '["fourier", "astar"]',
        '["astar", "nash"]',
        '["rsa", "nash"]',
        '["backprop", "abpower"]',
        '["gradient", "orbits"]',
        '["gradient", "taxdwl"]',
        '["simpson", "crispr"]',
    ):
        assert bad not in js, f"False prerequisite edge returned in atlas.js: {bad}"
