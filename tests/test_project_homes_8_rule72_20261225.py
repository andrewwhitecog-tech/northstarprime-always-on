"""Standalone Rule 72 (0 pts) & asset integrity tests for the 8 new project homes."""
from __future__ import annotations

import pathlib
import re
import subprocess
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
HOMES = [
    "projects",
    "audio-science",
    "black-hole-atlas",
    "crypto-puzzles",
    "exotic-materials",
    "invention-forge",
    "obsidian-craftsman",
    "optical-alchemy",
]


def test_eight_project_homes_rule72_zero_points_and_clean_assets(tmp_path: pathlib.Path):
    shared_css = (REPO_ROOT / "static" / "nsp-bespoke-sanctum.css").read_text(encoding="utf-8")
    vernier_js = (REPO_ROOT / "static" / "nsp-vernier.js").read_text(encoding="utf-8")
    assert "nsp-vernier-step" in vernier_js

    checker = REPO_ROOT / "tools" / "check_dashboard_look.py"
    for home in HOMES:
        html_path = REPO_ROOT / home / "index.html"
        assert html_path.is_file(), f"Missing {html_path}"
        html = html_path.read_text(encoding="utf-8")
        assert "/static/nsp-bespoke-sanctum.css" in html
        assert not re.search(r'type=["\']range["\']', html, flags=re.I), f"Native range found in {home}"
        for bad in ("C:\\Users\\", "C:/Users/", "F:\\NORTHSTAR", "F:/NORTHSTAR"):
            assert bad not in html, f"Local path leak {bad} in {home}"

        combined = tmp_path / f"{home}_combined.html"
        combined.write_text(html.replace("</head>", f"<style>{shared_css}</style></head>"), encoding="utf-8")
        res = subprocess.run([sys.executable, str(checker), "--page", str(combined)], capture_output=True, text=True, check=True)
        assert '"points": 0' in res.stdout, f"{home} failed Rule 72 0 pts: {res.stdout}"
