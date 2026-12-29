"""Regression & numerical integrity tests for PRISM Wing VII · Engineering & Circuits Observatory."""
from __future__ import annotations

import csv
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENG = ROOT / "engineering-observatory"
DL = ENG / "downloads"
ASSETS = ENG / "assets"


def test_wing7_files_assets_and_zero_unsafe_dom() -> None:
    for fname in ("index.html", "styles.css", "eng-core.js", "eng-ui.js"):
        p = ENG / fname
        assert p.is_file(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt
        assert "innerHTML" not in txt, f"Unsafe innerHTML found in {fname}"

    html = (ENG / "index.html").read_text(encoding="utf-8")
    assert 'href="/"' in html, "NSP Home link required!"
    assert "NSP Home" in html
    assert "Zero Tracking" not in html and "Zero Trackers" not in html

    css = (ENG / "styles.css").read_text(encoding="utf-8")
    assert "@media (forced-colors: none)" in css
    assert "monospace" not in css.lower(), "Rule 72: no monospace UI fonts"
    assert "text-transform: uppercase" not in css.lower(), "Rule 72: no uppercase micro-labels"
    assert 'type="range"' not in html, "Rule 72: use tactile porcelain rotary dials, not native range inputs"
    for wp in ("engineering_workbench_hero.webp", "atelier_ebony_lacquer.webp"):
        assert (ASSETS / wp).is_file() and (ASSETS / wp).stat().st_size > 15_000


def test_wing7_js_syntax_and_exact_engineering_solvers() -> None:
    for js_name in ("eng-core.js", "eng-ui.js"):
        r = subprocess.run(["node", "--check", str(ENG / js_name)], capture_output=True, text=True, check=False)
        assert r.returncode == 0, f"Syntax error in {js_name}: {r.stderr}"

    script = r"""
const C = require(process.argv[1]);
const k = C.solveKirchhoff(12, 4, 4, 4, 'normal');
if (Math.abs(k.rEq - 6) > 1e-6 || Math.abs(k.iTotal - 2) > 1e-6 || Math.abs(k.vNode - 4) > 1e-6) throw new Error('Kirchhoff mismatch');
const rc = C.solveRCFilter(1591.55, 0.1, 1000, 'lowpass');
if (Math.abs(rc.fc - 1000) > 1.0 || Math.abs(rc.gainDb - (-3.01)) > 0.08 || Math.abs(rc.phaseDeg - (-45)) > 0.2) throw new Error('RC Bode mismatch');
const oa = C.solveOpAmp(2, 10, 3, 9, 'inverting');
if (oa.gain !== -5 || !oa.clipped || oa.actualPeak !== 9) throw new Error('OpAmp clip mismatch');
const tr = C.solveTruss(180, 0.5, 45, 'steel');
if (Math.abs(tr.rLeft - 90) > 1e-6 || Math.abs(tr.maxMemberKN - 180) > 0.2 || Math.abs(tr.fos - (250 / 150)) > 0.02 || tr.questCleared) throw new Error('Truss 180kN midspan mismatch: ' + JSON.stringify(tr));
const tr2 = C.solveTruss(140, 0.58, 49, 'steel');
if (Math.abs(tr2.maxTopChordKN - 141.17) > 0.25 || Math.abs(tr2.fos - 2.125) > 0.02) throw new Error('Truss 140kN 58% 49deg mismatch: ' + JSON.stringify(tr2));
const trAl = C.solveTruss(100, 0.5, 45, 'aluminum');
if (trAl.mat.yieldMPa !== 276) throw new Error('6061-T6 aluminum yield must be 276 MPa');
if ('buckled' in tr) throw new Error('Use yielding instead of buckled');
const pid = C.solvePID(32, 5.0, 15.0, 2.5);
if (!pid.questCleared || pid.ssError >= 0.025 || pid.overshootPct >= 10) throw new Error('PID quest mismatch: ' + JSON.stringify({ss:pid.ssError, os:pid.overshootPct}));
const batSafe = C.solveBatteryThermal(3.5, 25, 16, 0.85);
const batHot = C.solveBatteryThermal(6.5, 42, 72, 0.12);
if (!batSafe.questCleared || batSafe.runaway || !batHot.runaway) throw new Error('Battery thermal mismatch');
const b1 = C.buildBattle(777888), b2 = C.buildBattle(777888);
if (b1.length !== 6 || JSON.stringify(b1) !== JSON.stringify(b2)) throw new Error('Battle determinism mismatch');
console.log('WING7_NODE_SOLVERS_ALL_VERIFIED');
"""
    res = subprocess.run(["node", "-e", script, str(ENG / "eng-core.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"Node solver test failed: {res.stderr} {res.stdout}"
    assert "WING7_NODE_SOLVERS_ALL_VERIFIED" in res.stdout


def test_wing7_ivory_pdfs_and_36card_anki_csv() -> None:
    fg = DL / "PRISM_Engineering_Circuits_Visual_Field_Guide_2026.pdf"
    fc = DL / "PRISM_Engineering_18_Study_Flashcards_Duplex.pdf"
    old_fc = DL / "PRISM_Engineering_18_Boss_Flashcards_Duplex.pdf"
    csv_p = DL / "PRISM_Engineering_Anki_Deck_36_Cards.csv"
    assert not old_fc.exists(), "Old Boss_Flashcards PDF must be removed"
    assert fg.is_file() and fg.read_bytes().startswith(b"%PDF-") and fg.stat().st_size > 100_000
    assert fc.is_file() and fc.read_bytes().startswith(b"%PDF-") and fc.stat().st_size > 20_000
    assert csv_p.is_file()
    with csv_p.open("r", encoding="utf-8") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"]
    assert len(rows) == 37, f"Expected header + 36 cards, found {len(rows) - 1}"
