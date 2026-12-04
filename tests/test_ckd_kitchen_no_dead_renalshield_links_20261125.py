"""Regression check ensuring /ckd-kitchen/ has no dead renalshield.com links and keeps free MasterCook HTML readers open (Pick B)."""
from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CKD_INDEX = ROOT / "ckd-kitchen" / "index.html"


def test_ckd_kitchen_has_no_dead_renalshield_domain_links():
    html = CKD_INDEX.read_text(encoding="utf-8")
    assert "renalshield.com" not in html.lower(), "Dead renalshield.com link still present in ckd-kitchen/index.html"
    assert "Automatic label OCR is live." not in html
    assert "commercial edition" not in html.lower(), "Commercial Edition wording must stay removed per owner Pick B"
    assert "commercial release" not in html.lower(), "Commercial release wording must stay removed per owner Pick B"
    assert "not distributed as a free" not in html.lower(), "Paid-only disclaimer must stay removed per owner Pick B"
    assert ".pdf" not in html.lower(), "Heavy binary PDF link still present in ckd-kitchen/index.html"
    assert "raw.githubusercontent.com" not in html.lower(), "Raw GitHub download link still present in ckd-kitchen/index.html"
    assert "vorath" not in html.lower(), "CKD Kitchen must keep plain clinical styling (zero VORATH bleed)"
    for expected in (
        'href="/renalshield/"',
        'href="/ckd-kitchen/chairside-pocket-guide.html"',
        'href="/ckd-kitchen/flavor-atlas.html"',
        'href="/ckd-kitchen/clinic-flyer.html"',
        'href="/static/downloads/Digital_MasterCook_Book_Freeware_v09.html"',
        'href="/static/downloads/Digital_MasterCook_Deluxe_Illustrated_Edition.html"',
        'href="/static/guides/andrews_esrd_cookbook.html"',
        'href="/static/guides/ckd_hot_sauces.html"',
        'href="/static/guides/ckd_world_cookbook.html"',
        'href="/static/cookbook_v10/fantasy_table/wave096.html"',
        'href="/static/cookbook_v10/fantasy_table/wave097.html"',
        'href="/static/cookbook_v10/fantasy_table/wave098.html"',
        'href="/contact/?subject=MasterCook',
        "MasterCook v02",
        "2,337",
        'name="q"',
        "Dietitian feedback",
        "not a formal product review",
    ):
        assert expected in html, f"Expected static route/marker missing: {expected}"
    for guide, anchor in (
        ("andrews_esrd_cookbook.html", "andrews-esrd-favorites"),
        ("ckd_hot_sauces.html", "hot-sauces"),
        ("ckd_world_cookbook.html", "global-heritage-table"),
    ):
        ghtml = (ROOT / "static" / "guides" / guide).read_text(encoding="utf-8")
        assert f"/static/downloads/Digital_MasterCook_Book_Freeware_v09.html#{anchor}" in ghtml, guide
