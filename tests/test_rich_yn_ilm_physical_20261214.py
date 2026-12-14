"""Regression & Playwright visual/a11y tests for RICH YN x I LOVE MOM x Crucifix physical editions:
- 8 live signed-out verified Zazzle Vertical 5x7 folded cards on /rich-yn/ & /stickerforge/i-love-mom/
- Official Printful pre-drop showcase (8x Gildan 18500 Hoodies + 2x 3x3 Holo 4-Packs)
- Zero fake buy buttons on staged Printful items, lowercase UTMs, honest flat-print & AI-assisted disclosures, zero internal jargon, forced-colors safe.
"""
from __future__ import annotations

import functools
import html as html_mod
import http.server
import pathlib
import re
import threading

import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

ZAZZLE_VOL04_CARDS = [
    ("01", "https://www.zazzle.com/i_love_mom_vault_bullion_cross_5x7_card-256552774978646425"),
    ("02", "https://www.zazzle.com/i_heart_mom_emerald_throne_cross_5x7_card-256983535432285347"),
    ("03", "https://www.zazzle.com/i_love_mom_gold_cuban_cross_heart_5x7_card-256142856358048640"),
    ("04", "https://www.zazzle.com/i_heart_mom_prism_knit_cross_roses_5x7_card-256232886772458532"),
    ("05", "https://www.zazzle.com/i_love_mom_solar_golfer_crest_5x7_card-256099828131557081"),
    ("06", "https://www.zazzle.com/mom_iridescent_angel_wings_cross_5x7_card-256714596898908855"),
    ("07", "https://www.zazzle.com/i_love_mom_cathedral_stained_glass_5x7_card-256988101732555809"),
    ("08", "https://www.zazzle.com/mom_royal_crown_roses_gold_cross_5x7_card-256093826942844839"),
]

# Superseded horizontal test draft must NEVER appear anywhere on storefront
SUPERSEDED_HORIZONTAL_URL = "256615881928803112"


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


def test_physical_webp_assets_exist_and_lightweight():
    phys_dir = ROOT / "stickerforge" / "i-love-mom" / "assets" / "physical"
    assert phys_dir.is_dir(), "Missing physical assets directory"
    webps = sorted(phys_dir.glob("*.webp"))
    assert len(webps) == 18, f"Expected 8 Zazzle cards + 8 Printful hoodies + 2 holo 4-packs = 18 WebPs, got {len(webps)}"
    total_mib = sum(p.stat().st_size for p in webps) / (1024 * 1024)
    assert total_mib < 1.5, f"Physical WebP bundle too heavy: {total_mib:.2f} MiB"

    for num, _ in ZAZZLE_VOL04_CARDS:
        cpath = phys_dir / f"zazzle_vol04_{num}_5x7_card.webp"
        hpath = phys_dir / f"printful_vol04_{num}_g18500_hoodie.webp"
        assert cpath.is_file() and hpath.is_file()
        with Image.open(cpath) as cim:
            assert cim.format == "WEBP" and cim.size == (500, 640)
        with Image.open(hpath) as him:
            assert him.format == "WEBP" and him.size == (640, 640)

    for pack_name in (
        "printful_vol04_holo_4pack_vault_1280x720.webp",
        "printful_vol04_holo_4pack_sovereign_1280x720.webp",
    ):
        ppath = phys_dir / pack_name
        assert ppath.is_file()
        with Image.open(ppath) as pim:
            assert pim.format == "WEBP" and pim.size == (1280, 720)


def test_rich_yn_and_mom_gallery_physical_wiring_and_honesty():
    ry_html = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    mom_html = (ROOT / "stickerforge" / "i-love-mom" / "index.html").read_text(encoding="utf-8")

    for label, doc in (("rich-yn", ry_html), ("i-love-mom", mom_html)):
        assert SUPERSEDED_HORIZONTAL_URL not in doc, f"Superseded horizontal card leaked into {label}"
        low = doc.lower()
        assert "no real foil" in low, f"Missing honest flat-print disclosure in {label}"
        assert "not yet for sale" in low, f"Missing honest pre-drop status in {label}"
        assert "official printful" in low, f"Missing Printful mockup truth in {label}"
        assert "printful_vol04_holo_4pack_vault_1280x720.webp" in doc
        assert "printful_vol04_holo_4pack_sovereign_1280x720.webp" in doc

        for num, zurl in ZAZZLE_VOL04_CARDS:
            assert f"{zurl}?utm_source=northstarprime.net&amp;utm_medium=" in doc, f"Missing UTM Zazzle link #{num} in {label}"
            assert f"zazzle_vol04_{num}_5x7_card.webp" in doc, f"Missing Zazzle card img #{num} in {label}"
            assert f"printful_vol04_{num}_g18500_hoodie.webp" in doc, f"Missing Printful hoodie img #{num} in {label}"

    # Verify ZERO fake checkout links inside the Printful pre-drop preview sections
    pf_ry = re.search(r'<section[^>]*id="rich-yn-ilm-printful-preview"[\s\S]*?</section>', ry_html)
    assert pf_ry
    assert "zazzle.com" not in pf_ry.group(0)
    assert "nsa-02" not in pf_ry.group(0).lower()

    pf_mom = re.search(r'<section[^>]*id="ilm-printful-preview"[\s\S]*?</section>', mom_html)
    assert pf_mom
    assert "zazzle.com" not in pf_mom.group(0)
    assert "gumroad.com" not in pf_mom.group(0)


