"""The shop is closed (Andrew, 2026-12-14: "wipe it clean").

One clear rule for the whole site: no page offers a Gumroad purchase.
The only Gumroad link allowed is the free RENALWISE health printable (product id hfpzxt),
and only on the health pages. /store/ is a short "the shop is closed" page.
"""
from __future__ import annotations

from html.parser import HTMLParser
import json
import pathlib
import re
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[1]
FREE_HEALTH_ID = "hfpzxt"
HEALTH_PAGES = ("ckd-kitchen/", "health/", "brand/renalwise/", "press/renalshield-mastercook/")
GUMROAD_PRODUCT = re.compile(r"gumroad\.com/l/([A-Za-z0-9_-]+)", re.I)

# The second shop-wipe PR emptied the list of pages that were still to be cleaned. It must stay empty.
STILL_TO_CLEAN: set[str] = set()

# Shop windows that stay short closed pages (noindex), at their old address.
# /store/ and /merch/ reopened 2026-12-20T03:48Z (Andrew: make-sell-promo-4waves-dec19) ONLY for verified live third-party offers (Zazzle, Amazon KDP, Ko-fi, Kickstarter, Hire)
# plus 2026-12-20T08:05Z (Andrew: printful-quick-store-terms-and-slug-dec20) the 5 Rule-65-PASSED garments on https://northstarprime.printful.me/.
CLOSED_PAGES = (
    "3d-prints/", "chromatic/", "merch/wave2-drop/", "stream-overlays/",
    "stickerforge/comedy-vault/", "stickerforge/i-love-mom/", "founders/",
)
VERIFIED_LIVE_SHELF_PAGES = frozenset({
    "store/index.html",
    "merch/index.html",
    "cosmic-yule/index.html",
    "cosmic-yule/catalog.json",
})
PRINTFUL_QUICK_STORE_PAGES = frozenset({
    "store/index.html",
    "merch/index.html",
})
APPROVED_PRINTFUL_QUICK_STORE_URLS = frozenset({
    "https://northstarprime.printful.me",
    "https://northstarprime.printful.me/product/vorath-rainbow-chrome-dragon-prism-heavy-hoodie",
    "https://northstarprime.printful.me/product/vorath-eye-portal-heavy-long-sleeve",
    "https://northstarprime.printful.me/product/vorath-rainbow-dragon-boxy-tee",
    "https://northstarprime.printful.me/product/rich-yn-club-99-chromatic-prism-mesh-jersey",
    "https://northstarprime.printful.me/product/vorath-uv-blacklight-cyber-eye-moth-boxy-tee",
    "https://northstarprime.printful.me/product/vorath-gothic-rainbow-prism-eye-portal-heavy-hoodie",
    "https://northstarprime.printful.me/product/vorath-uv-blacklight-cyber-eye-moth-heavy-hoodie",
})
APPROVED_ZAZZLE_URLS = frozenset({
    "https://www.zazzle.com/abducted_snowman_ufo_tractor_beam_ceramic_ornament-256011916215323655",
    "https://www.zazzle.com/abducted_snowman_ufo_tractor_beam_lumbar_pillow-256356119147274670",
    "https://www.zazzle.com/abducted_snowman_ufo_tractor_beam_vinyl_sticker-256573181220152601",
    "https://www.zazzle.com/abducting_holiday_cheer_alien_ufo_coffee_mug-256123578209485440",
    "https://www.zazzle.com/abducting_holiday_cheer_alien_ufo_cosmic_t_shirt-256728244618385561",
    "https://www.zazzle.com/alien_krampus_cosmic_portal_holiday_sticker-256373609727096310",
    "https://www.zazzle.com/beaming_you_joy_santa_alien_ufo_5x7_holiday_card-256302150053877691",
    "https://www.zazzle.com/claymation_abducted_snowman_ufo_5x7_holiday_card-256448818849383240",
    "https://www.zazzle.com/claymation_abducted_snowman_ufo_ceramic_ornament-256147917953975248",
    "https://www.zazzle.com/claymation_abducted_snowman_ufo_lumbar_pillow-256754571532735387",
    "https://www.zazzle.com/claymation_abducted_snowman_ufo_small_christmas_stocking-256085764211737314",
    "https://www.zazzle.com/claymation_alien_dj_snowbank_party_5x7_card-256336017394050316",
    "https://www.zazzle.com/claymation_alien_krampus_skeletons_5x7_card-256889005287715095",
    "https://www.zazzle.com/claymation_alien_krampus_skeletons_ceramic_ornament-256421637307929155",
    "https://www.zazzle.com/claymation_alien_krampus_skeletons_lumbar_pillow-256797513021777936",
    "https://www.zazzle.com/claymation_beaver_menorah_alien_5x7_card-256295165997500311",
    "https://www.zazzle.com/claymation_candy_cane_eye_portal_wreath_sticker-256914540351479196",
    "https://www.zazzle.com/claymation_cast_candy_cane_portal_5x7_card-256286758941992609",
    "https://www.zazzle.com/claymation_cosmic_eye_village_ceramic_ornament-256822371315893943",
    "https://www.zazzle.com/claymation_cosmic_eye_village_jigsaw_puzzle-256837655275373040",
    "https://www.zazzle.com/claymation_cosmic_eye_village_tote_bag-256719494371518505",
    "https://www.zazzle.com/claymation_cozy_cocoa_baby_alien_vinyl_sticker-256433883554122307",
    "https://www.zazzle.com/claymation_festival_of_lights_hero_sticker-256968607455116173",
    "https://www.zazzle.com/claymation_oil_slick_skeleton_nutcracker_sticker-256025099000749642",
    "https://www.zazzle.com/claymation_party_beaver_holiday_vinyl_sticker-256371527643560456",
    "https://www.zazzle.com/claymation_santa_alien_tin_foil_ufo_gift_tags-256137702194222194",
    "https://www.zazzle.com/claymation_santa_alien_tin_foil_ufo_sticker-256143751712693451",
    "https://www.zazzle.com/claymation_skeletons_tin_foil_ufo_5x7_card-256217355273410890",
    "https://www.zazzle.com/claymation_three_eyed_tree_alien_vinyl_sticker-256012592841876078",
    "https://www.zazzle.com/claymation_wizard_solstice_alien_5x7_card-256637797665970887",
    "https://www.zazzle.com/claymation_wizard_solstice_eye_portal_large_gift_bag-256784220648039156",
    "https://www.zazzle.com/cosmic_candy_cane_eye_portal_wreath_ceramic_ornament-256020739650304535",
    "https://www.zazzle.com/cosmic_candy_cane_eye_portal_wreath_gift_tags-256660624241230623",
    "https://www.zazzle.com/cosmic_candy_cane_eye_portal_wreath_sticker-256695511004423434",
    "https://www.zazzle.com/cosmic_candy_cane_eye_wreath_jigsaw_puzzle-256923007744771613",
    "https://www.zazzle.com/cosmic_candy_cane_eye_wreath_tote_bag-256913712185430257",
    "https://www.zazzle.com/cosmic_reindeer_tree_alien_vinyl_holiday_sticker-256172714783751000",
    "https://www.zazzle.com/cosmic_solstice_light_keeper_alien_yule_mug-256764885628843587",
    "https://www.zazzle.com/cosmic_solstice_light_keeper_alien_yule_t_shirt-256000838476825568",
    "https://www.zazzle.com/cosmic_yule_cast_crew_holiday_aliens_coffee_mug-256984832676579490",
    "https://www.zazzle.com/cosmic_yule_cast_crew_holiday_aliens_t_shirt-256945710985036388",
    "https://www.zazzle.com/cosmic_yule_obsidian_neon_aliens_wrapping_paper-256622892469937499",
    "https://www.zazzle.com/cozy_galaxy_cocoa_alien_cosmic_yule_vinyl_sticker-256920883318453762",
    "https://www.zazzle.com/emerald_crimson_festive_aliens_wrapping_paper-256526411004503659",
    "https://www.zazzle.com/emerald_crimson_festive_aliens_yule_large_gift_bag-256418560598437053",
    "https://www.zazzle.com/emerald_crimson_festive_aliens_yule_small_christmas_stocking-256323092683171660",
    "https://www.zazzle.com/fairy_lights_baby_alien_holiday_vinyl_sticker-256695977440315258",
    "https://www.zazzle.com/happy_cosmic_yule_candy_cane_wreath_5x7_card-256702647745131664",
    "https://www.zazzle.com/obsidian_neon_cosmic_yule_aliens_large_gift_bag-256048678404132641",
    "https://www.zazzle.com/obsidian_neon_cosmic_yule_aliens_small_christmas_stocking-256987701410219960",
    "https://www.zazzle.com/oil_slick_skeleton_alien_nutcracker_sticker-256551486539159582",
    "https://www.zazzle.com/out_of_this_world_holidays_neon_alien_coffee_mug-256414481392865590",
    "https://www.zazzle.com/out_of_this_world_holidays_neon_alien_t_shirt-256216833965871123",
    "https://www.zazzle.com/party_beaver_alien_new_year_holiday_sticker-256622109444060951",
    "https://www.zazzle.com/peppermint_hoverboard_alien_cosmic_yule_sticker-256937470830988934",
    "https://www.zazzle.com/psychedelic_gingerbread_alien_cookie_adult_apron-256152252811872404",
    "https://www.zazzle.com/psychedelic_gingerbread_alien_holiday_sticker-256468215515641036",
    "https://www.zazzle.com/santa_alien_ufo_sleigh_cosmic_yule_ceramic_ornament-256505728113141943",
    "https://www.zazzle.com/santa_alien_ufo_sleigh_cosmic_yule_gift_tags-256836077439371965",
    "https://www.zazzle.com/santa_alien_ufo_sleigh_cosmic_yule_tote_bag-256945779465941004",
    "https://www.zazzle.com/santa_alien_ufo_sleigh_cosmic_yule_vinyl_sticker-256561921290428937",
    "https://www.zazzle.com/santa_alien_ufo_sleigh_holiday_adult_apron-256475745556548088",
    "https://www.zazzle.com/season_of_wonder_ufo_snowglobe_5x7_holiday_card-256491462971227335",
    "https://www.zazzle.com/solstice_light_keeper_alien_yule_vinyl_sticker-256935250694059575",
    "https://www.zazzle.com/stay_cozy_stay_weird_galaxy_cocoa_alien_5x7_card-256050114267226029",
    "https://www.zazzle.com/store/unclevorath420",
    "https://www.zazzle.com/ufo_dreidel_hanukkah_alien_festival_sticker-256363460216819300",
    "https://www.zazzle.com/ufo_snowglobe_cosmic_eye_portal_vinyl_sticker-256073490790377467",
    "https://www.zazzle.com/ugly_sweater_alien_dj_holiday_vinyl_sticker-256672091282469650",
    "https://www.zazzle.com/uncle_vorath_wizard_alien_yule_ceramic_ornament-256969082331833659",
    "https://www.zazzle.com/uncle_vorath_wizard_alien_yule_lumbar_pillow-256654889809900735",
    "https://www.zazzle.com/uncle_vorath_wizard_alien_yule_vinyl_sticker-256261396867337792",
    "https://www.zazzle.com/vintage_claymation_uncle_vorath_wizard_sticker-256546182166538960",
    "https://www.zazzle.com/vintage_claymation_wizard_aliens_5x7_card-256040200295703772",
    "https://www.zazzle.com/vintage_claymation_wizard_aliens_ceramic_ornament-256435720868908224",
    "https://www.zazzle.com/vintage_claymation_wizard_aliens_tote_bag-256027070536496590",
    "https://www.zazzle.com/vintage_claymation_wizard_holiday_adult_apron-256725527465657462",
    "https://www.zazzle.com/vintage_claymation_wizard_workshop_jigsaw_puzzle-256259114713633723",
})
ZAZZLE_RAW_URL_RE = re.compile(r"(?:https?:)?//[^\s\"'<>)]*zazzle\.com[^\s\"'<>)]*", re.I)
PRINTFUL_ME_RAW_URL_RE = re.compile(r"(?:https?:)?//[^\s\"'<>)]*printful\.me[^\s\"'<>)]*", re.I)
_URL_ATTRS = frozenset({"href", "src", "action", "data-href", "data-url"})


