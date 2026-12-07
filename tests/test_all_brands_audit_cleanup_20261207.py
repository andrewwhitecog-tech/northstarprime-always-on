"""Regression tests for the 2026-12-07 All-Brands Audit cleanup (1A, 2A, 3A).

Verifies:
- 1A: Unlicensed crossover pages (/vorath-x-kpop-demon-hunters/, /vorath-x-icp-dark-carnival/)
  are noindex,follow taken-down stubs and unlinked across store/links/holidays/stickerforge/
  oracle/acid-voxel-halloween/sitemap/llms; MasterCook HTML readers have zero visible VORATH/
  occult/dialysis-recovery drift; Little Light Library & Family have zero visible VORATH copy;
  SpaceCash has zero South Park IP and reflects its Apache-2.0 non-monetary spec; Good News
  Drive has zero G-WAGON trademark text.
- 2A: /brand/ presents the 5 canonical NorthStar brand houses with zero self-redirect loops,
  zero Tactiboo, zero Sovereign Guild, and zero Infinite Drift; acronyms unified to
  Interdimensional (IDC/IDR/IDG/IDL); non-lore storefront "Sovereign" swept.
- 3A: Golden Pheasant renamed to Prism Pheasant on /store/ (card + JSON-LD) and /links/;
  /bullion/ and /silver-lab/ rebranded to NorthStar Assay Lab with clear educational /
  not-financial-or-tax-advice disclaimers and zero IRS 1099-B or local-path leaks.
"""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]


def _strip_style(html: str) -> str:
    return re.sub(r"<style\b[^>]*>.*?</style>", "", html, flags=re.S | re.I)


def test_1a_unlicensed_crossovers_stubbed_and_unlinked():
    for slug in ("vorath-x-kpop-demon-hunters", "vorath-x-icp-dark-carnival"):
        html = (ROOT / slug / "index.html").read_text(encoding="utf-8")
        assert '<meta name="robots" content="noindex,follow">' in html, slug
        assert "Collection Retired — Original IP Only" in html, slug
        assert "huntr/x" not in html.lower(), slug
        assert "faygo" not in html.lower(), slug
        assert "icp" not in html.lower().replace(slug, ""), slug

    for rel in (
        "store/index.html",
        "links/index.html",
        "holidays/index.html",
        "stickerforge/index.html",
        "stickerforge/catalog.json",
        "oracle/index.html",
        "acid-voxel-halloween/index.html",
        "sitemap.xml",
        "llms.txt",
    ):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "vorath-x-kpop-demon-hunters" not in txt, rel
        assert "vorath-x-icp-dark-carnival" not in txt, rel
        assert "huntr/x" not in txt.lower(), rel

    cat = json.loads((ROOT / "stickerforge" / "catalog.json").read_text(encoding="utf-8"))
    assert cat["count"] == len(cat["items"]) == 445


def test_1a_mastercook_health_firewall_zero_visible_drift():
    drift_pat = re.compile(
        r"\b(?:vorath\w*|alchem\w*|relic\w*|ritual\w*|grimoire\w*|sovereign\w*|"
        r"azathoth|cthulhu|hastur|nyarlathotep|shub-niggurath|yog-sothoth)\b|"
        r"dialysis\s+recovery|post-dialysis\s+recovery",
        re.I,
    )
    for rel in (
        "static/downloads/Digital_MasterCook_Book_Freeware_v09.html",
        "static/downloads/Digital_MasterCook_Deluxe_Illustrated_Edition.html",
    ):
        raw = (ROOT / rel).read_text(encoding="utf-8")
        cleaned = _strip_style(raw)
        cleaned = re.sub(r'src="/static/cookbook_deluxe_media/[^"]+"', "", cleaned)
        hits = drift_pat.findall(cleaned)
        assert not hits, f"{rel} still contains health-firewall drift: {set(hits)}"


