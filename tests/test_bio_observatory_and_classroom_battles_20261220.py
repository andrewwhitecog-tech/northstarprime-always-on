import pathlib
import csv
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_bio_observatory_assets_and_downloads_exist():
    bio = ROOT / "bio-observatory"
    assert (bio / "index.html").is_file()
    assert (bio / "styles.css").is_file()
    assert (bio / "bio-core.js").is_file()
    assert (bio / "bio-lab.js").is_file()

    dl = bio / "downloads"
    guide = dl / "PRISM_Bio_Neuro_Visual_Field_Guide_2026.pdf"
    cards = dl / "PRISM_Bio_18_Boss_Flashcards_Duplex.pdf"
    anki = dl / "PRISM_Bio_Anki_Deck_36_Cards.csv"

    assert guide.is_file() and guide.stat().st_size > 25_000
    assert cards.is_file() and cards.stat().st_size > 8_000
    assert anki.is_file() and anki.stat().st_size > 4_000

    with anki.open("r", encoding="utf-8", newline="") as f:
        rows = list(csv.reader(f))
    assert rows[0] == ["Front", "Back", "Tags"]
    assert len(rows) == 37  # header + 36 cards


def test_bio_core_and_stem_battle_js_syntax_and_zero_oscillator():
    js_files = [
        ROOT / "bio-observatory" / "bio-core.js",
        ROOT / "bio-observatory" / "bio-lab.js",
        ROOT / "static" / "stem-battle.js",
        ROOT / "static" / "stem-passport.js",
    ]
    for p in js_files:
        txt = p.read_text(encoding="utf-8")
        assert "createOscillator" not in txt, f"Disallowed audio primitive in {p.name}"
        proc = subprocess.run(["node", "--check", str(p)], capture_output=True, text=True)
        assert proc.returncode == 0, f"node --check failed for {p.name}: {proc.stderr}"


def test_classroom_battle_wired_across_all_three_observatories():
    for rel, dom in [
        ("science-observatory/index.html", "science"),
        ("cs-observatory/index.html", "cs"),
        ("bio-observatory/index.html", "bio"),
    ]:
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert f'data-battle-domain="{dom}"' in html, f"Missing battle mount in {rel}"
        assert '/static/stem-battle.js' in html, f"Missing stem-battle.js script in {rel}"
        assert '/static/stem-passport.js' in html, f"Missing stem-passport.js script in {rel}"


def test_stem_trilogy_hub_upgraded_to_four_wings_28_quests():
    html = (ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    passport = (ROOT / "static" / "stem-passport.js").read_text(encoding="utf-8")
    assert "/bio-observatory/" in html
    assert "cntBio" in html
    assert "listBio" in html
    assert any(n in html for n in ("28", "34", "40"))
    assert "PRISM_Bio_Neuro_Visual_Field_Guide_2026.pdf" in html
    for bio_id in ["dna", "hwe", "neuron", "enzyme", "crispr", "ecosystem"]:
        assert f'"{bio_id}"' in passport