class _LinkAttrParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.values: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        for k, v in attrs:
            if not v:
                continue
            kl = k.lower()
            vlow = v.lower()
            if kl in _URL_ATTRS or (t == "meta" and kl == "content" and ("zazzle.com" in vlow or "printful.me" in vlow)):
                self.values.append(v.strip())


def _normalize_zazzle_url(raw: str, page_url: str) -> str | None:
    resolved = urllib.parse.urljoin(page_url, raw.strip())
    sp = urllib.parse.urlsplit(resolved)
    scheme = sp.scheme.lower()
    netloc = sp.netloc.lower()
    if scheme == "https" and netloc.endswith(":443"):
        netloc = netloc[:-4]
    elif scheme == "http" and netloc.endswith(":80"):
        netloc = netloc[:-3]
    if scheme not in ("http", "https") or not (netloc == "zazzle.com" or netloc.endswith(".zazzle.com")):
        return None
    path = sp.path.rstrip("/").lower()
    return f"{scheme}://{netloc}{path}"


def _normalize_printful_me_url(raw: str, page_url: str) -> str | None:
    resolved = urllib.parse.urljoin(page_url, raw.strip())
    sp = urllib.parse.urlsplit(resolved)
    scheme = sp.scheme.lower()
    netloc = sp.netloc.lower()
    if scheme == "https" and netloc.endswith(":443"):
        netloc = netloc[:-4]
    elif scheme == "http" and netloc.endswith(":80"):
        netloc = netloc[:-3]
    if scheme not in ("http", "https") or not (netloc == "printful.me" or netloc.endswith(".printful.me")):
        return None
    path = sp.path.rstrip("/").lower()
    return f"{scheme}://{netloc}{path}"


