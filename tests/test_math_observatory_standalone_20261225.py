"""Rule 72 (0 pts + canvas/PDF pixel enforcement) + real math-core.js runtime tests for /math-playground/."""
from __future__ import annotations

import json
import pathlib
import subprocess
import sys
import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_math_standalone_integrity_and_canvas_palette():
    idx = ROOT / "math-playground" / "index.html"
    css = ROOT / "math-playground" / "prism-lab.css"
    js = ROOT / "math-playground" / "prism-lab.js"
    core = ROOT / "math-playground" / "math-core.js"

    for p in (idx, css, js, core):
        assert p.is_file(), f"Missing {p}"

    txt = idx.read_text("utf-8")
    css_txt = css.read_text("utf-8")
    js_txt = js.read_text("utf-8")

    for fname in (
        "PRISM_Math_Visual_Field_Guide_2026.pdf",
        "PRISM_Math_In_Your_Pocket_Real_World_Apps.pdf",
        "PRISM_Math_20_Study_Flashcards_Duplex.pdf",
        "PRISM_Math_Anki_Deck_40_Cards.csv",
    ):
        assert fname in txt
        assert (ROOT / "math-playground" / "downloads" / fname).is_file()

    assert "fonts.googleapis.com" not in txt
    assert "fonts.googleapis.com" not in css_txt
    assert "Boss_Flashcards" not in txt
    assert "/static/vorath_kit/" not in txt
    assert "<pre" not in txt

    for banned in ("speedrun-hud", "pm-boss-hp-track", "pm-boss-bar-wrap", "pm-panel--quest", "Boss HP", "60s Arcade Speedrun"):
        assert banned not in txt, f"Banned HUD pattern in HTML: {banned}"
        assert banned not in css_txt, f"Banned HUD pattern in CSS: {banned}"

    for banned in (
        "monospace", "shadowBlur",
        "#00e5ff", "#10f5a8", "#ff2a85", "#ff3355", "#9d4edd",
        "#050508", "#0a0618", "#0b071a", "#120b2e", "#1b130f",
        "CRITICAL HIT", "SHIELD BLOCKED", "Boss HP",
    ):
        assert banned.lower() not in js_txt.lower(), f"Banned Rule 72 pattern in prism-lab.js: {banned}"
        assert banned.lower() not in css_txt.lower(), f"Banned Rule 72 pattern in prism-lab.css: {banned}"


def test_math_core_runtime_solvers():
    core_path = (ROOT / "math-playground" / "math-core.js").resolve()
    js_test = f"""
const fs = require('fs');
const vm = require('vm');
const sandbox = {{}};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync({json.dumps(str(core_path))}, 'utf8'), sandbox);
const M = sandbox.PrismMathCore;

const calc = M.integrateCurve('cubic', -2, 2, 40, 'midpoint');
if (Math.abs(calc.exact) > 1e-6 || calc.error > 0.05) throw new Error('Cubic odd integral failed: ' + JSON.stringify(calc));

const mat = M.analyzeMatrix2x2(2, 0, 0, 3);
if (Math.abs(mat.det - 6) > 1e-6 || mat.rank !== 2) throw new Error('Matrix det/rank failed');

const b = M.bayesBreakdown(0.01, 0.95, 0.05);
if (b.posteriorPositive < 0.14 || b.posteriorPositive > 0.19) throw new Error('Bayes posterior mismatch: ' + b.posteriorPositive);

const tay = M.evalTaylor('sin', 0, 7, 1.0);
if (tay.error > 0.001) throw new Error('Taylor sin error too high: ' + tay.error);

const q = M.doubleSlitIntensity(0, 1.2, 0.6, Math.PI, 6.0);
if (q > 1e-4) throw new Error('Expected destructive interference at phi=pi, got ' + q);

const deck = M.generateBattleDeck({{ seed: 202612, topics: 'all', difficulty: 'college', count: 5 }});
if (!deck || deck.questions.length !== 5) throw new Error('Quiz deck generation failed');
console.log('MATH_CORE_RUNTIME_PASS');
"""
    res = subprocess.run(["node", "-e", js_test], capture_output=True, text=True, check=True)
    assert "MATH_CORE_RUNTIME_PASS" in res.stdout


def test_math_rule72_zero_points_and_human_copy():
    r72 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_dashboard_look.py"), "--page", "math-playground/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert '"points": 0' in r72.stdout, r72.stdout

    r74 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_human_copy.py"), "--page", "math-playground/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert "[]" in r74.stdout, r74.stdout


def test_math_pdfs_rule72_warm_vellum_no_navy_or_neon():
    fitz = pytest.importorskip("fitz")
    dl = ROOT / "math-playground" / "downloads"
    for pdf_name, expected_pages in (
        ("PRISM_Math_Visual_Field_Guide_2026.pdf", 12),
        ("PRISM_Math_In_Your_Pocket_Real_World_Apps.pdf", 2),
        ("PRISM_Math_20_Study_Flashcards_Duplex.pdf", 10),
    ):
        doc = fitz.open(dl / pdf_name)
        assert len(doc) == expected_pages, f"{pdf_name}: expected {expected_pages}, got {len(doc)}"
        for i, pg in enumerate(doc, 1):
            txt = pg.get_text("text")
            for banned in ("60s BOSS SPEEDRUN", "Boss Quest", "Boss HP"):
                assert banned not in txt, f"{pdf_name} p{i} contains banned text: {banned}"
            pix = pg.get_pixmap(dpi=72)
            data = pix.samples
            step = max(1, (pix.width * pix.height) // 12000)
            navy = neon = tot = 0
            for idx in range(0, len(data), pix.n * step):
                r, g, b = data[idx], data[idx + 1], data[idx + 2]
                if r < 35 and g < 45 and b < 80:
                    navy += 1
                if (g > 200 and b > 200 and r < 90) or (r > 200 and b > 200 and g < 90):
                    neon += 1
                tot += 1
            nf, nef = navy / max(1, tot), neon / max(1, tot)
            max_navy = 0.26 if (pdf_name.endswith("Field_Guide_2026.pdf") and i == 1) else 0.03
            assert nf <= max_navy, f"{pdf_name} p{i}: navy={nf:.4f} > {max_navy}"
            assert nef <= 0.001, f"{pdf_name} p{i}: neon={nef:.4f} > 0.001"
