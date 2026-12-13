"""Regression tests for 2026-12-07 NSP live site audit Wave 1 (P0 hygiene, exposure, broken links & OG assets)."""
from __future__ import annotations

import pathlib
import re
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_no_local_workstation_paths_on_bullion_and_idc_season4():
    bullion = (ROOT / "bullion" / "index.html").read_text(encoding="utf-8")
    assert r"C:\Users\andre" not in bullion
    assert "vlc.exe" not in bullion

    s4 = (ROOT / "idc" / "season-4" / "index.html").read_text(encoding="utf-8")
    assert r"F:\NORTHSTAR_OS" not in s4
    assert "file:///" not in s4


def test_unc_v_dead_youtube_ids_removed():
    uncv = (ROOT / "unc-v" / "index.html").read_text(encoding="utf-8")
    assert "ObxBOvBDZrs" not in uncv
    assert "I6G8GzooSd0" not in uncv
    assert "/idc-programming/" in uncv
    assert "https://www.youtube.com/@northstarprimenet" in uncv


def test_services_and_spacecash_og_images_exist_on_disk():
    svc_og = ROOT / "static" / "services" / "creative-services-og-v01.jpg"
    assert svc_og.is_file() and svc_og.stat().st_size > 10_000

    sc_html = (ROOT / "spacecash" / "index.html").read_text(encoding="utf-8")
    assert "spacecash_wallpaper.png" not in sc_html
    assert "https://northstarprime.net/spacecash/assets/pinewood_warp_core_spacecash.jpg" in sc_html
    assert (ROOT / "spacecash" / "assets" / "pinewood_warp_core_spacecash.jpg").is_file()


def test_stickerforge_contact_order_hrefs_are_url_encoded():
    for rel in (
        "stickerforge/packs/botanical-satire/index.html",
        "stickerforge/packs/springfield-satire/index.html",
    ):
        html = (ROOT / rel).read_text(encoding="utf-8")
        for href in re.findall(r'href="(/contact/\?[^"]+)"', html):
            assert " " not in href, f"Unencoded space in {rel}: {href}"
            assert "—" not in href, f"Unencoded em-dash in {rel}: {href}"


def test_dead_external_links_cleaned_in_mystery_school_and_fantasy_table():
    for rel in (
        "mystery-school/reading-room/index.html",
        "mystery-school/unquiet-archive/index.html",
    ):
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert 'href="https://felzenergy.com/"' not in html
        assert 'href="https://theholyword.net/joe-felz-books"' not in html
        assert "https://felzlegacy.com/books" in html

    for w in ("wave096.html", "wave097.html", "wave098.html"):
        html = (ROOT / "static" / "cookbook_v10" / "fantasy_table" / w).read_text(encoding="utf-8")
        assert "selecting-and-serving-produce-safely" not in html
        assert "have-food-allergies-read-label" not in html
        assert "handling-flour-safely-what-you-need-know" not in html
        assert "https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling" in html
        assert "https://www.fda.gov/food/food-labeling-nutrition/food-allergies" in html


def test_sitemap_valid_xml_and_includes_seventh_guest_and_parody_drop():
    sm_text = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    root = ET.fromstring(sm_text)
    locs = {el.text.strip() for el in root.iter() if el.tag.endswith("loc") and el.text}
    assert "https://northstarprime.net/games/vorath-obsidian-manor/" in locs
    assert "https://northstarprime.net/games/vorath-seventh-guest/" not in locs
    assert "https://northstarprime.net/parody-drop/" in locs
