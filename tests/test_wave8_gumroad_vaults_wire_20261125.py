"""Regression & Playwright visual/a11y tests for Wave 8 live Gumroad vaults wired on northstarprime.net (2026-11-25)."""
from __future__ import annotations

import functools
import http.server
import json
import os
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE8_GUMROAD_VAULTS = [
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-2027-collector-wall-calendar-pdf",
        "price_str": "$10",
        "cover": "/static/front/store/northstar-2027-collector-calendar-eye-cover.webp",
        "routes": ["/store/", "/holidays/", "/links/", "/rich-yn/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-2026-free-mega-sampler",
        "price_str": "$0+",
        "cover": "/static/front/store/northstar-2026-free-mega-sampler-cover.webp",
        "routes": ["/store/", "/holidays/", "/links/", "/rich-yn/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/vorath-codex-collector-compendium",
        "price_str": "$9",
        "cover": "/static/front/store/vorath-codex-collector-compendium-cover.webp",
        "routes": ["/store/", "/links/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/uncle-vorath-blazin-beaver-issue-01",
        "price_str": "$7",
        "cover": "/static/front/store/vorath-beaver-issue01-cover.webp",
        "routes": ["/store/", "/comics/", "/links/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/rich-yn-vol3-vol4-300dpi-vault",
        "price_str": "$19",
        "cover": "/static/front/store/rich-yn-vol3-vol4-300dpi-vault-cover.webp",
        "routes": ["/store/", "/links/", "/rich-yn/"],
    },
]


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _ThreadedServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_site_url():
    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    with _ThreadedServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def _extract_itemlist_ldjson(doc_html: str) -> dict:
    for m in re.finditer(
        r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
        doc_html,
        re.IGNORECASE | re.DOTALL,
    ):
        data = json.loads(m.group(1))
        if isinstance(data, dict) and data.get("@type") == "ItemList":
            return data
        if isinstance(data, dict) and isinstance(data.get("mainEntity"), dict) and data["mainEntity"].get("@type") == "ItemList":
            return data["mainEntity"]
    raise AssertionError("No ItemList JSON-LD block found")


def test_wave8_5_routes_playwright_desktop_mobile_and_forced_colors(static_site_url):
    route_vaults = {
        "/store/": [v["cover"] for v in WAVE8_GUMROAD_VAULTS],
        "/holidays/": [
            "/static/front/store/northstar-2027-collector-calendar-eye-cover.webp",
            "/static/front/store/northstar-2026-free-mega-sampler-cover.webp",
        ],
        "/comics/": ["/static/front/store/vorath-beaver-issue01-cover.webp"],
        "/links/": [],
        "/rich-yn/": [],
    }
    route_links = {
        "/store/": [v["url"] for v in WAVE8_GUMROAD_VAULTS],
        "/holidays/": [
            "https://andrewcog.gumroad.com/l/northstar-2027-collector-wall-calendar-pdf",
            "https://andrewcog.gumroad.com/l/northstar-2026-free-mega-sampler",
        ],
        "/comics/": ["https://andrewcog.gumroad.com/l/uncle-vorath-blazin-beaver-issue-01"],
        "/links/": [v["url"] for v in WAVE8_GUMROAD_VAULTS],
        "/rich-yn/": [
            "https://andrewcog.gumroad.com/l/rich-yn-vol3-vol4-300dpi-vault",
            "https://andrewcog.gumroad.com/l/northstar-2027-collector-wall-calendar-pdf",
            "https://andrewcog.gumroad.com/l/northstar-2026-free-mega-sampler",
        ],
    }
    shot_dir_env = os.environ.get("WAVE8_SHOT_DIR", "").strip()
    shot_dir = pathlib.Path(shot_dir_env) if shot_dir_env else None
    if shot_dir:
        shot_dir.mkdir(parents=True, exist_ok=True)

    routes = list(route_vaults.keys())
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-webgl", "--disable-gpu", "--no-sandbox"],
        )
        try:
            for width, height, is_mob, fc, label in [
                (1280, 800, False, "none", "desktop"),
                (390, 844, True, "active", "mobile_fc"),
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
                    lambda route, _req=None: route.abort(),
                )
                for r in routes:
                    page = ctx.new_page()
                    console_errs: list[str] = []
                    page_errs: list[str] = []
                    page.on("console", lambda m, sink=console_errs: sink.append(m.text) if m.type == "error" else None)
                    page.on("pageerror", lambda e, sink=page_errs: sink.append(str(e)))
                    resp = page.goto(f"{static_site_url}{r}", wait_until="domcontentloaded", timeout=60000)
                    assert resp is not None and resp.status == 200
                    st = page.evaluate(
                        """async ([expectedCovers, expectedLinks]) => {
                            const waitImg = async (im) => {
                                im.loading = 'eager';
                                im.scrollIntoView({behavior: 'instant', block: 'center'});
                                if (!im.complete) {
                                    await new Promise((res) => {
                                        im.addEventListener('load', res, {once: true});
                                        im.addEventListener('error', res, {once: true});
                                        setTimeout(res, 15000);
                                    });
                                }
                                if (im.decode) { try { await im.decode(); } catch (_) {} }
                            };
                            const coverImgs = [];
                            for (const cov of expectedCovers) {
                                const els = [...document.querySelectorAll(`img[src="${cov}"]`)];
                                if (els.length) {
                                    for (const im of els) {
                                        await waitImg(im);
                                    }
                                    const im = els[0];
                                    coverImgs.push({src: cov, complete: im.complete, natW: im.naturalWidth, natH: im.naturalHeight});
                                } else {
                                    coverImgs.push({src: cov, missing: true});
                                }
                            }
                            const linkChecks = [];
                            let firstLinkEl = null;
                            for (const href of expectedLinks) {
                                const a = document.querySelector(`a[href="${href}"]`);
                                if (!a) {
                                    linkChecks.push({href, missing: true});
                                } else {
                                    if (!firstLinkEl) firstLinkEl = a;
                                    const r = a.getBoundingClientRect();
                                    const cs = getComputedStyle(a);
                                    const vis = cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity || '1') > 0;
                                    linkChecks.push({href, w: r.width, h: r.height, vis});
                                }
                            }
                            if (firstLinkEl) {
                                firstLinkEl.scrollIntoView({behavior: 'instant', block: 'center'});
                            } else {
                                window.scrollTo({top: 0, behavior: 'instant'});
                            }
                            const sw = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
                            const brokenImgs = [...document.querySelectorAll('img')].filter(im => im.complete && im.naturalWidth === 0).map(im => im.getAttribute('src'));
                            return { sw, brokenImgs, coverImgs, linkChecks };
                        }""",
                        [route_vaults[r], route_links[r]],
                    )
                    if shot_dir:
                        slug = r.strip("/") or "home"
                        page.screenshot(path=str(shot_dir / f"{slug}_{label}.png"), full_page=False)
                    assert st["sw"] <= width, f"{r} horizontal overflow at {width}x{height} fc={fc}: sw={st['sw']}"
                    assert not st["brokenImgs"], f"{r} broken images: {st['brokenImgs']}"
                    for ci in st["coverImgs"]:
                        assert not ci.get("missing") and ci.get("complete") and ci.get("natW", 0) > 0, f"{r} cover decode failed: {ci}"
                    for lc in st["linkChecks"]:
                        assert not lc.get("missing") and lc.get("vis") and lc.get("w", 0) > 40 and lc.get("h", 0) >= 36, f"{r} link check failed: {lc}"
                    assert not console_errs, f"{r} console errors: {console_errs}"
                    assert not page_errs, f"{r} page errors: {page_errs}"
                    page.close()
                ctx.close()
        finally:
            browser.close()


def test_collector_calendar_describes_the_2026_12_13_edition():
    """The all-ages edition replaced the 18+ one on Gumroad; no page may describe or picture the old one."""
    for rel in ("store", "holidays", "links", "community"):
        raw = (ROOT / rel / "index.html").read_text(encoding="utf-8")
        assert "northstar-2027-collector-calendar-cover.webp" not in raw, rel
        for m in re.finditer(r"northstar-2027-collector-wall-calendar-pdf", raw):
            near = raw[max(0, m.start() - 420): m.start()] if raw[m.start() - 60: m.start()].count('"url"') else raw[m.start(): m.start() + 1300]
            near = near.split("</a>")[0]
            for old in ("18+", "Mature", "Blazin", "36.4 MB"):
                assert old not in near, f"{rel}: old edition wording {old!r}"
