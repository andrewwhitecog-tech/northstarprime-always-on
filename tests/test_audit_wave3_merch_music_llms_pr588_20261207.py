"""Regression tests for 2026-12-07 NSP Site Audit Wave 3 + PR #588 blocker resolutions."""
from __future__ import annotations

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_warband_pledge_calculator_exact_campaign_table_and_pages_og():
    wb = (ROOT / "warband" / "index.html").read_text(encoding="utf-8")

    # Claude B2: Pages-served hero OG image exists and is wired in og:image & twitter:image
    hero_og = "https://northstarprime.net/static/front/warband/five_covenant_sanctum_hero.jpg"
    assert f'property="og:image" content="{hero_og}"' in wb
    assert f'name="twitter:image" content="{hero_og}"' in wb
    assert (ROOT / "static" / "front" / "warband" / "five_covenant_sanctum_hero.jpg").is_file()

    # Claude B1 + PR #620 REFRACTION Hybrid 2D + 19-STL tier-to-band mapping
    expected_bands = {
        "1": "digital",
        "12": "digital",
        "25": "zine",
        "29": "digital",
        "49": "kit",
        "99": "collector",
        "139": "digital",
        "159": "bundle",
        "175": "bundle",
    }
    options = dict(re.findall(r'<option value="(\d+)\|([a-z]+)"', wb))
    assert options == expected_bands, f"Tier-to-band mismatch: {options}"

    expected_ship = {
        "digital": (0, 0, 0, 0),
        "zine": (6, 14, 16, 19),
        "kit": (9, 19, 24, 28),
        "collector": (12, 24, 30, 36),
        "bundle": (18, 34, 45, 55),
    }
    for band, (us, ca, eu, row) in expected_ship.items():
        pat = rf"{band}\s*:\s*\{{\s*us:\s*{us}\s*,\s*ca:\s*{ca}\s*,\s*eu:\s*{eu}\s*,\s*row:\s*{row}\s*\}}"
        assert re.search(pat, wb), f"Missing/wrong shipping row for {band}: expected {(us, ca, eu, row)}"

    # Claude #3, #4, #5, #6, 320px grid (aligned to PR #620 REFRACTION Hybrid 2D + 19-STL edition)
    assert "planned Hybrid 2D + 19-STL Kickstarter tiers" in wb
    assert "live Kickstarter campaign table" not in wb
    assert "(Digital Credit)" not in wb
    assert "Signal Witness + Free Beta Sample STL" in wb
    addons = re.findall(r'class="ks-addon" value="(\d+)"', wb)
    assert addons == ["19", "20", "19", "12", "45"], f"Expected all 5 PR #620 add-ons, got {addons}"
    assert "minmax(min(260px,100%),1fr)" in wb
    assert "nsp-src-attribution.js" in wb


def test_music_truthful_wav_copy_and_lowercase_utms_and_mobile_clamp():
    mu = (ROOT / "music" / "index.html").read_text(encoding="utf-8")
    assert "MP3/WAV" in mu
    holiday_match = re.search(r'<div class="releases-grid" id="holiday-albums-grid">.*?</div>\s*</section>', mu, re.S)
    assert holiday_match is not None
    assert "FLAC" not in holiday_match.group(0)
    gumroad_links = re.findall(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', mu)
    assert len(gumroad_links) >= 8
    for u in gumroad_links:
        assert "utm_source=northstarprime.net" in u, f"Missing UTM on {u}"
        assert "utm_medium=music_page" in u
        assert not re.search(r"utm_[a-z]+=[A-Z]", u), f"Uppercase UTM in {u}"
    assert "@media (max-width: 480px)" in mu


def test_merch_compact_mobile_nav_and_zero_square1_jargon():
    me = (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert "Rebuilt from Square 1" not in me
    assert "Capsule 01 Lookbook" in me
    assert "nav.links{flex-wrap:nowrap;overflow-x:auto" in me
    assert 'property="og:image" content="https://northstarprime.net/static/og/merch-1376x720.jpg"' in me


def test_realm_and_minecraft_byte_identical_no_thanksgiving_7_datapacks_and_crossplay_consistent():
    r_bytes = (ROOT / "realm" / "index.html").read_bytes()
    m_bytes = (ROOT / "minecraft" / "index.html").read_bytes()
    assert r_bytes == m_bytes, "realm/index.html and minecraft/index.html diverged"

    txt = r_bytes.decode("utf-8")
    assert "Thanksgiving" not in txt
    assert "Turkey Hunt" not in txt
    itch_links = re.findall(r'href="(https://andrewwhitecog-tech\.itch\.io/[^"]+)"', txt)
    assert len(itch_links) == 7, f"Expected 7 itch.io datapacks, got {len(itch_links)}"
    # Bedrock 25130 consistent in meta, OG, twitter, JSON-LD, invite, and body
    assert "mc.northstarprime.net:25130" in txt
    assert "Bedrock Crossplay" in txt
    assert "Minecraft Bedrock Edition (Crossplay)" in txt
    assert "nsp-src-attribution.js" in txt


def test_llms_txt_flagship_coverage_and_zero_retired_links():
    llms = (ROOT / "llms.txt").read_text(encoding="utf-8")
    assert "redbubble" not in llms.lower()
    assert "patreon" not in llms.lower()
    assert "91+ Live Gumroad Digital Vaults" in llms
    required_routes = [
        "https://northstarprime.net/merch/",
        "https://northstarprime.net/music/",
        "https://northstarprime.net/warband/",
        "https://northstarprime.net/codex/",
        "https://northstarprime.net/almanac/",
        "https://northstarprime.net/games/",
        "https://northstarprime.net/idc-programming/",
        "https://northstarprime.net/idr/",
        "https://northstarprime.net/stickerforge/",
        "https://northstarprime.net/3d-prints/",
        "https://northstarprime.net/minecraft/",
        "https://northstarprime.net/ckd-kitchen/",
        "https://northstarprime.net/renalshield/",
        "https://northstarprime.net/unc-v/",
        "https://northstarprime.net/rich-yn/",
        "https://northstarprime.net/comics/",
        "https://northstarprime.net/mystery-school/",
        "https://northstarprime.net/brand/",
        "https://northstarprime.net/tarot/",
        "https://northstarprime.net/little-light-library/",
        "https://northstarprime.net/parody-drop/",
        "https://andrewwhitecog-tech.itch.io/",
    ]
    missing = [r for r in required_routes if r not in llms]
    assert not missing, f"Missing flagship routes in llms.txt: {missing}"


def test_idc_programming_main_landmark_and_studio_branding():
    idc = (ROOT / "idc-programming" / "index.html").read_text(encoding="utf-8")
    assert '<main id="main">' in idc and "</main>" in idc
    assert "Google Flow Ultra" not in idc
    assert "Veo 3.1" not in idc
