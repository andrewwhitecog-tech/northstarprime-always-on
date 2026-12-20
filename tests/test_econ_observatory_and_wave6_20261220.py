import csv
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_econ_observatory_assets_and_downloads_exist():
    ec = ROOT / "econ-observatory"
    for name in ["index.html", "styles.css", "econ-core.js", "econ-lab.js"]:
        assert (ec / name).is_file(), f"Missing {name}"

    dl = ec / "downloads"
    guide = dl / "PRISM_Econ_Finance_Visual_Field_Guide_2026.pdf"
    cards = dl / "PRISM_Econ_18_Boss_Flashcards_Duplex.pdf"
    anki = dl / "PRISM_Econ_Anki_Deck_36_Cards.csv"
    assert guide.is_file() and guide.stat().st_size > 15_000
    assert cards.is_file() and cards.stat().st_size > 8_000
    assert anki.is_file() and anki.stat().st_size > 4_000

    with anki.open("r", encoding="utf-8", newline="") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"]
    assert len(rows) == 37


def test_econ_js_syntax_and_zero_oscillator():
    for rel in [
        "econ-observatory/econ-core.js",
        "econ-observatory/econ-lab.js",
        "static/stem-battle.js",
        "static/stem-passport.js",
    ]:
        p = ROOT / rel
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt
        proc = subprocess.run(["node", "--check", str(p)], capture_output=True, text=True)
        assert proc.returncode == 0, f"node --check failed on {rel}: {proc.stderr}"


def test_five_wing_hub_and_48_question_battles():
    hub = (ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    passport = (ROOT / "static" / "stem-passport.js").read_text(encoding="utf-8")
    econ_html = (ROOT / "econ-observatory" / "index.html").read_text(encoding="utf-8")
    assert "/econ-observatory/" in hub
    assert "cntEcon" in hub and "listEcon" in hub and ("34" in hub or "40" in hub)
    assert 'data-battle-domain="econ"' in econ_html
    assert "EDUCATIONAL SIMULATION ONLY" in econ_html
    for qid in ["nash", "market", "compound", "inflation", "kelly", "bubble"]:
        assert f'"{qid}"' in passport


def test_wave6_rule69_six_hubs_upgraded():
    for rel, marker in [
        ("education/index.html", "rule69-wave6-education"),
        ("community/index.html", "rule69-wave6-community"),
        ("forge/index.html", "rule69-wave6-forge"),
        ("press/index.html", "rule69-wave6-press"),
        ("portfolio/index.html", "rule69-wave6-portfolio"),
        ("money-atlas/index.html", "rule69-wave6-money-atlas"),
    ]:
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert marker in html, f"Missing {marker} in {rel}"
        assert "vorath_kit" in html, f"Missing vorath_kit art in {rel}"
