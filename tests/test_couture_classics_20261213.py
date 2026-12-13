"""Static, schema, per-plate license, budget, and brand-hygiene tests for /couture-classics/."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CC_DIR = ROOT / "couture-classics"
ALLOWED_LICENSES = {"Public Domain (PD-Art)", "CC0 1.0 Universal"}


def test_couture_classics_files_catalog_licenses_and_budget():
    html_p = CC_DIR / "index.html"
    cat_p = CC_DIR / "catalog.json"
    assert html_p.is_file() and cat_p.is_file()

    cat = json.loads(cat_p.read_text(encoding="utf-8"))
    assert cat["schema"] == "nsp-couture-classics-v2"
    assert cat["total_works"] == 12
    assert len(cat["works"]) == 12

    for work in cat["works"]:
        img_rel = work["image"].lstrip("/")
        assert (ROOT / img_rel).is_file(), f"Missing plate asset: {img_rel}"
        assert work["width"] >= 500 and work["height"] >= 500
        assert work["source_artist"] and work["source_year"]
        assert work["source_license"] in ALLOWED_LICENSES, (
            f"Unapproved/unverified license on {work['id']}: {work.get('source_license')}"
        )
        assert work["source_url"].startswith("https://commons.wikimedia.org/wiki/File:"), (
            f"Missing verified Wikimedia source_url on {work['id']}"
        )
        assert work.get("source_photo_credit"), f"Missing source_photo_credit on {work['id']}"
        # Ensure zero CC-BY or ShareAlike encumbrances leak into commercial showcase
        lic_blob = f"{work['source_license']} {work['source_photo_credit']}".lower()
        assert "by-sa" not in lic_blob and "sharealike" not in lic_blob and "cc by " not in lic_blob

    for extra_key in ("swatch_image", "scarf_image"):
        rel = cat["fabric"][extra_key].lstrip("/")
        assert (ROOT / rel).is_file(), f"Missing fabric asset: {rel}"

    og_rel = cat["og_image"].lstrip("/")
    assert (ROOT / og_rel).is_file(), f"Missing OG asset: {og_rel}"

    total_bytes = sum(p.stat().st_size for p in CC_DIR.rglob("*") if p.is_file())
    assert total_bytes < 2_600_000, f"Couture Classics exceeded lean web budget: {total_bytes} bytes"


def test_couture_classics_html_metadata_discovery_and_hygiene():
    html = (CC_DIR / "index.html").read_text(encoding="utf-8")
    cat_raw = (CC_DIR / "catalog.json").read_text(encoding="utf-8")
    assert 'rel="canonical" href="https://northstarprime.net/couture-classics/"' in html
    assert 'og:image" content="https://northstarprime.net/couture-classics/assets/og-couture-classics-1200x630.jpg"' in html
    assert "application/ld+json" in html
    assert "@media (forced-colors: active)" in html
    assert "vorath_btn_primary.webp" in html
    assert "vorath_btn_obsidian.webp" in html
    assert "vorath_cartouche_9slice.webp" in html
    assert "CC0 1.0 Universal" in html
    assert "Public Domain (PD-Art)" in html

    # Verify JSON-LD parses cleanly
    ld_match = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    assert ld_match, "Missing JSON-LD block"
    ld = json.loads(ld_match.group(1))
    assert ld["@type"] == "CollectionPage"
    assert ld["mainEntity"]["numberOfItems"] == 12

    # Zero forbidden neutral colors in CSS
    style_match = re.search(r"<style>(.*?)</style>", html, re.S)
    assert style_match
    css = style_match.group(1).lower()
    for bad in ("gray", "grey", "slate", "beige", "taupe", "khaki"):
        assert bad not in css, f"Forbidden neutral color token in CSS: {bad}"

    # Full HTML/catalog check for forbidden UI neutral terms (outside Whistler's 1871 proper title)
    html_clean = html.replace("Arrangement in Grey and Black No. 1", "")
    for bad in ("slate", "beige", "taupe", "khaki", "gray"):
        assert bad not in html_clean.lower(), f"Forbidden neutral token in HTML: {bad}"

    # Zero internal jargon, local paths, or retired hosts in visitor-facing copy
    for text in (html, cat_raw):
        assert "app.northstarprime.net" not in text
        assert "file://" not in text
        assert not re.search(r"[A-Z]:\\", text)
        assert not re.search(r"\bRule \d+", text, re.I)

    # Registered in sitemap.xml and llms.txt
    assert "https://northstarprime.net/couture-classics/" in (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/couture-classics/" in (ROOT / "llms.txt").read_text(encoding="utf-8")
