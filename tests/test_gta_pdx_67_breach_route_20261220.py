"""Automated verification for /gta-pdx/ (GTA PDX === GTA 6/7 Open-Internet Multiverse Breach)."""
from __future__ import annotations

import re
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parents[1]
ROUTE_DIR = REPO / "gta-pdx"
INDEX_HTML = ROUTE_DIR / "index.html"


def test_gta_pdx_route_files_and_firewalls() -> None:
    assert INDEX_HTML.is_file(), f"Missing {INDEX_HTML}"
    html = INDEX_HTML.read_text(encoding="utf-8")
    lower = html.lower()

    # Canonical GTA 6/7 branding & parody framing
    assert "gta pdx" in lower and "gta 6/7" in lower
    assert "carmine dusk" in lower
    assert "sir glizzy" in lower and "skrit-frank" in lower

    # Hard IP, companion, and excluded-house firewalls
    for banned in ("rockstar games", "take-two", "aunt vorath", "vespa", "renalshield", "mastercook", "little light library", "gumroad.com"):
        assert banned not in lower, f"Firewall violation in /gta-pdx/: {banned}"

    # Rule 63 bespoke painted UI assets + 4 viral breach plates exist locally and stay light
    refs = set(re.findall(r'assets/[A-Za-z0-9_.\-]+\.webp', html))
    assert len(refs) >= 11, f"Expected >=11 local WebP assets, got {len(refs)}: {sorted(refs)}"
    for rel in refs:
        p = ROUTE_DIR / rel
        assert p.is_file() and 5_000 < p.stat().st_size < 1_500_000, f"Invalid asset {p}"

    # Rule 60 zero banned grey/beige CSS values inside <style>
    style_m = re.search(r"<style>(.*?)</style>", html, flags=re.DOTALL | re.IGNORECASE)
    assert style_m is not None
    css = re.sub(r"/\*.*?\*/", "", style_m.group(1), flags=re.DOTALL).lower()
    for bad_css in ("#808080", "beige", "slategray", "taupe", "khaki", "bootstrap"):
        assert bad_css not in css, f"Banned Rule 60/69 CSS token: {bad_css}"


def test_gta_pdx_playable_breach_runtime_and_viewports() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            for label, vp in (("desktop", {"width": 1440, "height": 960}), ("mobile", {"width": 390, "height": 844})):
                page = browser.new_page(viewport=vp)
                page_errors: list[str] = []
                page.on("pageerror", lambda e: page_errors.append(str(e)))
                page.goto(INDEX_HTML.resolve().as_uri(), wait_until="load")
                page.wait_for_timeout(300)

                broken = page.evaluate(
                    "() => Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)"
                )
                assert broken == [], f"Broken images on {label}: {broken}"
                overflow = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                assert overflow <= 2, f"Horizontal overflow on {label}: {overflow}px"

                if label == "desktop":
                    # Test Tab 1 -> Playable Cookie Wall Canvas Mini-Game
                    page.click("#btnPrimaryAction")
                    page.wait_for_timeout(350)
                    assert page.locator("#arcadeWrap.open").count() == 1
                    page.click("#btnExitArcade")
                    page.wait_for_timeout(150)

                    # Test Tab 3 -> Playable Glizzy Blaster Canvas Mini-Game
                    page.click('button[data-tab="glizzy"]')
                    page.wait_for_timeout(150)
                    page.click("#btnPrimaryAction")
                    page.wait_for_timeout(300)
                    assert page.locator("#arcadeWrap.open").count() == 1
                    page.click("#btnExitArcade")

                    # Test Tab 4 -> 2FA Trunk Unlock
                    page.click('button[data-tab="radar"]')
                    page.wait_for_timeout(150)
                    page.click("#btnPrimaryAction")
                    page.wait_for_timeout(150)
                    target = (page.text_content("#twofaTarget") or "").strip()
                    page.click(f'button.code-btn[data-code="{target}"]')
                    page.wait_for_timeout(150)
                    assert int(page.text_content("#scoreVal") or "0") >= 600

                assert page_errors == [], f"Page errors on {label}: {page_errors}"
                page.close()
        finally:
            browser.close()