def _unapproved_zazzle_urls(text: str, *, page_url: str = "https://northstarprime.net/store/") -> list[str]:
    candidates: list[str] = []
    parser = _LinkAttrParser()
    parser.feed(text)
    parser.close()
    candidates.extend(parser.values)
    candidates.extend(ZAZZLE_RAW_URL_RE.findall(text))
    bad: list[str] = []
    for raw in candidates:
        norm = _normalize_zazzle_url(raw, page_url)
        if norm is not None and norm not in APPROVED_ZAZZLE_URLS:
            bad.append(norm)
    return sorted(set(bad))


def _unapproved_printful_me_urls(text: str, *, page_url: str = "https://northstarprime.net/merch/") -> list[str]:
    candidates: list[str] = []
    parser = _LinkAttrParser()
    parser.feed(text)
    parser.close()
    candidates.extend(parser.values)
    candidates.extend(PRINTFUL_ME_RAW_URL_RE.findall(text))
    bad: list[str] = []
    for raw in candidates:
        norm = _normalize_printful_me_url(raw, page_url)
        if norm is not None and norm not in APPROVED_PRINTFUL_QUICK_STORE_URLS:
            bad.append(norm)
    return sorted(set(bad))


POD_HOSTS = re.compile(r"(?:zazzle|printful|redbubble)\.com|printful\.me|etsy\.com|buy\.stripe\.com", re.I)
SHOP_LINK = re.compile(
    r'href="(?:https?://(?:www\.)?northstarprime\.net)?/(?:store|shop|chromatic|merch|3d-prints|stream-overlays)(?:/[^"#?]*)?(?:[?#][^"]*)?"'
    r'|href="(?:https?://(?:www\.)?northstarprime\.net)?/stickerforge/(?:comedy-vault|i-love-mom)/?[^"]*"',
    re.I,
)


