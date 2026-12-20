#!/usr/bin/env python3
"""Static, privacy-firewall, attribution, and AI-bundle verification for /compendium/."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COMP = ROOT / "compendium"


class TestMasterKnowledgeCompendium(unittest.TestCase):
    def test_required_files_and_assets_exist_and_are_compact(self):
        required = [
            COMP / "index.html",
            COMP / "compendium.css",
            COMP / "compendium-ai.js",
            COMP / "compendium-app.js",
            COMP / "data" / "compendium_meta.json",
            COMP / "data" / "compendium_wikis.json",
            COMP / "data" / "compendium_docs.json",
            COMP / "assets" / "painted_ai_oracle_console.webp",
            COMP / "assets" / "painted_cmdbar_header_frieze.webp",
            COMP / "assets" / "painted_cosmic_oil_backdrop.webp",
            COMP / "assets" / "painted_sky_portal_astrolabe.webp",
            COMP / "assets" / "vorath_signal_eye_crest.webp",
        ]
        total_bytes = 0
        for p in required:
            self.assertTrue(p.exists(), f"Missing {p}")
            sz = p.stat().st_size
            self.assertGreater(sz, 100, f"Suspiciously small file {p}")
            total_bytes += sz
        # Must stay featherlight for GitHub Pages (< 3.5 MB total)
        self.assertLess(total_bytes, 3_500_000, f"Compendium bundle too large: {total_bytes}")

    def test_all_50_public_wikis_and_attribution_present(self):
        wikis = json.loads((COMP / "data" / "compendium_wikis.json").read_text(encoding="utf-8"))
        docs = json.loads((COMP / "data" / "compendium_docs.json").read_text(encoding="utf-8"))
        meta = json.loads((COMP / "data" / "compendium_meta.json").read_text(encoding="utf-8"))

        self.assertEqual(len(wikis), 50)
        self.assertEqual(meta["totals"]["pop_culture_wikis"], 50)
        self.assertEqual(meta["totals"]["pop_culture_wiki_pages"], 811)
        self.assertEqual(meta["totals"]["enwiki_web_core_articles"], 1200)
        self.assertGreaterEqual(len(docs), 2150)

        for w in wikis:
            self.assertTrue(w["base_url"].startswith("https://"), f"Bad wiki URL: {w}")
            self.assertTrue(w["license"], f"Missing license on wiki: {w}")

        for d in docs:
            self.assertTrue(d.get("t"), f"Missing title: {d}")
            self.assertTrue(d.get("u", "").startswith("https://"), f"Bad canonical URL: {d['id']}")
            self.assertTrue(d.get("lic"), f"Missing license on doc: {d['id']}")

    def test_privacy_firewall_and_zero_trackers(self):
        forbidden = [
            re.compile(r"[A-Za-z]:\\Users\\andre", re.I),
            re.compile(r"[A-Za-z]:\\NORTHSTAR_OS", re.I),
            re.compile(r"FAMILY_SYNASTRY", re.I),
            re.compile(r"RENALSHIELD_PLAIN_MEDICAL", re.I),
            re.compile(r"NON_MEDICAL_REFERENCE_ONLY", re.I),
            re.compile(r"googletagmanager|google-analytics|gtag\(|fbq\(", re.I),
            re.compile(r"fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com", re.I),
        ]
        for fname in ["index.html", "compendium.css", "compendium-ai.js", "compendium-app.js",
                      "data/compendium_meta.json", "data/compendium_wikis.json", "data/compendium_docs.json"]:
            text = (COMP / fname).read_text(encoding="utf-8")
            for pat in forbidden:
                self.assertIsNone(pat.search(text), f"Forbidden pattern {pat.pattern} matched in {fname}")

    def test_discovery_wired_on_home_sitemap_and_llms(self):
        self.assertIn('href="/compendium/"', (ROOT / "index.html").read_text(encoding="utf-8"))
        self.assertIn("https://northstarprime.net/compendium/", (ROOT / "sitemap.xml").read_text(encoding="utf-8"))
        self.assertIn("https://northstarprime.net/compendium/", (ROOT / "llms.txt").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
