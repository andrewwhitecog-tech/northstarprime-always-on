"""Regression tests for 2026-12-08 NSP Site Audit Wave 4 (a11y landmarks, broken empty imgs, mobile nav rails, artifact hygiene)."""
from __future__ import annotations

import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
GIF_1X1 = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"


def test_stickerforge_and_tcg_empty_modal_imgs_fixed():
    sf = (ROOT / "stickerforge" / "index.html").read_text(encoding="utf-8")
    assert f'<img class="detail-art" src="{GIF_1X1}" alt="">' in sf
    assert '<img class="detail-art" alt="">' not in sf

    tcg = (ROOT / "tcg" / "index.html").read_text(encoding="utf-8")
    assert f'<img id="modal-img" src="{GIF_1X1}" alt="Card Inspect">' in tcg
    assert '<img id="modal-img" src=""' not in tcg


def test_previews_mojibake_fixed_and_landmarks_present():
    pv = (ROOT / "previews" / "index.html").read_text(encoding="utf-8")
    assert "â€" not in pv
    assert "<title>Concept Previews — NorthStar Prime</title>" in pv
    assert 'name="description"' in pv
    assert "<nav " in pv and "<main " in pv and "<footer>" in pv


def test_landmarks_added_on_tcg_comics_bullion_chromatic_silver_lab_and_mystery_school_label():
    for rel in ("tcg/index.html", "comics/index.html", "chromatic/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "<nav " in txt, f"Missing <nav> in {rel}"
        assert "<footer" in txt, f"Missing <footer> in {rel}"

    bul = (ROOT / "bullion" / "index.html").read_text(encoding="utf-8")
    assert '<nav aria-label="Primary">' in bul

    sl = (ROOT / "silver-lab" / "index.html").read_text(encoding="utf-8")
    assert "<footer" in sl

    ms = (ROOT / "mystery-school" / "index.html").read_text(encoding="utf-8")
    assert 'href="#look-again" aria-label="Explore the gap between a thing and its meaning"' in ms


def test_mobile_nav_rails_present_across_wave4_routes():
    for rel in (
        "tcg/index.html", "comics/index.html", "bullion/index.html",
        "oracle/index.html", "brand/index.html", "spacecash/index.html",
        "video/index.html", "rich-yn/index.html", "mystery-school/index.html",
    ):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert 'id="nsp-wave4-mobile-nav-rail"' in txt, f"Missing mobile nav rail in {rel}"

    sf_css = (ROOT / "stickerforge" / "catalog.css").read_text(encoding="utf-8")
    assert "flex-wrap:nowrap;overflow-x:auto" in sf_css

    mc = (ROOT / "minecraft-commissions" / "index.html").read_text(encoding="utf-8")
    assert ".top .menu{display:flex;flex-wrap:nowrap;overflow-x:auto" in mc


def test_internal_repo_docs_and_freeze_manifests_excluded_from_pages_artifact():
    bpa = (ROOT / "tools" / "build_pages_artifact.py").read_text(encoding="utf-8")
    for name in (
        '"README.md"', '"DESIGN.md"', '"ROUTE_MANIFEST.md"',
        '"ARCADE_ROUTE_PROVENANCE.md"', '"SERVICES_ROUTE_PROVENANCE.md"',
        '"HOME_FREEZE_MANIFEST.json"', '"ARCADE_FREEZE_MANIFEST.json"',
    ):
        assert name in bpa, f"Expected {name} in SKIP_TOP_LEVEL"
