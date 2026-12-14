"""Run python tests/store_discovery.py with Playwright Chromium. No network."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = "https://northstarprime.net/store/"
HTML = Path(__file__).resolve().parents[1] / "store/index.html"
EP = "card-holiday-music-chill-funk-christmas-ep"
TRIAL = "card-vorath-font-teaser-sampler"
MASTER = "card-vorath-font-studio-master"
BOOKS = {"/little-light-library/", "https://andrewcog.gumroad.com/l/ehzznt"}
# Hidden 2026-12-14 until the games inside are fixed: must not be offered on /store/ at all.
HIDDEN_GAMES = "https://andrewcog.gumroad.com/l/northstar-godot4-6game-core-bundle"


def check(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 800},
                            is_mobile=width < 800, has_touch=width < 800)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    html = HTML.read_text(encoding="utf-8")
    # A reference to Little Light in another listing must not grant eligibility.
    marker = "The Timber Crown (Complete Comic"
    assert marker in html
    fixture = html.replace(marker, "Little Light comparison. " + marker)
    page.route("**/*", lambda r: r.fulfill(body=fixture, content_type="text/html; charset=utf-8")
               if r.request.url == URL else r.abort())
    page.route("**/static/front-door.css", lambda r: r.fulfill(
        path=HTML.parents[1] / "static/front-door.css", content_type="text/css"))
    page.set_default_timeout(3500)
    page.goto(URL)

    def results(query, category="all", price="all"):
        page.locator("#store-search-input").fill(query)
        page.locator(f'.cat-pill[data-cat="{category}"]').click()
        page.locator(f'.price-pill[data-price="{price}"]').click()
        return page.locator("section.store-shelf a.card:visible").evaluate_all(
            """cards => Object.fromEntries(cards.map(a => [a.id || a.href, a.getAttribute('href').split(/[?#]/)[0]]))"""
        )

    books = results("children’s books")
    assert set(books.values()) == BOOKS
    for word in ["kid", "kid's", "kids", "child", "children", "lullabies", "lullaby"]:
        assert set(results(word).values()) == BOOKS, word
        assert HIDDEN_GAMES not in results(word).values(), word
    assert not results("kids tarot")
    assert set(results("kids books", price="free").values()) == {"/little-light-library/"}
    assert set(results("kids books", price="under15").values()) == BOOKS - {"/little-light-library/"}
    winter = results("christmas")
    assert EP in winter
    for word in ["X-Mas", "X‑mas", "xmas"]:
        assert results(word) == winter, word
    for category in ["music", "holidays"]:
        assert EP in results("chrome chimes", category, "under15")
        assert EP not in results("christmas", category, "free")
    for category in ["tools", "art-books"]:
        free = results("font", category, "free")
        assert TRIAL in free and MASTER not in free
        paid = results("font", category, "15-29")
        assert MASTER in paid and TRIAL not in paid
    assert not errors, errors
    page.close()
    print(width, "passed")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for size in (320, 390, 1280):
            check(browser, size)
        browser.close()
