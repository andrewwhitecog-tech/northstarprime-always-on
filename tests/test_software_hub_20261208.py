"""Strict mutation-catching regression & behavior tests for /software/ hub (PR #605 remediated).

Can run either:
  - Pure-stdlib static CI check: `python tests/test_software_hub_20261208.py --static-only`
  - Full Playwright + pytest check: `pytest tests/test_software_hub_20261208.py -v`
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import sys
import threading

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOFTWARE_HTML = ROOT / "software" / "index.html"


def _extract_section(html: str, element_id: str) -> str:
    m = re.search(rf'<article[^>]*id="{re.escape(element_id)}"[^>]*>(.*?)</article>', html, re.S)
    assert m, f"Missing article #{element_id}"
    return m.group(0)


def test_software_hub_truth_prices_links_and_brand_firewalls() -> None:
    text = SOFTWARE_HTML.read_text(encoding="utf-8")
    lower = text.lower()

    # Preserved Chronosphere & Prism Forge anchors + legacy links & accessibility
    for must in (
        'id="chronosphere"',
        'id="product-title"',
        'id="prism-forge"',
        'id="prism-forge-title"',
        "https://github.com/andrewwhitecog-tech/chronosphere/blob/main/LICENSE",
        "https://github.com/andrewwhitecog-tech/chronosphere/blob/main/ASSET_LICENSE.md",
        "https://github.com/andrewwhitecog-tech/chronosphere/issues",
        "NorthStar's name is not an endorsement of modified versions",
        "prefers-reduced-motion: reduce",
        "System specifications and accessibility",
        "Cloudflare Web Analytics",
    ):
        assert must in text, f"Missing required element/text: {must}"

    # Banned claims & brand firewall leaks (Brand Lines v2.0 Firewall #5: zero RenalShield/SpaceCash next to VORATH/bullion)
    for banned in (
        "sovereign",
        "coogi",
        "infinite drift",
        "project-reclaimer-releases",
        "independently verified",
        "recurring expenses",
        "invoice pipelines",
        "free forever",
        "sold once with sha-256 receipts",
        "delivered as sha-256 verified zip archives",
        "download archives include <code>sha256sums.txt</code>",
        "little-light-library",
        "little light",
        "/mature/",
        "/family/",
        "renalshield",
        "spacecash",
        "$9–$29",
        "$9-$29",
        "apex-eclipse",
    ):
        assert banned not in lower, f"Disallowed/false/firewalled string found on /software/: {banned}"

    # Exact per-card price, checkout href, and required disclosures
    card_checks = {
        "signalgrade": ("$19", "https://andrewcog.gumroad.com/l/tnpdlx?src=software", "verified by northstar prime publishing", "windows tested"),
        "dast-360": ("$9", "https://andrewcog.gumroad.com/l/vorath-dast-360?src=software", "ai-assisted"),
        "tax-studio-2027": ("$24", "https://andrewcog.gumroad.com/l/xjprny?src=software", "1040-es", "not tax, legal, or accounting advice"),
        "godot4-desktop-vault": ("$9–$15", "https://andrewcog.gumroad.com/l/northstar-godot4-9game-clean-vault?src=software", "$15", "$12", "$9"),
        "mc-datapacks-itch": ("https://andrewwhitecog-tech.itch.io/", "not an official minecraft product. not approved by or associated with mojang or microsoft.", "ai-assisted"),
        "mc-pack-v13": ("https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/mc-pack-66a471ae", "pre-release", "not an official minecraft product. not approved by or associated with mojang or microsoft."),
        "geometry-dash-mod": ("https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/gd-vorath-mythic-v0.4", "pre-release", "still open", "robtop"),
        "halo-mod-pack": ("/halo/", "microsoft game content usage rules", "slayer"),
        "creator-web-forges": ("/sigil-forge/", "/stickerforge/", "/memeforge/", "/bullion/", "not financial advice"),
    }
    for cid, needles in card_checks.items():
        block = _extract_section(text, cid).lower()
        for needle in needles:
            assert needle.lower() in block, f"Card #{cid} missing expected content: {needle}"

    # Every local <img> file exists on disk
    for src in re.findall(r'<img[^>]+src="(/[^"]+)"', text):
        assert (ROOT / src.lstrip("/")).is_file(), f"Missing local image: {src}"

    # JSON-LD blocks & exact price parity with live Gumroad
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S)
    assert len(blocks) == 2
    cp = json.loads(blocks[0])
    il = json.loads(blocks[1])
    assert cp["@type"] == "CollectionPage" and cp["mainEntity"]["softwareVersion"] == "1.0.0"
    assert il["@type"] == "ItemList" and il["numberOfItems"] == len(il["itemListElement"]) == 9
    by_url = {e["item"]["url"]: e["item"]["offers"]["price"] for e in il["itemListElement"]}
    assert by_url["https://andrewcog.gumroad.com/l/tnpdlx"] == "19.00"
    assert by_url["https://andrewcog.gumroad.com/l/vorath-dast-360"] == "9.00"
    assert by_url["https://andrewcog.gumroad.com/l/xjprny"] == "24.00"
    assert by_url["https://andrewcog.gumroad.com/l/northstar-godot4-9game-clean-vault"] == "15.00"

    # Footer legal line must remain intact
    m_foot = re.search(r"<footer>(.*?)</footer>", text, re.S)
    assert m_foot, "Missing footer"
    foot_low = m_foot.group(1).lower()
    for term in ("mojang", "microsoft", "robtop", "halo studios", "not tax, legal, or financial advice"):
        assert term in foot_low, f"Footer missing legal disclosure term: {term}"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


def test_software_hub_render_filters_and_tap_targets() -> None:
    from playwright.sync_api import sync_playwright

    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        site_url = f"http://127.0.0.1:{port}"
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True, args=["--mute-audio"])
                try:
                    for vw, vh in [(320, 568), (390, 844), (1280, 800)]:
                        ctx = browser.new_context(viewport={"width": vw, "height": vh})
                        page = ctx.new_page()
                        page_errors: list[str] = []
                        bad_local: list[tuple[int, str]] = []
                        page.on("pageerror", lambda err, e=page_errors: e.append(str(err)))
                        page.on(
                            "response",
                            lambda r, b=bad_local: b.append((r.status, r.url))
                            if r.url.startswith(site_url) and r.status >= 400
                            else None,
                        )
                        resp = page.goto(f"{site_url}/software/", wait_until="domcontentloaded")
                        assert resp is not None and resp.status == 200
                        page.wait_for_timeout(450)
                        metrics = page.evaluate("""() => {
                            const sw = document.documentElement.scrollWidth;
                            const iw = window.innerWidth;
                            const imgs = [...document.querySelectorAll('img')];
                            const broken = imgs.filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).map(i => i.getAttribute('src'));
                            const cardRatios = [...document.querySelectorAll('img.card-media')].map(i => {
                                const r = i.getBoundingClientRect();
                                return r.height > 0 ? +(r.width / r.height).toFixed(2) : 0;
                            });
                            const smallLinks = [...document.querySelectorAll('.note a, footer a')].filter(a => {
                                const r = a.getBoundingClientRect();
                                return r.height > 0 && r.height < 24;
                            }).map(a => ({text: a.textContent.trim(), h: a.getBoundingClientRect().height}));
                            return {sw, iw, broken, cardRatios, smallLinks, totalItems: document.querySelectorAll('[data-tier]').length};
                        }""")
                        assert not page_errors, f"Page errors at {vw}x{vh}: {page_errors}"
                        assert not bad_local, f"Broken local responses at {vw}x{vh}: {bad_local}"
                        assert not metrics["broken"], f"Broken images at {vw}x{vh}: {metrics['broken']}"
                        assert metrics["sw"] <= metrics["iw"], f"Overflow at {vw}x{vh}: {metrics['sw']} > {metrics['iw']}"
                        assert metrics["totalItems"] == 14
                        assert not metrics["smallLinks"], f"Tap targets under 24px at {vw}x{vh}: {metrics['smallLinks']}"
                        assert all(1.65 <= r <= 1.90 for r in metrics["cardRatios"]), f"Bad card ratios at {vw}x{vh}: {metrics['cardRatios']}"

                        # Verify BOTH hidden attribute AND computed display === 'none' on ALL hidden sections & cards (closes F5)
                        for tier, expected in [("pro", 4), ("mods", 4), ("oss", 3), ("web", 3), ("all", 14)]:
                            page.locator(f'button.filter-btn[data-filter="{tier}"]').click()
                            page.wait_for_timeout(100)
                            state = page.evaluate("""(activeTier) => {
                                const visCards = [...document.querySelectorAll('[data-tier]')].filter(el => getComputedStyle(el).display !== 'none').length;
                                const leakedSections = [...document.querySelectorAll('[data-section]')].filter(sec => {
                                    const shouldHide = activeTier !== 'all' && sec.getAttribute('data-section') !== activeTier;
                                    return shouldHide && getComputedStyle(sec).display !== 'none';
                                }).map(sec => sec.getAttribute('data-section'));
                                return {visCards, leakedSections};
                            }""", tier)
                            assert state["visCards"] == expected, f"Tier {tier} ({vw}x{vh}): expected {expected}, got {state['visCards']}"
                            assert not state["leakedSections"], f"Tier {tier} ({vw}x{vh}): hidden sections remained visible: {state['leakedSections']}"
                        ctx.close()
                finally:
                    browser.close()
        finally:
            httpd.shutdown()


if __name__ == "__main__":
    test_software_hub_truth_prices_links_and_brand_firewalls()
    if "--static-only" not in sys.argv:
        test_software_hub_render_filters_and_tap_targets()
    print("OK: software hub truth, prices, links, firewalls verified")
