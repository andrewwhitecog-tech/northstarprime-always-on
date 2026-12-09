"""Regression tests for Claude 20261209T0133Z + 20261209T0514Z Findings A, B, and C truth fixes."""
from __future__ import annotations

import json
import pathlib
import fitz

ROOT = pathlib.Path(__file__).resolve().parents[1]
AI_LINE = "Artwork, including the lettering, was generated with AI image tools from NorthStar Prime's jokes and prompts; selected and print-prepped by NorthStar Prime."


def test_finding_a_holiday_box_covers_truthful_across_store_holidays_music() -> None:
    for rel in ("store/index.html", "holidays/index.html", "music/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "both 3000px covers" not in txt.lower(), f"Stale false 'both 3000px covers' in {rel}"
        assert "3000px Solstice" in txt and "1024px Yuletide" in txt, f"Missing exact cover dims in {rel}"


def test_finding_b_acid_voxel_zero_rule29_and_clean_free_sample_pdf() -> None:
    av_html = (ROOT / "acid-voxel-halloween" / "index.html").read_text(encoding="utf-8")
    assert "(Rule 29)" not in av_html and "Rule 29" not in av_html
    assert "kiss-cut" not in av_html.lower()
    assert "8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)" in av_html

    hol_html = (ROOT / "holidays" / "index.html").read_text(encoding="utf-8")
    assert "6-up die-cut sticker sheet" not in hol_html
    assert "6-up print-and-cut sticker sheet" in hol_html

    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert "8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)" in store_html

    oracle_html = (ROOT / "oracle" / "index.html").read_text(encoding="utf-8")
    assert "8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)" in oracle_html

    sample_pdf = ROOT / "acid-voxel-halloween" / "downloads" / "NorthStar_Acid_Voxel_Halloween_Free_Sticker_Sheet.pdf"
    assert sample_pdf.is_file() and sample_pdf.stat().st_size > 100_000
    doc = fitz.open(str(sample_pdf))
    assert len(doc) == 2
    full_txt = "\n".join(pg.get_text("text") for pg in doc)
    doc.close()
    low = full_txt.lower()
    for bad in (
        "rule 29", "kiss-cut", "die-cut", "5 x 7", "5x7", "companion zip",
        "transparent die-cut png", "cricut", "silhouette",
        "each with a crisp white cut contour", "cut along outer white contour", " in in ",
    ):
        assert bad not in low, f"Forbidden string {bad!r} still in free sample PDF"
    assert "3.1 x 4.3 in (5:7 proportion)" in full_txt
    assert "most with a white cut contour" in full_txt
    assert "trim as a square" in full_txt
    assert "Cut around each design" in full_txt
    assert "AI image tools" in full_txt


def test_finding_c_comedy_sticker_vault_and_store_itemlist_truthful_no_lettered() -> None:
    cv_html = (ROOT / "stickerforge" / "comedy-vault" / "index.html").read_text(encoding="utf-8")
    assert "lettered" not in cv_html.lower()
    assert AI_LINE in cv_html
    ld_start = cv_html.index('<script type="application/ld+json">') + len('<script type="application/ld+json">')
    ld_end = cv_html.index("</script>", ld_start)
    ld = json.loads(cv_html[ld_start:ld_end])
    assert AI_LINE in ld["description"]

    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert "directed, lettered" not in store_html.lower()
    # All 5 visible Comedy cards (Mega Bundle + Vols 1-4) + 5 JSON-LD items = 10 occurrences!
    assert store_html.count(AI_LINE) == 10, f"Expected 10x AI_LINE in store/index.html, got {store_html.count(AI_LINE)}"

    # Validate merged ItemList JSON-LD integrity (numberOfItems == len, sequential positions, ifqgib & xemmuq intact)
    itemlist_line = next(ln for ln in store_html.splitlines() if '"@type":"ItemList"' in ln)
    il = json.loads(itemlist_line[len('<script type="application/ld+json">') : -len("</script>")])
    elems = il["itemListElement"]
    assert il["numberOfItems"] == len(elems)
    assert [e["position"] for e in elems] == list(range(1, len(elems) + 1))
    blobs = [json.dumps(e) for e in elems]
    assert any("ifqgib" in b for b in blobs) and any("xemmuq" in b or "solstice" in b.lower() for b in blobs)
