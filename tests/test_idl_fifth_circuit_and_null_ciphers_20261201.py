"""Verification suite for The Fifth Circuit (complete 30-chapter edition) and Null Calendar Cipher Sheets."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _ThreadedServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64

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


def test_fifth_circuit_30_chapters_and_null_ciphers_static():
    fc_html = (ROOT / "literature" / "the-fifth-circuit" / "index.html").read_text(encoding="utf-8")
    assert "Chapters 1–6 Live" not in fc_html
    assert "Chapter Thirty — The Cavern Under Every World" in fc_html
    assert "Movement Eight:" in fc_html
    for d in ("D01", "D02", "D03", "D04", "D05", "D06", "D07", "D08"):
        assert f"Documentary Interlude {d}" in fc_html

    ids = re.findall(r'\bid="([^"]+)"', fc_html)
    assert len(ids) == len(set(ids)), "Duplicate HTML IDs in the-fifth-circuit/index.html"
    id_set = set(ids)
    for href in re.findall(r'href="#([^"]+)"', fc_html):
        assert href in id_set, f"Broken in-page anchor #{href}"

    ciphers_dir = ROOT / "literature" / "the-null-calendar" / "ciphers"
    assert not list(ciphers_dir.glob("index.html.hex.part*")), "Orphaned hex chunks remain"
    ciphers_html = (ciphers_dir / "index.html").read_text(encoding="utf-8")
    assert "NULL CALENDAR CIPHER SHEETS" in ciphers_html
    assert "#tip" not in ciphers_html and "tip pack soon" not in ciphers_html.lower()

    nc_html = (ROOT / "literature" / "the-null-calendar" / "index.html").read_text(encoding="utf-8")
    assert "/literature/the-null-calendar/ciphers/" in nc_html

    lit_html = (ROOT / "literature" / "index.html").read_text(encoding="utf-8")
    assert "Chapters 1–6 Live" not in lit_html
    assert "Complete 30 Chapters" in lit_html


def test_fifth_circuit_and_null_ciphers_playwright(static_site_url):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            for vw, vh in ((1280, 800), (390, 844)):
                page = browser.new_page(viewport={"width": vw, "height": vh})
                errors: list[str] = []
                page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
                page.on("console", lambda msg: errors.append(f"console: {msg.text}") if msg.type == "error" else None)

                for route in (
                    "/literature/the-fifth-circuit/",
                    "/literature/the-null-calendar/",
                    "/literature/the-null-calendar/ciphers/",
                ):
                    resp = page.goto(f"{static_site_url}{route}", wait_until="networkidle")
                    assert resp and resp.status == 200
                    assert not page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 2"), (
                        f"Overflow on {route} at {vw}x{vh}"
                    )

                # Test interactive cipher tabs + puzzle solving on all 3 sheets
                page.goto(f"{static_site_url}/literature/the-null-calendar/ciphers/", wait_until="networkidle")
                assert page.locator("#months path").count() == 12
                page.fill("#ans-a", "VERIFY BEFORE LANGUAGE OWNS THE TRUTH")
                page.locator('[data-check="a"]').click()
                assert "Unlocked. The record holds." in page.locator("#status-a").inner_text()

                page.get_by_role("tab", name="Sheet B · Chronometry").click()
                assert page.locator("#sheet-b").is_visible()
                assert page.locator("#ts-grid .ts-card").count() == 8
                page.fill("#ans-b", "CHRONOMETRY HOLDS THE PROOF")
                page.locator('[data-check="b"]').click()
                assert "Unlocked. The record holds." in page.locator("#status-b").inner_text()

                page.get_by_role("tab", name="Sheet C · DO_NOT_NORMALIZE").click()
                assert page.locator("#sheet-c").is_visible()
                page.fill("#ans-c", "NORMAL IS NOT REPAIR")
                page.locator('[data-check="c"]').click()
                assert "Unlocked. The record holds." in page.locator("#status-c").inner_text()

                assert not errors, f"Browser errors at {vw}x{vh}: {errors}"
                page.close()
        finally:
            browser.close()
