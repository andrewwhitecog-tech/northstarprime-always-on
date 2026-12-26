import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_stem_solver_standalone_and_rule72():
    idx = ROOT / "stem-trilogy" / "solver" / "index.html"
    css = ROOT / "stem-trilogy" / "solver" / "styles.css"
    txt = idx.read_text("utf-8")
    assert (ROOT / "stem-trilogy" / "solver" / "solver.js").exists()
    assert "/static/vorath_kit/" not in txt
    for unmerged in ["/stem-trilogy/atlas/", "/stem-trilogy/worksheets/", "/math-playground/"]:
        assert f'href="{unmerged}"' not in txt
    tmp = ROOT / "stem-trilogy" / "solver" / "_r72_check.tmp"
    tmp.write_text(txt + "<style>" + css.read_text("utf-8") + "</style>", encoding="utf-8")
    try:
        r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(tmp)], capture_output=True, text=True)
        assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
    finally:
        tmp.unlink(missing_ok=True)
