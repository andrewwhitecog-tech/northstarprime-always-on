import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_bio_observatory_standalone_and_rule72():
    idx = ROOT / "bio-observatory" / "index.html"
    css = ROOT / "bio-observatory" / "styles.css"
    core = ROOT / "bio-observatory" / "bio-core.js"
    lab = ROOT / "bio-observatory" / "bio-lab.js"
    txt = idx.read_text("utf-8")
    assert "PRISM_Bio_18_Study_Flashcards_Duplex.pdf" in txt
    assert "Boss_Flashcards" not in txt
    assert (ROOT / "bio-observatory" / "downloads" / "PRISM_Bio_18_Study_Flashcards_Duplex.pdf").exists()
    assert (ROOT / "static" / "stem-battle.js").exists()
    assert (ROOT / "static" / "stem-passport.js").exists()
    for live_wing in ["/cs-observatory/", "/science-observatory/", "/math-playground/", "/stem-trilogy/"]:
        assert f'href="{live_wing}"' in txt
    combined = css.read_text("utf-8") + core.read_text("utf-8") + lab.read_text("utf-8")
    for banned in ["#00E5FF", "#FF2A85", "#10F5A8", "#A855F7", "#030a0c", "JetBrains Mono"]:
        assert banned not in combined, f"Found banned neon/mono token: {banned}"
    tmp = ROOT / "bio-observatory" / "_r72_check.tmp"
    tmp.write_text(txt + "<style>" + css.read_text("utf-8") + "</style>", encoding="utf-8")
    try:
        r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(tmp)], capture_output=True, text=True)
        assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
    finally:
        tmp.unlink(missing_ok=True)
