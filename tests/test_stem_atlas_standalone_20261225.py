import pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_stem_atlas_standalone_files_and_rule72():
    idx = ROOT / "stem-trilogy" / "atlas" / "index.html"
    js = ROOT / "stem-trilogy" / "atlas" / "atlas.js"
    txt = idx.read_text("utf-8")
    js_txt = js.read_text("utf-8")
    assert "painted_atlas_orrery_workbench_hero.webp" in txt
    assert js.exists()
    assert (ROOT / "stem-trilogy" / "atlas" / "styles.css").exists()
    # Zero broken runtime links or false science/promise claims
    assert "/stem-trilogy/posters/" not in js_txt
    assert "/stem-trilogy/real-world/" not in js_txt
    assert "PRISM_Stats_DataSci_Visual_Field_Guide_2026.pdf" not in js_txt
    assert "PRISM_Stats_DataSci_Visual_Field_Guide_2026.pdf" not in txt
    assert "Forty Live Browser Labs" not in txt
    assert "18 everyday apps" not in txt
    assert "traps 100% of laser" not in js_txt
    assert "every HTTPS bank login" not in js_txt
    assert "gL(V−EL)" in js_txt
    assert "Van 't Hoff Equation" in js_txt
    assert 'role="img"' not in txt
    # Zero duplicate /education/ links in top nav or footer
    nav_block = txt.split("<nav class=\"atelier-nav\"")[1].split("</nav>")[0]
    assert nav_block.count('href="/education/"') <= 1
    foot_block = txt.split("<footer")[1].split("</footer>")[0]
    assert foot_block.count('href="/education/"') <= 1
    r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(idx)], capture_output=True, text=True)
    assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
