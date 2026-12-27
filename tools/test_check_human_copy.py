"""Unit tests for tools/check_human_copy.py (Rule 70 / Rule 73 / Rule 74 site gate)."""
from __future__ import annotations

import pathlib
import sys
import unittest

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

import check_human_copy as chc  # noqa: E402


class TestCheckHumanCopy(unittest.TestCase):
    def test_rejects_ai_slop_and_inventory_titles(self) -> None:
        bad_titles = [
            "Sugar on the Signal — NorthStar Prime",
            "VOID SIEGE: METATRON OVERDRIVE — NorthStar IDG Arcade",
            "The Opal Observatory | StickerForge",
            "Painting of a Wizard Holding a Lantern",
            "AI-Powered Master Knowledge Compendium (50 Public Wikis + Wikipedia Core + Open Research)",
            "pd_reel_charleston_1925_disco_01",
            "VORATH Dreams — Original Concept Art",
        ]
        for t in bad_titles:
            with self.subTest(title=t):
                self.assertTrue(chc.check_title(t), f"Expected failure for title: {t!r}")

    def test_accepts_creative_human_titles(self) -> None:
        good_titles = [
            "Sweet Soundwaves — NorthStar Prime",
            "Creepmas Lettering Kitchen — NorthStar Prime",
            "Charleston Nights (Remix) — NorthStar Prime",
            "Big Flavor, Zero Salt Shaker | RenalShield",
            "Porch Light — NorthStar Prime",
            "The Word-Craft Atlas (Volumes I & II)",
            "After-Hours Lounge (18+) — NorthStar Prime",
        ]
        for t in good_titles:
            with self.subTest(title=t):
                self.assertEqual(chc.check_title(t), [], f"Unexpected failure for {t!r}")

    def test_rejects_robotic_meta_and_h1_copy(self) -> None:
        html = """<!doctype html><html><head>
        <title>Sweet Soundwaves — NorthStar Prime</title>
        <meta name="description" content="Dive into the world of our crafted with precision art showcase.">
        </head><body><h1>Step into a world of glowing magic</h1></body></html>"""
        findings = chc.audit_html(html)
        self.assertTrue(any("meta[description]" in f for f in findings))
        self.assertTrue(any("<h1>" in f for f in findings))

    def test_rejects_verbatim_alt_figcaption_echo(self) -> None:
        html = """<!doctype html><html><head><title>Late Shift</title></head><body>
        <figure>
          <img src="forge.jpg" alt="Two rainbow titanium skeletons clinking golden cocoa mugs beside a forge">
          <figcaption>Two rainbow titanium skeletons clinking golden cocoa mugs beside a forge</figcaption>
        </figure></body></html>"""
        findings = chc.audit_html(html)
        self.assertTrue(any("figcaption" in f for f in findings))

    def test_accepts_complementary_alt_and_figcaption(self) -> None:
        html = """<!doctype html><html><head>
        <title>Late Shift — NorthStar Prime</title>
        <meta name="description" content="We tried giving the night crew the evening off once. They welded the breakroom door shut.">
        </head><body>
        <h1>Late Shift</h1>
        <figure>
          <img src="forge.jpg" alt="Two rainbow titanium skeletons clinking golden cocoa mugs beside a forge">
          <figcaption>Nobody clocks out before the second pot of cocoa cools.</figcaption>
        </figure></body></html>"""
        self.assertEqual(chc.audit_html(html), [])

    def test_single_quoted_meta_and_img_alt_attributes(self) -> None:
        html = """<!doctype html><html><head>
        <title>Late Shift — NorthStar Prime</title>
        <meta name='description' content='Dive into the world of our crafted with precision showcase.'>
        <meta property='og:title' content='The Opal Observatory | StickerForge'>
        </head><body>
        <figure>
          <img src='forge.jpg' alt='Two rainbow titanium skeletons clinking golden cocoa mugs beside a forge'>
          <figcaption>Two rainbow titanium skeletons clinking golden cocoa mugs beside a forge</figcaption>
        </figure></body></html>"""
        findings = chc.audit_html(html)
        self.assertTrue(any("meta[description]" in f for f in findings), findings)
        self.assertTrue(any("meta[og:title]" in f for f in findings), findings)
        self.assertTrue(any("figcaption" in f for f in findings), findings)

    def test_rejects_bad_og_title_and_twitter_title(self) -> None:
        html = """<!doctype html><html><head>
        <title>Clean Human Title — NorthStar Prime</title>
        <meta property="og:title" content="Sugar on the Signal — NorthStar Prime">
        <meta name="twitter:title" content="VOID SIEGE: METATRON OVERDRIVE">
        </head><body><h1>Clean Human Title</h1></body></html>"""
        findings = chc.audit_html(html)
        self.assertTrue(any("meta[og:title]" in f for f in findings), findings)
        self.assertTrue(any("meta[twitter:title]" in f for f in findings), findings)

    def test_quarantine_growth_is_rejected(self) -> None:
        results = {"old/index.html": ["<title>: bad"], "brand-new/index.html": ["<title>: bad"]}
        ev = chc.evaluate_quarantine(
            results,
            current_q={"old/index.html", "brand-new/index.html"},
            base_q={"old/index.html"},
        )
        self.assertEqual(ev["added"], ["brand-new/index.html"])
        self.assertEqual(ev["new"], [])

    def test_quarantine_shrink_allowed_and_stale_rejected(self) -> None:
        results = {"old/index.html": [], "still-bad/index.html": ["<title>: bad"]}
        ev_shrunk = chc.evaluate_quarantine(
            results,
            current_q={"still-bad/index.html"},
            base_q={"old/index.html", "still-bad/index.html"},
        )
        self.assertEqual(ev_shrunk["added"], [])
        self.assertEqual(ev_shrunk["stale"], [])
        self.assertEqual(ev_shrunk["new"], [])
        ev_stale = chc.evaluate_quarantine(
            results,
            current_q={"old/index.html", "still-bad/index.html"},
            base_q={"old/index.html", "still-bad/index.html"},
        )
        self.assertEqual(ev_stale["stale"], ["old/index.html"])


if __name__ == "__main__":
    unittest.main()