def test_1a_little_light_and_family_zero_visible_vorath():
    files = list((ROOT / "little-light-library").rglob("*.html")) + list((ROOT / "family").rglob("*.html"))
    assert len(files) >= 54
    for fp in files:
        visible = _strip_style(fp.read_text(encoding="utf-8"))
        assert "vorath" not in visible.lower(), f"Visible VORATH leak in {fp.relative_to(ROOT)}"


def test_1a_spacecash_and_good_news_drive_ip_clean():
    sc = (ROOT / "spacecash" / "index.html").read_text(encoding="utf-8")
    for bad in ("south park", "randy marsh", "pinewood derby", "cern", "fiat-to-compute"):
        assert bad not in sc.lower(), f"Forbidden SpaceCash token: {bad}"
    assert "closed-loop, non-monetary" in sc.lower()
    assert "apache-2.0" in sc.lower()

    gnd = (ROOT / "arcade" / "custom" / "good-news-drive" / "index.html").read_text(encoding="utf-8")
    assert "g-wagon" not in gnd.lower() and "gwagon" not in gnd.lower()
    assert "OBSIDIAN CRUISER" in gnd


def test_2a_brand_five_houses_and_acronym_lock():
    brand = (ROOT / "brand" / "index.html").read_text(encoding="utf-8")
    for required in (
        "NorthStar Prime",
        "VORATH &amp; Interdimensional Network",
        "RICH YN / NorthStar Atelier &amp; Crucifix Atelier",
        "NorthStar Minecraft",
        "RenalShield &amp; CKD Kitchen",
        "Little Light Library &amp; Family Reading",
        "Interdimensional Cinema",
        "Interdimensional Records &amp; Radio",
        "Interdimensional Games",
        "Interdimensional Library",
    ):
        assert required in brand, f"/brand/ missing {required!r}"
    for retired_loop in (
        "/brand/9i-productions",
        "/brand/ardentilaterum",
        "/brand/biolume",
        "/brand/integral-euterria",
        "/brand/karma-property-care",
        "/brand/pneumalumana",
        "/brand/rifters",
        "/brand/tactiboo",
        "Sovereign Guild",
        "Infinite Drift",
        "Tactiboo",
    ):
        assert retired_loop not in brand, f"/brand/ still contains {retired_loop!r}"

    for rel in ("idl/literature/index.html", "mystery-school/library/index.html", "sacred-worlds/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "infinite drift" not in txt.lower(), f"{rel} still contains Infinite Drift"

    for rel in ("holidays/index.html", "literature/index.html", "literature/the-null-calendar/index.html", "fictional-brands/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert "tactiboo" not in txt.lower(), f"{rel} still contains Tactiboo"

    assert "7 Campaign Platform Planks" in (ROOT / "index.html").read_text(encoding="utf-8")
    assert "Capsule 01 — Studio Edition" in (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert "3D Games &amp; NorthStar Super Arcade" in (ROOT / "games" / "index.html").read_text(encoding="utf-8")
    assert "NorthStar Holo TCG" in (ROOT / "tcg" / "index.html").read_text(encoding="utf-8")


def test_3a_prism_pheasant_and_assay_lab_split():
    store = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    links = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    assert "golden pheasant" not in store.lower()
    assert "golden pheasant" not in links.lower()
    assert "Prism Pheasant — DIY Sacred Geometry Mural Stencil &amp; Projector Kit" in store
    assert "Prism Pheasant Sacred Geometry Mural Kit" in links

    bul = (ROOT / "bullion" / "index.html").read_text(encoding="utf-8")
    sl = (ROOT / "silver-lab" / "index.html").read_text(encoding="utf-8")
    assert "<h1>NorthStar Assay Lab</h1>" in bul
    assert "Not Financial, Investment, or Tax Advice" in bul
    assert "1099-b" not in bul.lower()
    assert "c:\\users\\andre" not in bul.lower()
    assert "legal tender guarantee" not in bul.lower()

    assert "NORTHSTAR ASSAY LAB" in sl
    assert "NOT FINANCIAL, INVESTMENT, OR TAX ADVICE" in sl
