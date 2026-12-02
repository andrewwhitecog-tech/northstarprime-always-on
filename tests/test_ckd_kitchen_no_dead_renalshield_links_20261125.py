"""Regression check ensuring /ckd-kitchen/ has no dead renalshield.com links and zero free MasterCook PDF leaks."""
from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CKD_INDEX = ROOT / "ckd-kitchen" / "index.html"


def test_ckd_kitchen_has_no_dead_renalshield_domain_links():
    html = CKD_INDEX.read_text(encoding="utf-8")
    assert "renalshield.com" not in html.lower(), "Dead renalshield.com link still present in ckd-kitchen/index.html"
    assert "Automatic label OCR is live." not in html
    assert "Digital_MasterCook_" not in html, "Legacy Digital_MasterCook_* v09 link still present in ckd-kitchen/index.html"
    assert ".pdf" not in html.lower(), "Free MasterCook PDF link still present in ckd-kitchen/index.html"
    assert "raw.githubusercontent.com" not in html.lower(), "Raw GitHub download link still present in ckd-kitchen/index.html"
    assert "vorath_" not in html.lower(), "CKD Kitchen must keep plain clinical styling (zero VORATH styling)"
    for expected in (
        'href="/renalshield/"',
        'href="/ckd-kitchen/chairside-pocket-guide.html"',
        'href="/ckd-kitchen/flavor-atlas.html"',
        'href="/ckd-kitchen/clinic-flyer.html"',
        'href="/static/cookbook_v10/fantasy_table/wave098.html"',
        'href="/contact/?subject=MasterCook',
        "MasterCook v02",
        "2,337",
        'name="q"',
        "Dietitian feedback",
        "not a formal product review",
    ):
        assert expected in html, f"Expected static route/marker missing: {expected}"
