"""The /store/ gift shelf: six emailed gifts whose price and checkout match the product's own card."""
import re
from pathlib import Path

STORE = (Path(__file__).resolve().parents[1] / "store" / "index.html").read_text(encoding="utf-8")
SHELF = STORE.split('id="store-gift-shelf"', 1)[1].split("</section>", 1)[0]
REST = STORE.replace(SHELF, "")
ROWS = re.findall(r'<a class="gift-row" href="https://andrewcog\.gumroad\.com/l/([\w-]+)\?([^"]+)"(.*?)</a>', SHELF, re.S)


def test_six_gifts_with_their_own_campaign():
    assert len(ROWS) == 6 and len({r[0] for r in ROWS}) == 6
    assert all("utm_campaign=store_gift_shelf_2026" in r[1] for r in ROWS)


def test_each_price_matches_the_catalog_card():
    for slug, _, body in ROWS:
        price = re.search(r"Gift it · \$([\d.]+)<", body)[1]
        cards = [c for c in re.findall(r'<a class="card".*?</a>', REST, re.S) if f"gumroad.com/l/{slug}?" in c]
        assert cards, slug
        assert re.search(rf"USD \${re.escape(price)}(?![\d.]*\d)", cards[0]), (slug, price)


def test_pictures_exist_and_shelf_retires_after_the_holidays():
    root = Path(__file__).resolve().parents[1]
    for _, _, body in ROWS:
        assert (root / re.search(r'src="/([^"]+)"', body)[1]).is_file()
    assert "new Date(2026,11,27)" in SHELF and ".hidden=true" in SHELF


def test_home_and_holidays_lead_to_the_shelf():
    root = Path(__file__).resolve().parents[1]
    for page in ("index.html", "holidays/index.html"):
        html = (root / page).read_text(encoding="utf-8")
        assert html.count('id="gift-shelf-link" href="/store/#store-gift-shelf"') == 1, page
