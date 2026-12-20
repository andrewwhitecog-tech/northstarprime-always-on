/**
 * NorthStar 6-Wing STEM Observatory Shared Student Progress Passport (localStorage, zero server tracking)
 * Tracks cleared Boss Quests across all 6 Observatories:
 *   - Wing I:   Math (/math-playground/): 10 labs
 *   - Wing II:  Physics & Chemistry (/science-observatory/): 6 labs
 *   - Wing III: CS, Algorithms & AI (/cs-observatory/): 6 engines
 *   - Wing IV:  Biology, Genetics & Neuroscience (/bio-observatory/): 6 labs
 *   - Wing V:   Economics, Game Theory & Personal Finance (/econ-observatory/): 6 labs
 *   - Wing VI:  Data Science, Statistics & Experimental Design (/stats-observatory/): 6 labs
 * Total: 40 hands-on AP & College STEM Boss Quests.
 */
(function (root) {
  "use strict";

  const KEY = "nsp_stem_trilogy_passport_v1";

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
      { id: "orbit", name: "EXP 01 · Orbital Slingshot" },
      { id: "emfield", name: "EXP 02 · Electric Field Sculptor" },
      { id: "optics", name: "EXP 03 · Snell Optics & TIR" },
      { id: "gas", name: "EXP 04 · Ideal Gas & Maxwell" },
      { id: "chem", name: "EXP 05 · Le Chatelier Reactor" },
      { id: "decay", name: "EXP 06 · Carbon-14 Decay Vault" },
    ],
    cs: [
      { id: "path", name: "BUS 01 · A* & Dijkstra Maze" },
      { id: "sort", name: "BUS 02 · Sorting Symphony" },
      { id: "nn", name: "BUS 03 · 2-6-1 Neural Backprop" },
      { id: "crypto", name: "BUS 04 · RSA & Hash Vault" },
      { id: "bigo", name: "BUS 05 · Big-O Race Track" },
      { id: "logic", name: "BUS 06 · CPU Full-Adder" },
    ],
    bio: [
      { id: "dna", name: "BIO 01 · DNA & Ribosome" },
      { id: "hwe", name: "BIO 02 · Hardy-Weinberg Selection" },
      { id: "neuron", name: "BIO 03 · Hodgkin-Huxley Neuron" },
      { id: "enzyme", name: "BIO 04 · Enzyme Kinetics & Drugs" },
      { id: "crispr", name: "BIO 05 · CRISPR SpCas9 Scanner" },
      { id: "ecosystem", name: "BIO 06 · Lotka-Volterra Food Web" },
    ],
    econ: [
      { id: "nash", name: "ECON 01 · Nash Game Matrix" },
      { id: "market", name: "ECON 02 · Tax & Deadweight Loss" },
      { id: "compound", name: "ECON 03 · Compound & Fee Drag" },
      { id: "inflation", name: "ECON 04 · Inflation & Fisher Law" },
      { id: "kelly", name: "ECON 05 · Kelly Criterion Risk" },
      { id: "bubble", name: "ECON 06 · Bubbles & Leverage" },
    ],
    stats: [
      { id: "phack", name: "STAT 01 · p-Hacking & Bonferroni" },
      { id: "abpower", name: "STAT 02 · A/B Test Power" },
      { id: "simpson", name: "STAT 03 · Simpson's Paradox" },
      { id: "bootstrap", name: "STAT 04 · Bootstrap 95% CI" },
      { id: "confound", name: "STAT 05 · Confounder Partial r" },
      { id: "bayes", name: "STAT 06 · Bayesian Updating" },
    ],
  };

  function load() {
    try {
      const raw = root.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            math: Array.isArray(parsed.math) ? parsed.math : [],
            science: Array.isArray(parsed.science) ? parsed.science : [],
            cs: Array.isArray(parsed.cs) ? parsed.cs : [],
            bio: Array.isArray(parsed.bio) ? parsed.bio : [],
            econ: Array.isArray(parsed.econ) ? parsed.econ : [],
            stats: Array.isArray(parsed.stats) ? parsed.stats : [],
          };
        }
      }
    } catch (_) {}
    return { math: [], science: [], cs: [], bio: [], econ: [], stats: [] };
  }

  function save(data) {
    try {
      root.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function recordCleared(domain, questId) {
    if (!CATALOG[domain]) return load();
    const data = load();
    if (!data[domain].includes(questId)) {
      data[domain].push(questId);
      save(data);
    }
    return data;
  }

  function resetAll() {
    const empty = { math: [], science: [], cs: [], bio: [], econ: [], stats: [] };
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
    const total = m + s + c + b + e + st;
    const maxTotal =
      CATALOG.math.length +
      CATALOG.science.length +
      CATALOG.cs.length +
      CATALOG.bio.length +
      CATALOG.econ.length +
      CATALOG.stats.length;
    let rank = "Observatory Apprentice";
    if (total >= 40) rank = "Grand 6-Wing STEM Polymath";
    else if (total >= 26) rank = "Senior Research Fellow";
    else if (total >= 12) rank = "Field Navigator";
    return { data, counts: { math: m, science: s, cs: c, bio: b, econ: e, stats: st, total, maxTotal }, rank };
  }

  root.NspStemPassport = { CATALOG, load, save, recordCleared, resetAll, summary };
})(typeof window !== "undefined" ? window : globalThis);
