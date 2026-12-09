"""Regression, interactive & Playwright responsive/forced-colors tests for Public Overhaul Wave 2
(/minecraft/ + /realm/, /holidays/, /music/, /hire/, /education/ — 2026-12-09).
"""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
EMOJI_RE = re.compile(r"[\U00010000-\U0010ffff]")


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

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


def _check_clean_utf8_lf_no_emoji(rel: str) -> str:
    raw = (ROOT / rel).read_bytes()
    assert b"\r" not in raw, f"CRLF detected in {rel}"
    txt = raw.decode("utf-8")
    assert not EMOJI_RE.search(txt), f"Raw emoji detected in {rel}"
    return txt


def test_wave2_minecraft_and_realm_static_and_parity() -> None:
    mc = _check_clean_utf8_lf_no_emoji("minecraft/index.html")
    realm = _check_clean_utf8_lf_no_emoji("realm/index.html")
    assert mc == realm, "minecraft/index.html and realm/index.html must stay byte-identical"

    for marker in (
        'id="quick-connect-bar"',
        'id="hero-copy-ip"',
        'id="hero-copy-bedrock"',
        'id="hero-copy-pill"',
        'id="mc-featured-strip"',
        "Copy Server Address: play.northstarprime.net",
        "mc.northstarprime.net:25130",
        "APEX ECLIPSE",
        "Stack Guardian",
        "https://www.youtube.com/@northstarprimenet",
        "/store/?utm_source=northstarprime.net&amp;utm_medium=minecraft_page",
        'property="og:title"',
        'property="og:image"',
        'name="twitter:card"',
        'name="twitter:image"',
    ):
        assert marker in mc, f"minecraft/index.html missing {marker!r}"

    itch_links = re.findall(r'href="(https://andrewwhitecog-tech\.itch\.io/[^"]+)"', mc)
    assert len(itch_links) == 7, f"Expected exact 7 itch.io datapack links, got {len(itch_links)}"


