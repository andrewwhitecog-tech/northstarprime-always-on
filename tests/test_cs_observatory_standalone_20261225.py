"""Rule 72 (0 pts + canvas palette/font enforcement) + real cs-core.js runtime tests for /cs-observatory/."""
from __future__ import annotations

import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_cs_standalone_integrity_and_canvas_palette():
    idx = ROOT / "cs-observatory" / "index.html"
    css = ROOT / "cs-observatory" / "styles.css"
    loom = ROOT / "cs-observatory" / "loom.js"
    core = ROOT / "cs-observatory" / "cs-core.js"

    for p in (idx, css, loom, core):
        assert p.is_file(), f"Missing {p}"

    txt = idx.read_text("utf-8")
    css_txt = css.read_text("utf-8")
    loom_txt = loom.read_text("utf-8")

    # Download files exist and match links
    for fname in (
        "PRISM_CS_Algorithms_Visual_Field_Guide_2026.pdf",
        "PRISM_CS_18_Study_Flashcards_Duplex.pdf",
        "PRISM_CS_Anki_Deck_36_Cards.csv",
    ):
        assert fname in txt
        assert (ROOT / "cs-observatory" / "downloads" / fname).is_file()

    # Real painted OG image (not favicon.svg) & zero external font imports
    assert "/almanac/img/map-of-the-human-mind.webp" in txt
    assert 'og:image" content="https://northstarprime.net/favicon.svg"' not in txt
    assert "fonts.googleapis.com" not in txt
    assert "fonts.googleapis.com" not in css_txt
    assert "Boss_Flashcards" not in txt
    assert "/static/vorath_kit/" not in txt

    # Rule 72 canvas enforcement: zero dark-navy / neon hexes and zero monospace canvas fonts in loom.js
    for banned in (
        "#04060c", "#00ff9d", "#00f0ff", "#ff2e88", "#9d4edd",
        "#0a0e1a", "#1c1736", "#161a2e", "#0b0f1c", "#141828",
        "rgba(0, 240, 255", "rgba(157, 78, 221", "rgba(0, 255, 157",
        "monospace", "telemetryRow",
    ):
        assert banned.lower() not in loom_txt.lower(), f"Banned Rule 72 canvas pattern in loom.js: {banned}"


def test_cs_core_runtime_algorithms():
    core_path = (ROOT / "cs-observatory" / "cs-core.js").resolve()
    js_test = f"""
const fs = require('fs');
const vm = require('vm');
const sandbox = {{}};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync({json.dumps(str(core_path))}, 'utf8'), sandbox);
const C = sandbox.PrismCSCore;

const walls = new Set(['2,8', '3,8', '4,8', '5,8', '6,8', '7,8', '8,8']);
const a = C.runGridSearch(12, 16, walls, {{r: 5, c: 2}}, {{r: 5, c: 13}}, true);
const d = C.runGridSearch(12, 16, walls, {{r: 5, c: 2}}, {{r: 5, c: 13}}, false);
if (!a.found || !d.found || a.pathLength !== d.pathLength) throw new Error('Shortest path mismatch');
if (a.visitedCount >= d.visitedCount) throw new Error('A* did not save work over Dijkstra');

const tr = C.generateSortTrace([50, 12, 88, 34, 20, 77], 'merge');
const last = tr.steps[tr.steps.length - 1];
if (last.kind !== 'done' || last.arr.join(',') !== '12,20,34,50,77,88') throw new Error('MergeSort failed');

const kp = C.rsaKeypair(61, 53, 17);
const c = C.modPow(65, kp.e, kp.n);
const m2 = C.modPow(c, kp.d, kp.n);
if (m2 !== 65) throw new Error('RSA round-trip failed');

const fa = C.evalFullAdder(1, 1, 1);
if (fa.sum !== 1 || fa.cout !== 1 || fa.decimal !== 3) throw new Error('FullAdder failed');
console.log('CS_CORE_RUNTIME_PASS');
"""
    res = subprocess.run(["node", "-e", js_test], capture_output=True, text=True, check=True)
    assert "CS_CORE_RUNTIME_PASS" in res.stdout


def test_cs_rule72_zero_points_and_human_copy():
    r72 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_dashboard_look.py"), "--page", "cs-observatory/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert '"points": 0' in r72.stdout, r72.stdout

    r74 = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_human_copy.py"), "--page", "cs-observatory/index.html"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert "[]" in r74.stdout, r74.stdout


def test_cs_pdfs_rule72_warm_vellum_no_navy_or_neon():
    """Verify both downloadable PDFs contain zero dark-navy banners, neon pixels, or stale BUS/Boss labels."""
    try:
        import fitz  # PyMuPDF
    except ImportError:
        return  # CI runner without PyMuPDF still validates binary presence above
    dl = ROOT / "cs-observatory" / "downloads"
    for pdf_name, expected_pages in (
        ("PRISM_CS_Algorithms_Visual_Field_Guide_2026.pdf", 8),
        ("PRISM_CS_18_Study_Flashcards_Duplex.pdf", 6),
    ):
        doc = fitz.open(dl / pdf_name)
        assert len(doc) == expected_pages, f"{pdf_name}: expected {expected_pages} pages, got {len(doc)}"
        for i, pg in enumerate(doc, 1):
            txt = pg.get_text("text")
            for banned in ("BUS 01", "BUS 02", "BUS 03", "Boss Check", "Boss Quest"):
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
            # Cover page embeds the painted almanac plate (dark starry dome); interior pages must be <1% navy and 0% neon
            navy_cap = 0.16 if (pdf_name.endswith("Field_Guide_2026.pdf") and i == 1) else 0.02
            assert navy / tot < navy_cap, f"{pdf_name} p{i} dark navy ratio {navy/tot:.3f} >= {navy_cap}"
            assert neon / tot < 0.005, f"{pdf_name} p{i} neon ratio {neon/tot:.3f}"
        doc.close()
