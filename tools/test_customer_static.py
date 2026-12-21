"""Synthetic failures for customer journeys and the unchanged arcade inventory."""
import hashlib
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import verify_home_static as home
import verify_hire_static as hire
import verify_arcade_static as arcade


class CustomerStaticTests(unittest.TestCase):
    def setUp(self):
        # Small synthetic files live only within this checkout for the test lifetime.
        self.scratch = tempfile.TemporaryDirectory(prefix=".static-verifier-test-", dir=Path(__file__).resolve().parent)
        self.addCleanup(self.scratch.cleanup)
        self.root = Path(self.scratch.name).resolve()
        self.path = self.write("index.html", '<!doctype html><title>Small &amp; clear</title><link rel="canonical" href="https://northstarprime.net/"><main id="main"><h1>Hello</h1></main>')

    def write(self, name, text):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
        return path

    def row(self, name):
        raw = home.canonical_bytes(self.root / name)
        return {"relative_path": name, "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()}

    def test_compact_complete_page_passes_without_size_threshold(self):
        self.assertLess(self.path.stat().st_size, 500)
        home.check_identity(home.read_page(self.path), "Small & clear", home.ORIGIN + "/")

    def test_wrong_or_duplicate_canonical_fails(self):
        html = self.path.read_text(encoding="utf-8")
        for mutation in (html.replace(home.ORIGIN, "https://wrong.example"),
                         html + '<link rel="canonical" href="https://northstarprime.net/">'):
            with self.subTest(mutation=mutation), self.assertRaises(SystemExit):
                home.check_identity(home.Page(mutation), "Small & clear", home.ORIGIN + "/")

    def test_missing_route_and_fragment_fail_even_with_allowed_prefix(self):
        for link in ("/arcade/missing/", "#missing"):
            with self.subTest(link=link), self.assertRaises(SystemExit):
                home.check_local_links(self.root, self.path, home.Page(f'<a href="{link}">Go</a>'))

    def test_relative_query_and_cross_page_fragment_resolve(self):
        self.write("hire/index.html", '<section id="how">Steps</section>')
        page = home.Page('<a href="hire/?utm_source=test#how">Go</a>')
        home.check_local_links(self.root, self.path, page)

    def test_resources_include_css_imports_srcset_and_share_image(self):
        self.write("static/site.css", '@import "more.css"; body{background:url(bg.png)}')
        self.write("static/more.css", '@font-face{src:url(font.woff2)}')
        for name in ("bg.png", "font.woff2", "small.png", "large.png", "share.png"):
            self.write("static/" + name, "synthetic")
        page = home.Page('<link rel="stylesheet" href="/static/site.css"><img srcset="/static/small.png 1x, /static/large.png 2x"><meta property="og:image" content="https://northstarprime.net/static/share.png">')
        expected = {"static/" + name for name in ("site.css", "more.css", "bg.png", "font.woff2", "small.png", "large.png", "share.png")}
        self.assertEqual(home.collect_local_assets(self.root, self.path, page), expected)

    def test_missing_or_remote_resource_fails(self):
        for url in ("/static/missing.png", "https://cdn.example/image.png"):
            with self.subTest(url=url), self.assertRaises(SystemExit):
                home.collect_local_assets(self.root, self.path, home.Page(f'<img src="{url}">'))

    def test_omitted_duplicate_or_unreferenced_resource_fails(self):
        self.write("style.css", "body{}")
        row = self.row("style.css")
        for rows, refs in (([], {"style.css"}), ([row, row], {"style.css"}), ([row], set())):
            with self.subTest(rows=rows), self.assertRaises(SystemExit):
                home.check_asset_manifest(self.root, rows, refs)

    def test_same_size_resource_corruption_fails(self):
        self.write("image.png", "AAAA")
        row = self.row("image.png")
        self.write("image.png", "BBBB")
        with self.assertRaises(SystemExit):
            home.check_asset_manifest(self.root, [row], {"image.png"})

    def test_canonical_lf_hash_accepts_windows_checkout(self):
        self.write("site.css", "body{}\n")
        row = self.row("site.css")
        (self.root / "site.css").write_bytes(b"body{}\r\n")
        self.assertEqual(home.check_frozen_row(self.root, row), len(b"body{}\n"))

    def test_manifest_path_escape_fails_before_read(self):
        with self.assertRaises(SystemExit):
            home.check_frozen_row(self.root, {"relative_path": "../outside", "bytes": 0, "sha256": ""})
        with patch.object(arcade, "ROOT", self.root), self.assertRaises(SystemExit):
            arcade.check_row({"relative_path": "../outside"}, "asset")

    def test_legacy_game_hash_remains_enforced(self):
        self.write("game.html", "AAAA")
        row = self.row("game.html")
        game = {"output_relative": row["relative_path"], "output_bytes": row["bytes"], "output_sha256": row["sha256"]}
        with patch.object(arcade, "ROOT", self.root):
            arcade.check_row(game, "game")
            self.write("game.html", "BBBB")
            with self.assertRaises(SystemExit):
                arcade.check_row(game, "game")

    def test_catalog_dispositions_exactly_match_both_lanes(self):
        games = [{"slug": "one", "route": "/arcade/custom/one"}]
        delegated = [{"slug": "archive", "route": "/arcade/custom/archive"}]
        catalog = {"count": 2, "games": games + delegated}
        arcade.check_catalog_dispositions(games, delegated, catalog)
        for mutation in (
            {"count": 2, "games": games + games},
            {"count": 1, "games": games},
            {"count": 2, "games": [games[0], {"slug": "archive", "route": "/wrong"}]},
        ):
            with self.subTest(mutation=mutation), self.assertRaises(SystemExit):
                arcade.check_catalog_dispositions(games, delegated, mutation)

    def test_missing_workshop_game_and_local_delegated_stub_fail(self):
        games = [{"route": "/arcade/custom/one"}]
        delegated = [{"route": "/arcade/custom/archive", "fallback_url": "https://app.northstarprime.net/arcade/custom/archive"}]
        links = ["/arcade/custom/one/", delegated[0]["fallback_url"]]
        arcade.check_workshop_links(links, games, delegated)
        for mutation in (links[1:], links[:1], links + ["/arcade/custom/archive/"]):
            with self.subTest(mutation=mutation), self.assertRaises(SystemExit):
                arcade.check_workshop_links(mutation, games, delegated)

    def test_all_hire_offers_need_exact_campaign_and_destination(self):
        links = [f"https://northstarprime.net{route}?utm_source=northstarprime.net&utm_medium=owned_hire&utm_campaign=institutional_pilot&utm_content={content}" for route, content in hire.OFFER_ROUTES.items()]
        hire.check_offer_links(links)
        for mutation in (links[:-1], [s.replace("institutional_pilot", "old_campaign") for s in links],
                         [s.replace("/hire/failure-map/?", "/hire/unknown?") for s in links]):
            with self.subTest(mutation=mutation), self.assertRaises(SystemExit):
                hire.check_offer_links(mutation)

    def test_vorath_interactive_oracle_route_stays_free(self):
        repo_root = Path(__file__).resolve().parents[1]
        oracle_path = repo_root / "oracle" / "index.html"
        self.assertTrue(oracle_path.is_file(), "oracle/index.html must exist")
        page = home.read_page(oracle_path)
        home.check_identity(
            page,
            "VORATH Interactive Oracle — Free 3-Card Tarot Reading & Custom Relic Generator — NorthStar Prime",
            "https://northstarprime.net/oracle/",
        )
        home.check_local_links(repo_root, oracle_path, page)
        assets = home.collect_local_assets(repo_root, oracle_path, page)
        self.assertIn("static/front-door.css", assets)
        self.assertIn("tarot/oracle/cards/card-back-eye.webp", assets)

        html = oracle_path.read_text(encoding="utf-8")
        for lens in ("Creative Forge &amp; Mastery", "Shadow &amp; Transmutation", "Horizon &amp; Sovereign Path", "Dark Carnival &amp; Voxel Alchemy"):
            self.assertIn(lens, html)
        self.assertIn("/tarot/oracle/", html)

        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        sitemap_xml = (repo_root / "sitemap.xml").read_text(encoding="utf-8")
        self.assertIn('href="/oracle/"', links_html)
        self.assertIn("<loc>https://northstarprime.net/oracle/</loc>", sitemap_xml)

    def test_store_and_merch_show_only_verified_live_offers(self):
        # Owner approved 2026-12-20T03:48Z (make-sell-promo-4waves-dec19) & 2026-12-20T08:05Z (printful-quick-store-terms-and-slug-dec20):
        # Wire verified live third-party offers (5 Printful Quick Store garments + 54 Zazzle + 2 Amazon KDP books + Ko-fi) onto /store/ & /merch/
        # while keeping parked Gumroad, private printful.com drafts, and Redbubble strictly off.
        repo_root = Path(__file__).resolve().parents[1]
        for rel, title, canonical in (
            ("store/index.html", "Verified Live Store — NorthStar Prime", "https://northstarprime.net/store/"),
            ("merch/index.html", "Live Merch & Print-on-Demand — NorthStar Prime", "https://northstarprime.net/merch/"),
        ):
            page_path = repo_root / rel
            page = home.read_page(page_path)
            home.check_identity(page, title, canonical)
            home.check_local_links(repo_root, page_path, page)
            html = page_path.read_text(encoding="utf-8")
            self.assertNotIn("The shop is closed", html, rel)
            self.assertIn('id="store-gift-shelf"', html, rel)
            self.assertIn('/static/front/nsp-src-attribution.js', html, rel)
            for link in (
                "https://northstarprime.printful.me/",
                "https://www.zazzle.com/store/unclevorath420",
                "https://www.amazon.com/dp/B0HV6Z8Y1C",
                "https://www.amazon.com/dp/B0HV4Y1M7P",
                "https://ko-fi.com/northstarprime",
            ):
                self.assertIn(link, html, f"{rel} missing verified live offer {link}")
            self.assertNotIn("arcade-1200x630.jpg", html, f"{rel} must not reuse the arcade OG cover")
            self.assertIn("https://northstarprime.net/static/og/verified-store-1376x720.jpg", html, f"{rel} missing storefront OG cover")
            self.assertTrue((repo_root / "static/og/verified-store-1376x720.jpg").is_file(), "missing static/og/verified-store-1376x720.jpg")
            html_low = html.lower()
            for gone in ("gumroad", "printful.com", "redbubble", "ItemList", "Add to cart"):
                self.assertNotIn(gone.lower(), html_low, f"{rel} still mentions parked/unlinked {gone!r}")
            self.assertLess(len(html), 8000, f"{rel} must stay short")
        merch_html = (repo_root / "merch" / "index.html").read_text(encoding="utf-8")
        for sku_url in (
            "https://northstarprime.printful.me/product/vorath-rainbow-chrome-dragon-prism-heavy-hoodie",
            "https://northstarprime.printful.me/product/vorath-eye-portal-heavy-long-sleeve",
            "https://northstarprime.printful.me/product/vorath-rainbow-dragon-boxy-tee",
            "https://northstarprime.printful.me/product/rich-yn-club-99-chromatic-prism-mesh-jersey",
            "https://northstarprime.printful.me/product/vorath-uv-blacklight-cyber-eye-moth-boxy-tee",
            "https://northstarprime.printful.me/product/vorath-gothic-rainbow-prism-eye-portal-heavy-hoodie",
            "https://northstarprime.printful.me/product/vorath-uv-blacklight-cyber-eye-moth-heavy-hoodie",
        ):
            self.assertIn(sku_url, merch_html, f"merch/index.html missing Rule-65-PASSED garment {sku_url}")
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        for link in ('href="/arcade/"', "kickstarter.com/projects/vorathicprocession/", 'href="/music/"', 'href="/hire/"'):
            self.assertIn(link, store_html)

    def test_ue58_off_sale_covers_stay_in_repo_but_not_on_pages(self):
        # Off sale 2026-12-14 (Andrew): games are not on the paid list. Cover files stay so the editions can return.
        repo_root = Path(__file__).resolve().parents[1]
        ue58_covers = (
            "games/assets/ue58_oilslick_sanctum_cover.webp",
            "games/assets/ue58_vorath_hearth_cover.webp",
            "games/assets/ue58_vorath_souls_cover.webp",
            "games/assets/ue58_loomwheel_hyperdrift_cover.webp",
        )
        for rel in ue58_covers:
            self.assertTrue((repo_root / rel).is_file(), f"Missing UE 5.8 cover {rel}")

        for route in ("games/index.html", "store/index.html", "arcade/index.html", "links/index.html"):
            page_path = repo_root / route
            html = page_path.read_text(encoding="utf-8")
            home.check_local_links(repo_root, page_path, home.read_page(page_path))
            for rel in ue58_covers:
                self.assertNotIn(f"/{rel}", html, f"{route} still shows off-sale /{rel}")
            self.assertNotIn("ue58-desktop-suite", html, f"{route} still has the UE 5.8 suite anchor")

        games_html = (repo_root / "games" / "index.html").read_text(encoding="utf-8")
        self.assertIn("/games/assets/thumb_quantum_pinball.webp", games_html)

    def test_links_page_offers_nothing_for_sale(self):
        repo_root = Path(__file__).resolve().parents[1]
        links_path = repo_root / "links" / "index.html"
        home.check_local_links(repo_root, links_path, home.read_page(links_path))
        html = links_path.read_text(encoding="utf-8")
        for gone in ("gumroad.com/l/", "zazzle.com/", "printful.com/", "redbubble.com/", "etsy.com"):
            self.assertNotIn(gone, html)
        for gone in ('href="/merch/', 'href="/store', 'href="/chromatic', 'href="/3d-prints/'):
            self.assertNotIn(gone, html)
        self.assertNotRegex(html, r"\$(?:34|54|64|86)\b", "a merch price is still on /links/")
        for link in (
            'href="/comics/superjew-league-of-chutzpah/"', 'href="/hire/"', 'href="/voiceover/"',
            'href="/shorts-editing/"', 'href="/gift-songs/"', 'href="/chronicle-of-all-time/"',
        ):
            self.assertIn(link, html)
        self.assertIn("REFRACTION v2.0", html)

    def test_holidays_music_software_and_homes_sell_nothing(self):
        repo_root = Path(__file__).resolve().parents[1]
        for route in ("holidays", "music", "software", "es", "cs", "ja", "ko", "ru", "zh"):
            page_path = repo_root / route / "index.html"
            html = page_path.read_text(encoding="utf-8")
            self.assertNotIn("gumroad.com/l/", html, route)
            home.check_local_links(repo_root, page_path, home.read_page(page_path))
        software = (repo_root / "software" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("pro kits", software)
        self.assertNotIn("DAST-360", software)

    def test_translated_contact_pages_take_no_direct_payment_for_goods(self):
        repo_root = Path(__file__).resolve().parents[1]
        for route in ("contact", "es/contact", "cs/contact", "ja/contact", "ko/contact", "ru/contact", "zh/contact"):
            html = (repo_root / route / "index.html").read_text(encoding="utf-8")
            self.assertIn("$NEOCHROME99", html, route)
            self.assertIn("175", html, route)
            self.assertNotRegex(html, r"85\s?\$|\$85", f"{route} still asks for the old tarot price")

    def test_closed_shop_pages_are_noindex_and_short(self):
        repo_root = Path(__file__).resolve().parents[1]
        for route in ("chromatic", "3d-prints", "stream-overlays"):
            html = (repo_root / route / "index.html").read_text(encoding="utf-8")
            self.assertIn("The shop is closed", html, route)
            self.assertIn('<meta name="robots" content="noindex,follow">', html, route)
            self.assertLess(len(html), 8000, route)

    def test_game_counts_and_the_arcade_sitemap_follow_the_catalog(self):
        import build_arcade_sitemap
        import sync_arcade_counts
        self.assertEqual(sync_arcade_counts.main_check(), [], "a page states a wrong number of games; run tools/sync_arcade_counts.py")
        self.assertEqual(build_arcade_sitemap.main_check(), "", "run tools/build_arcade_sitemap.py")

    def test_stickerforge_takes_no_orders_and_shows_no_price(self):
        import verify_stickerforge_catalog
        self.assertEqual(verify_stickerforge_catalog.verify()["status"], "PASS")

    def test_the_order_check_rejects_an_order_link_and_a_price(self):
        import verify_stickerforge_catalog as v
        for bad in ('<a class="order-link" href="/contact/">Request this sticker</a>', "<p>Printed to order; price confirmed</p>", "<p>$4.50</p>", '<a href="/chromatic?item=x">Order</a>'):
            with self.assertRaises(AssertionError, msg=bad):
                v.assert_no_ordering(bad, "x")

    def test_the_shop_closed_rules_hold_on_every_page(self):
        """Runs tests/test_no_gumroad_purchase_20261214.py (plain functions) so CI needs no pytest."""
        import importlib.util
        path = Path(__file__).resolve().parents[1] / "tests" / "test_no_gumroad_purchase_20261214.py"
        spec = importlib.util.spec_from_file_location("shop_closed_rules", path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        names = [n for n in dir(module) if n.startswith("test_")]
        self.assertGreaterEqual(len(names), 10)
        for name in names:
            with self.subTest(name):
                getattr(module, name)()

if __name__ == "__main__":
    unittest.main()