def test_no_internal_tool_jargon_in_visible_or_alt_text():
    """Fail if 'API', 'draft', 'catalog ID', or shop number appears in visible text or img alt text."""
    forbidden = [
        (r"\bapi\b", "API"),
        (r"\bdrafts?\b", "draft"),
        (r"catalog\s*id", "catalog ID"),
        (r"18501821", "shop number 18501821"),
    ]
    for rel in ("rich-yn/index.html", "stickerforge/i-love-mom/index.html"):
        raw = (ROOT / rel).read_text(encoding="utf-8")
        # Strip <script> and <style> blocks, keep alt attributes + visible text
        no_code = re.sub(r"<(script|style)\b[^>]*>[\s\S]*?</\1>", " ", raw, flags=re.I)
        alts = re.findall(r'\balt\s*=\s*"([^"]*)"', no_code, flags=re.I)
        visible = html_mod.unescape(re.sub(r"<[^>]+>", " ", no_code))
        haystack = visible + "\n" + "\n".join(html_mod.unescape(a) for a in alts)
        for pat, desc in forbidden:
            m = re.search(pat, haystack, flags=re.I)
            assert m is None, f"Forbidden internal text ({desc}) found in {rel}: {m.group(0)!r}"

        # No 'Lettering:' inside hoodie pre-drop preview sections
        sec_pat = r'<section[^>]*id="(?:rich-yn-ilm-printful-preview|ilm-printful-preview)"[\s\S]*?</section>'
        sec_m = re.search(sec_pat, raw)
        assert sec_m is not None
        assert "lettering:" not in sec_m.group(0).lower(), f"'Lettering:' leaked into pre-drop preview in {rel}"


def test_playwright_desktop_mobile_forced_colors_no_overflow_or_broken_imgs(static_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-webgl", "--disable-gpu", "--no-sandbox"],
        )
        try:
            for route, selector, width, height, is_mob, fc in [
                ("/rich-yn/", "#rich-yn-ilm-zazzle-cards", 1280, 800, False, "none"),
                ("/rich-yn/", "#rich-yn-ilm-printful-preview", 390, 844, True, "none"),
                ("/rich-yn/", "#rich-yn-ilm-zazzle-cards", 390, 844, True, "active"),
                ("/stickerforge/i-love-mom/", "#ilm-zazzle-cards", 1280, 800, False, "none"),
                ("/stickerforge/i-love-mom/", "#ilm-printful-preview", 390, 844, True, "none"),
                ("/stickerforge/i-love-mom/", "#ilm-zazzle-cards", 390, 844, True, "active"),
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
                console_errs: list[str] = []
                page.on("pageerror", lambda err: console_errs.append(str(err)))
                resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=45000)
                assert resp is not None and resp.status == 200
                loc = page.locator(selector)
                assert loc.count() == 1, f"Missing {selector} on {route}"
                loc.scroll_into_view_if_needed()
                page.wait_for_timeout(300)
                assert loc.is_visible(), f"{selector} not visible on {route} ({width}x{height} fc={fc})"

                st = page.evaluate(
                    """async (sel) => {
                        const sec = document.querySelector(sel);
                        const imgs = sec ? [...sec.querySelectorAll('img')] : [];
                        imgs.forEach(im => { im.loading = 'eager'; });
                        await Promise.all(imgs.map(im => {
                            if (im.complete && im.naturalWidth > 0) return Promise.resolve();
                            return new Promise(res => {
                                im.addEventListener('load', res, {once: true});
                                im.addEventListener('error', res, {once: true});
                                setTimeout(res, 15000);
                            });
                        }));
                        const broken = imgs.filter(im => !im.complete || im.naturalWidth === 0).map(im => im.getAttribute('src'));
                        const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
                        return { sw, broken, count: imgs.length };
                    }""",
                    selector,
                )
                assert st["count"] > 0, f"No images found inside {route} {selector}"
                assert not st["broken"], f"Broken images in {route} {selector}: {st['broken']}"
                assert st["sw"] <= width, f"Horizontal overflow {st['sw']} > {width} on {route}"
                assert not console_errs, f"Page errors on {route}: {console_errs}"
                page.close()
                ctx.close()
        finally:
            browser.close()
