"""Static & math-engine verification for /math-playground/ PRISM Math Edutainment v2 (10 Labs + Speedrun)."""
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
    assert 'id="start-speedrun-btn"' in index_html
    assert 'id="speedrun-hud"' in index_html

    for lab in (
        "calculus", "linear", "fourier", "diffeq", "multivariable",
        "probability", "taylor", "neural", "graph", "quantum"
    ):
        assert f'data-lab="{lab}"' in index_html, f"Missing tab for lab {lab}"

    assert (MP / "art" / "hero-prism-math.webp").stat().st_size > 20_000
    assert (MP / "og-math-playground-1200x630.jpg").stat().st_size > 20_000
    assert (MP / "downloads" / "PRISM_Math_Visual_Field_Guide_2026.pdf").stat().st_size > 500_000
    assert (MP / "downloads" / "PRISM_Math_20_Boss_Flashcards_Duplex.pdf").stat().st_size > 10_000
    assert (MP / "downloads" / "PRISM_Math_In_Your_Pocket_Real_World_Apps.pdf").stat().st_size > 5_000
    assert (MP / "downloads" / "PRISM_Math_Anki_Deck_40_Cards.csv").stat().st_size > 5_000
    assert 'id="real-world-apps"' in index_html
    assert 'id="apps-surprise-btn"' in index_html
    assert 'id="boss-battle"' in index_html
    assert 'id="battle-share-btn"' in index_html
    assert '<meta name="nsp-analytics" content="off">' in index_html
    assert "hand-painted" not in index_html.lower()

    # Verify zero oscillator click/blip audio usage and no "(n)" duplicate choice fallback
    js_all = (MP / "math-core.js").read_text(encoding="utf-8") + (MP / "prism-lab.js").read_text(encoding="utf-8")
    assert "createOscillator" not in js_all
    assert "${correctStr} (${bump++})" not in js_all
    assert "minNorm < 0.05 ||" not in js_all


def test_education_and_sitemap_wire_math_playground():
    edu = (ROOT / "education" / "index.html").read_text(encoding="utf-8")
    assert 'href="/math-playground/"' in edu
    assert "/math-playground/art/hero-prism-math.webp" in edu
    assert "26 of 26 resources shown" in edu
    assert "10 Live Visual Labs + 60s Arcade Speedrun" in edu
    assert 'alt="Painted-style obsidian observatory' in edu

    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/math-playground/" in sitemap


def test_math_core_v2_node_smoke():
    script = """
    const M = require('./math-playground/math-core.js');
    if (!(M.integrateCurve('cubic', -2, 2.5, 60, 'midpoint').error < 0.005)) process.exit(2);
    const l = M.analyzeMatrix2x2(2, 1, 1, 2);
    if (Math.abs(l.det - 3) > 1e-9 || l.eigenvectors.length !== 2) process.exit(3);
    // Regression: perpendicular short-column diag(1, 0.04) is rank 2 with norm area 1.00
    const perp = M.analyzeMatrix2x2(1, 0, 0, 0.04);
    if (perp.rank !== 2 || Math.abs(perp.det - 0.04) > 1e-9) process.exit(9);
    const normAreaPerp = Math.abs(perp.det) / (1.0 * 0.04);
    if (!(normAreaPerp > 0.99)) process.exit(10);
    if (!(M.evalTaylor('sin', 0, 13, 2.0).error < 1e-6)) process.exit(4);
    const ds = M.generateNeuralDataset('xor', 64);
    const net = M.createNeuralNet(6, 20261220);
    let st;
    for (let i = 0; i < 350; i++) st = M.trainNeuralEpoch(net, ds, 0.45);
    if (!(st.acc >= 0.95 && st.loss < 0.15)) process.exit(5);
    const g = M.createGraphPreset('utrap', 22, 14);
    const d = M.solveGraphPath(g.grid, g.start, g.goal, 'dijkstra');
    const a = M.solveGraphPath(g.grid, g.start, g.goal, 'astar_manhattan');
    if (!(a.found && a.pathCost === d.pathCost && a.exploredCount < d.exploredCount)) process.exit(6);
    const qH = M.applyQuantumGate(M.qubitFromAngles(0, 0), 'H');
    if (Math.abs(M.qubitToBloch(qH).p0 - 0.5) > 1e-9) process.exit(7);
    if (!(M.doubleSlitIntensity(0, 1.5, 0.7, Math.PI, 6.0) < 1e-9)) process.exit(8);
    // Regression: 2,000 seeds across all topic packs & difficulties must yield 4 unique choices with zero "(n)" fallback
    const packs = ['all', 'calc', 'linai', 'statsgraph'];
    const diffs = ['ap', 'college', 'boss'];
    for (let seed = 100000; seed < 102000; seed++) {
      const deck = M.generateBattleDeck({ seed, topics: packs[seed % 4], difficulty: diffs[seed % 3], count: 5 });
      for (const q of deck.questions) {
        if (q.choices.length !== 4 || new Set(q.choices).size !== 4) {
          console.error('DUPLICATE CHOICE', seed, q.prompt, q.choices);
          process.exit(11);
        }
        const correct = q.choices[q.correctIdx];
        for (const ch of q.choices) {
          if (/\\(\\d+\\)$/.test(ch) || ch.startsWith(correct + ' (')) {
            console.error('FALLBACK SUFFIX CHOICE', seed, q.prompt, q.choices);
            process.exit(12);
          }
        }
      }
    }
    console.log('MATH_CORE_V2_SMOKE_OK');
    """
    proc = subprocess.run(["node", "-e", script], cwd=str(ROOT), capture_output=True, text=True, check=True)
    assert "MATH_CORE_V2_SMOKE_OK" in proc.stdout


if __name__ == "__main__":
    test_math_playground_files_and_metadata()
    test_education_and_sitemap_wire_math_playground()
    test_math_core_v2_node_smoke()
    print("ALL MATH PLAYGROUND V2 REPO TESTS PASSED.")
