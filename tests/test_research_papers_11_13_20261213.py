"""Regression & Playwright verification for Open-Science Preprints #11-#13 and /public-domain/ gallery upgrade."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import socketserver
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
REL_V2 = "https://github.com/andrewwhitecog-tech/northstarprime-always-on/releases/download/open-science-monographs-2026-v2/"
NEW_SLUGS = [
    ("11_architecture_of_perception_cross_media_monograph", "11_architecture_of_perception_PREPRINT_2026.pdf"),
    ("12_sovereign_deep_cut_quote_matrix_codex", "12_sovereign_deep_cut_quote_matrix_PREPRINT_2026.pdf"),
    ("13_vorath_public_domain_2026_lexicon_atlas", "13_vorath_public_domain_2026_lexicon_PREPRINT_2026.pdf"),
]


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


@pytest.fixture(scope="module")
def static_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


@pytest.mark.parametrize("slug,pdf_name", NEW_SLUGS)
def test_new_preprint_files_metadata_and_zero_leaks(slug: str, pdf_name: str):
    pdir = ROOT / "research" / "papers" / slug
    assert (pdir / "index.html").exists()
    assert (pdir / "citation.bib").exists()
    assert (pdir / "citation.ris").exists()
    html = (pdir / "index.html").read_text(encoding="utf-8")
    assert f'name="citation_pdf_url" content="{REL_V2}{pdf_name}"' in html
    assert '"@type": "ScholarlyArticle"' in html
    assert "CC-BY-4.0" in html
    assert "@media (forced-colors: active)" in html
    assert "nsp-ag-12routes-mastercook-papers-zero-warn-20261119" in html
    for bad in ("c:\\", "h:\\", "f:\\", "joe felz", "american gothic", "dick tracy", "blind lemon", "#fef3c7"):
        assert bad not in html.lower(), f"Forbidden token {bad!r} in {slug}"
    assert not re.search(r"\bRule[- ]\d+", html, re.I)


def test_public_domain_rule60_polish_and_four_plate_gallery():
    html = (ROOT / "public-domain" / "index.html").read_text(encoding="utf-8")
    lex = (ROOT / "public-domain" / "lexicon.json").read_text(encoding="utf-8")
    assert "#fef3c7" not in html.lower()
    assert not re.search(r"\bRule[- ]\d+", html, re.I)
    assert not re.search(r"\bRule[- ]\d+", lex, re.I)
    assert 'id="pd-showcase-heading"' in html
    for plate in (
        "almanac/img/vorath-hearth-observatory.webp",
        "mystery-school/art/dark-mirror-library-v01.webp",
        "almanac/img/sol-luna-coniunctio-hearth.webp",
        "almanac/img/grand-academy-of-minds.webp",
    ):
        assert "/" + plate in html
        assert (ROOT / plate).exists(), f"Missing gallery plate: {plate}"
    for slug, _ in NEW_SLUGS:
        assert f"/research/papers/{slug}/" in html


def test_live_playwright_zero_overflow_and_loaded_images(static_url: str):
    routes = [
        "/public-domain/",
        "/research/",
        *[f"/research/papers/{slug}/" for slug, _ in NEW_SLUGS],
    ]
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        try:
            for w, h in ((320, 640), (1440, 900)):
                ctx = browser.new_context(viewport={"width": w, "height": h})
                page = ctx.new_page()
                page.route("https://**/*", lambda r: r.abort())
                for route in routes:
                    resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200, f"{route} -> {resp}"
                    page.wait_for_function(
                        "() => Array.from(document.images).filter(i => i.loading !== 'lazy').every(i => i.complete)",
                        timeout=15000,
                    )
                    sw = page.evaluate("() => document.documentElement.scrollWidth")
                    assert sw <= w, f"{route} horizontal overflow at {w}px: scrollWidth={sw}"
                    broken = page.evaluate("() => Array.from(document.images).filter(i => i.loading !== 'lazy' && i.naturalWidth === 0).map(i => i.src)")
                    assert not broken, f"{route} broken images: {broken}"
                ctx.close()
        finally:
            browser.close()