def _site_files():
    for path in ROOT.rglob("*"):
        if (
            path.suffix.lower() in {".html", ".txt", ".xml", ".json"}
            and ".git" not in path.parts and "node_modules" not in path.parts
            and path.relative_to(ROOT).parts[0] not in {"tests", "tools", "output"}
        ):
            yield path


def test_no_page_offers_a_gumroad_purchase_except_the_free_health_printable():
    offenders = {}
    for path in _site_files():
        rel = path.relative_to(ROOT).as_posix()
        if rel in STILL_TO_CLEAN:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for product in GUMROAD_PRODUCT.findall(text):
            if product == FREE_HEALTH_ID and rel.startswith(HEALTH_PAGES):
                continue
            offenders.setdefault(rel, set()).add(product)
    assert not offenders, "Gumroad purchase links still on the site: " + json.dumps({k: sorted(v) for k, v in offenders.items()}, indent=1)


def test_ckd_kitchen_keeps_the_free_renalwise_printable_link():
    page = (ROOT / "ckd-kitchen/index.html").read_text(encoding="utf-8")
    assert "andrewcog.gumroad.com/l/hfpzxt" in page, "the free RENALWISE printable link is missing from /ckd-kitchen/"
    assert "Free RENALWISE Printable Bundle" in page


def test_links_page_opens_with_the_kickstarter_and_the_gift_anchor_still_exists():
    # Updated 2026-12-21 (Rule 71: Value, Fun & Freedom First): /links/ now leads with free guest play (/play/)
    # while keeping the optional REFRACTION Kickstarter link quietly accessible in the Game Night section.
    links = (ROOT / "links/index.html").read_text(encoding="utf-8")
    first = links.split('id="start-here-heading"', 1)[1]
    hrefs = re.findall(r'<a class="link [^>]*href="([^"]+)"', first)
    assert hrefs[0] == "/play/"
    assert any(h.startswith("https://www.kickstarter.com/projects/vorathicprocession/refraction-") for h in hrefs)
    # The frozen home page still links to /store/#store-gift-shelf, so the closed page has to keep that anchor.
    assert 'id="store-gift-shelf"' in (ROOT / "store/index.html").read_text(encoding="utf-8")


