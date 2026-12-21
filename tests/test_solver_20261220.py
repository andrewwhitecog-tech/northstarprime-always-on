"""Regression tests for the 12-Problem Step-by-Step AP Exam Equation Solver & Proof Coach (/stem-trilogy/solver/)."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOLVER_DIR = ROOT / "stem-trilogy" / "solver"


def test_solver_files_syntax_and_12_solvers() -> None:
    for fname in ("index.html", "styles.css", "solver.js"):
        p = SOLVER_DIR / fname
        assert p.is_file(), f"Missing {p}"
        assert "createOscillator" not in p.read_text(encoding="utf-8")

    js = (SOLVER_DIR / "solver.js").read_text(encoding="utf-8")
    assert "innerHTML" not in js, "solver.js must use safe textContent DOM construction only"
    solvers = re.findall(r'wing:\s*"(?:math|science|cs|bio|econ|stats)"', js)
    assert len(solvers) == 12, f"Expected 12 solvers across 6 Wings, found {len(solvers)}"
    res = subprocess.run(["node", "--check", str(SOLVER_DIR / "solver.js")], capture_output=True, text=True, check=False)
    assert res.returncode == 0, f"solver.js syntax error: {res.stderr}"


def test_solver_rule69_assets_valid() -> None:
    css = (SOLVER_DIR / "styles.css").read_text(encoding="utf-8")
    kit_dir = ROOT / "static" / "vorath_kit"
    refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
    assert len(refs) >= 3
    for plate in refs:
        assert (kit_dir / plate).is_file(), f"Missing kit plate {plate}"


def test_solver_cross_links_live() -> None:
    for rel in ("stem-trilogy/index.html", "education/index.html"):
        assert "/stem-trilogy/solver/" in (ROOT / rel).read_text(encoding="utf-8")
