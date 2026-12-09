"""Regression tests for 2026-12-07 NSP live site audit Wave 2 (visual/mobile polish, dedupes, performance)."""
from __future__ import annotations

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_store_dedupes_and_distinct_comedy_cover_and_78_plus():
    st = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert re.search(r"\b(?:7[89]|8\d|9\d)\+\s+NorthStar Prime\b", st), "Expected >=78+ NorthStar Prime catalog count"
    assert "65+ NorthStar Prime" not in st
    assert "all4_volumes_gallery_cover.webp" in st
    assert (ROOT / "stickerforge" / "comedy-vault" / "assets" / "all4_volumes_gallery_cover.webp").is_file()
    assert "store-cta-grid" in st
    # Deduplicated acid-voxel-halloween-45-pack: exactly 1 card anchor (plus JSON-LD)
    card_hits = re.findall(r'<a class="card"[^>]+acid-voxel-halloween-45-pack', st)
    assert len(card_hits) == 1, f"Expected 1 card for acid-voxel-halloween-45-pack, got {len(card_hits)}"


def test_homepage_lazy_loading_and_merch_link_and_favicon_optimized():
    hm = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'href="/merch/"' in hm
    # Only the 2 above-the-fold images should omit loading="lazy"
    eager_srcs = []
    for tag in re.findall(r"<img[^>]+>", hm, re.I):
        if 'loading="lazy"' not in tag and "loading='lazy'" not in tag:
            m = re.search(r'src=["\']([^"\']+)["\']', tag, re.I)
            if m:
                eager_srcs.append(m.group(1))
    assert len(eager_srcs) == 2, f"Expected 2 eager homepage images, got {eager_srcs}"
    fav = ROOT / "favicon.ico"
    assert fav.stat().st_size < 30_000, f"favicon.ico still bloated: {fav.stat().st_size} B"


def test_almanac_and_codex_mobile_clip_and_lightbox_src_fixed():
    alm = (ROOT / "almanac" / "index.html").read_text(encoding="utf-8")
    assert "position: static;" in alm
    assert "minmax(min(310px, 100%), 1fr)" in alm
    assert 'id="lbImg" src=""' not in alm

    cdx = (ROOT / "codex" / "index.html").read_text(encoding="utf-8")
    assert 'id="lbImg" src=""' not in cdx


def test_hire_clean_b2b_override_and_holidays_cutoff_alignment():
    hr = (ROOT / "hire" / "index.html").read_text(encoding="utf-8")
    assert 'id="nsp-institutional-clean-b2b"' in hr
    assert "@media (prefers-color-scheme: dark)" in hr
    assert "body.institutional .site-footer a:not(.wordmark)" in hr
    assert "color: #1d4ed8 !important" in hr
    assert "forced-colors: active" in hr

    hol = (ROOT / "holidays" / "index.html").read_text(encoding="utf-8")
    assert "Thu Dec 10" in hol
    assert "Dec 8" in hol and "Dec 9" in hol


def test_festive_dock_moved_off_right_ctas():
    js = (ROOT / "static" / "festive" / "nsp-festive-season.js").read_text(encoding="utf-8")
    assert "left:12px;bottom:10px;right:auto" in js
