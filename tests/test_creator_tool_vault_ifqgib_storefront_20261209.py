"""Regression tests for live $49 NorthStar All-Access Creator Tool Vault Bundle (v1.0, ifqgib) on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/northstar-creator-tool-vault-bundle-v1-cover.webp"


def test_creator_tool_vault_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)

