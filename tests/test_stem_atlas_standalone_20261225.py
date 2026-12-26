import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_stem_atlas_standalone_files_and_rule72():
    idx = ROOT / "stem-trilogy" / "atlas" / "index.html"
    txt = idx.read_text("utf-8")
    assert "painted_atlas_orrery_workbench_hero.webp" in txt
    assert (ROOT / "stem-trilogy" / "atlas" / "atlas.js").exists()
    assert (ROOT / "stem-trilogy" / "atlas" / "styles.css").exists()
    r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(idx)], capture_output=True, text=True)
    assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
