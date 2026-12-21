"""Regression tests for Track A (60-Second STEM Speedrun Arena) & Track B (Rule 69 Wave 9 6 Hubs)."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEEDRUN_DIR = ROOT / "stem-trilogy" / "speedrun"

WAVE9_HUBS = [
    ("brick-alchemy", "brick-rule69.css"),
    ("bill-of-rights-v2", "charter-rule69.css"),
    ("dharma", "dharma-rule69.css"),
    ("sacred-worlds", "sacred-rule69.css"),
    ("digital-terrarium", "terrarium-rule69.css"),
    ("chronicle-of-all-time", "chronicle-rule69.css"),
]


def test_speedrun_arena_files_syntax_and_safety() -> None:
    for fname in ("index.html", "styles.css", "speedrun.js"):
        p = SPEEDRUN_DIR / fname
        assert p.is_file(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt

    js = (SPEEDRUN_DIR / "speedrun.js").read_text(encoding="utf-8")
    assert "innerHTML" not in js, "speedrun.js must use safe textContent DOM construction only"
    assert "NspStemBattle" in js
    res = subprocess.run(["node", "--check", str(SPEEDRUN_DIR / "speedrun.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"speedrun.js syntax error: {res.stderr}"


def test_wave9_six_hubs_link_bespoke_rule69_css_and_valid_kit_plates() -> None:
    kit_dir = ROOT / "static" / "vorath_kit"
    for hub, css_name in WAVE9_HUBS:
        html_p = ROOT / hub / "index.html"
        css_p = ROOT / hub / css_name
        assert html_p.is_file(), f"Missing {html_p}"
        assert css_p.is_file(), f"Missing {css_p}"
        html = html_p.read_text(encoding="utf-8")
        css = css_p.read_text(encoding="utf-8")
        assert f"/{hub}/{css_name}" in html
        assert "@media (forced-colors: none)" in css
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= 2, f"{css_name} missing painted kit plates"
        for plate in refs:
            assert (kit_dir / plate).is_file(), f"Missing kit plate {plate}"


def test_speedrun_cross_links_live() -> None:
    for rel in ("stem-trilogy/index.html", "stem-trilogy/real-world/index.html", "education/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "/stem-trilogy/speedrun/" in txt, f"Missing /stem-trilogy/speedrun/ cross-link in {rel}"
