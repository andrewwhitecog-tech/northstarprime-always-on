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
    def test_house_classification(self) -> None:
        self.assertEqual(df.classify_house("renalshield/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("ckd-kitchen/index.html"), "house5a_renalshield")
        self.assertEqual(df.classify_house("little-light-library/index.html"), "house5b_little_light")
        self.assertEqual(df.classify_house("family/index.html"), "house5b_little_light")
        self.assertEqual(df.classify_house("spacecash/index.html"), "house5d_spacecash")
        self.assertEqual(df.classify_house("minecraft/index.html"), "house4_minecraft")
        self.assertEqual(df.classify_house("store/index.html"), "house3_streetwear")
        self.assertEqual(df.classify_house("vorath2028/index.html"), "house2_vorath")

    def test_renalshield_firewall_blocks_vorath_and_alchemy(self) -> None:
        bad = "<html><title>RenalShield Alchemy Grimoire</title><body><h1>Uncle Vorath Dialysis Recovery</h1></body></html>"
        hits = df.audit_html(bad, "renalshield/index.html")
        self.assertTrue(any("VORATH" in h for h in hits), hits)
        self.assertTrue(any("alchemy" in h.lower() for h in hits), hits)
        self.assertTrue(any("grimoire" in h.lower() for h in hits), hits)

        good = "<html><title>RenalShield Kidney Nutrition Guide</title><body><h1>Low-Potassium Recipes</h1><p>Plain clinical dietary info.</p></body></html>"
        self.assertEqual(df.audit_html(good, "renalshield/index.html"), [])

    def test_little_light_firewall_blocks_vorath_and_adult_bleed(self) -> None:
        bad = "<html><body><h1>VORATH Bedtime Stories with Blazin' Beaver</h1></body></html>"
        hits = df.audit_html(bad, "little-light-library/index.html")
        self.assertGreaterEqual(len(hits), 2)

        good = "<html><body><h1>Pip the Lantern Moth</h1><p>Gentle bedtime stories for every family.</p></body></html>"
        self.assertEqual(df.audit_html(good, "little-light-library/index.html"), [])

    def test_spacecash_and_minecraft_firewalls(self) -> None:
        bad_sc = "<html><body><p>Buy SpaceCash gold bullion for guaranteed returns.</p></body></html>"
        self.assertGreaterEqual(len(df.audit_html(bad_sc, "spacecash/index.html")), 2)
        good_sc = "<html><body><p>SpaceCash is an Apache-2.0 non-monetary open protocol.</p></body></html>"
        self.assertEqual(df.audit_html(good_sc, "spacecash/index.html"), [])

        bad_mc = "<html><body><p>Join our Sovereign Minecraft realm with donor perks.</p></body></html>"
        self.assertGreaterEqual(len(df.audit_html(bad_mc, "minecraft/index.html")), 2)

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

    def test_script_style_and_negation_do_not_false_positive(self) -> None:
        html = (
            "<html><head><style>.coogi{color:red}</style><script>const x='Sable Vael';</script></head>"
            "<body><p>Zero COOGI wording appears here; Carmine Dusk is never Aunt Vorath.</p></body></html>"
        )
        self.assertEqual(df.audit_html(html, "vorath2028/index.html"), [])

    def test_quarantine_ratchet_only_shrinks(self) -> None:
        results = {"a/index.html": ["hit"], "b/index.html": [], "c/index.html": ["hit"]}
        ev = df.evaluate_quarantine(results, current_q={"a/index.html", "b/index.html"}, base_q={"a/index.html"})
        self.assertEqual(ev["new"], ["c/index.html"])
        self.assertEqual(ev["stale"], ["b/index.html"])
        self.assertEqual(ev["added"], ["b/index.html"])


if __name__ == "__main__":
    unittest.main()