def test_wave2_holidays_evergreen_cutoffs_filter_bar_and_utms() -> None:
    hol = _check_clean_utf8_lf_no_emoji("holidays/index.html")
    assert "order by Dec 8" not in hol, "Expired Dec 8 manual relay cutoff still on /holidays/"
    assert "Dec 9 DTG cutoff" not in hol, "Expired Dec 9 DTG cutoff still on /holidays/"
    assert "deliver instantaneously on Gumroad with zero shipping wait" in hol
    assert "live partner production" in hol.lower()

    for marker in (
        'id="holiday-filter-bar"',
        'id="holiday-search"',
        'id="holiday-filter-count"',
        'id="holiday-filter-clear"',
        'data-hfilter="all"',
        'data-hfilter="digital"',
        'data-hfilter="music"',
        'data-hfilter="printables"',
        'data-hfilter="stickers-art"',
        'data-hfilter="free"',
    ):
        assert marker in hol, f"holidays/index.html missing {marker!r}"

    tagged_cards = re.findall(r'<article class="holiday-(?:free|product)"[^>]*data-hcat="([^"]+)"', hol)
    assert len(tagged_cards) == 27, f"Expected 27 filter-tagged cards on /holidays/, got {len(tagged_cards)}"

    gr_links = re.findall(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', hol)
    assert len(gr_links) >= 29
    for u in gr_links:
        assert "utm_source=northstarprime.net" in u, f"Missing utm_source on /holidays/: {u}"
        assert "utm_medium=holiday_page" in u, f"Missing utm_medium=holiday_page on /holidays/: {u}"
        assert not re.search(r"utm_[a-z]+=[A-Z]", u), f"Uppercase UTM in /holidays/: {u}"


def test_wave2_music_conversion_strip_jump_bar_zero_audio_controls_and_utms() -> None:
    mu = _check_clean_utf8_lf_no_emoji("music/index.html")
    assert not re.search(r"<audio\b[^>]*\bcontrols\b", mu, re.I), "Native <audio controls> regression in music/index.html"

    for marker in (
        'id="music-conversion-strip"',
        'id="music-jump-bar"',
        'id="releases-filter-bar"',
        'id="releases-filter-count"',
        "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm",
        "https://soundcloud.com/northstarprimenet",
        "https://www.youtube.com/@northstarprimenet",
        "https://andrewcog.gumroad.com/l/idr-creator-instrumental-pack-2026",
        "https://andrewcog.gumroad.com/l/vorath-holiday-complete-box-21",
        "https://andrewcog.gumroad.com/l/idr-northstar-prime-vault-2026",
        "https://andrewcog.gumroad.com/l/idr-master-collection-waves-1-11b",
    ):
        assert marker in mu, f"music/index.html missing {marker!r}"

    gr_links = re.findall(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', mu)
    assert len(gr_links) >= 16
    for u in gr_links:
        assert "utm_source=northstarprime.net" in u, f"Missing utm_source on /music/: {u}"
        assert "utm_medium=music_page" in u, f"Missing utm_medium=music_page on /music/: {u}"
        assert not re.search(r"utm_[a-z]+=[A-Z]", u), f"Uppercase UTM in /music/: {u}"


def test_wave2_hire_clarity_strip_jump_pills_direct_mailtos_and_meta() -> None:
    hr = _check_clean_utf8_lf_no_emoji("hire/index.html")

    for marker in (
        'id="how-it-works-strip"',
        "Fixed Scope",
        "Live Preview First",
        "Zero Retainer Trap",
        'id="tier-jump-nav"',
        'id="direct-inquiry-options"',
        "mailto:contact@northstarprime.net?subject=Local%20Business%20Website",
        "mailto:contact@northstarprime.net?subject=AI%20%26%20Automation%20Audit",
        "mailto:contact@northstarprime.net?subject=Custom%20Media%20%26%20Audio",
        'property="og:image:alt"',
        'name="twitter:title"',
        'name="twitter:description"',
        'name="twitter:image"',
        'name="twitter:image:alt"',
        "$350",
        "$500",
        "$750",
        "$2,500",
        "$5,000",
        "$15,000",
        "Clear scope comes first.",
    ):
        assert marker in hr, f"hire/index.html missing {marker!r}"

    for oid in (
        "offer-website-repair",
        "offer-local-business-website",
        "offer-docker-repair",
        "offer-watchdog-engineering",
        "offer-failure-map",
        "offer-release-confidence",
        "offer-ai-workshop",
        "offer-commerce-activation",
    ):
        assert f'href="#{oid}"' in hr and f'id="{oid}"' in hr, f"Missing jump link or card id #{oid} in hire/index.html"


def test_wave2_education_jump_pills_and_study_kit_funnel() -> None:
    edu = _check_clean_utf8_lf_no_emoji("education/index.html")
    for marker in (
        'id="edu-quick-jumps"',
        "50 Free Books",
        "Interactive Labs",
        "Preprints &amp; Guides",
        "Paid Study Kits &amp; Planners",
        'id="paid-study-kits"',
        'href="/money-atlas/"',
        'href="/little-light-library/"',
        'href="/store/?utm_source=northstarprime.net&amp;utm_medium=education_page"',
        '<script src="/static/front/nsp-src-attribution.js" defer></script>',
    ):
        assert marker in edu, f"education/index.html missing {marker!r}"

    edu_cards = re.findall(r'<a\s+class="edu-card(?:\s|")', edu)
    assert len(edu_cards) == 23, f"Expected exact 23 .edu-card items preserved, got {len(edu_cards)}"

    gr_links = re.findall(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', edu)
    assert len(gr_links) == 4
    for u in gr_links:
        assert "utm_source=northstarprime.net" in u and "utm_medium=education_page" in u
        assert not re.search(r"utm_[a-z]+=[A-Z]", u)


def test_wave2_playwright_interactive_responsive_and_forced_colors(static_url: str) -> None:
    routes = ("/minecraft/", "/holidays/", "/music/", "/hire/", "/education/")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-gpu", "--disable-webgl", "--no-sandbox"],
        )
        try:
            # 1. Responsive & forced-colors sweep across all 5 routes
            for vw, vh, fc in (
                (1440, 900, "none"),
                (390, 844, "none"),
                (320, 568, "none"),
                (1280, 800, "active"),
            ):
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, forced_colors=fc)
                ctx.route(
                    "**/*",
                    lambda route, _req=None, b=static_url: route.continue_()
                    if route.request.url.startswith(b) or route.request.url.startswith(("data:", "blob:"))
                    else route.abort(),
                )
                page = ctx.new_page()
                for route in routes:
                    errs: list[str] = []
                    page.on("pageerror", lambda e, sink=errs: sink.append(str(e)))
                    resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200, f"{route} returned {resp.status if resp else None}"
                    page.wait_for_timeout(120)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= vw + 1, f"{route}@{vw}px fc={fc}: overflow scrollWidth={sw}"
                    assert not errs, f"{route}@{vw}px pageerrors: {errs}"
                    broken = page.evaluate(
                        "() => Array.from(document.querySelectorAll('img')).filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src'))"
                    )
                    assert not broken, f"{route}@{vw}px broken images: {broken}"

                    if fc == "active":
                        leaks = page.evaluate(
                            """() => {
                                const sels = '#quick-connect-bar, #mc-featured-strip, #holiday-filter-bar, #holiday-search, .hfilter-pill, #music-conversion-strip .music-conv-panel, #music-jump-bar, #releases-filter-bar, #how-it-works-strip, #direct-inquiry-options, #tier-jump-nav, #edu-quick-jumps, #paid-study-kits .edu-tool-door, #paid-study-kits .edu-kit-card';
                                const bad = [];
                                for (const el of document.querySelectorAll(sels)) {
                                    const cs = getComputedStyle(el);
                                    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                                    if (cs.borderImageSource !== 'none' || cs.backgroundImage !== 'none') {
                                        bad.push({id: el.id, cls: el.className, bi: cs.borderImageSource, bg: cs.backgroundImage});
                                    }
                                }
                                return bad;
                            }"""
                        )
                        assert not leaks, f"{route} forced-colors leaks: {leaks}"
                ctx.close()

            # 2. Interactive behavior checks on desktop 1440x900
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            ctx.route(
                "**/*",
                lambda route, _req=None, b=static_url: route.continue_()
                if route.request.url.startswith(b) or route.request.url.startswith(("data:", "blob:"))
                else route.abort(),
            )
            page = ctx.new_page()
            page.add_init_script(
                """
                window.__copied = [];
                Object.defineProperty(navigator, 'clipboard', {
                    value: { writeText: async (t) => { window.__copied.push(t); } },
                    configurable: true
                });
                """
            )

            # /minecraft/ 1-click Copy Server Address
            page.goto(f"{static_url}/minecraft/", wait_until="domcontentloaded", timeout=30000)
            page.locator("#hero-copy-ip").click()
            page.wait_for_timeout(120)
            assert page.evaluate("window.__copied").count("play.northstarprime.net") == 1
            pill_txt = page.locator("#hero-copy-pill").inner_text().strip()
            assert "Copied!" in pill_txt and "play.northstarprime.net" in pill_txt

            # /holidays/ live filter pills + search + clear
            page.goto(f"{static_url}/holidays/", wait_until="domcontentloaded", timeout=30000)
            assert "27 of 27" in page.locator("#holiday-filter-count").inner_text()
            page.locator('.hfilter-pill[data-hfilter="music"]').click()
            page.wait_for_timeout(80)
            assert "7 of 27" in page.locator("#holiday-filter-count").inner_text()
            assert page.locator("#holiday-filter-clear").is_visible()
            page.locator('.hfilter-pill[data-hfilter="free"]').click()
            page.wait_for_timeout(80)
            assert "3 of 27" in page.locator("#holiday-filter-count").inner_text()
            page.locator("#holiday-filter-clear").click()
            page.wait_for_timeout(80)
            assert "27 of 27" in page.locator("#holiday-filter-count").inner_text()
            page.fill("#holiday-search", "planner")
            page.wait_for_timeout(80)
            assert "1 of 27" in page.locator("#holiday-filter-count").inner_text()
            page.locator("#holiday-filter-clear").click()
            page.wait_for_timeout(80)
            assert "27 of 27" in page.locator("#holiday-filter-count").inner_text()

            # /music/ official release filter
            page.goto(f"{static_url}/music/", wait_until="domcontentloaded", timeout=30000)
            page.locator('.rel-filter-btn[data-relfilter="vorath"]').click()
            page.wait_for_timeout(80)
            vorath_txt = page.locator("#releases-filter-count").inner_text()
            assert "Showing" in vorath_txt and "official releases" in vorath_txt
            page.locator('.rel-filter-btn[data-relfilter="all"]').click()
            page.wait_for_timeout(80)

            # /hire/ jump pill target presence
            page.goto(f"{static_url}/hire/", wait_until="domcontentloaded", timeout=30000)
            assert page.locator("#tier-jump-nav .tier-jump-pill").count() == 8
            assert page.locator("#direct-inquiry-options .hire-inquiry-btn").count() == 3

            # /education/ quick jump pills + study kit funnel
            page.goto(f"{static_url}/education/", wait_until="domcontentloaded", timeout=30000)
            assert page.locator("#edu-quick-jumps .edu-jump-pill").count() == 4
            assert "23 of 23" in page.locator("#edu-count").inner_text()
            assert page.locator("#paid-study-kits .edu-kit-card").count() == 4
            ctx.close()
        finally:
            browser.close()
