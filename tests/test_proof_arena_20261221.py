"""Regression & formal verification tests for PRISM Proof & Derivation Arena (/proof-arena/)."""
from __future__ import annotations

import csv
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PA = ROOT / "proof-arena"
DL = PA / "downloads"
ASSETS = PA / "assets"


def test_proof_arena_files_assets_and_safe_dom() -> None:
    for fn in ("index.html", "styles.css", "proof-core.js", "proof-ui.js"):
        p = PA / fn
        assert p.is_file(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert "innerHTML" not in txt
        assert "createOscillator" not in txt
    html = (PA / "index.html").read_text(encoding="utf-8")
    assert 'href="/"' in html and "NSP Home" in html
    assert "Zero Tracking" not in html and "Zero Trackers" not in html
    css = (PA / "styles.css").read_text(encoding="utf-8")
    assert "@media (forced-colors: none)" in css
    assert "monospace" not in css.lower(), "Rule 72: no monospace UI fonts"
    assert "text-transform: uppercase" not in css.lower(), "Rule 72: no uppercase micro-labels"
    assert 'type="range"' not in html
    for wp in ("porcelain_kintsugi_folio.webp",):
        assert (ASSETS / wp).is_file() and (ASSETS / wp).stat().st_size > 10_000


def test_proof_arena_js_syntax_and_verifier_logic() -> None:
    for js in ("proof-core.js", "proof-ui.js"):
        r = subprocess.run(["node", "--check", str(PA / js)], capture_output=True, text=True, check=False)
        assert r.returncode == 0, f"Syntax error in {js}: {r.stderr}"

    code = r"""
const C = require(process.argv[1]);
if (C.PROOFS.length !== 8 || C.FLAWS.length !== 4) throw new Error('Counts mismatch');
for (const pf of C.PROOFS) {
  const initIds = pf.initialOrder.map(i => pf.steps[i].sid);
  const bad = C.verifyProof(pf.id, initIds, pf.steps.map(() => ''));
  if (bad.valid) throw new Error('Initial scrambled order should NOT pass: ' + pf.id);
  const ok = C.verifyProof(pf.id, pf.steps.map(s => s.sid), pf.steps.map(s => s.rule));
  if (!ok.valid) throw new Error('Canonical proof failed: ' + pf.id);
}
for (const fl of C.FLAWS) {
  if (!C.checkFlaw(fl.id, fl.badLine).caught) throw new Error('Flaw check failed: ' + fl.id);
  if (C.checkFlaw(fl.id, (fl.badLine + 1) % fl.lines.length).caught) throw new Error('False positive flaw: ' + fl.id);
}
const s1 = C.buildSprint(202621), s2 = C.buildSprint(202621);
if (s1.length !== 6 || JSON.stringify(s1) !== JSON.stringify(s2)) throw new Error('Sprint determinism failed');
console.log('PROOF_ARENA_NODE_VERIFIED');
"""
    r = subprocess.run(["node", "-e", code, str(PA / "proof-core.js")], capture_output=True, text=True, check=False)
    assert r.returncode == 0 and "PROOF_ARENA_NODE_VERIFIED" in r.stdout, f"Node test failed: {r.stderr} {r.stdout}"


def test_proof_arena_ivory_pdfs_and_anki_csv() -> None:
    fg = DL / "PRISM_Proof_Derivation_Codex_Field_Guide_2026.pdf"
    fc = DL / "PRISM_Proof_Arena_18_Study_Flashcards_Duplex.pdf"
    old_fc = DL / "PRISM_Proof_Arena_18_Boss_Flashcards_Duplex.pdf"
    csv_p = DL / "PRISM_Proof_Arena_Anki_Deck_36_Cards.csv"
    assert not old_fc.exists(), "Old Boss_Flashcards PDF must be removed"
    assert fg.is_file() and fg.read_bytes().startswith(b"%PDF-") and fg.stat().st_size > 80_000
    assert fc.is_file() and fc.read_bytes().startswith(b"%PDF-") and fc.stat().st_size > 20_000
    with csv_p.open("r", encoding="utf-8") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"] and len(rows) == 37
