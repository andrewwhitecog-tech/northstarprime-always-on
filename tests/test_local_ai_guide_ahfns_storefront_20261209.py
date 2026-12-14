"""Regression tests for live $19 Local AI Workstation Field Guide Companion (ahfns) + tightened ifqgib alt text on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/local-ai-workstation-field-guide-companion-v1-cover.webp"


def test_local_ai_guide_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)

