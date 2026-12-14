"""Verify live Wave-1 R&D winners wired on /store/: RD-PRD-01 ($24 Gumroad) & RD-PUB-01 ($11.99 Amazon KDP)."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]

