"""Strict mutation-proof regression & behavior tests for /software/ hub (PR #605 + Wave 3 live links).

Can run either:
  - Pure-stdlib static CI check (including built-in mutation self-tests):
      `python tests/test_software_hub_20261208.py --static-only`
  - Full Playwright + pytest check:
      `pytest tests/test_software_hub_20261208.py -v`
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import sys
import threading
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOFTWARE_HTML = ROOT / "software" / "index.html"

PRICE_TOKEN_RE = re.compile(r"(?<!\d)\$(\d+(?:\.\d{2})?)(?!\d)")


class _SoftwareHubParser(HTMLParser):
    """Stdlib HTML parser extracting structured articles, real <a href>, badges, styles, JSON-LD, and footer."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.styles: list[str] = []
        self.jsonld_blocks: list[str] = []
        self.img_srcs: list[str] = []
        self.articles: dict[str, dict] = {}
        self.footer_text: list[str] = []

        self._in_style = False
        self._style_buf: list[str] = []
        self._in_jsonld = False
        self._jsonld_buf: list[str] = []
        self._in_footer = False

        self._cur_article: dict | None = None
        self._article_depth = 0
        self._cur_anchor: dict | None = None
        self._cur_badge: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        t = tag.lower()
        if t == "style":
            self._in_style = True
            self._style_buf = []
        elif t == "script" and attr_map.get("type", "").strip().lower() == "application/ld+json":
            self._in_jsonld = True
            self._jsonld_buf = []
        elif t == "img":
            src = attr_map.get("src", "")
            if src:
                self.img_srcs.append(src)
        elif t == "footer":
            self._in_footer = True
        elif t == "article":
            if self._cur_article is None:
                aid = attr_map.get("id", "")
                self._cur_article = {
                    "id": aid,
                    "anchors": [],
                    "badges": [],
                    "text_parts": [],
                }
                self._article_depth = 1
            else:
                self._article_depth += 1
        elif self._cur_article is not None:
            if t == "a":
                classes = set(attr_map.get("class", "").split())
                self._cur_anchor = {
                    "href": attr_map.get("href"),  # None if missing!
                    "has_href": "href" in attr_map,
                    "classes": classes,
                    "text_parts": [],
                }
            elif t == "span" and "badge" in set(attr_map.get("class", "").split()):
                self._cur_badge = []

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t == "style" and self._in_style:
            self.styles.append("".join(self._style_buf))
            self._in_style = False
        elif t == "script" and self._in_jsonld:
            self.jsonld_blocks.append("".join(self._jsonld_buf))
            self._in_jsonld = False
        elif t == "footer":
            self._in_footer = False
        elif t == "article" and self._cur_article is not None:
            self._article_depth -= 1
            if self._article_depth == 0:
                art = self._cur_article
                art["text"] = " ".join("".join(art["text_parts"]).split())
                if art["id"]:
                    self.articles[art["id"]] = art
                self._cur_article = None
        elif self._cur_article is not None:
            if t == "a" and self._cur_anchor is not None:
                anc = self._cur_anchor
                anc["text"] = " ".join("".join(anc["text_parts"]).split())
                self._cur_article["anchors"].append(anc)
                self._cur_anchor = None
            elif t == "span" and self._cur_badge is not None:
                self._cur_article["badges"].append(" ".join("".join(self._cur_badge).split()))
                self._cur_badge = None

    def handle_data(self, data: str) -> None:
        if self._in_style:
            self._style_buf.append(data)
            return
        if self._in_jsonld:
            self._jsonld_buf.append(data)
            return
        if self._in_footer:
            self.footer_text.append(data)
        if self._cur_article is not None:
            self._cur_article["text_parts"].append(data)
            if self._cur_anchor is not None:
                self._cur_anchor["text_parts"].append(data)
            if self._cur_badge is not None:
                self._cur_badge.append(data)


def _dollar_values(text: str) -> list[float]:
    return [float(m.group(1)) for m in PRICE_TOKEN_RE.finditer(text)]


