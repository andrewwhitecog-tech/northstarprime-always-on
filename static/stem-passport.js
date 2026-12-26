/**
 * NorthStar STEM Trilogy Shared Student Progress Passport (localStorage, zero server tracking)
 * Tracks cleared Mastery Milestones across all 3 Observatories:
 *   - Math (/math-playground/): 10 labs
 *   - Physics & Chemistry (/science-observatory/): 6 labs
 *   - CS, Algorithms & AI (/cs-observatory/): 6 engines
 * Total: 22 hands-on AP & College STEM Mastery Milestones.
 *
 * Durable Reset Semantics:
 *   resetAll() clears BOTH the shared passport store AND all contributing legacy
 *   per-wing mastery stores (e.g. nsp_prism_math_mastery_v1) so revisiting any wing
 *   after a reset never resurrects previously cleared milestones.
 */
(function (root) {
  "use strict";

  const KEY = "nsp_stem_trilogy_passport_v1";
  const LEGACY_KEYS = [
    "nsp_prism_math_mastery_v1",
    "nsp_prism_math_speedrun_best_v1",
  ];

  const CATALOG = {
    math: [
      { id: "calculus", name: "Calculus: Tangent & Riemann" },
      { id: "linear", name: "Linear Algebra: Near-Rank-1" },
      { id: "fourier", name: "Fourier Epicycles" },
      { id: "diffeq", name: "Differential Equations & Chaos" },
      { id: "multivariable", name: "Multivariable Gradient Descent" },
      { id: "probability", name: "Galton CLT & Bayes Paradox" },
      { id: "taylor", name: "Taylor Series Approximator" },
      { id: "neural", name: "Math Neural Classifier" },
      { id: "graph", name: "Graph Shortest-Path Studio" },
      { id: "quantum", name: "Quantum Bloch Qubit" },
    ],
    science: [
      { id: "orbit", name: "Lab 01 · Orbital Slingshot" },
      { id: "emfield", name: "Lab 02 · Electric Field Sculptor" },
      { id: "optics", name: "Lab 03 · Snell Optics & TIR" },
      { id: "gas", name: "Lab 04 · Ideal Gas & Maxwell" },
      { id: "chem", name: "Lab 05 · Le Chatelier Reactor" },
      { id: "decay", name: "Lab 06 · Carbon-14 Decay Vault" },
    ],
    cs: [
      { id: "path", name: "Unit 01 · A* & Dijkstra Maze" },
      { id: "sort", name: "Unit 02 · Sorting Symphony" },
      { id: "nn", name: "Unit 03 · 2-6-1 Neural Backprop" },
      { id: "crypto", name: "Unit 04 · RSA & Hash Vault" },
      { id: "bigo", name: "Unit 05 · Big-O Race Track" },
      { id: "logic", name: "Unit 06 · CPU Full-Adder" },
    ],
  };

  function validIds(domain) {
    return (CATALOG[domain] || []).map((q) => q.id);
  }

  function sanitizeList(domain, arr) {
    if (!Array.isArray(arr)) return [];
    const allowed = new Set(validIds(domain));
    const seen = new Set();
    const out = [];
    arr.forEach((id) => {
      if (allowed.has(id) && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    });
    return out;
  }

  function readLegacyMathIds() {
    const out = [];
    try {
      const raw = root.localStorage.getItem("nsp_prism_math_mastery_v1");
      if (!raw) return out;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        validIds("math").forEach((id) => {
          if (parsed[id]) out.push(id);
        });
      }
    } catch (_) {}
    return out;
  }

  function load() {
    let base = { math: [], science: [], cs: [] };
    try {
      const raw = root.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          base = {
            math: sanitizeList("math", parsed.math),
            science: sanitizeList("science", parsed.science),
            cs: sanitizeList("cs", parsed.cs),
          };
        }
      }
    } catch (_) {}

    const legacyMath = readLegacyMathIds();
    let changed = false;
    legacyMath.forEach((id) => {
      if (!base.math.includes(id)) {
        base.math.push(id);
        changed = true;
      }
    });
    if (changed) save(base);
    return base;
  }

  function save(data) {
    try {
      root.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function recordCleared(domain, questId) {
    if (!CATALOG[domain] || !validIds(domain).includes(questId)) return load();
    const data = load();
    if (!data[domain].includes(questId)) {
      data[domain].push(questId);
      save(data);
    }
    return data;
  }

  function toggleCleared(domain, questId) {
    if (!CATALOG[domain] || !validIds(domain).includes(questId)) return false;
    const data = load();
    const idx = data[domain].indexOf(questId);
    let added = false;
    if (idx >= 0) {
      data[domain].splice(idx, 1);
    } else {
      data[domain].push(questId);
      added = true;
    }
    save(data);
    return added;
  }

  function resetAll() {
    const empty = { math: [], science: [], cs: [] };
    LEGACY_KEYS.forEach((k) => {
      try {
        root.localStorage.removeItem(k);
      } catch (_) {}
    });
    save(empty);
    return empty;
  }

  function summary() {
    const data = load();
    const m = data.math.length;
    const s = data.science.length;
    const c = data.cs.length;
    const total = m + s + c;
    const maxTotal = CATALOG.math.length + CATALOG.science.length + CATALOG.cs.length;
    let rank = "Observatory Apprentice";
    if (total >= 22) rank = "Grand STEM Trilogy Polymath";
    else if (total >= 14) rank = "Senior Research Fellow";
    else if (total >= 6) rank = "Field Navigator";
    return { data, counts: { math: m, science: s, cs: c, total, maxTotal }, rank };
  }

  root.NspStemPassport = { CATALOG, LEGACY_KEYS, load, save, recordCleared, toggleCleared, resetAll, summary };
})(typeof window !== "undefined" ? window : globalThis);
