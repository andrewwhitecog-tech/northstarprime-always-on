"""Regression tests for 2026-12-08 NSP Site Audit Wave 5 (overflows, broken modal imgs, landmarks, mobile rails, SEO meta, QA/dupe exclusion)."""
from __future__ import annotations

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
GIF_1X1 = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"


def test_wave5_empty_modal_and_reader_imgs_fixed():
    targets = [
        ("geometry-dash/index.html", f'<img id="lbImg" src="{GIF_1X1}" alt="">', '<img id="lbImg" src=""'),
        ("merch/wave2-drop/index.html", f'<img id="lbImg" src="{GIF_1X1}" alt="">', '<img id="lbImg" alt="">'),
        ("literature/the-obituary-engine/index.html", f'<img src="{GIF_1X1}" alt="Enlarged concept artwork">', '<img alt="Enlarged concept artwork">'),
        ("comics/reader/index.html", f'<img id="mainPageImg" class="comic-page-img" src="{GIF_1X1}"', '<img id="mainPageImg" class="comic-page-img" alt='),
        ("comics/reader/index.html", f'<img id="secondPageImg" class="comic-page-img" src="{GIF_1X1}"', '<img id="secondPageImg" class="comic-page-img" alt='),
        ("stickerforge/packs/cosmic-cabinet-20261008/index.html", f'<img id="preview-image" src="{GIF_1X1}" alt="">', '<img id="preview-image" alt="">'),
    ]
    for rel, must_have, must_not in targets:
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert must_have in txt, f"Expected fixed img in {rel}"
        assert must_not not in txt, f"Found unfixed empty img in {rel}"


def test_wave5_overflow_fixes_and_geometry_dash_home_link():
    cl = (ROOT / "cinema-lab" / "index.html").read_text(encoding="utf-8")
    assert '<main id="main">' in cl and "</main>" in cl
    assert "overflow-wrap: anywhere" in cl

    gd = (ROOT / "geometry-dash" / "index.html").read_text(encoding="utf-8")
    assert "minmax(min(320px, 100%), 1fr)" in gd
    assert "minmax(min(280px, 100%), 1fr)" in gd
    assert 'href="../404.html"' not in gd

    rs = (ROOT / "radio-sky" / "index.html").read_text(encoding="utf-8")
    assert "minmax(min(300px, 100%), 1fr)" in rs

    sw = (ROOT / "sacred-worlds" / "index.html").read_text(encoding="utf-8")
    assert "minmax(min(290px, 100%), 1fr)" in sw
    assert "minmax(min(260px, 100%), 1fr)" in sw


def test_wave5_landmarks_present_across_top_level_routes():
    for rel in (
        "404.html",
        "channels/index.html",
        "cinema-lab/index.html",
        "coloring-studio/index.html",
        "founders/index.html",
        "gatekeeper/index.html",
        "harbor/index.html",
        "lost/index.html",
        "mature/index.html",
        "meta/index.html",
        "pnw-lost-tables-2020/index.html",
        "raven-and-rose-1883/index.html",
        "research/index.html",
        "shattered-mirror/index.html",
        "xmr/index.html",
    ):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert re.search(r"<main\b", txt, re.I), f"Missing <main> in {rel}"
        assert re.search(r"<nav\b", txt, re.I), f"Missing <nav> in {rel}"
        assert re.search(r"<footer\b", txt, re.I), f"Missing <footer> in {rel}"


def test_wave5_mobile_nav_rails_present():
    for rel in (
        "channels/index.html",
        "contact/index.html",
        "dharma/index.html",
        "fictional-brands/index.html",
        "gatekeeper/index.html",
        "lost/index.html",
        "maison-gooch/index.html",
        "parody-drop/index.html",
        "press/index.html",
        "sacred-worlds/index.html",
        "sovereign-merch/index.html",
        "vorath-x-icp-dark-carnival/index.html",
        "vorath-x-kpop-demon-hunters/index.html",
        "vorath2028/index.html",
    ):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert 'id="nsp-wave5-mobile-nav-rail"' in txt, f"Missing mobile nav rail in {rel}"


def test_wave5_meta_descriptions_added_across_subpages():
    for rel in (
        "games/exotic-relic-armorer-3d/index.html",
        "games/flagship-3d-suite/index.html",
        "games/precision-armory-3d/index.html",
        "games/pro-skate-3d/index.html",
        "games/quantum-pinball-3d/index.html",
        "games/rich-yn-drift/index.html",
        "games/super-arcade-v3/index.html",
        "games/vorath-loomgate-3d/index.html",
        "games/vorath-obsidian-manor/index.html",
        "games/vorath-wargame-3d/index.html",
        "idc/season-3/index.html",
        "mature/index.html",
        "mature/games/afterglow-poker-lite/index.html",
        "mature/games/strip-signal/index.html",
        "mystery-school/astrology/index.html",
        "mystery-school/epstein-files/index.html",
        "mystery-school/reading-room/index.html",
        "mystery-school/unquiet-archive/index.html",
        "sigil-forge/tarot.html",
        "stickerforge/packs/cosmic-cabinet-20261008/index.html",
    ):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert re.search(r'<meta[^>]+name=["\']description["\']', txt, re.I), f"Missing meta description in {rel}"


def test_wave5_mature_qa_dirs_and_unreferenced_dupes_excluded_from_pages():
    bpa = (ROOT / "tools" / "build_pages_artifact.py").read_text(encoding="utf-8")
    for token in (
        '("mature", "qa")',
        '("mature", "qa_chromatic_heat")',
        '("mature", "qa_neon_swears")',
        '"static/action_captures/NorthStar_Chrono_Defender_Xbox360_Hero.jpg"',
        '"static/drops/comfy_lotus_orb_owl.png"',
        '"warband/seventh_veil/03_refraction_convergence_diorama.jpg"',
    ):
        assert token in bpa, f"Expected {token} in build_pages_artifact.py"