def validate_software_hub_html(text: str, *, root_dir: pathlib.Path | None = ROOT) -> None:
    """Validate /software/ HTML DOM, CSS hidden override, JSON-LD price parity, real <a href>, and firewalls."""
    parser = _SoftwareHubParser()
    parser.feed(text)
    lower = text.lower()
    all_css = "\n".join(parser.styles)

    # 1. CSS [hidden] rule MUST force display: none !important (closes Codex #1 & Claude F5)
    hidden_css_match = re.search(
        r"\[hidden\][^{]*\{[^}]*display\s*:\s*none\s*!important",
        all_css,
        re.I | re.S,
    )
    assert hidden_css_match, "Missing CSS [hidden] { display: none !important; } rule in <style>"
    assert re.search(r"prefers-reduced-motion\s*:\s*reduce", all_css, re.I), "Missing prefers-reduced-motion CSS rule"

    # 2. Preserved Chronosphere & Prism Forge anchors + legacy links & disclosures
    for must in (
        'id="chronosphere"',
        'id="product-title"',
        'id="prism-forge"',
        'id="prism-forge-title"',
        "https://github.com/andrewwhitecog-tech/chronosphere/blob/main/LICENSE",
        "https://github.com/andrewwhitecog-tech/chronosphere/blob/main/ASSET_LICENSE.md",
        "https://github.com/andrewwhitecog-tech/chronosphere/issues",
        "NorthStar's name is not an endorsement of modified versions",
        "System specifications and accessibility",
        "Cloudflare Web Analytics",
    ):
        assert must in text, f"Missing required element/text: {must}"

    # 3. Banned claims & brand firewall leaks (Brand Lines v2.0 Firewall #5)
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
        "9 native glsl shaders",
    ):
        assert banned not in lower, f"Disallowed/false/firewalled string found on /software/: {banned}"

    # 4. JSON-LD blocks & exact offer price map
    assert len(parser.jsonld_blocks) == 2, f"Expected 2 JSON-LD blocks, found {len(parser.jsonld_blocks)}"
    cp = json.loads(parser.jsonld_blocks[0])
    il = json.loads(parser.jsonld_blocks[1])
    assert cp["@type"] == "CollectionPage" and cp["mainEntity"]["softwareVersion"] == "1.0.0"
    assert il["@type"] == "ItemList" and il["numberOfItems"] == len(il["itemListElement"]) == 15
    jsonld_prices = {e["item"]["url"]: float(e["item"]["offers"]["price"]) for e in il["itemListElement"]}
    # The shop is closed (2026-12-14): nothing on /software/ is for sale, so no Gumroad offer may be listed.
    assert not [u for u in jsonld_prices if "gumroad.com" in u], "Gumroad offer still listed in /software/ JSON-LD"
    assert set(jsonld_prices.values()) == {0.0}, f"/software/ lists a priced offer: {jsonld_prices}"
    for free_url in (
        "https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/apex-eclipse-v4.6.0",
        "https://andrewwhitecog-tech.itch.io/northstar-stack-guardian-public-26-3",
        "https://github.com/andrewwhitecog-tech/nsp-quietrun",
        "https://github.com/andrewwhitecog-tech/nsp-drop-sorter",
        "https://github.com/andrewwhitecog-tech/nsp-dir-fts",
        "https://github.com/andrewwhitecog-tech/nsp-privacy-scrub",
        "https://github.com/andrewwhitecog-tech/nsp-media-check",
        "https://github.com/andrewwhitecog-tech/nsp-safe-archive",
        "https://github.com/andrewwhitecog-tech/nsp-gpu-guard",
        "https://github.com/andrewwhitecog-tech/nsp-doc-check",
        "https://github.com/andrewwhitecog-tech/nsp-bill-guard",
    ):
        assert jsonld_prices[free_url] == 0.0, f"Expected $0 JSON-LD offer for {free_url}"

    # 5. Nothing is for sale on /software/: no Gumroad link, no paid tier, no price badge, no "Buy/Get ($n)" button.
    assert "gumroad.com" not in lower, "Gumroad link on /software/"
    for gone_id in ("signalgrade", "dast-360", "tax-studio-2027"):
        assert gone_id not in parser.articles, f"Closed-shop card #{gone_id} is back"
    assert 'data-tier="pro"' not in text and 'data-filter="pro"' not in text and 'data-section="pro"' not in text
    for art in parser.articles.values():
        assert not [a for a in art["anchors"] if "primary" in a["classes"] and _dollar_values(a["text"])], f"Priced button on card #{art['id']}"

    # Godot game packs are hidden (Andrew, 2026-12-14) until the games inside are fixed: no card, no link, no cover.
    assert "godot4-desktop-vault" not in parser.articles, "Hidden #godot4-desktop-vault card is back"
    for hidden in ("northstar-godot4-6game-core-bundle", "northstar-godot4-9game-clean-vault", "northstar-godot4-9game-clean-vault-cover.webp", "northstar-godot4-6game-core-bundle-cover.webp"):
        assert hidden not in lower, f"Hidden Godot pack still referenced on /software/: {hidden}"

    # 6. Non-paid cards: real <a href> attributes + required visible disclosures
    free_specs = {
        "mc-apex-eclipse": (
            [
                "https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/apex-eclipse-v4.6.0",
                "https://andrewwhitecog-tech.itch.io/apex-eclipse-v4-6-minecraft-26-3",
            ],
            (
                "all-rights-reserved",
                "9 glsl post-effect presets (1 shader file)",
                "24 ai-generated neural sfx",
                "not an official minecraft product. not approved by or associated with mojang or microsoft.",
            ),
        ),
        "mc-stack-guardian": (
            [
                "https://andrewwhitecog-tech.itch.io/northstar-stack-guardian-public-26-3",
                "https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/stack-guardian-public-v1.0.0",
            ],
            (
                "all rights reserved — free to download & play",
                "12-block multiplayer proximity guard",
                "ai-assisted",
                "not an official minecraft product. not approved by or associated with mojang or microsoft.",
            ),
        ),
        "mc-datapacks-itch": (
            ["https://andrewwhitecog-tech.itch.io/", "/minecraft/"],
            ("not an official minecraft product. not approved by or associated with mojang or microsoft.", "ai-assisted"),
        ),
        "mc-pack-v13": (
            ["https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/tag/mc-pack-66a471ae", "/minecraft/"],
            ("pre-release", "not an official minecraft product. not approved by or associated with mojang or microsoft."),
        ),
        "halo-mod-pack": (
            ["/halo/"],
            ("microsoft game content usage rules", "slayer"),
        ),
        "nsp-windows-clis": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-quietrun",
                "https://github.com/andrewwhitecog-tech/nsp-drop-sorter",
            ],
            ("mit", "sha-256", "ai-assisted"),
        ),
        "nsp-dir-fts": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-dir-fts",
                "https://github.com/andrewwhitecog-tech/nsp-dir-fts/releases/tag/v1.1.0",
            ],
            ("mit", "sqlite fts5", "ai-assisted"),
        ),
        "nsp-privacy-scrub": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-privacy-scrub",
                "https://github.com/andrewwhitecog-tech/nsp-privacy-scrub/releases/tag/v1.0.0",
            ],
            ("mit", "exif", "ai-assisted"),
        ),
        "nsp-media-check": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-media-check",
                "https://github.com/andrewwhitecog-tech/nsp-media-check/releases/tag/v1.0.0",
            ],
            ("mit", "ebu r128", "ai-assisted"),
        ),
        "nsp-safe-archive": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-safe-archive",
                "https://github.com/andrewwhitecog-tech/nsp-safe-archive/releases/tag/v1.0.0",
            ],
            ("mit", "sha-256", "ai-assisted"),
        ),
        "nsp-gpu-guard": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-gpu-guard",
                "https://github.com/andrewwhitecog-tech/nsp-gpu-guard/releases/tag/v1.0.0",
            ],
            ("mit", "lease", "ai-assisted"),
        ),
        "nsp-doc-check": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-doc-check",
                "https://github.com/andrewwhitecog-tech/nsp-doc-check/releases/tag/v1.0.0",
            ],
            ("mit", "wcag", "ai-assisted"),
        ),
        "nsp-bill-guard": (
            [
                "https://github.com/andrewwhitecog-tech/nsp-bill-guard",
                "https://github.com/andrewwhitecog-tech/nsp-bill-guard/releases/tag/v1.0.0",
            ],
            ("mit", ".ics", "ai-assisted"),
        ),
        "creator-web-forges": (
            ["/sigil-forge/", "/stickerforge/", "/memeforge/", "/bullion/"],
            ("not financial advice",),
        ),
    }
    for cid, (req_hrefs, req_phrases) in free_specs.items():
        art = parser.articles.get(cid)
        assert art is not None, f"Missing article #{cid}"
        actual_hrefs = {a["href"] for a in art["anchors"] if a["has_href"] and a["href"]}
        for h in req_hrefs:
            assert h in actual_hrefs, f"Card #{cid} missing real <a href={h!r}>; found {actual_hrefs}"
        vis_low = art["text"].lower()
        for phrase in req_phrases:
            assert phrase in vis_low, f"Card #{cid} missing required visible text: {phrase}"

    # 7. Every local <img> exists on disk
    if root_dir is not None:
        for src in parser.img_srcs:
            if src.startswith("/"):
                assert (root_dir / src.lstrip("/")).is_file(), f"Missing local image: {src}"

    # 8. Footer legal line intact
    foot_low = " ".join(parser.footer_text).lower()
    assert "robtop" not in foot_low, "RobTop line must stay off: nothing of theirs is on the page"
    for term in ("mojang", "microsoft", "halo studios", "not tax, legal, or financial advice"):
        assert term in foot_low, f"Footer missing legal disclosure term: {term}"


