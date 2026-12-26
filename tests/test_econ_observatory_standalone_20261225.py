import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_econ_observatory_standalone_and_rule72():
    idx = ROOT / "econ-observatory" / "index.html"
    css = ROOT / "econ-observatory" / "styles.css"
    txt = idx.read_text("utf-8")
    assert "PRISM_Econ_18_Study_Flashcards_Duplex.pdf" in txt
    assert "Boss_Flashcards" not in txt
    assert (ROOT / "econ-observatory" / "downloads" / "PRISM_Econ_18_Study_Flashcards_Duplex.pdf").exists()
    assert (ROOT / "static" / "stem-battle.js").exists()
    assert (ROOT / "static" / "stem-passport.js").exists()
    for unmerged in ["/bio-observatory/", "/cs-observatory/", "/science-observatory/", "/math-playground/", "/stem-trilogy/"]:
        assert f'href="{unmerged}"' not in txt
    tmp = ROOT / "econ-observatory" / "_r72_check.tmp"
    tmp.write_text(txt + "<style>" + css.read_text("utf-8") + "</style>", encoding="utf-8")
    try:
        r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(tmp)], capture_output=True, text=True)
        assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
    finally:
        tmp.unlink(missing_ok=True)
