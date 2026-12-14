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

    def test_store_shelf_and_jsonld_consistent(self) -> None:
        shtml = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="i-love-mom-atelier-shelf"', shtml)
        expected_cards = [
            "card-i-love-mom-gallery",
            "card-i-love-mom-vol1",
            "card-i-love-mom-vol2",
            "card-i-love-mom-vol3",
            "card-i-love-mom-vol4-ryn-crucifix",
            "card-i-love-mom-bundle24",
            "card-i-love-mom-custom",
        ]
        for cid in expected_cards:
            self.assertIn(f'id="{cid}"', shtml, f"Missing shelf card {cid}")
        self.assertIn("rich-yn-x-i-love-mom-x-crucifix-atelier", shtml)
        self.assertIn("cover_vol04_1600x900.webp", shtml)

        m = re.search(
            r'<script type="application/ld\+json">(\{"@context":"https://schema\.org","@type":"ItemList"[\s\S]*?\})</script>',
            shtml,
        )
        self.assertIsNotNone(m, "Missing ItemList JSON-LD in store/index.html")
        ld = json.loads(m.group(1))
        self.assertEqual(ld["numberOfItems"], len(ld["itemListElement"]))
        self.assertEqual(ld["numberOfItems"], 104)
        self.assertEqual([e["position"] for e in ld["itemListElement"]], list(range(1, 105)))

    def test_links_rich_yn_and_sitemap_wired(self) -> None:
        lhtml = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
        self.assertIn("/store/#i-love-mom-atelier-shelf", lhtml)
        self.assertIn("/stickerforge/i-love-mom/", lhtml)
        self.assertIn("32 Original 300-DPI Designs", lhtml)
        mom_html = (ROOT / "stickerforge" / "i-love-mom" / "index.html").read_text(encoding="utf-8")
        self.assertIn("Explore 32 original 300-DPI transparent die-cut I LOVE MOM artworks", mom_html)
        ryhtml = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
        self.assertIn("rich-yn-x-i-love-mom-x-crucifix-atelier", ryhtml)
        self.assertIn("cover_vol04_1600x900.webp", ryhtml)
        self.assertIn("/stickerforge/i-love-mom/", ryhtml)
        sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        self.assertIn("https://northstarprime.net/stickerforge/i-love-mom/", sm)

    def test_art_comes_first_and_every_design_can_be_bought(self) -> None:
        text = (ROOT / "stickerforge" / "i-love-mom" / "index.html").read_text(encoding="utf-8")
        self.assertLess(text.index('class="hero-art"'), text.index('class="vault-bar"'))
        for src in re.findall(r'src="(assets/top_[^"]+)"', text):
            self.assertTrue((ROOT / "stickerforge" / "i-love-mom" / src).is_file(), src)
        store = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
        cards = re.findall(r'<article class="mom-card" data-vol="(vol\d\d)".*?</article>', text, re.S)
        self.assertEqual(len(cards), 32)
        links = re.findall(
            r'class="card-buy" href="https://andrewcog\.gumroad\.com/l/([\w-]+)\?[^"]+"[^>]*>Get it in Vol\. (\d) &middot; \$(\d+)</a>', text
        )
        self.assertEqual([f"vol0{v}" for _, v, _ in links], cards)
        for slug, _, price in set(links):
            card = next(c for c in re.findall(r'<a class="card".*?</a>', store, re.S) if f"/l/{slug}?" in c)
            self.assertRegex(card, rf"USD \${price}(?!\d)")


if __name__ == "__main__":
    unittest.main(verbosity=2)
