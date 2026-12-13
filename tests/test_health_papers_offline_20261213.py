"""Four health papers are offline while they are corrected (owner's choice, 2026-12-13).

Each address serves a short holding page with no claims, numbers or downloads, and nothing else
on the site lists or links to the papers. When a corrected paper comes back, change this file
in the same pull request.
"""
from __future__ import annotations

import os
import pathlib
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
PAPERS = ROOT / "research" / "papers"

OFFLINE = {
    "05_neurogastronomy_sodium_reduction_preprint": "Multimodal Receptor Architecture for Dietary Sodium Reduction",
    "07_renalshield_clinical_nutrition_scoping_review": "Precision Clinical Renal Nutrition & Medication Safety",
    "09_hyperbaric_chamber_therapy_monograph": "The Definitive Book of Hyperbaric Chamber Therapy",
    "10_photobiomodulation_and_pentad_therapeutics_monograph": "The Definitive Guide to Clinical Photobiomodulation",
}
ONLINE = [
    "01_master_herbal_bible_monograph",
    "02_master_mycelium_monograph",
    "03_food_systems_doctoral_dissertation",
    "04_simulation_hypothesis_monograph",
    "06_invention_forge_open_hardware_compendium",
    "08_comparative_religion_and_humanities_series",
    "11_architecture_of_perception_cross_media_monograph",
    "12_sovereign_deep_cut_quote_matrix_codex",
    "13_vorath_public_domain_2026_lexicon_atlas",
]
NOTICE = "This paper is being corrected and is offline for now."
TEXT_SUFFIXES = {".html", ".txt", ".xml", ".json", ".js", ".mjs", ".md", ".webmanifest", ".csv"}


class _Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.tags: list[tuple[str, dict]] = []
        self.text: dict[str, str] = {}
        self._open: list[str] = []

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))
        if tag not in ("meta", "link"):
            self._open.append(tag)

    def handle_endtag(self, tag):
        if tag in self._open:
            while self._open.pop() != tag:
                pass

    def handle_data(self, data):
        if self._open:
            self.text[self._open[-1]] = self.text.get(self._open[-1], "") + data


def _read(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


@pytest.mark.parametrize("slug", OFFLINE)
def test_address_serves_only_a_plain_holding_page(slug: str) -> None:
    assert [p.name for p in (PAPERS / slug).iterdir()] == ["index.html"], "no citation or download file may remain"
    html = (PAPERS / slug / "index.html").read_text(encoding="utf-8")
    page = _Page()
    page.feed(html)

    robots = [a.get("content") for t, a in page.tags if t == "meta" and a.get("name") == "robots"]
    assert robots == ["noindex"]
    assert page.text["h1"].startswith(OFFLINE[slug])
    assert page.text["p"].strip() == NOTICE
    assert not re.search(r"\d", page.text["h1"] + page.text["p"] + page.text["title"])
    assert [a["href"] for t, a in page.tags if t == "a"] == ["/", "/research/", "/research/"]

    names = {a.get("name") or a.get("property") for t, a in page.tags if t == "meta"} - {None}
    assert names == {"viewport", "description", "robots"}, "no citation, Dublin Core or social metadata"
    assert not [t for t, _ in page.tags if t in ("script", "img", "iframe", "pre", "section", "article")]
    for gone in (".pdf", ".zip", ".epub", "citation.", "releases/download", "huggingface.co"):
        assert gone not in html


def test_no_other_page_names_or_links_the_four_papers() -> None:
    titles = list(OFFLINE.values())
    needles = {*OFFLINE, *titles, *(t.replace("&", "&amp;") for t in titles)}
    allowed = {PAPERS / slug / "index.html" for slug in OFFLINE}
    hits = []
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in {".git", "node_modules", "tests", "output"}]
        for name in files:
            path = pathlib.Path(folder) / name
            if path.suffix not in TEXT_SUFFIXES or path in allowed:
                continue
            text = path.read_text(encoding="utf-8", errors="ignore")
            hits += [f"{path.relative_to(ROOT)}: {n}" for n in needles if n in text]
    assert not hits, hits


def test_indexes_list_exactly_the_six_papers_that_stay() -> None:
    url = "https://northstarprime.net/research/papers/"
    want = [f"{url}{slug}/" for slug in ONLINE]

    for rel in ("sitemap.xml", "research/sitemap_research.xml"):
        locs = [e.text for e in ET.fromstring(_read(rel)).iter() if e.tag.endswith("}loc")]
        assert [loc for loc in locs if loc.startswith(url)] == want, rel
    feed = ET.fromstring(_read("research/feed.xml"))
    assert [i.findtext("link") for i in feed.iter("item")] == want
    assert re.findall(r"(?m)^- Landing Page: (\S+)$", _read("research/llms-research.txt")) == want
    assert re.findall(re.escape(url) + r"\S+", _read("llms.txt")) == want

    cards = re.findall(r'<article class="paper-card">.*?<code>([^<]+)</code>', _read("research/index.html"), re.S)
    assert cards == ONLINE
    for slug in ONLINE:
        assert {p.name for p in (PAPERS / slug).iterdir()} == {"index.html", "citation.bib", "citation.ris"}
        assert "noindex" not in (PAPERS / slug / "index.html").read_text(encoding="utf-8")


def test_hub_pages_count_what_they_list() -> None:
    edu = _read("education/index.html")
    cards = len(re.findall(r'<a class="edu-card[ "]', edu))
    assert f"{cards} of {cards} resources shown" in edu
    assert f"All Lanes ({cards})" in edu
    assert f"Browse All {cards} Learning" in edu
    assert set(re.findall(r'href="/research/papers/([^/"]+)/"', edu)) == set(ONLINE)
    assert "nine preprints." in edu and "9 Monographs" in edu
    assert not re.search(r"\b(ten|10)\b[^.<]{0,30}(preprints|monographs)", edu, re.I)
    assert "9 preprints" in _read("links/index.html")
    assert set(re.findall(r'href="/research/papers/([^/"]+)/"', _read("literature/index.html"))) <= set(ONLINE)
