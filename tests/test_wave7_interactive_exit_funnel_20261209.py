"""Wave 7 Interactive UX & Exit-Funnel Painted-Plaque regression suite (2026-12-09 / rebased 2026-12-13).

Covers:
  1. /chronosphere/ (CSP IPv6 directive cleanup + painted 9-slice escape nav + manifest parity)
  2. /games/vorath-obsidian-manor/ (renamed from legacy title -> VORATH: The Obsidian Manor — Seven Seals Overdrive, painted 9-slice corner nav shifting below #top-hud + forced-colors + clean redirect stub at legacy URL)
  3. /tarot/oracle/ (painted relic-framed post-reading conversion CTA + verified Tarot prices + forced-colors)
  4. /arcade/custom/logic-foundry/ (painted 9-slice breadcrumb to /, /play/, /arcade/ + dual manifest parity)
"""
from __future__ import annotations

import base64
import functools
import hashlib
import http.server
import json
import os
import pathlib
import re
import socketserver
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE7_ROUTES = [
    (
        "/chronosphere/",
        "chronosphere/index.html",
        "#nsp-escape-nav",
        ["/", "/store/?utm_source=northstarprime.net&utm_medium=chronosphere_page"],
        "nsp-wave7-chronosphere-nav",
        ["vorath_btn_obsidian.webp", "vorath_btn_primary.webp"],
    ),
    (
        "/games/vorath-obsidian-manor/",
        "games/vorath-obsidian-manor/index.html",
        "#nsp-corner-nav",
        ["/play/", "/store/?utm_source=northstarprime.net&utm_medium=obsidian_manor_game"],
        "nsp-wave7-obsidian-manor-nav",
        ["vorath_btn_obsidian.webp", "vorath_btn_primary.webp"],
    ),
    (
        "/tarot/oracle/",
        "tarot/oracle/index.html",
        "#oracle-post-cta",
        ["/tarot/", "/store/?utm_source=northstarprime.net&utm_medium=tarot_oracle"],
        "nsp-wave7-tarot-oracle-cta",
        ["vorath_card_frame_v01.webp", "vorath_btn_primary.webp", "vorath_btn_obsidian.webp"],
    ),
    (
        "/arcade/custom/logic-foundry/",
        "arcade/custom/logic-foundry/index.html",
        ".nsp-lf-crumb",
        ["/", "/play/", "/arcade/"],
        "nsp-wave7-logic-foundry-crumb",
        ["vorath_btn_obsidian.webp", "vorath_btn_primary.webp"],
    ),
]

