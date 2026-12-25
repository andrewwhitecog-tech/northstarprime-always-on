"""Regression & physics verification tests for PRISM Wing VIII · Astrophysics & Relativity Observatory."""
from __future__ import annotations

import csv
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AO = ROOT / "astro-observatory"
DL = AO / "downloads"
ASSETS = AO / "assets"


def test_wing8_astro_files_assets_and_safe_dom() -> None:
    for fn in ("index.html", "styles.css", "astro-core.js", "astro-ui.js"):
        p = AO / fn
        assert p.is_file(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert "innerHTML" not in txt
        assert "createOscillator" not in txt
    html = (AO / "index.html").read_text(encoding="utf-8")
    assert 'href="/"' in html and "NSP Home" in html
    assert "Zero Tracking" not in html and "Zero Trackers" not in html
    css = (AO / "styles.css").read_text(encoding="utf-8")
    assert "@media (forced-colors: none)" in css
    assert "monospace" not in css.lower(), "Rule 72: no monospace UI fonts"
    assert "text-transform: uppercase" not in css.lower(), "Rule 72: no uppercase micro-labels"
    assert 'type="range"' not in html, "Rule 72: use tactile brass/porcelain rotary dials"
    for wp in ("lapis_gouache_celestial.webp",):
        assert (ASSETS / wp).is_file() and (ASSETS / wp).stat().st_size > 10_000


def test_wing8_astro_js_syntax_and_exact_physics_solvers() -> None:
    for js in ("astro-core.js", "astro-ui.js"):
        r = subprocess.run(["node", "--check", str(AO / js)], capture_output=True, text=True, check=False)
        assert r.returncode == 0, f"Syntax error in {js}: {r.stderr}"

    code = r"""
const C = require(process.argv[1]);
const h = C.solveHohmann(1.0, 1.52);
if (!h.questCleared || h.dvTotal < 5.0 || h.dvTotal > 6.0 || Math.abs(h.transferDays - 259) > 4) throw new Error('Hohmann mismatch: ' + JSON.stringify(h));
const d = C.solveDoppler(0.384615);
if (!d.questCleared || Math.abs(d.z - 0.5) > 0.01) throw new Error('Doppler mismatch: ' + JSON.stringify(d));
const bhCap = C.solveBlackHole(10, 2.2), bhSkim = C.solveBlackHole(10, 2.85);
if (!bhCap.captured || bhSkim.captured || !bhSkim.questCleared || Math.abs(bhCap.rsKm - 29.53) > 0.1) throw new Error('BH mismatch');
const rel = C.solveRelativity(0.96, 4.24);
if (!rel.questCleared || rel.shipYears >= 1.5 || Math.abs(rel.gamma - 3.5714) > 0.01) throw new Error('Relativity mismatch');
const star = C.solveStarHR(1.0, 0.86);
if (!star.questCleared || star.radiusSolar <= 25 || star.tempK >= 4200) throw new Error('HR star mismatch');
const exo = C.solveExoplanet(1.0, 1.0, 1.0, 5778);
if (!exo.questCleared || Math.abs(exo.depthPpm - 84.0) > 2.0 || !exo.inHZ) throw new Error('Exoplanet mismatch: ' + JSON.stringify(exo));
const b1 = C.buildBattle(314159), b2 = C.buildBattle(314159);
if (b1.length !== 6 || JSON.stringify(b1) !== JSON.stringify(b2)) throw new Error('Battle determinism mismatch');
console.log('WING8_ASTRO_NODE_VERIFIED');
"""
    r = subprocess.run(["node", "-e", code, str(AO / "astro-core.js")], capture_output=True, text=True, check=False)
    assert r.returncode == 0 and "WING8_ASTRO_NODE_VERIFIED" in r.stdout, f"Node test failed: {r.stderr} {r.stdout}"


def test_wing8_astro_ivory_pdfs_and_anki_csv() -> None:
    fg = DL / "PRISM_Astrophysics_Relativity_Field_Guide_2026.pdf"
    fc = DL / "PRISM_Astrophysics_18_Study_Flashcards_Duplex.pdf"
    old_fc = DL / "PRISM_Astrophysics_18_Boss_Flashcards_Duplex.pdf"
    csv_p = DL / "PRISM_Astrophysics_Anki_Deck_36_Cards.csv"
    assert not old_fc.exists(), "Old Boss_Flashcards PDF must be removed"
    assert fg.is_file() and fg.read_bytes().startswith(b"%PDF-") and fg.stat().st_size > 100_000
    assert fc.is_file() and fc.read_bytes().startswith(b"%PDF-") and fc.stat().st_size > 20_000
    with csv_p.open("r", encoding="utf-8") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"] and len(rows) == 37