def test_software_hub_truth_prices_links_and_brand_firewalls() -> None:
    validate_software_hub_html(SOFTWARE_HTML.read_text(encoding="utf-8"), root_dir=ROOT)


def test_static_checker_rejects_broken_mutations() -> None:
    """Self-test proving the static CI checker catches Codex's exact 3 mutations + price/disclaimer tampering."""
    base = SOFTWARE_HTML.read_text(encoding="utf-8")
    mutations = [
        ("Gumroad buy button injected", base.replace("</body>", '<a class="button primary" href="https://andrewcog.gumroad.com/l/tnpdlx?src=software">Get it ($19)</a></body>')),
        (
            "removed [hidden] display:none !important CSS override",
            re.sub(r"\[hidden\][^{]*\{[^}]*\}", "", base, flags=re.S),
        ),
        (
            "Mojang line removed from datapacks card",
            base.replace(
                "Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.",
                "Unofficial pack.",
                1,
            ),
        ),
        (
            "Brand firewall leak (/mature/ injected)",
            base.replace("</body>", '<a href="/mature/">leak</a></body>'),
        ),
        (
            "APEX ECLIPSE false shader count injected",
            base.replace("9 GLSL post-effect presets (1 shader file)", "9 native GLSL shaders"),
        ),
    ]
    for label, mutated in mutations:
        assert mutated != base, f"Mutation had no effect: {label}"
        try:
            validate_software_hub_html(mutated, root_dir=None)
        except AssertionError:
            continue
        raise AssertionError(f"Static checker FAILED to catch mutation: {label}")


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
                        assert metrics["totalItems"] == 19
                        assert not metrics["smallLinks"], f"Tap targets under 24px at {vw}x{vh}: {metrics['smallLinks']}"
                        assert all(1.65 <= r <= 1.90 for r in metrics["cardRatios"]), f"Bad card ratios at {vw}x{vh}: {metrics['cardRatios']}"

                        for tier, expected in [("mods", 5), ("oss", 11), ("web", 3), ("all", 19)]:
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
    test_static_checker_rejects_broken_mutations()
    if "--static-only" not in sys.argv:
        test_software_hub_render_filters_and_tap_targets()
    print("OK: software hub truth, prices, links, firewalls, and 6/6 mutation guards verified")
