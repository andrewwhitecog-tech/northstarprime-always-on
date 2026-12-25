import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_math_standalone_and_rule72():
    idx = ROOT / "math-playground" / "index.html"
    css = ROOT / "math-playground" / "prism-lab.css"
    txt = idx.read_text("utf-8")
    assert "PRISM_Math_20_Study_Flashcards_Duplex.pdf" in txt
    assert "Boss_Flashcards" not in txt
    assert (ROOT / "math-playground" / "downloads" / "PRISM_Math_20_Study_Flashcards_Duplex.pdf").exists()
    assert "/static/vorath_kit/" not in txt
    tmp = ROOT / "math-playground" / "_r72_check.tmp"
    tmp.write_text(txt + "<style>" + css.read_text("utf-8") + "</style>", encoding="utf-8")
    try:
        r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(tmp)], capture_output=True, text=True)
        assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
    finally:
        tmp.unlink(missing_ok=True)
