from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import pytest
from playwright.sync_api import sync_playwright


@pytest.mark.parametrize("width", [390, 1280])
def test_edited_scope_must_be_prepared_again(width):
    source = Path(__file__).resolve().parents[1] / "hire/local-business-website/index.html"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport={"width": width, "height": 840})
        page.route("https://**/*", lambda route: route.abort())
        page.add_init_script("""
            Object.defineProperty(navigator, 'clipboard', {value: {
                writeText: async text => { window.copiedScope = text; }
            }});
        """)
        page.goto(source.as_uri())
        page.locator("#biz-name").fill("Example Workshop")
        goal = page.locator("#biz-goal")
        goal.fill("Let visitors request a class schedule.")
        prepare = page.locator("#local-scope-form button[type=submit]")
        prepare.click()
        panel = page.locator("#scope-draft-panel")
        assert panel.is_visible()

        goal.fill("short")
        assert panel.is_hidden()
        prepare.click()
        assert panel.is_hidden() and goal.evaluate("e => e === document.activeElement")

        goal.fill("Let visitors book the next workshop.")
        prepare.click()
        page.locator("#biz-tool").select_option(index=1)
        assert panel.is_hidden()
        prepare.click()
        query = parse_qs(urlsplit(page.locator("#scope-mailto-link").get_attribute("href")).query)
        draft = query["subject"][0] + "\n\n" + query["body"][0]
        assert "book the next workshop" in draft and "Scoped Service Request" in draft
        assert "request a class schedule" not in draft
        assert page.locator("#scope-draft-preview").inner_text() == draft
        page.locator("#copy-scope-btn").click()
        assert page.evaluate("window.copiedScope") == draft + "\n\nSend to: contact@northstarprime.net"
        browser.close()
