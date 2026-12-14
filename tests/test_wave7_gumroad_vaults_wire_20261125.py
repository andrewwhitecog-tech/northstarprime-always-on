"""Regression & Playwright visual/a11y tests for Wave 7 live Gumroad vaults wired on northstarprime.net (2026-11-25)."""
from __future__ import annotations

import functools
import html as hlib
import http.server
import json
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

LIVE_GUMROAD_VAULTS = [
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-7icon-parody-vault",
        "price_str": "$24",
        "price_num": 24.0,
        "cover": "/parody-drop/assets/cover_vault_pack.webp",
        "routes": ["/parody-drop/", "/merch/", "/store/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-12pack-watertight-stl-vault",
        "price_str": "$29",
        "price_num": 29.0,
        "cover": "/static/front/store/northstar-12pack-watertight-stl-vault-cover.webp",
        "routes": ["/3d-prints/", "/merch/", "/store/"],
    },
    {
        "url": "https://andrewcog.gumroad.com/l/anodized-empires-and-anomalies-collector-vault",
        "price_str": "$19",
        "price_num": 19.0,
        "cover": "/static/front/store/anodized-empires-collector-vault-cover.webp",
        "routes": ["/chromatic/", "/merch/", "/store/"],
    },
]

# Off sale 2026-12-14 (Andrew: games are not on the paid list, A1 of the 2026-12-08 publishing policy). The $9 five-game
# browser pack is in this list too; the five browser games themselves stay free to play.
# Hidden 2026-12-14 (Andrew) until the games inside are fixed. They must NOT be offered on any page while hidden;
# cover files stay in the repo so the packs can come back.
HIDDEN_GUMROAD_PACKS = [
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-godot4-6game-core-bundle",
        "slug": "northstar-godot4-6game-core-bundle",
        "cover": "/static/front/store/northstar-godot4-6game-core-bundle-cover.webp",
    },
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-godot4-9game-clean-vault",
        "slug": "northstar-godot4-9game-clean-vault",
        "cover": "/static/front/store/northstar-godot4-9game-clean-vault-cover.webp",
    },
    {
        "url": "https://andrewcog.gumroad.com/l/northstar-idg-5game-html5-webgl-arcade-pack",
        "slug": "northstar-idg-5game-html5-webgl-arcade-pack",
        "cover": "/static/front/store/northstar-idg-5game-html5-arcade-cover.webp",
    },
]
HIDDEN_PACK_ROUTES = ["games/index.html", "store/index.html", "software/index.html", "arcade/index.html", "links/index.html"]
# Unreal Engine 5.8 "$9 Direct Edition" cards are off sale too: no cover, no suite anchor, no price wording.
UE58_COVERS = [
    "/games/assets/ue58_oilslick_sanctum_cover.webp",
    "/games/assets/ue58_vorath_hearth_cover.webp",
    "/games/assets/ue58_vorath_souls_cover.webp",
    "/games/assets/ue58_loomwheel_hyperdrift_cover.webp",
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


def test_hidden_godot_packs_are_not_on_any_page():
    for rel in HIDDEN_PACK_ROUTES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        for pack in HIDDEN_GUMROAD_PACKS:
            assert pack["slug"] not in raw, f"{rel} still links hidden pack {pack['slug']}"
            assert pack["cover"] not in raw, f"{rel} still shows hidden pack cover {pack['cover']}"
    for rel in HIDDEN_PACK_ROUTES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        for cover in UE58_COVERS:
            assert cover not in raw, f"{rel} still shows off-sale UE 5.8 cover {cover}"
        for word in ("ue58-desktop-suite", "Direct Edition", "UE 5.8 Win64", "Own the Games Offline"):
            assert word not in raw, f"{rel} still has off-sale wording {word!r}"
    games = (ROOT / "games/index.html").read_text(encoding="utf-8")
    for word in ("gumroad.com", "$9", "Buy "):
        assert word not in games, f"/games/ must offer nothing for sale, found {word!r}"
    # The shop is closed (2026-12-14): /store/ is one short page with no catalogue.
    store = (ROOT / "store/index.html").read_text(encoding="utf-8")
    assert "The shop is closed." in store
    assert "ItemList" not in store
    soft = (ROOT / "software/index.html").read_text(encoding="utf-8")
    ld = _extract_itemlist_ldjson(soft)
    assert ld["numberOfItems"] == len(ld["itemListElement"]) == 9


def test_wave7_all_7_routes_playwright_desktop_mobile_and_forced_colors(static_site_url):
    route_vaults = {
        "/parody-drop/": ["/parody-drop/assets/cover_vault_pack.webp"],
        "/3d-prints/": ["/static/front/store/northstar-12pack-watertight-stl-vault-cover.webp"],
        "/games/": [],
        "/chromatic/": [],
        "/merch/": [
            "/parody-drop/assets/cover_vault_pack.webp",
            "/static/front/store/northstar-12pack-watertight-stl-vault-cover.webp",
            "/static/front/store/anodized-empires-collector-vault-cover.webp",
        ],
        "/store/": [
            "/parody-drop/assets/cover_vault_pack.webp",
            "/static/front/store/northstar-12pack-watertight-stl-vault-cover.webp",
            "/static/front/store/anodized-empires-collector-vault-cover.webp",
        ],
    }
    route_links = {
        "/parody-drop/": ["https://andrewcog.gumroad.com/l/northstar-7icon-parody-vault"],
        "/3d-prints/": ["https://andrewcog.gumroad.com/l/northstar-12pack-watertight-stl-vault"],
        "/games/": [],
        "/chromatic/": ["https://andrewcog.gumroad.com/l/anodized-empires-and-anomalies-collector-vault"],
        "/merch/": [
            "https://andrewcog.gumroad.com/l/northstar-7icon-parody-vault",
            "https://andrewcog.gumroad.com/l/northstar-12pack-watertight-stl-vault",
            "https://andrewcog.gumroad.com/l/anodized-empires-and-anomalies-collector-vault",
        ],
        "/store/": [v["url"] for v in LIVE_GUMROAD_VAULTS],
    }
    routes = list(route_vaults.keys())
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-webgl", "--disable-gpu", "--no-sandbox"],
        )
        try:
            for width, height, is_mob, fc in [
                (1280, 800, False, "none"),
                (390, 844, True, "active"),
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
                            for (const href of expectedLinks) {
                                const a = document.querySelector(`a[href="${href}"]`);
                                if (!a) {
                                    linkChecks.push({href, missing: true});
                                } else {
                                    const r = a.getBoundingClientRect();
                                    linkChecks.push({href, w: r.width, h: r.height});
                                }
                            }
                            window.scrollTo({top: 0, behavior: 'instant'});
                            const sw = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
                            const brokenImgs = [...document.querySelectorAll('img')].filter(im => im.complete && im.naturalWidth === 0).map(im => im.getAttribute('src'));
                            return { sw, brokenImgs, coverImgs, linkChecks };
                        }""",
                        [route_vaults[r], route_links[r]],
                    )
                    assert st["sw"] <= width, f"{r} horizontal overflow at {width}x{height} fc={fc}: sw={st['sw']}"
                    assert not st["brokenImgs"], f"{r} broken images: {st['brokenImgs']}"
                    for ci in st["coverImgs"]:
                        assert not ci.get("missing") and ci.get("complete") and ci.get("natW", 0) > 0, f"{r} cover decode failed: {ci}"
                    for lc in st["linkChecks"]:
                        assert not lc.get("missing") and lc.get("w", 0) > 40 and lc.get("h", 0) >= 36, f"{r} link check failed: {lc}"
                    assert not console_errs, f"{r} console errors: {console_errs}"
                    assert not page_errs, f"{r} page errors: {page_errs}"
                    page.close()
                ctx.close()
        finally:
            browser.close()