def test_store_is_one_short_closed_page():
    # Updated 2026-12-20T03:48Z (make-sell-promo-4waves-dec19) & 2026-12-20T08:05Z (printful-quick-store-terms-and-slug-dec20):
    # /store/ and /merch/ carry ONLY verified live third-party offers (Printful Quick Store 5 SKUs, Zazzle 54, Amazon KDP 2, Ko-fi, Kickstarter, Hire).
    html = (ROOT / "store/index.html").read_text(encoding="utf-8")
    assert "The shop is closed." not in html
    for gone in ("ItemList", "numberOfItems", "store-filter", "store-search-input", "card-", "gumroad", "Buy ", "Product", "printful.com", "redbubble"):
        assert gone not in html, f"/store/ still carries {gone!r}"
    for link in (
        "https://northstarprime.printful.me/",
        "https://www.zazzle.com/store/unclevorath420",
        "https://www.amazon.com/dp/B0HV6Z8Y1C",
        "https://www.amazon.com/dp/B0HV4Y1M7P",
        "https://ko-fi.com/northstarprime",
        'href="/arcade/"',
        "kickstarter.com/projects/vorathicprocession/",
        'href="/music/"',
        'href="/hire/"',
    ):
        assert link in html, f"/store/ lost its verified live link {link}"
    assert html.count("<h1") == 1
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        assert json.loads(m.group(1))["@type"] == "WebPage"
    assert len(html) < 8000, "/store/ must stay short"


def _closed_or_stub(rel: str, text: str) -> bool:
    if rel in VERIFIED_LIVE_SHELF_PAGES or rel.startswith(CLOSED_PAGES):
        return True
    return 'http-equiv="refresh"' in text[:3000]


def test_the_exempt_list_stays_empty():
    assert not STILL_TO_CLEAN


def test_no_print_on_demand_or_marketplace_buy_links():
    offenders = {}
    for path in _site_files():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        hits = sorted({m.group(0).lower() for m in POD_HOSTS.finditer(text)})
        if rel in VERIFIED_LIVE_SHELF_PAGES:
            # Allow ONLY registered UncleVorath420 Zazzle destinations on verified live shelf pages.
            # Any unrelated Zazzle seller URL (including protocol-relative //www.zazzle.com/...) fails.
            bad_zazzle = _unapproved_zazzle_urls(text, page_url=f"https://northstarprime.net/{rel}")
            hits = [h for h in hits if h != "zazzle.com"] + bad_zazzle
        if rel in PRINTFUL_QUICK_STORE_PAGES:
            # Allow ONLY the exact 6 verified https://northstarprime.printful.me URLs (root + 5 Rule-65-PASSED SKUs).
            # printful.com and any unrelated *.printful.me URL (including protocol-relative or http://) fail.
            bad_pf_me = _unapproved_printful_me_urls(text, page_url=f"https://northstarprime.net/{rel}")
            hits = [h for h in hits if h != "printful.me"] + bad_pf_me
        if hits:
            offenders[rel] = hits
    assert not offenders, "Zazzle/Printful/Redbubble/Etsy/Stripe-link buy links on the site: " + json.dumps(offenders, indent=1)


