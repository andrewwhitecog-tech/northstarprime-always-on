"""Regression tests for live $9 90-Day Winter Arc Printable PDF Companion (fqonzu) on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/winter-arc-90day-printable-companion-2027-cover.webp"


def test_fqonzu_cover_webp_dimensions_and_distinct_from_paperback() -> None:
    p = REPO_ROOT / COVER_REL
    paperback = REPO_ROOT / "static/front/store/winter-arc-90day-logbook-2027-cover.webp"
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    assert p.read_bytes() != paperback.read_bytes(), "Printable companion cover must be distinct from paperback cover"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)

