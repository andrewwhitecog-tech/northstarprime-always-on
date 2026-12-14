"""Verification tests for /warband/ Hybrid 2D + 19-STL Edition & Free Beta-Printer Sample STL."""
from __future__ import annotations

import functools
import http.server
import pathlib
import socketserver
import threading
import zipfile

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
WARBAND = ROOT / "warband"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


@pytest.fixture(scope="module")
def base_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def test_warband_hybrid_assets_and_copy_truthfulness():
    html = (WARBAND / "index.html").read_text(encoding="utf-8")
    low = html.lower()
    assert "zero 3d printing" not in low
    assert "zero stls" not in low
    assert "no ai-generated 3d stls are sold" not in low
    assert "`" not in html.split("<script>")[0], "No raw markdown backticks in visible HTML"
    # 2026-12-14: the C04 sample is unlinked (Hunyuan3D-2.1 licence gap); the file stays in the repo.
    assert "REFRACTION_FREE_BETA_PRINTER_SAMPLE_STL_20261209.zip" not in html
    assert "REFRACTION_FREE_SAMPLE_P03_CLOCKWORK_PORTAL_ALTAR_20261214.zip" in html
    assert (WARBAND / "REFRACTION_FREE_SAMPLE_P03_CLOCKWORK_PORTAL_ALTAR_20261214.zip").is_file()
    assert "Correction, December 14." in html
    assert "10 Commercial-Clean" not in html
    assert "ks_hybrid_5champions_stl.webp" in html
    assert "ks_hybrid_19stl_vault.webp" in html
    assert "not yet physically resin-test-printed" in low
    assert "hunyuan3d-2.1" in low
    assert "craftcloud" in low

    for img_rel in ("five_covenants/ks_hybrid_5champions_stl.webp", "five_covenants/ks_hybrid_19stl_vault.webp"):
        p = WARBAND / img_rel
        assert p.is_file() and p.stat().st_size > 15_000

    sample_zip = WARBAND / "REFRACTION_FREE_BETA_PRINTER_SAMPLE_STL_20261209.zip"
    assert sample_zip.is_file() and sample_zip.stat().st_size > 5_000_000
    with zipfile.ZipFile(sample_zip, "r") as z:
        names = set(z.namelist())
        assert "C04_Umbral_Hex_Coven_Void_Matriarch_32mm.stl" in names
        assert "COMMUNITY_BETA_PRINTER_README.txt" in names
        assert "BACKER_POD_AND_PRINTING_GUIDE.md" in names
        readme = z.read("COMMUNITY_BETA_PRINTER_README.txt").decode("utf-8")
        assert "19-STL Hybrid Vault" in readme
        assert "10-STL Hybrid Vault" not in readme
        assert "refraction-the-five-covenants-occult-sci-fi-skirmish-zine" not in readme


def test_warband_hybrid_calculator_images_and_responsive_320_390_1280(base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            ctx = browser.new_context(viewport={"width": 1280, "height": 900})
            page = ctx.new_page()
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            resp = page.goto(f"{base_url}/warband/", wait_until="networkidle", timeout=20000)
            assert resp is not None and resp.status == 200
            assert not errs, f"Page errors: {errs}"

            # Verify both new STL WebP proofs load with naturalWidth > 0
            for fname in ("ks_hybrid_5champions_stl.webp", "ks_hybrid_19stl_vault.webp"):
                nw = page.evaluate(f"document.querySelector('img[src*=\"{fname}\"]').naturalWidth")
                assert nw == 1600, f"Image {fname} failed load: naturalWidth={nw}"

            # Verify Digital $29 Sovereign All-In & $139 Commercial Merchant ship at $0 worldwide
            page.select_option("#ks-tier", "29|digital")
            page.select_option("#ks-region", "row")
            assert page.locator("#ks-calc-total").inner_text().strip() == "$29 USD"

            page.select_option("#ks-tier", "139|digital")
            assert page.locator("#ks-calc-total").inner_text().strip() == "$139 USD"

            # Digital $12 + Digital $19 19-STL Add-On stays $0 shipping!
            page.select_option("#ks-tier", "12|digital")
            page.locator('input.ks-addon[value="19"][data-phys="0"]').check()
            assert page.locator("#ks-calc-total").inner_text().strip() == "$31 USD"

            # Physical $49 Kit + $19 Digital 19-STL Add-On + $9 US shipping = $77 USD
            page.select_option("#ks-tier", "49|kit")
            page.select_option("#ks-region", "us")
            assert page.locator("#ks-calc-total").inner_text().strip() == "$77 USD"
            ctx.close()

            # Check 320px, 390px, and forced-colors zero overflow / zero leaks
            for w, h, fc in [(320, 568, False), (390, 844, False), (390, 844, True)]:
                c2 = browser.new_context(viewport={"width": w, "height": h}, forced_colors="active" if fc else "none")
                p2 = c2.new_page()
                p2.goto(f"{base_url}/warband/", wait_until="domcontentloaded", timeout=15000)
                p2.wait_for_timeout(120)
                sw = p2.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)")
                assert sw <= w, f"Overflow at {w}x{h} fc={fc}: sw={sw}"
                c2.close()
        finally:
            browser.close()
