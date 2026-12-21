"""Verification tests for Rule 71 (2026-12-21) value-first, non-salesy front-door ordering on / and /links/."""
from __future__ import annotations

import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_home_leads_with_free_guest_experience_not_sales_pitches():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    assert html.index('href="/play/"') < html.index('id="home-refraction-hub-cta"')
    assert html.index('id="studio-new"') < html.index('id="featured-official-drops"')
    assert html.index('id="start-here"') < html.index('id="featured-official-drops"')
    assert "Back the printed zine" not in html
    assert "REFRACTION Kickstarter Hub" not in html


def test_links_leads_with_free_guest_experience_not_kickstarter():
    html = (ROOT / "links/index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    start_block = html.split('id="start-here-heading"', 1)[1].split("</section>", 1)[0]
    assert 'href="/play/"' in start_block
    assert 'href="/little-light-library/"' in start_block
    assert "kickstarter.com" not in start_block
    assert "REFRACTION Kickstarter Hub" not in html
