"""Automated verification for the 8 new bespoke NSP project homes, 10 hub UI upgrades, and privacy guards."""
from __future__ import annotations

import json
import re
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NEW_HOMES = [
    "projects",
    "obsidian-craftsman",
    "optical-alchemy",
    "black-hole-atlas",
    "exotic-materials",
    "invention-forge",
    "audio-science",
    "crypto-puzzles",
]

UPGRADED_HUBS = [
    "bullion",
    "couture-classics",
    "fictional-brands",
    "halo",
    "herbal",
    "shattered-mirror",
    "spacecash",
    "vorath2028",
    "tcg",
    "acid-voxel-halloween",
]

FORBIDDEN_PRIVACY_PATTERNS = [
    re.compile(r"[CFGH]:\\(?:Users\\andre|NORTHSTAR_OS|Python314)", re.I),
    re.compile(r"(?:C:/Users/andre|F:/NORTHSTAR_OS|/Users/andre)", re.I),
    re.compile(r"\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b"),
    re.compile(r"http://(?:127\.0\.0\.1|localhost):\d+"),
    re.compile(r"(?:sk_live_|sk_test_|ghp_|gho_|AIzaSy|xoxb-|xoxp-|AKIA[0-9A-Z]{16})"),
    re.compile(r"(?:codex-grok-comm|NEEDS_ANDREW|MONEY_QUEUE|SEAT_STATUS|load_governor|desk_handoff)", re.I),
    re.compile(r"\b(?:family_synastry|heirloom_mineral|personal_finance_private|private_media_torrent|trap_bart_private)\b", re.I),
    re.compile(r"\bRule\s+(?:28|29|30|41|51|52|53|58|59|60|62|63|64|65|66|67|68|69|70)\b"),
]


class TestNspHomesAndPrivacy(unittest.TestCase):
    def test_all_new_homes_exist_and_have_valid_structure(self):
        for slug in NEW_HOMES:
            p = ROOT / slug / "index.html"
            self.assertTrue(p.is_file(), f"Missing {p}")
            html = p.read_text(encoding="utf-8")
            self.assertIn("<!DOCTYPE html>", html)
            self.assertEqual(len(re.findall(r"<main\b", html, re.I)), 1, f"{slug} must have exactly 1 <main>")
            self.assertEqual(len(re.findall(r"<h1\b", html, re.I)), 1, f"{slug} must have exactly 1 <h1>")
            self.assertIn(f"https://northstarprime.net/{slug}/", html)
            self.assertIn("/static/nsp-bespoke-sanctum.css", html)
            self.assertNotIn("<audio controls", html.lower(), f"{slug} must not use default <audio controls>")
            og = ROOT / slug / f"og-{slug}.jpg"
            self.assertTrue(og.is_file() and og.stat().st_size > 20_000, f"Missing/tiny OG image {og}")

    def test_zero_grey_colors_in_bespoke_css(self):
        for css_rel in ("static/nsp-bespoke-sanctum.css", "static/nsp-hub-painted-upgrade.css"):
            css = (ROOT / css_rel).read_text(encoding="utf-8")
            self.assertFalse(re.search(r"\b(gray|grey|slate|beige|taupe|khaki|ecru|oatmeal)\b", css, re.I), f"Forbidden neutral color word in {css_rel}")
            for hx in re.findall(r"#([0-9a-fA-F]{6})\b", css):
                r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
                self.assertFalse(r == g == b and 20 <= r <= 235, f"Mid-grey hex #{hx} in {css_rel}")

    def test_zero_private_leaks_in_new_homes_and_scrubbed_files(self):
        targets = [ROOT / s / "index.html" for s in NEW_HOMES] + [
            ROOT / "exotic-materials/materials-data.js",
            ROOT / "invention-forge/catalog-data.js",
            ROOT / "static/nsp-bespoke-sanctum.css",
            ROOT / "static/nsp-hub-painted-upgrade.css",
            ROOT / "idc/season-4/index.html",
            ROOT / "static/games/hq_audio.js",
            ROOT / "static/art/games/vorath_overhaul_v01/crownfall_intercept/PROVENANCE.json",
            ROOT / "static/art/games/vorath_overhaul_v01/pilgrim_ten_gates/PROVENANCE.json",
            ROOT / "static/art/games/vorath_overhaul_v01/prism_drift/prism_rival_covenant_atlas_v01.provenance.json",
            ROOT / "static/art/games/vorath_overhaul_v01/signal_cartographer/signal_cartographer_covenant_atlas_v01.provenance.json",
        ]
        for p in targets:
            txt = p.read_text(encoding="utf-8")
            for pat in FORBIDDEN_PRIVACY_PATTERNS:
                m = pat.search(txt)
                if m is not None:
                    self.fail(f"Privacy/internal leak {pat.pattern!r} matched {m.group(0)!r} in {p.relative_to(ROOT)}")

    def test_zero_shop_or_gumroad_links_in_new_homes(self):
        for slug in NEW_HOMES:
            txt = (ROOT / slug / "index.html").read_text(encoding="utf-8").lower()
            for bad in ("gumroad.com", "printful.me", "zazzle.com", "buy.stripe.com"):
                self.assertNotIn(bad, txt, f"Unexpected commerce URL {bad} in {slug}")

    def test_project_atlas_links_all_exist_on_disk(self):
        html = (ROOT / "projects/index.html").read_text(encoding="utf-8")
        hrefs = set(re.findall(r'href:\s*"(/[^"]+)"', html))
        self.assertGreaterEqual(len(hrefs), 40)
        for h in hrefs:
            rel = h.lstrip("/")
            target = ROOT / rel / "index.html" if h.endswith("/") else ROOT / rel
            self.assertTrue(target.is_file(), f"Broken Project Atlas route: {h} -> {target}")

    def test_sitemap_valid_and_contains_all_new_homes(self):
        sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        root = ET.fromstring(sm)
        locs = {el.text.strip() for el in root.iter() if el.tag.endswith("loc") and el.text}
        for slug in NEW_HOMES:
            self.assertIn(f"https://northstarprime.net/{slug}/", locs)

    def test_upgraded_hubs_include_painted_skin_and_atlas_ribbon(self):
        for slug in UPGRADED_HUBS:
            txt = (ROOT / slug / "index.html").read_text(encoding="utf-8")
            self.assertIn("/static/nsp-hub-painted-upgrade.css", txt)
            self.assertIn("nsp-atlas-ribbon", txt)
            self.assertIn('href="/projects/"', txt)

    def test_datasets_populated_and_clean(self):
        ex_js = (ROOT / "exotic-materials/materials-data.js").read_text(encoding="utf-8")
        ex = json.loads(ex_js.split("=", 1)[1].strip().rstrip(";"))
        self.assertEqual(len(ex), 96)
        inv_js = (ROOT / "invention-forge/catalog-data.js").read_text(encoding="utf-8")
        inv = json.loads(inv_js.split("=", 1)[1].strip().rstrip(";"))
        self.assertEqual(len(inv), 90)


if __name__ == "__main__":
    unittest.main(verbosity=2)
