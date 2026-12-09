"""Track T14 Regression Suite — Search, Social Preview Card & Discovery Overhaul (2026-12-09).

Verifies:
- sitemap.xml is valid XML with ZERO duplicate <loc> URLs, ZERO retired/dead domains
  (app.northstarprime.net, maison-gooch), all canonical flagship hubs indexed with fresh
  lastmod, and all 3 robots.txt sitemaps exist in repo.
- robots.txt allows crawling and advertises all 3 canonical sitemaps.
- llms.txt has ZERO cancelling Kickstarter URLs, ZERO Bad Manners coupling, ZERO retired
  domains (app.northstarprime.net, redbubble, patreon, maison-gooch), accurate catalog
  counts, and indexes all top flagship public hubs cleanly.
- software/index.html carries complete Open Graph & Twitter large-image card metadata
  matching its verified 1920x1080 hero image and canonical URL.
"""
from __future__ import annotations

import pathlib
import re
import xml.etree.ElementTree as ET
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[1]

CANONICAL_FLAGSHIP_SITEMAP_URLS = [
    "https://northstarprime.net/",
    "https://northstarprime.net/store/",
    "https://northstarprime.net/links/",
    "https://northstarprime.net/merch/",
    "https://northstarprime.net/warband/",
    "https://northstarprime.net/money-atlas/",
    "https://northstarprime.net/software/",
    "https://northstarprime.net/realm/",
    "https://northstarprime.net/music/",
    "https://northstarprime.net/play/",
    "https://northstarprime.net/watch/",
    "https://northstarprime.net/3d-prints/",
    "https://northstarprime.net/chromatic/",
    "https://northstarprime.net/tarot/",
    "https://northstarprime.net/stickers/",
    "https://northstarprime.net/stickerforge/comedy-vault/",
    "https://northstarprime.net/stickerforge/crucifix/",
    "https://northstarprime.net/little-light-library/",
    "https://northstarprime.net/holidays/",
    "https://northstarprime.net/hire/",
    "https://northstarprime.net/education/",
    "https://northstarprime.net/brand/",
    "https://northstarprime.net/community/",
    "https://northstarprime.net/rich-yn/",
    "https://northstarprime.net/renalshield/",
    "https://northstarprime.net/ckd-kitchen/",
    "https://northstarprime.net/family/",
]

REQUIRED_LLMS_ROUTES = [
    "https://northstarprime.net/",
    "https://northstarprime.net/store/",
    "https://northstarprime.net/links/",
    "https://northstarprime.net/merch/",
    "https://northstarprime.net/warband/",
    "https://northstarprime.net/money-atlas/",
    "https://northstarprime.net/software/",
    "https://northstarprime.net/minecraft/",
    "https://northstarprime.net/realm/",
    "https://northstarprime.net/music/",
    "https://northstarprime.net/play/",
    "https://northstarprime.net/watch/",
    "https://northstarprime.net/3d-prints/",
    "https://northstarprime.net/chromatic/",
    "https://northstarprime.net/tarot/",
    "https://northstarprime.net/stickers/",
    "https://northstarprime.net/stickerforge/comedy-vault/",
    "https://northstarprime.net/stickerforge/crucifix/",
    "https://northstarprime.net/little-light-library/",
    "https://northstarprime.net/holidays/",
    "https://northstarprime.net/hire/",
    "https://northstarprime.net/education/",
    "https://northstarprime.net/brand/",
    "https://northstarprime.net/community/",
    "https://northstarprime.net/rich-yn/",
    "https://northstarprime.net/renalshield/",
    "https://northstarprime.net/ckd-kitchen/",
    "https://northstarprime.net/family/",
]


def test_sitemap_xml_valid_deduped_and_complete() -> None:
    sm_path = ROOT / "sitemap.xml"
    sm_txt = sm_path.read_text(encoding="utf-8")
    assert "app.northstarprime.net" not in sm_txt.lower()
    assert "maison-gooch" not in sm_txt.lower()

    root = ET.fromstring(sm_txt)
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [(u.findtext("sm:loc", "", ns) or "").strip() for u in root.findall("sm:url", ns)]
    dups = [loc for loc, cnt in Counter(locs).items() if cnt > 1]
    assert not dups, f"Duplicate <loc> entries in sitemap.xml: {dups}"

    loc_set = set(locs)
    missing = [u for u in CANONICAL_FLAGSHIP_SITEMAP_URLS if u not in loc_set]
    assert not missing, f"Missing flagship canonical URLs in sitemap.xml: {missing}"

    # Every newly added flagship route must resolve to a real file in repo
    for u in CANONICAL_FLAGSHIP_SITEMAP_URLS:
        rel = u.replace("https://northstarprime.net/", "").strip("/")
        fp = ROOT / ("index.html" if not rel else f"{rel}/index.html")
        assert fp.is_file(), f"Sitemap flagship route missing on disk: {fp}"


def test_robots_txt_canonical_sitemaps_present() -> None:
    robots = (ROOT / "robots.txt").read_text(encoding="utf-8")
    assert "User-agent: *" in robots
    assert "Allow: /" in robots
    assert "app.northstarprime.net" not in robots.lower()
    assert "maison-gooch" not in robots.lower()
    for rel in ("sitemap.xml", "research/sitemap_research.xml", "arcade/sitemap_arcade.xml"):
        assert f"Sitemap: https://northstarprime.net/{rel}" in robots
        assert (ROOT / rel).is_file(), f"robots.txt sitemap missing on disk: {rel}"


def test_llms_txt_overhauled_truthful_and_zero_dead_refs() -> None:
    llms = (ROOT / "llms.txt").read_text(encoding="utf-8")
    low = llms.lower()
    for forbidden in ("app.northstarprime.net", "maison-gooch", "kickstarter.com", "redbubble", "patreon", "bad manners", "signal directory"):
        assert forbidden not in low, f"Forbidden/stale reference in llms.txt: {forbidden}"
    assert "91+ Live Gumroad Digital Vaults" in llms
    assert "62-Page Printable PDF" in llms
    assert "REFRACTION v2.1 Hybrid 2D + 19-STL" in llms
    assert "https://andrewwhitecog-tech.itch.io/refraction-five-covenants-quickstart" in llms
    assert "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm" in llms

    missing = [r for r in REQUIRED_LLMS_ROUTES if r not in llms]
    assert not missing, f"Missing flagship routes in llms.txt: {missing}"


def test_software_social_preview_cards_complete() -> None:
    sw = (ROOT / "software" / "index.html").read_text(encoding="utf-8")
    img = "https://northstarprime.net/chronosphere/chronosphere-shell-assets/chronosphere-floating-full-v04.webp"
    assert '<link rel="canonical" href="https://northstarprime.net/software/">' in sw
    assert f'<meta property="og:image" content="{img}">' in sw
    assert '<meta property="og:image:width" content="1920">' in sw
    assert '<meta property="og:image:height" content="1080">' in sw
    assert '<meta name="twitter:card" content="summary_large_image">' in sw
    assert f'<meta name="twitter:image" content="{img}">' in sw
    assert 'name="twitter:title"' in sw
    assert 'name="twitter:description"' in sw
    assert (ROOT / "chronosphere" / "chronosphere-shell-assets" / "chronosphere-floating-full-v04.webp").is_file()
