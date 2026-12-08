"""Regression tests for 2026-12-07 6-lane targeted research storefront upgrades (PR #588 v2)."""
from __future__ import annotations

import html as html_lib
import importlib.util
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]


def _read(rel: str) -> str:
    raw = (ROOT / rel).read_bytes()
    assert b"\r" not in raw, f"{rel} contains CR bytes; LF required"
    return raw.decode("utf-8")


def _extract_meta(doc: str, attr: str, key: str) -> str:
    m = re.search(rf'<meta\s+{attr}=["\']{re.escape(key)}["\']\s+content=["\']([^"\']*)["\']', doc, re.I)
    assert m, f"Missing meta {attr}={key}"
    return html_lib.unescape(m.group(1))


def test_warband_hero_og_pages_rewrite_and_pledge_shipping_calculator():
    doc = _read("warband/index.html")
    og_img = _extract_meta(doc, "property", "og:image")
    assert og_img == "https://northstarprime.net/warband/five_covenants/five_covenant_sanctum_hero.jpg"
    assert _extract_meta(doc, "property", "og:image:width") == "1600"
    assert _extract_meta(doc, "property", "og:image:height") == "900"
    assert "REFRACTION" in _extract_meta(doc, "property", "og:image:alt")
    assert _extract_meta(doc, "name", "twitter:image") == og_img
    assert _extract_meta(doc, "name", "twitter:title") == _extract_meta(doc, "property", "og:title")
    assert "ZineQuest 2027 Kickstarter list" not in _extract_meta(doc, "name", "description")
    assert "nsp-src-attribution.js" in doc
    assert 'id="pledge-calculator"' in doc
    assert 'id="ks-tier"' in doc
    assert 'id="ks-region"' in doc
    assert 'id="ks-calc-total"' in doc
    assert (ROOT / "warband" / "five_covenants" / "five_covenant_sanctum_hero.jpg").is_file()

    # Point #3, #4, #5, #6 checks from second-seat review
    assert "match the live Kickstarter campaign table" not in doc
    assert "match the planned Kickstarter campaign table" in doc
    assert "(Digital Credit)" not in doc
    assert "Signal Witness (Updates &amp; Pledge Manager)" in doc
    assert "Zine band rough estimate" in doc

    # B1: verify every reward tier option maps to the exact campaign shipping band
    expected_tiers = {
        "1|digital",
        "12|digital",
        "25|zine",
        "49|kit",
        "89|collector",
        "149|bundle",
        "175|bundle",
    }
    actual_tiers = set(re.findall(r'<option value="([^"]+)"[^>]*>\$', doc))
    assert actual_tiers == expected_tiers, f"Tier-to-band mismatch: {actual_tiers} vs {expected_tiers}"

    # Verify all 5 physical add-ons including +$8 acrylic bases
    addon_vals = [int(v) for v in re.findall(r'class="ks-addon" value="(\d+)" data-phys="1"', doc)]
    assert addon_vals == [20, 19, 12, 45, 8], f"Expected 5 campaign add-ons [20,19,12,45,8], got {addon_vals}"

    # Verify exact SHIP matrix for collector ($89) and bundle ($149 / $175)
    assert "digital:   { us: 0,  ca: 0,  eu: 0,  row: 0  }" in doc
    assert "zine:      { us: 6,  ca: 14, eu: 16, row: 19 }" in doc
    assert "kit:       { us: 9,  ca: 19, eu: 24, row: 28 }" in doc
    assert "collector: { us: 12, ca: 24, eu: 30, row: 36 }" in doc
    assert "bundle:    { us: 18, ca: 34, eu: 45, row: 55 }" in doc

    # B2: verify build_pages_artifact.rewrite_release_media_refs rewrites both og:image & twitter:image
    tools_dir = str(ROOT / "tools")
    if tools_dir not in sys.path:
        sys.path.insert(0, tools_dir)
    spec = importlib.util.spec_from_file_location("build_pages_artifact", ROOT / "tools" / "build_pages_artifact.py")
    builder = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(builder)
    selected = builder.release_media_index()
    assert "warband/five_covenants/five_covenant_sanctum_hero.jpg" in selected
    fake_sha = "a" * 40
    rewritten = builder.rewrite_release_media_refs(doc, pathlib.Path("warband/index.html"), selected, fake_sha)
    expected_raw = (
        f"https://raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/{fake_sha}/"
        "warband/five_covenants/five_covenant_sanctum_hero.jpg"
    )
    assert _extract_meta(rewritten, "property", "og:image") == expected_raw
    assert _extract_meta(rewritten, "name", "twitter:image") == expected_raw


