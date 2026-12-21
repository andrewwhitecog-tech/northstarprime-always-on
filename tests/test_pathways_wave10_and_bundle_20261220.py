"""Regression tests for Track A (Career STEM Compass), Track B (Rule 69 Wave 10), and Track C (Educator Bundle ZIP & Guide PDF)."""
from __future__ import annotations

import re
import subprocess
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATHWAYS_DIR = ROOT / "stem-trilogy" / "pathways"
DL_DIR = ROOT / "stem-trilogy" / "downloads"

WAVE10_HUBS = [
    ("manga", "manga-rule69.css"),
    ("tarot", "tarot-rule69.css"),
    ("neon-district", "neon-rule69.css"),
    ("refraction", "refraction-rule69.css"),
    ("lost", "lost-rule69.css"),
    ("gatekeeper", "gatekeeper-rule69.css"),
]


def test_career_compass_files_syntax_and_8_tracks() -> None:
    for fname in ("index.html", "styles.css", "pathways.js"):
        p = PATHWAYS_DIR / fname
        assert p.is_file(), f"Missing {p}"
        assert "createOscillator" not in p.read_text(encoding="utf-8")

    js = (PATHWAYS_DIR / "pathways.js").read_text(encoding="utf-8")
    assert "innerHTML" not in js, "pathways.js must use safe textContent DOM construction only"
    tracks = re.findall(r'code:\s*"TRACK 0\d"', js)
    assert len(tracks) == 8, f"Expected 8 career tracks, found {len(tracks)}"
    res = subprocess.run(["node", "--check", str(PATHWAYS_DIR / "pathways.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"pathways.js syntax error: {res.stderr}"


def test_wave10_six_hubs_link_bespoke_rule69_css_and_valid_kit_plates() -> None:
    kit_dir = ROOT / "static" / "vorath_kit"
    for hub, css_name in WAVE10_HUBS:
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


def test_educator_bundle_zip_and_teacher_quickstart_pdf() -> None:
    guide = DL_DIR / "NorthStar_STEM_Teacher_QuickStart_Guide_2026.pdf"
    foldout = DL_DIR / "NorthStar_6Wing_STEM_Master_Formula_Foldout_2026.pdf"
    bundle = DL_DIR / "NorthStar_6Wing_STEM_Educator_Bundle_2026.zip"
    assert guide.is_file() and guide.read_bytes().startswith(b"%PDF-")
    assert foldout.is_file() and foldout.read_bytes().startswith(b"%PDF-") and foldout.stat().st_size > 20_000
    assert bundle.is_file() and bundle.stat().st_size > 1_000_000
    assert bundle.stat().st_size < 15_000_000, "Keep Educator ZIP lean for GitHub Pages"

    with zipfile.ZipFile(bundle, "r") as zf:
        assert zf.testzip() is None, "Corrupt ZIP archive!"
        names = zf.namelist()
        assert "00_READ_FIRST_Teacher_QuickStart_Guide_2026.pdf" in names
        assert "00_NorthStar_6Wing_STEM_Master_Formula_Foldout_2026.pdf" in names
        assert sum(1 for n in names if n.startswith("01_11x17_wall_posters/")) == 6
        assert sum(1 for n in names if n.startswith("04_anki_csv_decks/")) >= 5
        assert len(names) >= 27, f"Expected >=27 files in Educator Bundle, found {len(names)}"


def test_pathways_and_bundle_cross_links_live() -> None:
    for rel in ("stem-trilogy/index.html", "stem-trilogy/worksheets/index.html", "education/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "/stem-trilogy/pathways/" in txt
        assert "NorthStar_6Wing_STEM_Educator_Bundle_2026.zip" in txt
        assert "NorthStar_6Wing_STEM_Master_Formula_Foldout_2026.pdf" in txt
