"""Storefront & gallery integrity tests for I LOVE MOM Timeless Universal Atelier (Vols. 1-3, 24 Designs)."""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class ILoveMomStorefrontTests(unittest.TestCase):
    def test_gallery_page_and_webps_present(self) -> None:
        page = ROOT / "stickerforge" / "i-love-mom" / "index.html"
        self.assertTrue(page.is_file(), "Missing stickerforge/i-love-mom/index.html")
        text = page.read_text(encoding="utf-8")
        for token in (
            "<nav ",
            "<header ",
            "<main ",
            "<footer>",
            "@media (forced-colors: active)",
            "https://northstarprime.net/stickerforge/i-love-mom/",
            "cover_bundle_24_1600x900.webp",
            "Please do not resell, share or redistribute them.",
            "All 24",
            "Japanese Gold Maki-e — お母さん",
        ):
            self.assertIn(token, text, f"Missing expected token: {token}")

        # Vols. 1-3 only (24 designs); no Vol. 4 and no 'thank you' in Japanese title
        self.assertNotIn('data-vol-btn="vol04"', text)
        self.assertNotIn("vol04_", text)
        self.assertNotIn("cover_vol04_1600x900.webp", text)
        self.assertNotIn("32 Original", text)
        self.assertNotIn("お母さんありがとう", text)

        assets_dir = ROOT / "stickerforge" / "i-love-mom" / "assets"
        webps = sorted(assets_dir.glob("*.webp"))
        self.assertEqual(len(webps), 29, f"Expected 24 stickers + 5 covers = 29 WebPs, got {len(webps)}")
        self.assertFalse(any("vol04" in p.name for p in webps), "Vol 4 asset leaked into PR 674")
        total_mb = sum(p.stat().st_size for p in webps) / (1024 * 1024)
        self.assertLess(total_mb, 4.5, f"WebP assets too heavy: {total_mb:.2f} MB")

    def test_store_shelf_and_jsonld_consistent(self) -> None:
        shtml = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="i-love-mom-atelier-shelf"', shtml)
        expected_cards = [
            "card-i-love-mom-gallery",
            "card-i-love-mom-vol1",
            "card-i-love-mom-vol2",
            "card-i-love-mom-vol3",
            "card-i-love-mom-bundle24",
            "card-i-love-mom-custom",
        ]
        for cid in expected_cards:
            self.assertIn(f'id="{cid}"', shtml, f"Missing shelf card {cid}")
        self.assertNotIn('id="card-i-love-mom-vol4-ryn-crucifix"', shtml)
        self.assertNotIn("rich-yn-x-i-love-mom-x-crucifix-atelier", shtml)
        self.assertNotIn("cover_vol04_1600x900.webp", shtml)

        m = re.search(
            r'<script type="application/ld\+json">(\{"@context":"https://schema\.org","@type":"ItemList"[\s\S]*?\})</script>',
            shtml,
        )
        self.assertIsNotNone(m, "Missing ItemList JSON-LD in store/index.html")
        ld = json.loads(m.group(1))
        self.assertEqual(ld["numberOfItems"], len(ld["itemListElement"]))
        self.assertEqual(ld["numberOfItems"], 103)
        self.assertEqual([e["position"] for e in ld["itemListElement"]], list(range(1, 104)))

    def test_links_and_sitemap_wired(self) -> None:
        lhtml = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
        self.assertIn("/store/#i-love-mom-atelier-shelf", lhtml)
        self.assertIn("/stickerforge/i-love-mom/", lhtml)
        self.assertIn("24 Original 300-DPI Vaults", lhtml)
        self.assertNotIn("32 Original", lhtml)
        sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        self.assertIn("https://northstarprime.net/stickerforge/i-love-mom/", sm)


if __name__ == "__main__":
    unittest.main(verbosity=2)