def test_music_gumroad_utms_wav_copy_and_og_dimensions():
    doc = _read("music/index.html")
    assert _extract_meta(doc, "property", "og:image:width") == "1672"
    assert _extract_meta(doc, "property", "og:image:height") == "941"
    assert "Music" in _extract_meta(doc, "property", "og:image:alt")
    assert _extract_meta(doc, "name", "twitter:image:alt") == _extract_meta(doc, "property", "og:image:alt")
    desc = _extract_meta(doc, "name", "description")
    assert "23 Interdimensional Records releases" in desc
    assert "FLAC" not in doc
    assert "lossless WAV" in desc
    gum_links = re.findall(r'href="(https://andrewcog\.gumroad\.com/l/[^"]+)"', doc)
    assert len(gum_links) == 7
    for href in gum_links:
        assert "utm_source=northstarprime.net" in href
        assert "utm_medium=music_page" in href
        assert "utm_campaign=music_lounge" in href


def test_realm_and_minecraft_parity_december_copy_bedrock_consistency_and_7_itch_datapacks():
    realm_bytes = (ROOT / "realm" / "index.html").read_bytes()
    mc_bytes = (ROOT / "minecraft" / "index.html").read_bytes()
    assert realm_bytes == mc_bytes, "realm/index.html and minecraft/index.html must stay byte-identical"
    doc = _read("realm/index.html")
    meta_desc = _extract_meta(doc, "name", "description")
    og_desc = _extract_meta(doc, "property", "og:description")
    tw_desc = _extract_meta(doc, "name", "twitter:description")
    invite_msg = doc.split("const msg =")[1].split(";")[0]
    for field in (meta_desc, og_desc, tw_desc, invite_msg):
        assert "Thanksgiving" not in field
        assert "play.northstarprime.net" in field
        assert "mc.northstarprime.net" in field
    assert "Thanksgiving 2026" not in doc
    assert "Nov 26, 4:00 PM PT" not in doc
    in_world = doc.split('id="in-world"')[1].split("</section>")[0]
    first_li = re.search(r"<li>(.*?)</li>", in_world, re.S)
    assert first_li and "Frost Legion Snowman Army" in first_li.group(1)
    assert "Mushroom Island" in _extract_meta(doc, "property", "og:image:alt")
    assert _extract_meta(doc, "name", "twitter:image:alt") == _extract_meta(doc, "property", "og:image:alt")
    assert "nsp-src-attribution.js" in doc
    assert 'id="datapacks"' in doc
    itch_links = re.findall(r'href="(https://andrewwhitecog-tech\.itch\.io/[^"]+)"', doc)
    assert len(itch_links) == 7


def test_llms_txt_covers_refraction_merch_music_itch_and_codex():
    txt = _read("llms.txt")
    for required in (
        "https://northstarprime.net/merch/",
        "https://northstarprime.net/warband/",
        "https://www.kickstarter.com/projects/vorathicprocession/refraction-the-five-covenants-occult-sci-fi-skirmish-zine",
        "https://northstarprime.net/music/",
        "https://andrewwhitecog-tech.itch.io/",
        "https://northstarprime.net/codex/",
    ):
        assert required in txt, f"llms.txt missing {required}"
