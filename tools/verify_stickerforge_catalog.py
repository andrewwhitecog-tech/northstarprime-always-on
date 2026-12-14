"""Verify the complete catalog, its preview hashes and static browsing fallback."""
import hashlib
import json
import re
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]

class Cards(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = []; self.originals = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'article' and a.get('class') == 'card':
            self.ids.append(a['id']); self.originals.append(a['data-original'])

# Shop wipe (Andrew, 2026-12-14: "wipe it clean"): stickers are art to look at and a free full-size PNG.
# No order link, no price and no print-to-order wording may come back on any sticker page.
ORDERING = re.compile(
    r'Request this sticker|Order as a guest|Ask about a physical order|Request a print quote|Request Custom Pack'
    r'|Guest viewing and ordering|Printed to order|Print-to-order|order desk|Guest\+sticker\+order|Guest%20sticker%20order'
    r'|class="order-link"|id="detail-order|id="orderPackBtn"|href="/chromatic|\$\s?\d', re.I)


def assert_no_ordering(html, where):
    body = re.sub(r'<style.*?</style>', '', html, flags=re.S | re.I)
    hit = ORDERING.search(body)
    assert not hit, f'{where} still offers ordering or a price: {hit.group(0)!r}'


def verify():
    data = json.loads((ROOT/'stickerforge/catalog.json').read_text(encoding='utf-8'))
    items = data['items']; html = (ROOT/'stickerforge/index.html').read_text(encoding='utf-8')
    parser = Cards(); parser.feed(html)
    assert len(items) == data['count'] == len(parser.ids)
    assert len(set(parser.ids)) == len(items) == len(set(parser.originals))
    assert set(parser.ids) == {i['id'] for i in items}
    for item in items:
        preview = ROOT/item['preview_file']
        assert hashlib.sha256(preview.read_bytes()).hexdigest() == item['preview_sha256'], item['id']
        assert item['preview'].endswith('/'+item['preview_file'])
        assert (ROOT/item['collection_url'].strip('/')/'index.html').is_file()
        assert 'order' not in item, f"{item['id']} still carries an order link"
        if item['image'].startswith('/'):
            assert (ROOT/item['image'].lstrip('/')).is_file(), item['id']
    for view in ['shop','compact','gallery']:
        assert f'data-view-choice="{view}"' in html
    assert 'scroll-snap-type:y mandatory' not in html
    assert 'no membership required' in html.lower()
    assert_no_ordering(html, 'stickerforge/index.html')
    for rel in ('stickerforge', 'pnw-lost-tables-2020', 'raven-and-rose-1883', 'coloring-studio'):
        for page in (ROOT/rel).rglob('*.html'):
            assert_no_ordering(page.read_text(encoding='utf-8'), page.relative_to(ROOT).as_posix())
    return {'status':'PASS','items':len(items),'collections':len({i['collection_id'] for i in items}),'preview_hashes':len(items),'static_fallback_cards':len(parser.ids)}

if __name__ == '__main__':
    print(json.dumps(verify(),indent=2))
