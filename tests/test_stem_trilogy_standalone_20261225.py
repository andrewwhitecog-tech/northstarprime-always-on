"""Standalone Rule 72 (0 pts) verification tests for /stem-trilogy/ Portal & Shared Passport."""
from __future__ import annotations

import pathlib
import subprocess
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_stem_trilogy_portal_and_passport_integrity():
    passport = REPO_ROOT / "static" / "stem-passport.js"
    html_path = REPO_ROOT / "stem-trilogy" / "index.html"
    css_path = REPO_ROOT / "stem-trilogy" / "styles.css"

    assert passport.is_file()
    assert html_path.is_file()
    assert css_path.is_file()

    p_js = passport.read_text(encoding="utf-8")
    assert "NspStemPassport" in p_js
    assert "nsp_stem_trilogy_passport_v1" in p_js
    assert "toggleCleared" in p_js
    assert "createOscillator" not in p_js

    html = html_path.read_text(encoding="utf-8")
    css = css_path.read_text(encoding="utf-8")
    assert "/static/stem-passport.js" in html
    assert "/stem-trilogy/styles.css" in html
    assert "/education/" in html
    assert "Boss Quest" not in html


def test_stem_trilogy_rule72_zero_points_combined(tmp_path: pathlib.Path):
    html = (REPO_ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    css = (REPO_ROOT / "stem-trilogy" / "styles.css").read_text(encoding="utf-8")
    combined = tmp_path / "stem_trilogy_combined.html"
    combined.write_text(html.replace("</head>", f"<style>{css}</style></head>"), encoding="utf-8")
    checker = REPO_ROOT / "tools" / "check_dashboard_look.py"
    res = subprocess.run([sys.executable, str(checker), "--page", str(combined)], capture_output=True, text=True, check=True)
    assert '"points": 0' in res.stdout, f"Expected 0 pts, got: {res.stdout}"
