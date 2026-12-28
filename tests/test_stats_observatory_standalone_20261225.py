import pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_stats_observatory_standalone_files_and_rule72():
    idx = ROOT / "stats-observatory" / "index.html"
    txt = idx.read_text("utf-8")
    assert "PRISM_Stats_18_Study_Flashcards_Duplex.pdf" in txt
    assert "Boss_Flashcards" not in txt
    assert (ROOT / "stats-observatory" / "downloads" / "PRISM_Stats_18_Study_Flashcards_Duplex.pdf").exists()
    assert (ROOT / "stats-observatory" / "downloads" / "PRISM_Stats_DataSci_Visual_Field_Guide_2026.pdf").exists()
    assert (ROOT / "static" / "stem-battle.js").exists()
    for unmerged in ["/bio-observatory/", "/cs-observatory/", "/econ-observatory/", "/science-observatory/", "/stem-trilogy/"]:
        assert f'href="{unmerged}"' not in txt
    r = subprocess.run(["python", str(ROOT / "tools" / "check_dashboard_look.py"), "--page", str(idx)], capture_output=True, text=True)
    assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr
