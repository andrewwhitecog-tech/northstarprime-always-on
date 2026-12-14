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

    def test_vorath_interactive_oracle_route_and_storefront_funnel(self):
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
        for cta in (
            "https://northstarprime.net/tarot/",
            "https://andrewcog.gumroad.com/l/acid-voxel-halloween-45-pack",
            "https://andrewcog.gumroad.com/l/vdquzp",
            "/store/",
            "/tarot/oracle/",
        ):
            self.assertIn(cta, html)

        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        sitemap_xml = (repo_root / "sitemap.xml").read_text(encoding="utf-8")
        self.assertIn('href="/oracle/"', store_html)
        self.assertIn('href="/oracle/"', links_html)
        self.assertIn("<loc>https://northstarprime.net/oracle/</loc>", sitemap_xml)

    def test_merch_lookbook_links_point_to_model_specs(self):
        root = Path(__file__).resolve().parents[1]
        merch_path = root / "merch" / "index.html"
        merch_html = merch_path.read_text(encoding="utf-8")
        lookbook = home.read_page(root / "3d-prints" / "index.html")
        self.assertIn("NorthStar Atelier", merch_html)
        self.assertIn("Capsule 01", merch_html)
        # NSA-03 and NSA-04 tees were unpublished on Gumroad 2026-12-08; only the two hoodies stay listed.
        for sku in ("NSA-01", "NSA-02"):
            self.assertIn(sku, merch_html)
        for sku in ("NSA-03", "NSA-04"):
            self.assertNotIn(sku, merch_html)
        for slug in (
            "NSA-01_vorath_sovereign_astrolabe_hoodie",
            "NSA-02_rich_yn_vault_tapestry_hoodie",
        ):
            for view in ("back", "front"):
                rel = f"merch/assets/{slug}_{view}.webp"
                self.assertTrue((root / rel).is_file(), f"Missing capsule editorial asset {rel}")
                self.assertIn(f"/{rel}", merch_html)
        for sku_id in ("img-nsa-01", "img-nsa-02"):
            self.assertIn(f'data-img="{sku_id}"', merch_html)
        rich_yn_page = home.read_page(root / "rich-yn" / "index.html")
        home.check_local_links(root, root / "rich-yn" / "index.html", rich_yn_page)
        home.check_local_links(root, merch_path, home.read_page(merch_path))
        self.assertIn("wb-reveler-75", lookbook.ids)

    def test_og_product_covers_store_and_holidays_routes(self):
        repo_root = Path(__file__).resolve().parents[1]
        store_path = repo_root / "store" / "index.html"
        holidays_path = repo_root / "holidays" / "index.html"
        store_page = home.read_page(store_path)
        home.check_identity(store_page, "Store — NorthStar Prime", "https://northstarprime.net/store/")
        home.check_local_links(repo_root, store_path, store_page)
        store_assets = home.collect_local_assets(repo_root, store_path, store_page)
        expected_store_covers = {
            "static/front/store/sacred-calendar-2027-cover.webp",
            "static/front/store/vorath-tarot-78-card-deck-cover.webp",
            "static/front/store/vorathic-coloring-book-wallpapers-cover.webp",
            "static/front/store/night-of-the-open-eye-cover.webp",
            "static/front/store/acid-voxel-halloween-titled-cover.webp",
            "static/front/store/sigil-wallpapers-vol1-cover.webp",
            "static/front/store/sacred-geometry-vault-cover.webp",
            "static/front/store/vorath-pumpkin-carving-plans-cover.webp",
            "static/front/store/vorath-reveler-stl-miniature-cover.webp",
            "static/front/store/lineage-of-light-advent-cover.webp",
            "static/front/store/lineage-of-light-ornaments-cover.webp",
            "static/front/store/season-of-lights-cover.webp",
            "static/front/store/vorath-stream-overlay-pack-cover.webp",
            "static/front/store/little-light-library-50-books-cover.webp",
        }
        self.assertTrue(expected_store_covers.issubset(store_assets))

        store_html = store_path.read_text(encoding="utf-8")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        for url in (
            "https://andrewcog.gumroad.com/l/ispvpe",
            "https://andrewcog.gumroad.com/l/ehzznt",
            "/little-light-library/",
        ):
            self.assertIn(url, store_html)
            self.assertIn(url, links_html)
        self.assertIn("https://andrewcog.gumroad.com/l/hfpzxt", links_html)

        holidays_html = holidays_path.read_text(encoding="utf-8")
        for cover in (
            "/static/front/store/vorath-pumpkin-carving-plans-cover.webp",
            "/static/front/store/night-of-the-open-eye-cover.webp",
            "/static/front/store/acid-voxel-halloween-titled-cover.webp",
            "/static/front/store/lineage-of-light-advent-cover.webp",
            "/static/front/store/lineage-of-light-ornaments-cover.webp",
            "/static/front/store/season-of-lights-cover.webp",
        ):
            self.assertIn(cover, holidays_html)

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

        for route in ("games/index.html", "store/index.html", "arcade/index.html"):
            page_path = repo_root / route
            html = page_path.read_text(encoding="utf-8")
            home.check_local_links(repo_root, page_path, home.read_page(page_path))
            for rel in ue58_covers:
                self.assertNotIn(f"/{rel}", html, f"{route} still shows off-sale /{rel}")
            self.assertNotIn("ue58-desktop-suite", html, f"{route} still has the UE 5.8 suite anchor")

        games_html = (repo_root / "games" / "index.html").read_text(encoding="utf-8")
        self.assertIn("/games/assets/thumb_quantum_pinball.webp", games_html)

        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="card-warband-refraction-v2"', store_html)
        self.assertIn('id="card-superjew-vol1-comics"', store_html)

        links_path = repo_root / "links" / "index.html"
        links_html = links_path.read_text(encoding="utf-8")
        home.check_local_links(repo_root, links_path, home.read_page(links_path))
        self.assertNotIn('ue58-desktop-suite', links_html)
        self.assertIn('href="/comics/superjew-league-of-chutzpah/"', links_html)
        self.assertIn("REFRACTION v2.0", links_html)

    def test_atelier_cap01_live_checkouts_and_ckd_kitchen_v02_no_free_pdf(self):
        repo_root = Path(__file__).resolve().parents[1]
        merch_html = (repo_root / "merch" / "index.html").read_text(encoding="utf-8")
        rich_yn_html = (repo_root / "rich-yn" / "index.html").read_text(encoding="utf-8")
        for url in (
            "https://andrewcog.gumroad.com/l/nsa-01-sovereign-astrolabe-hoodie",
            "https://andrewcog.gumroad.com/l/nsa-02-rich-yn-vault-tapestry-hoodie",
        ):
            self.assertIn(url, merch_html, f"/merch/ missing live Atelier checkout {url}")
        self.assertIn(
            "https://andrewcog.gumroad.com/l/nsa-02-rich-yn-vault-tapestry-hoodie",
            rich_yn_html,
            "/rich-yn/ missing live Atelier checkout for NSA-02",
        )
        # Unpublished on Gumroad 2026-12-08: no page may send buyers to these checkouts.
        for dead in ("/l/nsa-03-bad-manners-bullion-lounge-tee", "/l/nsa-04-dark-carnival-coalition-tee"):
            for label, html_doc in (("merch", merch_html), ("rich-yn", rich_yn_html)):
                self.assertNotIn(dead, html_doc, f"/{label}/ still links unpublished {dead}")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        for label, html_doc in (("merch", merch_html), ("rich-yn", rich_yn_html), ("store", store_html), ("links", links_html)):
            self.assertNotIn("paused pending relist", html_doc.lower(), f"/{label}/ still shows stale NSA-02 paused text")
            self.assertNotIn("nsa-02 paused", html_doc.lower(), f"/{label}/ still shows stale NSA-02 paused text")
        zazzle_store = "https://www.zazzle.com/store/unclevorath420"
        self.assertIn(zazzle_store, merch_html, "/merch/ missing Zazzle UncleVorath420 store link")
        self.assertIn(zazzle_store, links_html, "/links/ missing Zazzle UncleVorath420 store link")
        for orn_id in (
            "256120521715354761",
            "256135568484068121",
            "256823017059592054",
            "256403299973979512",
            "256234343454033328",
            "256447559375545565",
            "256472172404006724",
            "256629493248982766",
        ):
            self.assertIn(orn_id, merch_html, f"/merch/ missing live Zazzle V2 ornament {orn_id}")
        for retired_orn_id in (
            "256976112777324551",
            "256762407291907174",
            "256893606268970508",
            "256263757760384504",
            "256431293453572615",
            "256802906108193875",
            "256775085658273028",
            "256269875495964851",
        ):
            self.assertNotIn(retired_orn_id, merch_html, f"/merch/ still links retired hidden ornament {retired_orn_id}")
        for legacy in ("400gsm", "280gsm", "jacquard", "cut-and-sew", "g-wagon", "armored suv"):
            self.assertNotIn(legacy, merch_html.lower(), f"/merch/ leaked retired claim {legacy!r}")
            self.assertNotIn(legacy, rich_yn_html.lower(), f"/rich-yn/ leaked retired claim {legacy!r}")

        ckd_path = repo_root / "ckd-kitchen" / "index.html"
        ckd_html = ckd_path.read_text(encoding="utf-8")
        home.check_local_links(repo_root, ckd_path, home.read_page(ckd_path))
        self.assertIn('href="/static/downloads/Digital_MasterCook_Book_Freeware_v09.html"', ckd_html)
        self.assertIn('href="/static/downloads/Digital_MasterCook_Deluxe_Illustrated_Edition.html"', ckd_html)
        self.assertNotIn("commercial edition", ckd_html.lower())
        self.assertNotIn("not distributed as a free", ckd_html.lower())
        self.assertNotIn(".pdf", ckd_html.lower())
        self.assertNotIn("raw.githubusercontent.com", ckd_html.lower())
        self.assertNotIn("vorath", ckd_html.lower())
        self.assertIn("MasterCook v02", ckd_html)
        self.assertIn("2,337", ckd_html)
        self.assertIn('href="/contact/?subject=MasterCook', ckd_html)
        self.assertIn('href="/renalshield/"', ckd_html)


    def test_store_jsonld_unique_urls_and_font_studio_master(self):
        import json, re
        from collections import Counter

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        blocks = re.findall(
            r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',
            store_html,
            re.S,
        )
        item_lists = [json.loads(b) for b in blocks if '"ItemList"' in b]
        self.assertEqual(len(item_lists), 1)
        els = item_lists[0]["itemListElement"]
        self.assertEqual(item_lists[0].get("numberOfItems"), len(els))
        self.assertEqual([e["position"] for e in els], list(range(1, len(els) + 1)))
        urls = [e["item"]["url"] for e in els]
        dups = {u: c for u, c in Counter(urls).items() if c > 1}
        self.assertEqual(dups, {}, f"Duplicate /store/ JSON-LD URLs: {dups}")
        alias_map = {
            "https://andrewcog.gumroad.com/l/cihqdr": "https://andrewcog.gumroad.com/l/acid-voxel-halloween-45-pack",
        }
        canonical_urls = [alias_map.get(u, u) for u in urls]
        alias_dups = {u: c for u, c in Counter(canonical_urls).items() if c > 1}
        self.assertEqual(alias_dups, {}, f"Alias-duplicate /store/ JSON-LD products: {alias_dups}")
        self.assertNotIn("https://andrewcog.gumroad.com/l/cihqdr", urls)
        tp4 = [e["item"] for e in els if e["item"]["url"] == "https://andrewcog.gumroad.com/l/vorath-death-metal-font-studio-master"]
        self.assertEqual(len(tp4), 1)
        self.assertEqual(float(tp4[0]["offers"]["price"]), 19.0)

    def test_acid_voxel_fulfillment_copy_matches_live_gumroad_pdf(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("220 MB ZIP", store_html)
        self.assertNotIn("https://andrewcog.gumroad.com/l/cihqdr", store_html)
        blocks = re.findall(
            r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',
            store_html,
            re.S,
        )
        item_lists = [json.loads(b) for b in blocks if '"ItemList"' in b]
        self.assertEqual(len(item_lists), 1)
        av_items = [
            e["item"]
            for e in item_lists[0]["itemListElement"]
            if e["item"]["url"] == "https://andrewcog.gumroad.com/l/acid-voxel-halloween-45-pack"
        ]
        self.assertEqual(len(av_items), 1)
        self.assertTrue(str(av_items[0].get("image", "")).startswith("https://"))
        self.assertIn("62-page printable PDF", av_items[0]["description"])
        self.assertNotIn("220 MB ZIP", av_items[0]["description"])

        av_html = (repo_root / "acid-voxel-halloween" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("45-Pack ZIP", av_html)
        self.assertNotIn("45-pack ZIP", av_html)
        self.assertNotIn("2400×2400 transparent die-cut sticker", av_html)
        self.assertIn("62-page printable PDF", av_html)

        oracle_html = (repo_root / "oracle" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("die-cut sticker sheets and 8×10 prints", oracle_html)
        self.assertIn("8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)", oracle_html)

        llms_txt = (repo_root / "llms.txt").read_text(encoding="utf-8")
        self.assertNotIn("Direct ZIP", llms_txt)
        self.assertNotIn("Stripe", llms_txt)
        self.assertIn("62-Page Printable PDF", llms_txt)


    def test_tp4_freebies_comedy_stickers_jsonld_and_coloring_book_dedupe(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")

        # Dedupe adjacent $9.99 coloring book cards: keep accurate bundle card only
        card_hrefs = re.findall(r'<a class="card"[^>]*href="([^"]*vorathic-sacred-geometry-coloring-book[^"]*)"', store_html)
        self.assertEqual(len(card_hrefs), 1, f"Expected 1 coloring book card, found {len(card_hrefs)}: {card_hrefs}")
        self.assertIn("VORATHIC: Coloring Book + 14 Wallpapers + 3 Art Plates", store_html)

        # Visible cards & local WebP covers for TP4-02 and TP4-03
        self.assertIn('id="card-vorath-font-teaser-sampler"', store_html)
        self.assertIn('id="card-local-12gb-gpu-webgl-field-manual"', store_html)
        for rel in (
            "static/front/store/vorath-chromatic-display-teaser-sampler-cover.webp",
            "static/front/store/local-12gb-gpu-webgl-field-manual-cover.webp",
        ):
            self.assertTrue((repo_root / rel).is_file(), f"Missing cover {rel}")
            self.assertIn(f"/{rel}", store_html)

        # All 3 live TP4 releases wired in /links/
        for url in (
            "https://andrewcog.gumroad.com/l/vorath-death-metal-font-studio-master",
            "https://andrewcog.gumroad.com/l/vorath-chromatic-display-teaser-sampler",
            "https://andrewcog.gumroad.com/l/local-12gb-gpu-webgl-field-manual-v2",
        ):
            self.assertIn(url, links_html)

        # ItemList JSON-LD includes TP4-02, TP4-03, and all 5 Comedy Sticker products; excludes coffee tip jar ouklmz
        blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
        item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
        by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
        self.assertNotIn("https://andrewcog.gumroad.com/l/ouklmz", by_url)
        expected_prices = {
            "https://andrewcog.gumroad.com/l/vorath-chromatic-display-teaser-sampler": 0.0,
            "https://andrewcog.gumroad.com/l/local-12gb-gpu-webgl-field-manual-v2": 0.0,
            "https://andrewcog.gumroad.com/l/comedy-sticker-mega-bundle-144": 36.0,
            "https://andrewcog.gumroad.com/l/comedy-sticker-vault-vol1": 12.0,
            "https://andrewcog.gumroad.com/l/comedy-sticker-vault-vol2": 12.0,
            "https://andrewcog.gumroad.com/l/comedy-sticker-vault-vol3": 12.0,
            "https://andrewcog.gumroad.com/l/comedy-sticker-vault-vol4": 12.0,
        }
        for url, price in expected_prices.items():
            self.assertIn(url, by_url, f"Missing JSON-LD product: {url}")
            self.assertEqual(float(by_url[url]["offers"]["price"]), price)
            self.assertTrue(str(by_url[url].get("image", "")).startswith("https://northstarprime.net/"))

    def test_chromatic_label_and_localized_home_gumroad_parity(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        chrom_html = (repo_root / "chromatic" / "index.html").read_text(encoding="utf-8")
        self.assertIn(
            '"name": "Acid-Voxel Halloween Pantheon Art & Sticker Book (62-Page Printable PDF)"',
            chrom_html,
        )
        self.assertIn(
            "Acid-Voxel Halloween Pantheon Art &amp; Sticker Book (62-Page Printable PDF)",
            chrom_html,
        )
        self.assertIsNone(re.search(r"Acid-Voxel Halloween 45-pack", chrom_html, re.I))

        # EN + 6 localized home pages: zero stale Stripe checkout text for /chromatic/, Gumroad cited
        home_rel_paths = [
            "index.html",
            "cs/index.html",
            "es/index.html",
            "ja/index.html",
            "ko/index.html",
            "ru/index.html",
            "zh/index.html",
        ]
        for rel in home_rel_paths:
            txt = (repo_root / rel).read_text(encoding="utf-8")
            self.assertIsNone(re.search(r"\bstripe\b", txt, re.I), f"Stale Stripe mention in {rel}")
            chrom_cards = re.findall(r'<a\b[^>]*href="/chromatic/"[^>]*>.*?</a>', txt, re.S)
            self.assertTrue(
                any("Gumroad" in c for c in chrom_cards),
                f"Expected Gumroad wording on /chromatic/ card in {rel}",
            )

        # Zero remaining non-slug 45-pack wording across swept public pages
        swept_pages = home_rel_paths + [
            "chromatic/index.html",
            "links/index.html",
            "oracle/index.html",
            "brick-alchemy/index.html",
            "vorath-x-icp-dark-carnival/index.html",
            "store/index.html",
        ]
        for rel in swept_pages:
            txt = (repo_root / rel).read_text(encoding="utf-8")
            stripped = re.sub(r"acid-voxel-halloween-45-pack", "", txt, flags=re.I)
            self.assertIsNone(
                re.search(r"45[- ]pack", stripped, re.I),
                f"Stale non-slug 45-pack wording remaining in {rel}",
            )
            for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', txt, re.S):
                json.loads(block)

    def test_four_new_digital_art_and_stock_vaults_store_and_links(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")

        for cid in (
            "card-vorath-holiday-sunset-art-vault",
            "card-pure3d-abstract-8pack",
            "card-editorial-culinary-51pack",
            "card-editorial-culinary-vol2-40pack",
        ):
            self.assertIn(f'id="{cid}"', store_html, f"Missing card {cid}")

        expected = {
            "https://andrewcog.gumroad.com/l/vorath-holiday-sunset-art-vault": (
                7.0,
                "static/front/store/vorath-holiday-sunset-art-vault-cover.webp",
            ),
            "https://andrewcog.gumroad.com/l/northstar-pure3d-abstract-8pack-4k": (
                16.0,
                "static/front/store/northstar-pure3d-abstract-8pack-cover.webp",
            ),
            "https://andrewcog.gumroad.com/l/northstar-editorial-culinary-51pack": (
                24.0,
                "static/front/store/northstar-editorial-culinary-51pack-cover.webp",
            ),
            "https://andrewcog.gumroad.com/l/northstar-editorial-culinary-vol2-40pack": (
                22.0,
                "static/front/store/northstar-editorial-culinary-vol2-40pack-cover.webp",
            ),
        }

        blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
        item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
        by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
        self.assertGreaterEqual(item_list.get("numberOfItems"), 78)

        for url, (price, cover_rel) in expected.items():
            self.assertIn(url, store_html)
            self.assertIn(url, links_html)
            self.assertTrue((repo_root / cover_rel).is_file(), f"Missing cover {cover_rel}")
            self.assertIn(f"/{cover_rel}", store_html)
            self.assertIn(url, by_url, f"Missing JSON-LD entry for {url}")
            self.assertEqual(float(by_url[url]["offers"]["price"]), price)
            self.assertEqual(by_url[url]["image"], f"https://northstarprime.net/{cover_rel}")

        # Keep held Winter Holidays 25-Pack excluded and ensure zero internal Rule labels leak
        self.assertNotIn("northstar-winter-holidays-25pack-300dpi", store_html)
        self.assertNotIn("northstar-winter-holidays-25pack-300dpi", links_html)
        self.assertIsNone(re.search(r"\brule\s+\d+\b|rule\s*29", store_html, re.I))
        self.assertIsNone(re.search(r"\brule\s+\d+\b|rule\s*29", links_html, re.I))

    def test_construct_vault_v1_1_store_and_links(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")

        url = "https://andrewcog.gumroad.com/l/construct-vault-v1"
        cover_rel = "static/front/store/construct-vault-v1-cover.webp"

        self.assertIn('id="card-construct-vault-v1"', store_html)
        self.assertIn(url, store_html)
        self.assertIn(url, links_html)
        self.assertTrue((repo_root / cover_rel).is_file(), f"Missing cover {cover_rel}")
        self.assertIn(f"/{cover_rel}", store_html)

        m_card = re.search(r'<a class="card" id="card-construct-vault-v1".*?</a>', store_html, re.S)
        self.assertIsNotNone(m_card, "Could not extract card-construct-vault-v1 block")
        card_blob = m_card.group(0).lower()
        for bad in ("coogi", "instrumental", "4500", "dtg", "short loops", "rule 29", "rule 58"):
            self.assertNotIn(bad, card_blob, f"Forbidden token {bad!r} in Construct Vault card")
        self.assertIn("suno ai", card_blob)
        self.assertIn("not affiliated", card_blob)
        self.assertIn("experimental art and lore", card_blob)

        blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
        item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
        self.assertGreaterEqual(item_list.get("numberOfItems"), 78)
        by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
        self.assertIn(url, by_url, "Missing JSON-LD entry for Construct Vault v1.1")
        entry = by_url[url]
        self.assertEqual(entry.get("sku"), "drhxqr")
        self.assertEqual(float(entry["offers"]["price"]), 24.0)
        self.assertEqual(entry["offers"]["availability"], "https://schema.org/InStock")
        self.assertEqual(entry["image"], f"https://northstarprime.net/{cover_rel}")

    def test_maker_cli_tools_jsonld_and_merch_copy_polish(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
        item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
        self.assertGreaterEqual(item_list.get("numberOfItems"), 78)
        by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
        expected_clis = {
            "https://andrewcog.gumroad.com/l/northstar-stl-preflight-pro-v1": ("moizv", 19.0),
            "https://andrewcog.gumroad.com/l/northstar-media-qa-gate-lite-v1": ("mmygdi", 29.0),
            "https://andrewcog.gumroad.com/l/northstar-stock-csv-multiporter-v1": ("kdgugm", 15.0),
        }
        for url, (sku, price) in expected_clis.items():
            self.assertIn(url, store_html)
            self.assertIn(url, by_url, f"Missing JSON-LD entry for {url}")
            entry = by_url[url]
            self.assertEqual(entry.get("sku"), sku)
            self.assertEqual(float(entry["offers"]["price"]), price)
            self.assertEqual(entry["offers"]["availability"], "https://schema.org/InStock")

        merch_html = (repo_root / "merch" / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("1847 Lauscha glass-eye bauble heritage", merch_html)
        self.assertIn("Inspired by the 1847 glassblowing heritage of Lauscha, Germany", merch_html)
        self.assertNotIn("Dec 21 &amp; 31 &middot; Ceramic Circle", merch_html)
        self.assertIn("Dec 21 &middot; Ceramic Circle", merch_html)

        # Follow-up from PR #535 second-seat review (05:40Z): each long CLI slug appears exactly once on /links/
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        for url in expected_clis:
            self.assertEqual(
                links_html.count(url),
                1,
                f"Expected {url} exactly once in links/index.html (got {links_html.count(url)})",
            )

    def test_crucifix_atelier_vaults_webp_and_links(self):
        import json, re

        repo_root = Path(__file__).resolve().parents[1]
        cruc_root = repo_root / "stickerforge" / "crucifix"
        # All 7 legacy PNG packs converted to alpha WebP (0 PNG assets left; 107 core + 6 Wave 04 stickers + 6 store covers = 119 WebP)
        self.assertEqual(list(cruc_root.rglob("*.png")), [])
        self.assertEqual(len(list(cruc_root.rglob("*.webp"))), 119)

        # Zero doubled "Crucifix Crucifix" guest-order links across stickerforge
        for rel in (
            "stickerforge/catalog.json",
            "stickerforge/index.html",
            "stickerforge/crucifix/biker-regal-v02/index.html",
            "stickerforge/crucifix/solstice-originals/index.html",
        ):
            txt = (repo_root / rel).read_text(encoding="utf-8")
            self.assertNotIn("Crucifix+Crucifix", txt, rel)
            self.assertNotIn("Crucifix%20Crucifix", txt, rel)
            self.assertIsNone(re.search(r"\bCrucifix\s+Crucifix\b", txt), rel)

        # Storefront JSON-LD & cards for live verified Gumroad vaults
        store_html = (repo_root / "store" / "index.html").read_text(encoding="utf-8")
        blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
        item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
        self.assertGreaterEqual(item_list.get("numberOfItems"), 78)
        self.assertEqual(len(item_list["itemListElement"]), item_list.get("numberOfItems"))
        by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
        expected = {
            "https://andrewcog.gumroad.com/l/crucifix-atelier-vol1-chrome-steel": ("biwegz", 12.0),
            "https://andrewcog.gumroad.com/l/crucifix-atelier-vol2-cathedral-jewels": ("wzdhl", 12.0),
            "https://andrewcog.gumroad.com/l/crucifix-atelier-vol3-blacklight-visionary": ("iukkwh", 12.0),
            "https://andrewcog.gumroad.com/l/crucifix-atelier-complete-107-bundle": ("nnbvw", 29.0),
            "https://andrewcog.gumroad.com/l/crucifix-atelier-wave04-solstice-originals": ("ytsjyr", 5.0),
        }
        for url, (sku, price) in expected.items():
            self.assertIn(url, store_html)
            self.assertIn(url, by_url, f"Missing JSON-LD entry for {url}")
            self.assertEqual(by_url[url].get("sku"), sku)
            self.assertEqual(float(by_url[url]["offers"]["price"]), price)
            self.assertEqual(by_url[url]["offers"]["availability"], "https://schema.org/InStock")

        # Wave 04 live checkout verified across store, solstice-originals gallery, and /links/
        self.assertIn("https://andrewcog.gumroad.com/l/crucifix-atelier-wave04-solstice-originals", store_html)

        # Complete 7-card shelf inside #crucifix-atelier-vault-shelf (never mixed into Comedy shelf)
        shelf_match = re.search(r'<section[^>]*id="crucifix-atelier-vault-shelf"[^>]*>(.*?)</section>', store_html, re.S)
        self.assertIsNotNone(shelf_match)
        shelf_html = shelf_match.group(1)
        for card_id in (
            "card-crucifix-atelier-gallery",
            "card-crucifix-atelier-vol1",
            "card-crucifix-atelier-vol2",
            "card-crucifix-atelier-vol3",
            "card-crucifix-atelier-complete-107",
            "card-crucifix-atelier-wave04-solstice",
            "card-ryn-crucifix-atelier-17-sticker-vault",
        ):
            self.assertEqual(store_html.count(f'id="{card_id}"'), 1, card_id)
            self.assertIn(f'id="{card_id}"', shelf_html, card_id)
        # Every card on the shelf uses a distinct cover image (no duplicates)
        shelf_srcs = re.findall(r'<img[^>]*src="([^"]+)"', shelf_html)
        self.assertEqual(len(shelf_srcs), 7)
        self.assertEqual(len(set(shelf_srcs)), 7, f"Duplicate cover on crucifix shelf: {shelf_srcs}")

        # Permanent discovery links on /links/
        links_html = (repo_root / "links" / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="/store/#crucifix-atelier-vault-shelf"', links_html)
        self.assertIn('href="/stickerforge/crucifix/"', links_html)
        self.assertIn("crucifix-atelier-complete-107-bundle?utm_source=northstarprime.net", links_html)
        self.assertIn("crucifix-atelier-wave04-solstice-originals?utm_source=northstarprime.net", links_html)

        # Complete vault bar live across all 11 pack pages (10 core + Wave 04 Solstice Originals)
        for sub in ("", "biker-regal", "biker-regal-v02", "robot-ai", "holiday-pride", "precious-materials", "stained-glass-student-faith", "neon-blacklight", "shrimp-messiah", "visionary-symbols", "solstice-originals"):
            p_html = (cruc_root / sub / "index.html").read_text(encoding="utf-8") if sub else (cruc_root / "index.html").read_text(encoding="utf-8")
            self.assertIn("nsp-crucifix-instant-vault-bar", p_html, sub or "root")
            self.assertIn("crucifix-atelier-complete-107-bundle", p_html, sub or "root")

    def test_merch_social_share_meta_tags(self):
        repo_root = Path(__file__).resolve().parents[1]
        merch_html = (repo_root / "merch" / "index.html").read_text(encoding="utf-8")
        og_img = "https://northstarprime.net/static/og/merch-1376x720.jpg"
        self.assertTrue((repo_root / "static" / "og" / "merch-1376x720.jpg").is_file())
        self.assertIn(f'<meta property="og:image" content="{og_img}">', merch_html)
        self.assertIn('<meta property="og:image:type" content="image/jpeg">', merch_html)
        self.assertIn('<meta property="og:image:width" content="1376">', merch_html)
        self.assertIn('<meta property="og:image:height" content="720">', merch_html)
        self.assertIn('<meta property="og:image:alt" content="', merch_html)
        self.assertIn('<meta name="twitter:card" content="summary_large_image">', merch_html)
        self.assertIn('<meta name="twitter:title" content="', merch_html)
        self.assertIn('<meta name="twitter:description" content="', merch_html)
        self.assertIn(f'<meta name="twitter:image" content="{og_img}">', merch_html)
        self.assertIn('<meta name="twitter:image:alt" content="', merch_html)
        self.assertNotIn("winter cards", merch_html)

if __name__ == "__main__":
    unittest.main()
