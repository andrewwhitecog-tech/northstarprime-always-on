"""Static & asset integrity tests for Rule 69 Wave 3 Hubs + Science Observatory Offline Study Vault (2026-12-20)."""
from __future__ import annotations

import csv
import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE3_HUBS = [
    ("literature", "/literature/literature-bespoke.css"),
    ("public-domain", "/public-domain/public-domain-bespoke.css"),
    ("holidays", "/holidays/holidays-bespoke.css"),
    ("arcade", "/arcade/arcade-bespoke.css"),
    ("minecraft", "/minecraft/minecraft-bespoke.css"),
]


def test_wave3_hubs_link_distinct_bespoke_css_and_existing_kit_assets():
    kit_dir = REPO_ROOT / "static" / "vorath_kit"
    assert kit_dir.is_dir()
    for hub, css_href in WAVE3_HUBS:
        html = (REPO_ROOT / hub / "index.html").read_text(encoding="utf-8")
        css_path = REPO_ROOT / css_href.lstrip("/")
        assert css_path.is_file(), f"Missing {css_path}"
        assert css_href in html, f"/{hub}/index.html missing link to {css_href}"
        css = css_path.read_text(encoding="utf-8")
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= 3, f"{css_href} should reference >=3 painted kit plates"
        for fname in refs:
            assert (kit_dir / fname).is_file(), f"Missing kit asset: {fname}"


def test_science_observatory_offline_study_vault_wired_and_valid():
    html = (REPO_ROOT / "science-observatory" / "index.html").read_text(encoding="utf-8")
    dl_dir = REPO_ROOT / "science-observatory" / "downloads"
    expected = [
        ("PRISM_Physics_Chem_Visual_Field_Guide_2026.pdf", b"%PDF-"),
        ("PRISM_Science_18_Boss_Flashcards_Duplex.pdf", b"%PDF-"),
        ("PRISM_Science_Anki_Deck_36_Cards.csv", b"Front,Back,Tags"),
    ]
    for fname, magic in expected:
        href = f"/science-observatory/downloads/{fname}"
        assert href in html, f"science-observatory/index.html missing link to {href}"
        p = dl_dir / fname
        assert p.is_file() and p.stat().st_size > 2000, f"Invalid download file: {p}"
        head = p.read_bytes()[:32]
        assert head.startswith(magic), f"Unexpected header in {fname}: {head!r}"

    with (dl_dir / "PRISM_Science_Anki_Deck_36_Cards.csv").open("r", encoding="utf-8") as fh:
        rows = list(csv.reader(fh))
    assert len(rows) == 37, f"Expected header + 36 Anki cards, got {len(rows)}"
