from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright


@pytest.mark.parametrize("width,height", [(390, 844), (1280, 720)])
def test_space_activates_mode_button_and_ollies_on_playfield(width, height):
    cabinet = Path(__file__).resolve().parents[1] / "games/pro-skate-3d/index.html"
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader",
                                                   "--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": width, "height": height})
        page.goto(cabinet.as_uri())
        mode = page.locator("#btn-mode-toggle")
        mode.focus()
        mode.press("Enter")
        assert mode.inner_text() == "MODE: FREE-SKATE"
        mode.press("Space")
        assert mode.inner_text() == "MODE: CAREER 2:00"

        page.locator("#skate-canvas").click(position={"x": width // 2, "y": height // 2}, force=True)
        page.evaluate("""window.addEventListener('keydown', () => {
            window.trickAfterKey = document.querySelector('#combo-chain').textContent;
        }, {once: true})""")
        page.keyboard.press("Space")
        assert "Ollie" in page.evaluate("window.trickAfterKey")
        browser.close()
