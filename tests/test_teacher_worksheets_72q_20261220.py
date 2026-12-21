"""Regression tests for the 72-Question 6-Wing STEM Teacher Worksheet & Answer Key Generator."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORKSHEETS_DIR = ROOT / "stem-trilogy" / "worksheets"
BATTLE_JS = ROOT / "static" / "stem-battle.js"


def test_worksheet_hub_files_exist_and_clean() -> None:
    required = [
        WORKSHEETS_DIR / "index.html",
        WORKSHEETS_DIR / "styles.css",
        WORKSHEETS_DIR / "worksheets.js",
        BATTLE_JS,
    ]
    for path in required:
        assert path.exists(), f"Missing required file: {path}"
        text = path.read_text(encoding="utf-8")
        assert "createOscillator" not in text, f"Disallowed audio primitive substring in {path}"


def test_node_syntax_and_72_questions_across_6_wings() -> None:
    for js_file in [BATTLE_JS, WORKSHEETS_DIR / "worksheets.js"]:
        res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True, check=False)
        assert res.returncode == 0, f"node --check failed for {js_file}: {res.stderr}"

    probe = """
    const B = require(process.argv[1]);
    const domains = ["math", "science", "cs", "bio", "econ", "stats"];
    const counts = {};
    let total = 0;
    const ids = new Set();
    for (const d of domains) {
      const qs = B.QUESTION_BANK[d].questions;
      counts[d] = qs.length;
      total += qs.length;
      for (const q of qs) {
        if (ids.has(q.id)) throw new Error("Duplicate ID: " + q.id);
        ids.add(q.id);
      }
    }
    const r1 = B.generateMixedRound(domains, "202612", 12);
    const r2 = B.generateMixedRound(["stats", "econ", "bio", "cs", "science", "math"], "202612", 12);
    const dup = B.generateMixedRound(["math", "math"], "202612", 12);
    console.log(JSON.stringify({
      counts,
      total,
      deterministicOrderIndependent: JSON.stringify(r1.questions.map(q => q.id)) === JSON.stringify(r2.questions.map(q => q.id)),
      dedupCount: new Set(dup.questions.map(q => q.id)).size,
      mixedLen: r1.questions.length,
    }));
    """
    res = subprocess.run(["node", "-e", probe, str(BATTLE_JS)], capture_output=True, text=True, check=True)
    data = json.loads(res.stdout.strip())
    assert data["total"] == 72
    assert all(v == 12 for v in data["counts"].values())
    assert data["deterministicOrderIndependent"] is True
    assert data["dedupCount"] == 12
    assert data["mixedLen"] == 12


def test_rule69_screen_and_ink_saving_print_css() -> None:
    css = (WORKSHEETS_DIR / "styles.css").read_text(encoding="utf-8")
    assert "painted_cosmic_oil_backdrop.webp" in css
    assert "painted_sky_portal_astrolabe.webp" in css
    assert "painted_hardware_instrument_panel.webp" in css
    assert "@media print" in css
    assert 'body[data-print-mode="student"]' in css
    assert 'body[data-print-mode="key"]' in css
    assert 'body[data-print-mode="both"]' in css
    assert "break-inside: avoid" in css


def test_cross_links_from_stem_hub_and_education() -> None:
    stem_html = (ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    edu_html = (ROOT / "education" / "index.html").read_text(encoding="utf-8")
    assert "/stem-trilogy/worksheets/" in stem_html
    assert "/stem-trilogy/worksheets/" in edu_html
    assert "72" in stem_html
    assert "72" in edu_html
