"""Regression tests for Claude 20261209T0133Z + 20261209T0514Z Findings A, B, and C truth fixes."""
from __future__ import annotations

import json
import pathlib
import fitz

ROOT = pathlib.Path(__file__).resolve().parents[1]
AI_LINE = "Artwork, including the lettering, was generated with AI image tools from NorthStar Prime's jokes and prompts; selected and print-prepped by NorthStar Prime."


def test_finding_b_acid_voxel_zero_rule29_and_clean_free_sample_pdf() -> None:
    av_html = (ROOT / "acid-voxel-halloween" / "index.html").read_text(encoding="utf-8")
    assert "(Rule 29)" not in av_html and "Rule 29" not in av_html
    assert "kiss-cut" not in av_html.lower()
    assert "8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)" in av_html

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

