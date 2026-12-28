"""Rule 72 (0 pts + canvas/PDF pixel enforcement) + real science-core.js runtime tests for /science-observatory/."""
from __future__ import annotations

import json
import pathlib
import re
import subprocess
import sys
import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_science_standalone_integrity_and_canvas_palette():
    idx = ROOT / "science-observatory" / "index.html"
    css = ROOT / "science-observatory" / "styles.css"
    obs = ROOT / "science-observatory" / "observatory.js"
    core = ROOT / "science-observatory" / "science-core.js"

    for p in (idx, css, obs, core):
        assert p.is_file(), f"Missing {p}"

    txt = idx.read_text("utf-8")
    css_txt = css.read_text("utf-8")
    obs_txt = obs.read_text("utf-8")

    for fname in (
        "PRISM_Physics_Chem_Visual_Field_Guide_2026.pdf",
        "PRISM_Science_18_Study_Flashcards_Duplex.pdf",
        "PRISM_Science_Anki_Deck_36_Cards.csv",
    ):
        assert fname in txt
        assert (ROOT / "science-observatory" / "downloads" / fname).is_file()

    assert "/almanac/img/sol-luna-coniunctio-hearth.webp" in txt
    assert 'og:image" content="https://northstarprime.net/favicon.svg"' not in txt
    assert "fonts.googleapis.com" not in txt
    assert "fonts.googleapis.com" not in css_txt
    assert "Boss_Flashcards" not in txt
    assert "/static/vorath_kit/" not in txt

    for banned in ("bossQuest", "boss-quest", "telemetryLedger", "Specimen Apparatus", "Recessed Chamber", "EXP 01"):
        assert banned not in txt, f"Found banned Rule 72/73 string in HTML: {banned}"
        assert banned not in css_txt, f"Found banned Rule 72/73 string in CSS: {banned}"

    for banned in (
        "#04040a", "#00ff9d", "#00f0ff", "#ff2e88", "#9d4edd", "#ff3355",
        "rgba(0, 240, 255", "rgba(0, 255, 157", "rgba(157, 78, 221",
        "monospace", "bossQuest", "telemetryLedger",
    ):
        assert banned.lower() not in obs_txt.lower(), f"Banned Rule 72 canvas pattern in observatory.js: {banned}"
    assert not re.search(r"\bEXP\s*0?\d", obs_txt), "Banned EXP tag prefix found in observatory.js"


def test_science_core_runtime_solvers():
    core_path = (ROOT / "science-observatory" / "science-core.js").resolve()
    js_test = f"""
const fs = require('fs');
const vm = require('vm');
const sandbox = {{}};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync({json.dumps(str(core_path))}, 'utf8'), sandbox);
const S = sandbox.PrismScienceCore;

const tir = S.snellRefract(50, 1.52, 1.0);
if (!tir.totalInternalReflection) throw new Error('Expected TIR at 50 deg glass->air');

const gas = S.idealGasMetrics(1.0, 300, 22.4, 28.013);
if (gas.pressureAtm < 1.0 || gas.vRms < 450) throw new Error('Unexpected gas metrics: ' + JSON.stringify(gas));

const age = S.carbon14AgeYears(0.25, 5730);
if (Math.abs(age - 11460) > 5) throw new Error('Expected ~11460 yrs at 25%, got ' + age);

const orb = S.orbitalMetrics({{ x: 135, y: 0, vx: 0, vy: Math.sqrt(S.G_SIM / 135) }}, S.G_SIM);
if (orb.eccentricity > 0.02) throw new Error('Circular orbit eccentricity too high: ' + orb.eccentricity);
console.log('SCIENCE_CORE_RUNTIME_PASS');
"""
    res = subprocess.run(["node", "-e", js_test], capture_output=True, text=True, check=True)
    assert "SCIENCE_CORE_RUNTIME_PASS" in res.stdout


def test_science_rule72_zero_points_and_human_copy():
    r72 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_dashboard_look.py"), "--page", "science-observatory/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert '"points": 0' in r72.stdout, r72.stdout

    r74 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_human_copy.py"), "--page", "science-observatory/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert "[]" in r74.stdout, r74.stdout


def test_science_pdfs_rule72_warm_vellum_no_navy_or_neon():
    fitz = pytest.importorskip("fitz")
    dl = ROOT / "science-observatory" / "downloads"
    for pdf_name, expected_pages in (
        ("PRISM_Physics_Chem_Visual_Field_Guide_2026.pdf", 8),
        ("PRISM_Science_18_Study_Flashcards_Duplex.pdf", 6),
    ):
        doc = fitz.open(dl / pdf_name)
        assert len(doc) == expected_pages, f"{pdf_name}: expected {expected_pages}, got {len(doc)}"
        for i, pg in enumerate(doc, 1):
            txt = pg.get_text("text")
            for banned in ("EXP 01", "EXP 02", "Boss Check", "Boss Quest"):
                assert banned not in txt, f"{pdf_name} p{i} contains banned text: {banned}"
            pix = pg.get_pixmap(dpi=72)
            data = pix.samples
            n_pix = pix.width * pix.height
            step = max(1, n_pix // 12000)
            navy = neon = tot = 0
            for idx in range(0, len(data), pix.n * step):
                r, g, b = data[idx], data[idx + 1], data[idx + 2]
                lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
                if lum < 28 and b >= r:
                    navy += 1
                if r < 40 and g > 220 and b > 140:
                    neon += 1
                tot += 1
            navy_cap = 0.22 if (pdf_name.endswith("Field_Guide_2026.pdf") and i == 1) else 0.02
            assert navy / tot < navy_cap, f"{pdf_name} p{i} dark navy ratio {navy/tot:.3f} >= {navy_cap}"
            assert neon / tot < 0.005, f"{pdf_name} p{i} neon ratio {neon/tot:.3f}"
        doc.close()