FORBIDDEN_WAVE7_CSS_PATTERNS = (
    r"rgba\(",
    r"backdrop-filter",
    r"999px",
    r"Bahnschrift",
    r"Segoe UI",
    r"system-ui",
)


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_base_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    thread = threading.Thread(target=srv.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def _extract_style_block(html: str, style_id: str) -> str:
    m = re.search(rf'<style\s+id="{re.escape(style_id)}"[^>]*>(.*?)</style>', html, re.S)
    assert m is not None, f"Missing <style id=\"{style_id}\">"
    return m.group(1)


def test_chronosphere_csp_clean_and_manifest_matches():
    chrono_path = ROOT / "chronosphere" / "index.html"
    raw = chrono_path.read_bytes()
    text = raw.decode("utf-8")

    csp_match = re.search(r'<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"', text)
    assert csp_match is not None, "Missing CSP meta tag in chronosphere/index.html"
    csp = csp_match.group(1)
    assert "[::1]" not in csp, f"Invalid IPv6 bracket source still in CSP: {csp}"
    assert "connect-src http://127.0.0.1:*;" in csp

    assert 'id="nsp-escape-nav"' in text
    assert 'href="/"' in text
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=chronosphere_page"' in text
    assert "html.shell-native #nsp-escape-nav" in text
    assert "@media (forced-colors: active)" in text

    manifest = json.loads((ROOT / "CHRONOSPHERE_RELEASE_MANIFEST.json").read_text(encoding="utf-8"))
    rows = [r for r in manifest["browser_files"] if r["path"] == "chronosphere/index.html"]
    assert len(rows) == 1
    assert rows[0]["bytes"] == len(raw)
    assert rows[0]["sha256"] == hashlib.sha256(raw).hexdigest()


def test_obsidian_manor_tarot_oracle_and_logic_foundry_static_contracts():
    om = (ROOT / "games" / "vorath-obsidian-manor" / "index.html").read_text(encoding="utf-8")
    assert "VORATH: THE OBSIDIAN MANOR — Seven Seals Overdrive" in om
    assert '<span class="t-sub">THE OBSIDIAN MANOR</span>' in om
    assert not re.search(r"seventh.guest|7th.guest", om, re.I)
    assert 'id="nsp-corner-nav"' in om
    assert 'href="/play/"' in om
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=obsidian_manor_game"' in om
    assert "body:has(#top-hud:not(.hidden)) #nsp-corner-nav" in om
    assert "@media (forced-colors: active)" in om
    assert "@media (prefers-reduced-motion: reduce)" in om

    om_js = (ROOT / "games" / "vorath-obsidian-manor" / "bundle" / "index-CFj4VoON.js").read_text(encoding="utf-8")
    assert not re.search(r"seventh.guest|7th.guest|seventh_guest|vorath-seventh-guest", om_js, re.I)
    assert "/main/games/vorath-obsidian-manor/" in om_js

    stub = (ROOT / "games" / "vorath-seventh-guest" / "index.html").read_text(encoding="utf-8")
    assert 'name="robots" content="noindex,follow"' in stub
    assert 'url=/games/vorath-obsidian-manor/' in stub
    assert not re.search(r"seventh.guest|7th.guest", stub, re.I)

    games_hub = (ROOT / "games" / "index.html").read_text(encoding="utf-8")
    assert "VORATH: The Obsidian Manor &mdash; Seven Seals Overdrive" in games_hub
    assert "/games/vorath-obsidian-manor/" in games_hub
    assert not re.search(r"seventh.guest|7th.guest|vorath-seventh-guest", games_hub, re.I)

    oracle = (ROOT / "tarot" / "oracle" / "index.html").read_text(encoding="utf-8")
    assert 'id="oracle-post-cta"' in oracle
    assert 'href="/tarot/"' in oracle
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=tarot_oracle"' in oracle
    for price in ("$12", "$29", "$25.60"):
        assert price in oracle, f"Missing verified Tarot price {price} in tarot/oracle/index.html"
    assert "Digital downloads deliver instantly from Gumroad" in oracle
    assert 'id="nsp-ag-16routes-studios-video-tarot-fc-20261119"' in oracle

    lf_path = ROOT / "arcade" / "custom" / "logic-foundry" / "index.html"
    lf_raw = lf_path.read_bytes().replace(b"\r\n", b"\n")
    lf_text = lf_raw.decode("utf-8")
    lf_sha = hashlib.sha256(lf_raw).hexdigest()
    assert 'class="nsp-lf-crumb"' in lf_text
    assert 'href="/"' in lf_text
    assert 'href="/play/"' in lf_text
    assert 'href="/arcade/"' in lf_text

    lf_manifest = json.loads((ROOT / "LOGIC_FOUNDRY_RELEASE_MANIFEST.json").read_text(encoding="utf-8"))
    lf_rows = [r for r in lf_manifest["files"] if r["path"] == "arcade/custom/logic-foundry/index.html"]
    assert len(lf_rows) == 1
    assert lf_rows[0]["bytes"] == len(lf_raw)
    assert lf_rows[0]["sha256"] == lf_sha

    af_manifest = json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))
    af_rows = [r for r in af_manifest["games"] if r["output_relative"] == "arcade/custom/logic-foundry/index.html"]
    assert len(af_rows) == 1
    assert af_rows[0]["output_bytes"] == len(lf_raw)
    assert af_rows[0]["output_sha256"] == lf_sha


def test_wave7_styles_are_painted_plaques_not_flat_pills():
    for _, rel_path, _, _, style_id, expected_art in WAVE7_ROUTES:
        html = (ROOT / rel_path).read_text(encoding="utf-8")
        css = _extract_style_block(html, style_id)
        for pat in FORBIDDEN_WAVE7_CSS_PATTERNS:
            assert not re.search(pat, css, re.I), f"{rel_path} #{style_id} contains forbidden CSS pattern {pat}"
        assert "@media (forced-colors: active)" in css, f"{rel_path} #{style_id} missing forced-colors reset"
        assert "border-image" in css, f"{rel_path} #{style_id} missing painted 9-slice border-image"
        # Ensure at least one expected art asset is referenced directly in the Wave 7 CSS block.
        assert any(art in css for art in expected_art), f"{rel_path} #{style_id} missing painted VORATH art refs"


