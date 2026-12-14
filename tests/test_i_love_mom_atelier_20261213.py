"""Storefront & gallery integrity tests for I LOVE MOM Timeless Universal Atelier (Vols. 1-4, 32 Designs)."""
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
            "All 32",
            'data-vol-btn="vol04"',
            "vol04_03_ryn_ilm_ca_iced_cuban_cross_heart.webp",
            "rich-yn-x-i-love-mom-x-crucifix-atelier",
            "Japanese Gold Maki-e — お母さん",
        ):
            self.assertIn(token, text, f"Missing expected token: {token}")

        self.assertNotIn("お母さんありがとう", text)

        assets_dir = ROOT / "stickerforge" / "i-love-mom" / "assets"
        webps = sorted(assets_dir.glob("*.webp"))
        self.assertEqual(len(webps), 43, f"Expected 32 stickers + 6 covers + 5 small top pictures = 43 WebPs, got {len(webps)}")
        vol04_webps = [p for p in webps if "vol04" in p.name]
        self.assertEqual(len(vol04_webps), 9, f"Expected 8 Vol. 4 stickers + 1 cover = 9 WebPs, got {len(vol04_webps)}")
        total_mb = sum(p.stat().st_size for p in webps) / (1024 * 1024)
        self.assertLess(total_mb, 6.0, f"WebP assets too heavy: {total_mb:.2f} MB")

if __name__ == "__main__":
    unittest.main(verbosity=2)
