import csv
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_stats_observatory_assets_and_downloads_exist():
    st = ROOT / "stats-observatory"
    for name in [
        "index.html",
        "styles.css",
        "stats-core.js",
        "stats-lab.js",
        "assets/painted_stats_atelier_hero.webp",
        "assets/painted_stats_atelier_mobile.webp",
    ]:
        assert (st / name).is_file(), f"Missing {name}"

    dl = st / "downloads"
    guide = dl / "PRISM_Stats_DataSci_Visual_Field_Guide_2026.pdf"
    cards = dl / "PRISM_Stats_18_Boss_Flashcards_Duplex.pdf"
    anki = dl / "PRISM_Stats_Anki_Deck_36_Cards.csv"
    assert guide.is_file() and guide.stat().st_size > 15_000
    assert cards.is_file() and cards.stat().st_size > 8_000
    assert anki.is_file() and anki.stat().st_size > 4_000

    with anki.open("r", encoding="utf-8", newline="") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"]
    assert len(rows) == 37


def test_stats_js_syntax_and_zero_oscillator():
    for rel in [
        "stats-observatory/stats-core.js",
        "stats-observatory/stats-lab.js",
        "static/stem-battle.js",
        "static/stem-passport.js",
    ]:
        p = ROOT / rel
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt
        proc = subprocess.run(["node", "--check", str(p)], capture_output=True, text=True)
        assert proc.returncode == 0, f"node --check failed on {rel}: {proc.stderr}"


def test_six_wing_hub_and_60_question_battles():
    hub = (ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    passport = (ROOT / "static" / "stem-passport.js").read_text(encoding="utf-8")
    st_html = (ROOT / "stats-observatory" / "index.html").read_text(encoding="utf-8")
    assert "/stats-observatory/" in hub
    assert "cntStats" in hub and "listStats" in hub and "40" in hub
    assert 'data-battle-domain="stats"' in st_html
    for qid in ["phack", "abpower", "simpson", "bootstrap", "confound", "bayes"]:
        assert f'"{qid}"' in passport


def test_stats_observatory_rule72_no_neon_mono_and_no_404_math_links():
    for rel in ["stats-observatory/index.html", "stats-observatory/styles.css", "stats-observatory/stats-lab.js"]:
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "JetBrains Mono" not in txt, f"Monospace leak in {rel}"
        assert "#00E5FF" not in txt and "#00e5ff" not in txt, f"Neon cyan leak in {rel}"
        assert "#10F5A8" not in txt and "#10f5a8" not in txt, f"Neon green leak in {rel}"
        assert "/math-playground/" not in txt, f"404 /math-playground/ link in {rel}"
    for rel in ["stem-trilogy/index.html", "education/index.html", "static/stem-passport.js"]:
        assert "/math-playground/" not in (ROOT / rel).read_text(encoding="utf-8"), f"404 /math-playground/ link in {rel}"