@pytest.mark.parametrize("viewport", [(1440, 900), (390, 844)], ids=["desktop_1440", "mobile_390"])
def test_wave7_routes_render_cleanly_in_playwright(static_base_url, viewport):
    vw, vh = viewport
    proof_dir = os.environ.get("WAVE7_PROOF_DIR", "").strip()
    if proof_dir:
        pathlib.Path(proof_dir).mkdir(parents=True, exist_ok=True)

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--no-sandbox"],
        )
        try:
            ctx = browser.new_context(viewport={"width": vw, "height": vh})

            for route, _, selector, expected_hrefs, _, expected_art in WAVE7_ROUTES:
                page = ctx.new_page()
                cdp = ctx.new_cdp_session(page) if proof_dir else None
                console_errors: list[str] = []
                console_warnings: list[str] = []
                page_errors: list[str] = []

                def _on_console(msg, _errs=console_errors, _warns=console_warnings):
                    if msg.type == "error":
                        _errs.append(msg.text)
                    elif msg.type == "warning":
                        _warns.append(msg.text)

                def _on_pageerror(err, _pe=page_errors):
                    _pe.append(str(err))

                page.on("console", _on_console)
                page.on("pageerror", _on_pageerror)
                try:
                    resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200, f"{route} returned {resp}"
                    page.wait_for_timeout(300)

                    if route == "/arcade/custom/logic-foundry/":
                        coin_btn = page.locator("button:has-text('INSERT COIN')")
                        if coin_btn.count() > 0:
                            try:
                                coin_btn.first.click(timeout=3000)
                                page.wait_for_timeout(650)
                            except Exception:
                                pass

                    metrics = page.evaluate(
                        """([sel, hrefs]) => {
                            const root = document.querySelector(sel);
                            const sw = document.documentElement.scrollWidth;
                            const iw = window.innerWidth;
                            if (!root) return { found: false, visible: false, sw, iw, missing: hrefs, titleOverlap: false, borderImages: [] };
                            const r = root.getBoundingClientRect();
                            const cs = getComputedStyle(root);
                            const links = Array.from(root.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
                            const missing = hrefs.filter(h => !links.includes(h));
                            const nodes = [root, ...root.querySelectorAll('a, button')];
                            const borderImages = nodes.map(el => getComputedStyle(el).borderImageSource || 'none');

                            let titleOverlap = false;
                            const crest = document.querySelector('#title-screen .title-crest');
                            if (crest && sel === '#nsp-corner-nav') {
                                const cr = crest.getBoundingClientRect();
                                titleOverlap = !(r.right <= cr.left || r.left >= cr.right || r.bottom <= cr.top || r.top >= cr.bottom);
                            }
                            return {
                                found: true,
                                visible: cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 10 && r.height > 10,
                                sw,
                                iw,
                                missing,
                                titleOverlap,
                                borderImages,
                            };
                        }""",
                        [selector, expected_hrefs],
                    )

                    assert not page_errors, f"{route} ({vw}x{vh}) pageerrors: {page_errors}"
                    assert metrics["found"] and metrics["visible"], f"{route} ({vw}x{vh}) {selector} missing/hidden: {metrics}"
                    assert not metrics["missing"], f"{route} ({vw}x{vh}) missing links in {selector}: {metrics['missing']}"
                    assert metrics["sw"] <= metrics["iw"], f"{route} ({vw}x{vh}) horizontal overflow: {metrics['sw']} > {metrics['iw']}"
                    assert not metrics["titleOverlap"], f"{route} ({vw}x{vh}) corner nav overlaps title crest"

                    joined_bi = " | ".join(metrics["borderImages"])
                    for art in expected_art:
                        assert art in joined_bi, f"{route} ({vw}x{vh}) missing painted plaque {art} in computed borderImageSource: {joined_bi}"

                    if route == "/chronosphere/":
                        assert not console_errors, f"/chronosphere/ ({vw}x{vh}) console errors: {console_errors}"
                        assert not console_warnings, f"/chronosphere/ ({vw}x{vh}) console warnings: {console_warnings}"

                    if proof_dir and cdp is not None:
                        slug = route.strip("/").replace("/", "_")
                        out_png = pathlib.Path(proof_dir) / f"wave7_{slug}_{vw}x{vh}.png"
                        if route == "/tarot/oracle/":
                            page.locator("#oracle-post-cta").scroll_into_view_if_needed(timeout=5000)
                            page.wait_for_timeout(150)
                        shot = cdp.send("Page.captureScreenshot", {"format": "png", "fromSurface": True})
                        out_png.write_bytes(base64.b64decode(shot["data"]))
                finally:
                    page.remove_listener("console", _on_console)
                    page.remove_listener("pageerror", _on_pageerror)
                    page.close()
            ctx.close()
        finally:
            browser.close()


def test_wave7_routes_forced_colors_zero_leaks(static_base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--no-sandbox", "--disable-gpu", "--disable-webgl"],
        )
        try:
            ctx = browser.new_context(viewport={"width": 1280, "height": 800}, forced_colors="active")
            for route, _, selector, _, _, _ in WAVE7_ROUTES:
                page = ctx.new_page()
                try:
                    resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200
                    page.wait_for_timeout(200)
                    leaks = page.evaluate(
                        """(sel) => {
                            const root = document.querySelector(sel);
                            if (!root) return ['missing:' + sel];
                            const nodes = [root, ...root.querySelectorAll('a, button')];
                            const bad = [];
                            for (const el of nodes) {
                                const cs = getComputedStyle(el);
                                if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                                if (cs.borderImageSource !== 'none' || cs.backgroundImage !== 'none') {
                                    bad.push(el.tagName + ':' + el.className + ':' + cs.borderImageSource + ':' + cs.backgroundImage);
                                }
                            }
                            return bad;
                        }""",
                        selector,
                    )
                    assert not leaks, f"{route} forced-colors leaks in {selector}: {leaks}"
                finally:
                    page.close()
            ctx.close()
        finally:
            browser.close()
