"""Regression & Playwright tests for the House of RICH YN Bold Regent Drop:
- Live $19 Gumroad Vault (`ocunb`, 13 files exact, 68.9 MB / 65.7 MiB) on /store/ & /rich-yn/
- 4 live Zazzle Round Ceramic Ornaments (`RYN-ORN-01..04`, official 630x630 square renders) on /merch/ & /rich-yn/
- Bold Regent /rich-yn/ hero upgrade with Rule 60 high-contrast palette & preserved Craft/Fulfillment truth.
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import threading

import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

GUMROAD_URL = "https://andrewcog.gumroad.com/l/rich-yn-bold-regent-art-wallpaper-vault"
GUMROAD_COVER_REL = "static/front/store/rich-yn-bold-regent-art-wallpaper-vault-cover.webp"

ZAZZLE_ORNAMENTS = [
    (
        "zazzle-ryn-orn-01",
        "ryn-hub-orn-01",
        "https://www.zazzle.com/rich_yn_sovereign_vault_coupe_ceramic_ornament-256461494438099556",
        "merch/assets/zazzle/ryn_orn_01_sovereign_vault_coupe.webp",
    ),
    (
        "zazzle-ryn-orn-02",
        "ryn-hub-orn-02",
        "https://www.zazzle.com/rich_yn_solar_crown_golfer_ceramic_ornament-256894628984790569",
        "merch/assets/zazzle/ryn_orn_02_solar_crown_golfer.webp",
    ),
    (
        "zazzle-ryn-orn-03",
        "ryn-hub-orn-03",
        "https://www.zazzle.com/rich_yn_bullion_salon_velvet_ceramic_ornament-256173760599753405",
        "merch/assets/zazzle/ryn_orn_03_bullion_salon_feast.webp",
    ),
    (
        "zazzle-ryn-orn-04",
        "ryn-hub-orn-04",
        "https://www.zazzle.com/rich_yn_cul_de_sac_motorcade_ceramic_ornament-256318264887556713",
        "merch/assets/zazzle/ryn_orn_04_culdesac_motorcade.webp",
    ),
]

FORBIDDEN_UNINCLUDED = ("ornament masters", "proof sheets", "sha-256", "museum-grade", "24k gold")


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_url():
    with _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT))) as httpd:
        port = httpd.server_address[1]
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def test_four_rich_yn_zazzle_ornaments_wired_on_merch_and_rich_yn():
    merch_html = (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    rich_html = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")

    for merch_cid, hub_cid, zazzle_url, img_rel in ZAZZLE_ORNAMENTS:
        assert f'id="{merch_cid}"' in merch_html
        assert (
            f'href="{zazzle_url}?utm_source=northstarprime.net&amp;utm_medium=merch_page&amp;utm_campaign=zazzle_holiday_2026"'
            in merch_html
        )
        assert f"/{img_rel}" in merch_html

        assert f'id="{hub_cid}"' in rich_html
        assert (
            f'href="{zazzle_url}?utm_source=northstarprime.net&amp;utm_medium=rich_yn_page&amp;utm_campaign=rich_yn_regent_2026"'
            in rich_html
        )
        assert f"/{img_rel}" in rich_html

        p = ROOT / img_rel
        assert p.is_file(), f"Missing square Zazzle render: {img_rel}"
        with Image.open(p) as im:
            assert im.format == "WEBP"
            assert im.size == (630, 630), f"Ornament render must be 1:1 square 630x630, got {im.size}"


def test_rich_yn_bold_regent_hero_and_truth_disclosures():
    html = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    low = html.lower()
    assert "deadpan cul-de-sac opulence. zero beige, zero apologies." in low
    # The NSA-03 Bella + Canvas tee was unpublished on Gumroad 2026-12-08; the hub now sells the hoodie only.
    assert "gildan 18500" in low and "nsa-03" not in low
    assert "nicaragua" in low and "not thread-embroidered" in low
    # The only composite mockup on this page was the NSA-03 tee; the hoodie uses official Printful renders.
    assert "official printful renders" in low and "us addresses only" in low
    assert "/games/rich-yn-drift/" in html
    assert 'id="w2-ryn-heading"' in html
    assert 'id="rich-yn-bold-regent-vault"' in html
    assert 'id="rich-yn-zazzle-ornaments"' in html
    assert "coogi" not in low and "gta6" not in low and "grand theft" not in low
    # Lowercase UTMs on all outbound Gumroad and Zazzle links on /rich-yn/
    for m in re.finditer(r'href="(https://(?:andrewcog\.gumroad\.com|www\.zazzle\.com)[^"]*)"', html):
        u = m.group(1)
        assert "utm_" in u, f"Bare commerce link on /rich-yn/: {u}"
        assert not re.search(r"utm_(?:source|medium|campaign|content)=[^&\"']*[A-Z]", u), f"Uppercase UTM: {u}"


def test_rich_yn_store_merch_playwright_desktop_mobile_forced_colors(static_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-webgl", "--disable-gpu", "--no-sandbox"],
        )
        try:
            for route, selector, width, height, is_mob, fc in [
                ("/rich-yn/", "#rich-yn-bold-regent-vault", 1280, 800, False, "none"),
                ("/rich-yn/", "#rich-yn-zazzle-ornaments", 390, 844, True, "none"),
                ("/rich-yn/", "#hub-title", 390, 844, True, "active"),
                ("/store/", "#card-rich-yn-bold-regent-art-wallpaper-vault", 1280, 800, False, "none"),
                ("/merch/", "#zazzle-ryn-orn-01", 1280, 800, False, "none"),
                ("/merch/", "#zazzle-ryn-orn-04", 390, 844, True, "none"),
            ]:
                ctx = browser.new_context(
                    viewport={"width": width, "height": height},
                    device_scale_factor=2 if is_mob else 1,
                    is_mobile=is_mob,
                    has_touch=is_mob,
                    forced_colors=fc,
                )
                ctx.route(
                    re.compile(r"^https?://(?!127\.0\.0\.1)"),
                    lambda route_obj, _req=None: route_obj.abort(),
                )
                page = ctx.new_page()
                errs = []
                page.on("pageerror", lambda e: errs.append(str(e)))
                resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=60000)
                assert resp is not None and resp.status == 200
                loc = page.locator(selector)
                assert loc.count() == 1, f"Missing {selector} on {route}"
                loc.scroll_into_view_if_needed()
                page.wait_for_timeout(350)
                st = page.evaluate("""async (sel) => {
                    const sec = document.querySelector(sel);
                    const imgs = sec ? [...sec.querySelectorAll('img')] : [];
                    for (const im of imgs) {
                        im.loading = 'eager';
                        im.scrollIntoView({behavior: 'instant', block: 'center'});
                        if (!im.complete) {
                            await new Promise(res => {
                                im.addEventListener('load', res, {once: true});
                                im.addEventListener('error', res, {once: true});
                                setTimeout(res, 15000);
                            });
                        }
                    }
                    const broken = imgs.filter(im => !im.complete || im.naturalWidth === 0).map(im => im.src);
                    const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
                    return { sw, broken, count: imgs.length };
                }""", selector)
                assert st["sw"] <= width, f"Horizontal overflow on {route} ({width}px): {st['sw']} > {width}"
                assert not st["broken"], f"Broken images on {route} {selector}: {st['broken']}"
                assert not errs, f"Page errors on {route}: {errs}"
                page.close()
                ctx.close()
        finally:
            browser.close()
