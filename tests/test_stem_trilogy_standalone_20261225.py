"""Rule 72 (0 pts) + real runtime behavioral tests for /stem-trilogy/ Field Passport."""
from __future__ import annotations

import json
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
    assert "legacyMathMigrated" in p_js
    assert "bio:" in p_js and "econ:" in p_js and "stats:" in p_js
    assert "createOscillator" not in p_js

    html = html_path.read_text(encoding="utf-8")
    css = css_path.read_text(encoding="utf-8")
    assert "/static/stem-passport.js" in html
    assert "/stem-trilogy/styles.css" in html
    assert "/education/" in html
    assert "/almanac/img/grand-academy-of-minds.webp" in html
    assert "/almanac/img/vorath-hearth-observatory.webp" in html
    assert "/almanac/img/sol-luna-coniunctio-hearth.webp" in html
    assert "/almanac/img/map-of-the-human-mind.webp" in html
    assert "fonts.googleapis.com" not in html
    assert "fonts.googleapis.com" not in css
    assert "two robed scholars" in html.lower()
    assert "gold lotus-cup chalice" in html.lower()
    assert "glass head crowned with a rainbow lotus" in html.lower()
    # Zero banned Rule 72/74 chip/pill/catalog regressions
    for banned in ("Boss Quest", "q-pill", "ed-badge", "p-stat", "Explore Wing", "Grand STEM Trilogy Polymath", "Tri-Observatory Rotunda"):
        assert banned not in html, f"Found banned string in HTML: {banned}"
        assert banned not in css, f"Found banned string in CSS: {banned}"


def test_legacy_math_stamp_can_be_unstamped_durably():
    """Real JS execution test verifying Claude's PR #810 Blocker #1 is permanently fixed."""
    passport = (REPO_ROOT / "static" / "stem-passport.js").resolve()
    js_test = f"""
const fs = require('fs');
const vm = require('vm');
const store = {{ 'nsp_prism_math_mastery_v1': JSON.stringify({{ calculus: true, linear: true }}) }};
const sandbox = {{
  localStorage: {{
    getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
    setItem: (k, v) => {{ store[k] = String(v); }},
    removeItem: (k) => {{ delete store[k]; }},
  }},
}};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(fs.readFileSync({json.dumps(str(passport))}, 'utf8'), sandbox);
const P = sandbox.NspStemPassport;

// 1. First load migrates legacy math stamps once
const s1 = P.summary();
if (s1.counts.math !== 2) throw new Error('Expected 2 migrated math stamps, got ' + s1.counts.math);

// 2. Un-stamp calculus — must stay unstamped on subsequent load() and summary()!
const added = P.toggleCleared('math', 'calculus');
if (added !== false) throw new Error('Expected toggleCleared to remove calculus');
const s2 = P.summary();
if (s2.data.math.includes('calculus')) throw new Error('BUG: calculus resurrected after un-stamping!');
if (s2.counts.math !== 1 || !s2.data.math.includes('linear')) throw new Error('Expected only linear remaining');

// 3. Re-stamp and resetAll clears both keys cleanly
P.recordCleared('science', 'orbit');
P.resetAll();
const s3 = P.summary();
if (s3.counts.total !== 0) throw new Error('Expected 0 after resetAll');
console.log('JS_UNSTAMP_TEST_PASS');
"""
    res = subprocess.run(["node", "-e", js_test], capture_output=True, text=True, check=True)
    assert "JS_UNSTAMP_TEST_PASS" in res.stdout


def test_stem_trilogy_rule72_zero_points_combined():
    checker = REPO_ROOT / "tools" / "check_dashboard_look.py"
    res = subprocess.run(
        [sys.executable, str(checker), "--page", "stem-trilogy/index.html"],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    assert '"points": 0' in res.stdout, f"Expected 0 pts, got: {res.stdout}"
