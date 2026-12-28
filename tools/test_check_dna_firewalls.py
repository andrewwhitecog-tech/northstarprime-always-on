"""Unit tests for tools/check_dna_firewalls.py (VORATH DNA §7bk & BRAND_LINES v2.0 CI gate)."""
from __future__ import annotations

import pathlib
import sys
import unittest

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

import check_dna_firewalls as df  # noqa: E402


class TestCheckDnaFirewalls(unittest.TestCase):
    def test_house_classification_segments(self) -> None:
        self.assertEqual(df.classify_house("renalshield/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("es/renalshield/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("ckd-kitchen/flavor-atlas.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("brand/renalwise/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("press/renalshield-mastercook/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("little-light-library/index.html"), "house5b_little_light")
        self.assertEqual(df.classify_house("carousels/little-light/index.html"), "house5b_little_light")
        self.assertEqual(df.classify_house("family/index.html"), "house5b_little_light")
        self.assertEqual(df.classify_house("spacecash/index.html"), "house5d_spacecash")
        self.assertEqual(df.classify_house("minecraft/index.html"), "house4_minecraft")
        self.assertEqual(df.classify_house("store/index.html"), "house3_streetwear")
        self.assertEqual(df.classify_house("previews/crown_plumbing_preview.html"), "client_brand")
        self.assertEqual(df.classify_house("vorath2028/index.html"), "house2_vorath")

    def test_renalshield_firewall_blocks_vorath_and_occult_but_allows_ordinary_copy(self) -> None:
        bad = "<html><title>RenalShield Alchemy Grimoire</title><body><h1>Uncle Vorath Dialysis Recovery</h1><p>Dark ritual notes.</p></body></html>"
        hits = df.audit_html(bad, "renalshield/index.html")
        self.assertTrue(any("VORATH" in h for h in hits), hits)
        self.assertTrue(any("alchemy" in h.lower() for h in hits), hits)
        self.assertTrue(any("grimoire" in h.lower() for h in hits), hits)
        self.assertTrue(any("ritual" in h.lower() for h in hits), hits)

        good = "<html><title>RenalShield Kidney Nutrition Guide</title><body><h1>Low-Potassium Recipes</h1><p>A calm morning ritual of warm water and plain clinical dietary info.</p></body></html>"
        self.assertEqual(df.audit_html(good, "renalshield/index.html"), [])

    def test_little_light_firewall_blocks_adult_bleed_but_allows_420_piece_puzzle(self) -> None:
        bad = "<html><body><h1>VORATH Bedtime Stories with Blazin' Beaver</h1><p>420 friendly lounge</p></body></html>"
        hits = df.audit_html(bad, "little-light-library/index.html")
        self.assertGreaterEqual(len(hits), 3)

        good = "<html><body><h1>Pip the Lantern Moth</h1><p>A 420-piece puzzle and gentle bedtime stories for every family.</p></body></html>"
        self.assertEqual(df.audit_html(good, "little-light-library/index.html"), [])

    def test_claude_negation_and_inline_tag_regression_cases(self) -> None:
        # Must FAIL (trailing negation or substring inside another word must NOT excuse a breach)
        self.assertTrue(df.audit_html("<p>Guaranteed returns with no risk.</p>", "spacecash/index.html"))
        self.assertTrue(df.audit_html("<p>Urban COOGI knitwear, on sale</p>", "merch/index.html"))
        self.assertTrue(df.audit_html("<p>COOGI iridescence and obsidian — ZERO greys or beiges.</p>", "public-domain/index.html"))
        self.assertTrue(df.audit_html("<p>CO<b>OGI</b> knitwear</p>", "merch/index.html"))

        # Must PASS (honest disclaimers with inline emphasis, contractions, 'without')
        self.assertEqual(df.audit_html("<p>This is <strong>not</strong> investment advice.</p>", "spacecash/index.html"), [])
        self.assertEqual(df.audit_html("<p>It isn't investment advice.</p>", "spacecash/index.html"), [])
        self.assertEqual(df.audit_html("<p>A world without pay-to-win.</p>", "minecraft/index.html"), [])
        self.assertEqual(df.audit_html("<p>Nothing like guaranteed returns is promised.</p>", "spacecash/index.html"), [])

    def test_cr23_survives_inline_tags_and_source_line_wraps(self) -> None:
        self.assertTrue(df.audit_html("<p><b>Uncle Vorath</b> is a sock puppet.</p>", "vorath2028/index.html"))
        self.assertTrue(df.audit_html("<p>Uncle Vorath\nis a felt puppet.</p>", "vorath2028/index.html"))

    def test_alt_aria_noscript_jsonld_and_unquoted_meta_are_scanned(self) -> None:
        self.assertTrue(df.audit_html('<img src="x.webp" alt="Uncle Vorath in COOGI coat">', "public-domain/index.html"))
        self.assertTrue(df.audit_html('<button aria-label="Shop COOGI">Shop</button>', "merch/index.html"))
        self.assertTrue(df.audit_html('<input placeholder="Search Tactiboo">', "merch/index.html"))
        self.assertTrue(df.audit_html("<noscript>COOGI limited drop</noscript>", "merch/index.html"))
        self.assertTrue(
            df.audit_html('<script type="application/ld+json">{"name":"COOGI Jacket"}</script>', "merch/index.html")
        )
        self.assertTrue(df.audit_html("<meta property=og:title content=COOGI>", "merch/index.html"))

    def test_cast_canon_and_retired_labels_sitewide(self) -> None:
        bad = (
            "<html><body>"
            "<p>Uncle Vorath is a felt-puppet alongside Aunt Vorath and an ivory bone skeleton.</p>"
            "<p>Published by Infinite Drift Records with COOGI knitwear and Tactiboo gear.</p>"
            "</body></html>"
        )
        hits = df.audit_html(bad, "vorath2028/index.html")
        joined = " ".join(hits)
        self.assertIn("CR-23", joined)
        self.assertIn("CR-24", joined)
        self.assertIn("CR-26", joined)
        self.assertIn("Infinite Drift", joined)
        self.assertIn("COOGI", joined)
        self.assertIn("Tactiboo", joined)

        good = (
            "<html><body>"
            "<p>Uncle Vorath, the purple velvet wizard, stands beside Carmine Dusk and rainbow-anodized titanium skeletons.</p>"
            "<p>Released on Interdimensional Records.</p>"
            "</body></html>"
        )
        self.assertEqual(df.audit_html(good, "vorath2028/index.html"), [])

    def test_script_style_and_valid_negation_do_not_false_positive(self) -> None:
        html = (
            "<html><head><style>.coogi{color:red}</style><script>const x='Sable Vael';</script></head>"
            "<body><p>Zero COOGI wording appears here; Carmine Dusk is never Aunt Vorath.</p></body></html>"
        )
        self.assertEqual(df.audit_html(html, "vorath2028/index.html"), [])

    def test_quarantine_ratchet_and_per_finding_enforcement(self) -> None:
        results = {"a/index.html": ["hit1", "hit2"], "b/index.html": [], "c/index.html": ["hit"]}
        ev = df.evaluate_quarantine(
            results,
            current_q={"a/index.html": {"hit1"}, "b/index.html": None},
            base_q={"a/index.html"},
        )
        self.assertEqual(ev["new"], ["a/index.html", "c/index.html"])
        self.assertEqual(ev["stale"], ["b/index.html"])
        self.assertEqual(ev["added"], ["b/index.html"])

    def test_explicit_unreadable_base_ref_fails_closed(self) -> None:
        with self.assertRaises(RuntimeError):
            df.load_base_quarantine("refs/heads/nonexistent-branch-for-test-99999", explicit=True)


if __name__ == "__main__":
    unittest.main()
