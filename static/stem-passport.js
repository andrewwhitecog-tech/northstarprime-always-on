/**
 * NorthStar 6-Wing STEM Observatory Shared Field Passport (localStorage, zero server tracking)
 * Tracks self-logged and lab-recorded milestones across all 6 Observatories (40 milestones total):
 *   - Wing I:   Math (10)
 *   - Wing II:  Physics & Chemistry (6)
 *   - Wing III: CS, Algorithms & AI (6)
 *   - Wing IV:  Biology, Genetics & Neuroscience (6)
 *   - Wing V:   Economics, Game Theory & Personal Finance (6)
 *   - Wing VI:  Data Science, Statistics & Causal Inference (6)
 *
 * One-Time Legacy Migration & Durable Un-Stamp Semantics (fixed 2026-12-27):
 *   Legacy nsp_prism_math_mastery_v1 entries are migrated ONCE (gated by legacyMathMigrated: true).
 *   toggleCleared() removes any un-stamped math id from both the shared passport AND the legacy
 *   math mastery key, so un-stamping never resurrects on subsequent load() or summary() calls.
 */
(function (root) {
  "use strict";

  const KEY = "nsp_stem_trilogy_passport_v1";
  const LEGACY_MATH_KEY = "nsp_prism_math_mastery_v1";
  const LEGACY_KEYS = [
    LEGACY_MATH_KEY,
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
      { id: "orbit", name: "Orbital Slingshot" },
      { id: "emfield", name: "Electric Field Sculptor" },
      { id: "optics", name: "Snell Optics & Total Internal Reflection" },
      { id: "gas", name: "Ideal Gas & Maxwell Distribution" },
      { id: "chem", name: "Le Chatelier Reactor" },
      { id: "decay", name: "Carbon-14 Decay Vault" },
    ],
    cs: [
      { id: "path", name: "A* & Dijkstra Maze" },
      { id: "sort", name: "Sorting Symphony" },
      { id: "nn", name: "2-6-1 Neural Backprop" },
      { id: "crypto", name: "RSA & Avalanche Hash Vault" },
      { id: "bigo", name: "Big-O Race Track" },
      { id: "logic", name: "CPU Full-Adder Circuit" },
    ],
    bio: [
      { id: "dna", name: "DNA & Ribosome" },
      { id: "hwe", name: "Hardy-Weinberg Selection" },
      { id: "neuron", name: "Hodgkin-Huxley Neuron" },
      { id: "enzyme", name: "Enzyme Kinetics & Drugs" },
      { id: "crispr", name: "CRISPR SpCas9 Scanner" },
      { id: "ecosystem", name: "Lotka-Volterra Food Web" },
    ],
    econ: [
      { id: "nash", name: "Nash Game Matrix" },
      { id: "market", name: "Tax & Deadweight Loss" },
      { id: "compound", name: "Compound & Fee Drag" },
      { id: "inflation", name: "Inflation & Fisher Law" },
      { id: "kelly", name: "Kelly Criterion Risk" },
      { id: "bubble", name: "Bubbles & Leverage" },
    ],
    stats: [
      { id: "phack", name: "p-Hacking & Bonferroni" },
      { id: "abpower", name: "A/B Test Power" },
      { id: "simpson", name: "Simpson's Paradox" },
      { id: "bootstrap", name: "Bootstrap Confidence Interval" },
      { id: "confound", name: "Confounder Partial r" },
      { id: "bayes", name: "Sequential Bayes Update" },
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
      const raw = root.localStorage.getItem(LEGACY_MATH_KEY);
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

  function removeLegacyMathId(questId) {
    try {
      const raw = root.localStorage.getItem(LEGACY_MATH_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && Object.prototype.hasOwnProperty.call(parsed, questId)) {
        delete parsed[questId];
        root.localStorage.setItem(LEGACY_MATH_KEY, JSON.stringify(parsed));
      }
    } catch (_) {}
  }

  function emptyStore() {
    return { math: [], science: [], cs: [], bio: [], econ: [], stats: [], legacyMathMigrated: true };
  }

  function load() {
    let base = { math: [], science: [], cs: [], bio: [], econ: [], stats: [], legacyMathMigrated: false };
    try {
      const raw = root.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          base = {
            math: sanitizeList("math", parsed.math),
            science: sanitizeList("science", parsed.science),
            cs: sanitizeList("cs", parsed.cs),
            bio: sanitizeList("bio", parsed.bio),
            econ: sanitizeList("econ", parsed.econ),
            stats: sanitizeList("stats", parsed.stats),
            legacyMathMigrated: Boolean(parsed.legacyMathMigrated),
          };
        }
      }
    } catch (_) {}

    if (!base.legacyMathMigrated) {
      const legacyMath = readLegacyMathIds();
      legacyMath.forEach((id) => {
        if (!base.math.includes(id)) {
          base.math.push(id);
        }
      });
      base.legacyMathMigrated = true;
      save(base);
    }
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
      if (domain === "math") removeLegacyMathId(questId);
    } else {
      data[domain].push(questId);
      added = true;
    }
    data.legacyMathMigrated = true;
    save(data);
    return added;
  }

  function resetAll() {
    const empty = emptyStore();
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
    const b = data.bio.length;
    const e = data.econ.length;
    const st = data.stats.length;
    const trilogyTotal = m + s + c;
    const trilogyMax = CATALOG.math.length + CATALOG.science.length + CATALOG.cs.length;
    const total = m + s + c + b + e + st;
    const maxTotal =
      trilogyMax +
      CATALOG.bio.length +
      CATALOG.econ.length +
      CATALOG.stats.length;
    let rank = "Field Apprentice";
    if (trilogyTotal >= 22) rank = "Full Field Scholar";
    else if (trilogyTotal >= 14) rank = "Senior Field Fellow";
    else if (trilogyTotal >= 6) rank = "Field Navigator";
    return {
      data,
      counts: { math: m, science: s, cs: c, bio: b, econ: e, stats: st, trilogyTotal, trilogyMax, total, maxTotal },
      rank,
    };
  }

  root.NspStemPassport = { CATALOG, LEGACY_KEYS, load, save, recordCleared, toggleCleared, resetAll, summary };
})(typeof window !== "undefined" ? window : globalThis);
