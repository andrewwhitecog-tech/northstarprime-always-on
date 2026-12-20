"""Static & integrity tests for Rule 69 Wave 4 Hubs (6 hubs) + PRISM CS, Algorithms & AI Observatory (2026-12-20)."""
from __future__ import annotations

import csv
import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE4_HUBS = [
    ("comics", "/comics/comics-bespoke.css", 2),
    ("contact", "/contact/contact-bespoke.css", 2),
    ("hire", "/hire/hire-bespoke.css", 0),
    ("mystery-school", "/mystery-school/mystery-bespoke.css", 2),
    ("codex", "/codex/codex-bespoke.css", 2),
]


def test_wave4_hubs_link_distinct_bespoke_css_and_existing_kit_assets():
    kit_dir = REPO_ROOT / "static" / "vorath_kit"
    assert kit_dir.is_dir()
    for hub, css_href, min_kit in WAVE4_HUBS:
        html = (REPO_ROOT / hub / "index.html").read_text(encoding="utf-8")
        css_path = REPO_ROOT / css_href.lstrip("/")
        assert css_path.is_file(), f"Missing {css_path}"
        assert css_href in html, f"/{hub}/index.html missing link to {css_href}"
        css = css_path.read_text(encoding="utf-8")
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= min_kit, f"{css_href} should reference >={min_kit} painted kit plates"
        for fname in refs:
            assert (kit_dir / fname).is_file(), f"Missing kit asset: {fname}"


def test_cs_observatory_static_integrity_no_oscillator_and_study_vault():
    cs_dir = REPO_ROOT / "cs-observatory"
    for fname in ("index.html", "styles.css", "cs-core.js", "loom.js"):
        assert (cs_dir / fname).is_file(), f"Missing cs-observatory/{fname}"
    js_all = (cs_dir / "cs-core.js").read_text(encoding="utf-8") + "\n" + (cs_dir / "loom.js").read_text(encoding="utf-8")
    assert "createOscillator" not in js_all, "Forbidden createOscillator click blip found in cs-observatory JS"
    html = (cs_dir / "index.html").read_text(encoding="utf-8")
    dl_dir = cs_dir / "downloads"
    for fname, magic in (
        ("PRISM_CS_Algorithms_Visual_Field_Guide_2026.pdf", b"%PDF-"),
        ("PRISM_CS_18_Boss_Flashcards_Duplex.pdf", b"%PDF-"),
        ("PRISM_CS_Anki_Deck_36_Cards.csv", b"Front,Back,Tags"),
    ):
        assert f"/cs-observatory/downloads/{fname}" in html
        p = dl_dir / fname
        assert p.is_file() and p.stat().st_size > 2000
        assert p.read_bytes()[:32].startswith(magic)

    with (dl_dir / "PRISM_CS_Anki_Deck_36_Cards.csv").open("r", encoding="utf-8") as fh:
        rows = list(csv.reader(fh))
    assert len(rows) == 37, f"Expected header + 36 Anki cards, got {len(rows)}"


def test_cs_core_quicksort_sorted_worst_case_regression():
    import subprocess

    script = (
        "const C = require('./cs-observatory/cs-core.js');"
        "const sorted24 = Array.from({length: 24}, (_, i) => i + 1);"
        "const qs = C.generateSortTrace(sorted24, 'quick');"
        "const ms = C.generateSortTrace(sorted24, 'merge');"
        "if (qs.comparisons !== 276) throw new Error('Expected 276, got ' + qs.comparisons);"
        "if (ms.comparisons >= 100) throw new Error('Expected MergeSort < 100, got ' + ms.comparisons);"
        "console.log('SORTED_WORST_CASE_OK', qs.comparisons, ms.comparisons);"
    )
    res = subprocess.run(["node", "-e", script], cwd=str(REPO_ROOT), capture_output=True, text=True, check=True)
    assert "SORTED_WORST_CASE_OK 276" in res.stdout
