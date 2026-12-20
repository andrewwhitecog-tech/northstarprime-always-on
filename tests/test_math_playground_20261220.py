"""Static & math-engine verification for /math-playground/ PRISM Math Edutainment."""
from __future__ import annotations

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MP = ROOT / "math-playground"


def test_math_playground_files_and_metadata():
    index_html = (MP / "index.html").read_text(encoding="utf-8")
    assert 'rel="canonical" href="https://northstarprime.net/math-playground/"' in index_html
    assert 'og:image" content="https://northstarprime.net/math-playground/og-math-playground-1200x630.jpg"' in index_html
    assert "./art/hero-prism-math.webp" in index_html
    assert "./math-core.js" in index_html
    assert "./prism-lab.js" in index_html
    assert "./prism-lab.css" in index_html

    for lab in ("calculus", "linear", "fourier", "diffeq", "multivariable", "probability"):
        assert f'data-lab="{lab}"' in index_html, f"Missing tab for lab {lab}"

    assert (MP / "art" / "hero-prism-math.webp").stat().st_size > 20_000
    assert (MP / "og-math-playground-1200x630.jpg").stat().st_size > 20_000
    assert (MP / "math-core.js").is_file()
    assert (MP / "prism-lab.js").is_file()
    assert (MP / "prism-lab.css").is_file()

    # Verify zero oscillator click/blip audio usage
    js_all = (MP / "math-core.js").read_text(encoding="utf-8") + (MP / "prism-lab.js").read_text(encoding="utf-8")
    assert "createOscillator" not in js_all


def test_education_and_sitemap_wire_math_playground():
    edu = (ROOT / "education" / "index.html").read_text(encoding="utf-8")
    assert 'href="/math-playground/"' in edu
    assert "/math-playground/art/hero-prism-math.webp" in edu
    assert "26 of 26 resources shown" in edu

    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/math-playground/" in sitemap


def test_math_core_node_smoke():
    script = """
    const M = require('./math-playground/math-core.js');
    const c = M.integrateCurve('cubic', -2, 2.5, 60, 'midpoint');
    if (!(c.error < 0.005)) process.exit(2);
    const l = M.analyzeMatrix2x2(2, 1, 1, 2);
    if (Math.abs(l.det - 3) > 1e-9 || l.eigenvectors.length !== 2) process.exit(3);
    const b = M.bayesBreakdown(0.01, 0.99, 0.05);
    if (!(b.posteriorPositive > 0.16 && b.posteriorPositive < 0.17)) process.exit(4);
    console.log('MATH_CORE_SMOKE_OK');
    """
    proc = subprocess.run(["node", "-e", script], cwd=str(ROOT), capture_output=True, text=True, check=True)
    assert "MATH_CORE_SMOKE_OK" in proc.stdout


if __name__ == "__main__":
    test_math_playground_files_and_metadata()
    test_education_and_sitemap_wire_math_playground()
    test_math_core_node_smoke()
    print("ALL MATH PLAYGROUND REPO TESTS PASSED.")