def test_unrelated_printful_quick_store_is_rejected_alongside_approved_links():
    sample = (
        '<a href="https://northstarprime.printful.me/">Store</a>'
        '<a href="https://other-seller.printful.me/product/bogus">Bogus</a>'
        '<a href="//other-seller.printful.me/product/proto-rel">ProtoRelBogus</a>'
        '<a href="http://northstarprime.printful.me/">InsecureScheme</a>'
        '<a href="https://northstarprime.printful.me/product/unverified-beanie">UnverifiedSku</a>'
    )
    assert _unapproved_printful_me_urls(sample) == [
        "http://northstarprime.printful.me",
        "https://northstarprime.printful.me/product/unverified-beanie",
        "https://other-seller.printful.me/product/bogus",
        "https://other-seller.printful.me/product/proto-rel",
    ]
    clean = " ".join(f'<a href="{u}">ok</a>' for u in sorted(APPROVED_PRINTFUL_QUICK_STORE_URLS))
    assert _unapproved_printful_me_urls(clean) == []


def test_unrelated_zazzle_seller_is_rejected_alongside_approved_links():
    sample = (
        '<a href="https://www.zazzle.com/store/unclevorath420">Shop</a>'
        '<a href="https://www.zazzle.com/store/other_seller_shop">Bogus</a>'
    )
    assert _unapproved_zazzle_urls(sample) == ["https://www.zazzle.com/store/other_seller_shop"]

    proto_rel = (
        '<a href="https://www.zazzle.com/store/unclevorath420">Shop</a>'
        '<a href="//www.zazzle.com/store/other_seller_shop">ProtoRelBogus</a>'
        '<a href="http://www.zazzle.com/store/unclevorath420">InsecureScheme</a>'
    )
    assert _unapproved_zazzle_urls(proto_rel) == [
        "http://www.zazzle.com/store/unclevorath420",
        "https://www.zazzle.com/store/other_seller_shop",
    ]

    clean = " ".join(f'<a href="{u}">ok</a>' for u in sorted(APPROVED_ZAZZLE_URLS))
    assert _unapproved_zazzle_urls(clean) == []


def test_no_menu_or_button_leads_into_the_closed_shop():
    offenders = {}
    for path in _site_files():
        if path.suffix.lower() != ".html":
            continue
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        if _closed_or_stub(rel, text):
            continue
        hits = sorted({m.group(0) for m in SHOP_LINK.finditer(text)})
        if hits:
            offenders[rel] = hits
    assert not offenders, "Links into the closed shop: " + json.dumps(offenders, indent=1)


def test_closed_pages_are_short_and_noindex():
    for rel in CLOSED_PAGES:
        html = (ROOT / rel / "index.html").read_text(encoding="utf-8")
        assert "The shop is closed." in html, rel
        assert 'content="noindex,follow"' in html, rel
        assert f'<link rel="canonical" href="https://northstarprime.net/{rel}">' in html, rel
        assert "gumroad" not in html.lower() and "Product" not in html, rel
        assert len(html) < 8000, rel


def test_closed_pages_are_not_in_the_sitemap():
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    for rel in CLOSED_PAGES:
        assert f"<loc>https://northstarprime.net/{rel}</loc>" not in sitemap, rel


def _nonzero_prices(node, found):
    if isinstance(node, dict):
        for key, value in node.items():
            if key == "price" and str(value).strip() not in {"", "0", "0.0", "0.00"}:
                found.append(str(value))
            _nonzero_prices(value, found)
    elif isinstance(node, list):
        for value in node:
            _nonzero_prices(value, found)


def test_no_page_carries_a_priced_offer_in_its_data():
    """Free offers (price 0) are fine. Priced ones are only allowed for services Andrew sells by hand (/hire/)."""
    offenders = {}
    for path in _site_files():
        if path.suffix.lower() != ".html":
            continue
        rel = path.relative_to(ROOT).as_posix()
        if rel.startswith("hire/") or re.match(r"[a-z]{2}/hire/", rel):
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', text, re.S):
            try:
                data = json.loads(m.group(1))
            except ValueError:
                continue
            found: list[str] = []
            _nonzero_prices(data, found)
            if found:
                offenders[rel] = found[:5]
    assert not offenders, "Priced JSON-LD offers still on: " + json.dumps(offenders, indent=1)
