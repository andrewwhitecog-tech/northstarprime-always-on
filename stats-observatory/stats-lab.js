/**
 * PRISM Data Science, Statistics & Experimental Design Observatory — Interactive Canvas Controller
 */
(function () {
  "use strict";

  const S = window.PrismStatsCore;
  if (!S) return;

  const LAB_ORDER = ["phack", "abpower", "simpson", "bootstrap", "confound", "bayes"];

  const LAB_META = {
    phack: {
      code: "Instrument I · Multiple Hypothesis Testing",
      title: "p-Hacking & The Multiple Comparisons Illusion",
      hint: "Test m independent PURE-NOISE hypotheses (zero true effect!) — watch false discoveries explode past 64% at m = 20, then toggle Bonferroni Correction!",
      questTitle: "Exercise I · Tame the False Discovery Flood",
      questDesc: "Observe BOTH (1) Uncorrected p-Hacking (m ≥ 20, Bonferroni OFF, FWER > 60% with ≥ 1 false positive) AND (2) Bonferroni Protection ON (m ≥ 20, FWER ≤ 5%)!",
      plain: "Even when there is ZERO real effect (all 20 jellybean colors do nothing!), testing at α = 0.05 gives each test a 1-in-20 chance of looking 'significant' by pure luck. Run 20 tests and your chance of at least ONE false headline jumps to 1 − 0.95²⁰ = 64.2%! Bonferroni divides α by m (0.05/20 = 0.0025) to lock family-wide false alarms back under 5%.",
      world: "Viral 'chocolate/wine cures X' clickbait studies, genome-wide association scans (GWAS uses p < 5×10⁻⁸!), and clinical trial subgroup fishing."
    },
    abpower: {
      code: "Instrument II · Experimental Design & Power",
      title: "A/B Testing, Statistical Power (1 − β) & Sample Size",
      hint: "Tune baseline conversion p₀, target lift (MDE), and sample size n per arm to see why small tests miss real wins — and hit the 80% industry power bar!",
      questTitle: "Exercise II · Power Up the Experiment",
      questDesc: "Witness BOTH (1) an Underpowered Test (Power < 40%) AND (2) a Properly Powered Test (Power ≥ 80% for a realistic lift ≤ 20% at α = 0.05)!",
      plain: "Statistical Power (1 − β) is your radar sensitivity: the probability of actually catching a real improvement instead of throwing away a winning feature as 'inconclusive'. Detecting a subtle +10% lift requires vastly more users per arm than detecting a huge +50% lift because required n scales inversely with (lift)²!",
      world: "Netflix thumbnail A/B tests, hospital randomized controlled trials (RCTs), vaccine efficacy trials, and checkout conversion optimization."
    },
    simpson: {
      code: "Instrument III · Confounding & Aggregation",
      title: "Simpson's Paradox — Subgroup Winner vs Pooled Reversal",
      hint: "Slide the case-mix allocation shares (Share of A vs B in Easy cases) while subgroup cure rates stay fixed — watch the overall winner FLIP completely!",
      questTitle: "Exercise III · Trigger & Resolve Simpson's Paradox",
      questDesc: "Observe BOTH (1) Active Simpson's Paradox (B beats A in BOTH Easy & Hard subgroups, yet A wins the pooled total!) AND (2) Balanced Randomization (50/50 mix where B wins overall)!",
      plain: "How can Treatment B beat Treatment A on mild cases AND beat Treatment A on severe cases, yet lose overall? Easy: if doctors mostly gave Treatment B to the hardest patients and Treatment A to the easiest patients, pooling everyone together averages apples and oranges! Randomization (50/50 split) eliminates the confounding bias instantly.",
      world: "UC Berkeley 1973 graduate admissions paradox, kidney-stone surgery success rates, COVID-19 age-stratified case fatality rates, and baseball batting averages."
    },
    bootstrap: {
      code: "Instrument IV · Resampling & Robust Statistics",
      title: "Nonparametric Bootstrap Confidence Intervals",
      hint: "Compare the Bootstrap 95% CI of the Mean vs the Median on Right-Skewed Startup Salaries ($420k outlier!) — watch how one billionaire/exec blows up the Mean CI!",
      questTitle: "Exercise IV · Robust Median vs Outlier Mean",
      questDesc: "On the Skewed Startup Salaries dataset, inspect BOTH the Mean Bootstrap CI (wide, pulled >$80k by outlier) AND the Robust Median Bootstrap CI (tight, immune to the $420k outlier)!",
      plain: "No textbook bell-curve formula needed: the Bootstrap treats your sample like a mini-universe and draws hundreds of resamples WITH replacement to map the exact uncertainty of ANY statistic — Mean, Median, or Ratio. On skewed income data, a single outlier drags the Mean and explodes its confidence interval while the Median stays rock-solid.",
      world: "Household income & housing price reporting (always Median, never Mean!), machine-learning Bagging/Random Forests, and small-sample biomedical CIs."
    },
    confound: {
      code: "Instrument V · Causal Inference & Partial Correlation",
      title: "Correlation vs Causation — Hidden Confounder Z",
      hint: "Set Direct Causal Effect X→Y to 0 and boost Hidden Confounder Z (Summer Heat) — watch Ice Cream & Drownings correlate at r > +0.80, then vanish to r_XY·Z ≈ 0 when controlling for Z!",
      questTitle: "Exercise V · Bust the Spurious Correlation",
      questDesc: "Create a Spurious Confounder Illusion (Direct Causal = 0.0, raw Pearson r ≥ 0.75 while controlled partial correlation |r·Z| ≤ 0.18)!",
      plain: "Ice cream sales and swimming drownings spike together every July (r > +0.80!) — not because ice cream causes drowning, but because a hidden third variable Z (Summer Temperature) drives BOTH! Partial correlation r_XY·Z mathematically strips out Z's linear effect from X and Y, collapsing spurious illusions back to zero while keeping genuine causal links strong.",
      world: "Observational epidemiology vs RCTs, shoe size vs reading ability (confounded by age!), econometric instrumental variables, and causal DAGs."
    },
    bayes: {
      code: "Instrument VI · Sequential Bayesian Inference",
      title: "Beta-Binomial Conjugate Updating — Prior vs Evidence",
      hint: "Start with a strongly biased Prior Belief (e.g. 90% optimistic), then dial up experimental trials n from 5 → 150 at a 35% true rate to watch Evidence crush Prior bias!",
      questTitle: "Exercise VI · Evidence Overwhelms Bias",
      questDesc: "Start from a Strongly Biased Prior (α₀ ≥ 14, β₀ ≤ 4 → prior mean ≥ 78%) and collect enough opposite evidence (true rate ≤ 35%, n ≥ 100) to pull Posterior Mean below 45% with tight 95% CrI (< 0.18)!",
      plain: "Bayesian inference updates belief smoothly as new data arrives: Prior Beta(α₀, β₀) + k successes & (n−k) failures = Posterior Beta(α₀+k, β₀+n−k). With only 5 observations, a stubborn prior still dominates; feed in 120 real observations and the likelihood pulls almost ANY reasonable prior straight onto the truth while shrinking the 95% Credible Interval.",
      world: "Email spam filters, medical diagnostic risk calculators, online ad click-through rate estimation, and adaptive clinical trials."
    }
  };

  const SWITCHBOARD = [
    {
      id: "headlines",
      tag: "Multiple Testing · Instrument I",
      title: "Why Viral '20-Food' Health Headlines Contradict Each Other",
      summary: "If a lab tests 20 random nutrients against cancer at α = 0.05 without multiple-testing correction, probability guarantees a 64% chance of getting at least one 'statistically significant' false discovery by sheer luck.",
      eqHtml: "FWER = 1 &minus; (1 &minus; &alpha;)<sup><var>m</var></sup> &nbsp;&rarr;&nbsp; <var>m</var> = 20, &alpha; = 0.05 gives <strong>64.2%</strong> false alarm; Bonferroni: &alpha;<sub>adj</sub> = &alpha; / <var>m</var> = 0.0025"
    },
    {
      id: "abtests",
      tag: "Experimental Power · Instrument II",
      title: "Why Tech Companies Need Thousands of Users for Small A/B Lifts",
      summary: "Testing a +5% button improvement on 300 visitors has under 10% statistical power — you'll almost certainly miss a real winner or chase noise. Required sample size grows inversely with the square of the effect size.",
      eqHtml: "<var>n</var><sub>80</sub> &approx; <span class=\"math-frac\"><span class=\"num\">[<var>z</var><sub>&alpha;/2</sub>&radic;(2<var>p&#772;</var>(1&minus;<var>p&#772;</var>)) + <var>z</var><sub>0.80</sub>&radic;(<var>p</var><sub>0</sub>(1&minus;<var>p</var><sub>0</sub>) + <var>p</var><sub>1</sub>(1&minus;<var>p</var><sub>1</sub>))]<sup>2</sup></span><span class=\"den\">(<var>p</var><sub>1</sub> &minus; <var>p</var><sub>0</sub>)<sup>2</sup></span></span>"
    },
    {
      id: "berkeley",
      tag: "Simpson's Paradox · Instrument III",
      title: "UC Berkeley Admissions & Clinical Trial Reversals",
      summary: "Aggregate percentages can point in the exact OPPOSITE direction of every single subgroup when group membership is confounded with difficulty (e.g., applying to harder departments or assigning sicker patients to a new drug).",
      eqHtml: "Stratify by every confounder <var>Z</var> or randomize 50 / 50 before comparing pooled conversion rates."
    },
    {
      id: "median_pay",
      tag: "Bootstrap & Outliers · Instrument IV",
      title: "Why Average (Mean) Salary Misleads — Always Ask for Median",
      summary: "Walk one billionaire into a coffee shop of 20 baristas and the Mean income leaps to $50 million while the Median barely budges. Bootstrap resampling reveals the exact confidence interval for robust Medians too.",
      eqHtml: "Percentile 95% Bootstrap CI = [2.5th percentile, 97.5th percentile] across <var>B</var> resampled statistics"
    },
    {
      id: "icecream",
      tag: "Causal Inference · Instrument V",
      title: "Ice Cream Sales vs Drowning: Stripping Out Hidden Confounders",
      summary: "Correlation r > +0.80 never proves X causes Y when a hidden fork Z (Temperature) drives both. Controlling for Z via partial correlation r_XY·Z collapses spurious associations back to zero.",
      eqHtml: "<var>r</var><sub><var>XY</var>&middot;<var>Z</var></sub> = <span class=\"math-frac\"><span class=\"num\"><var>r</var><sub><var>XY</var></sub> &minus; <var>r</var><sub><var>XZ</var></sub>&middot;<var>r</var><sub><var>YZ</var></sub></span><span class=\"den\">&radic;((1 &minus; <var>r</var><sub><var>XZ</var></sub><sup>2</sup>)(1 &minus; <var>r</var><sub><var>YZ</var></sub><sup>2</sup>))</span></span>"
    },
    {
      id: "bayes_spam",
      tag: "Bayesian Updating · Instrument VI",
      title: "How Spam Filters & Medical Tests Update Beliefs Live",
      summary: "Instead of binary yes/no guesses, Bayesian models track a full probability curve over unknown rates — shrinking uncertainty continuously as every new click, test result, or patient record arrives.",
      eqHtml: "Conjugate Update: Beta(&alpha;<sub>0</sub>, &beta;<sub>0</sub>) + (<var>k</var> wins, <var>n</var> &minus; <var>k</var> losses) &rarr; Beta(&alpha;<sub>0</sub> + <var>k</var>, &beta;<sub>0</sub> + <var>n</var> &minus; <var>k</var>)"
    }
  ];

  const state = {
    activeLab: "phack",
    explainTab: "plain",
    cleared: {},
    phack: { numTests: 10, alpha: 0.05, bonferroni: false, seed: 20261220, seenRawHigh: false, seenBonf: false },
    abpower: { p0: 0.10, relLift: 0.15, nPerArm: 1200, alpha: 0.05, seenUnder: false, seenPow80: false },
    simpson: { shareA_easy: 0.60, shareB_easy: 0.40, seenParadox: false, seenBalanced: false },
    bootstrap: { datasetId: "salaries", stat: "mean", B: 600, seenMean: false, seenMedian: false },
    confound: { confStrength: 0.8, directCausal: 0.4, n: 100 },
    bayes: { alpha0: 4, beta0: 4, trials: 20, trueRate: 0.35 },
  };

  if (window.NspStemPassport) {
    const pData = window.NspStemPassport.load();
    if (Array.isArray(pData.stats)) pData.stats.forEach((id) => { state.cleared[id] = true; });
  }

  const canvas = document.getElementById("stats-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  if (!canvas || !ctx) return;

  const elCode = document.getElementById("st-lab-code");
  const elTitle = document.getElementById("st-lab-title");
  const elHint = document.getElementById("st-lab-hint");
  const elControls = document.getElementById("st-controls");
  const elTelemetry = document.getElementById("st-telemetry");
  const elQuestBox = document.getElementById("st-quest-box");
  const elQuestTitle = document.getElementById("st-quest-title");
  const elQuestDesc = document.getElementById("st-quest-desc");
  const elQuestStatus = document.getElementById("st-quest-status");
  const elExplainBody = document.getElementById("st-explain-body");
  const elFormula = document.getElementById("st-formula");
  const elClearedCount = document.getElementById("st-cleared-count");
  const elClearedRank = document.getElementById("st-cleared-rank");

  function recordStatsCleared(labId) {
    if (!state.cleared[labId]) {
      state.cleared[labId] = true;
      if (window.NspStemPassport) window.NspStemPassport.recordCleared("stats", labId);
      refreshProgressUI();
    }
  }

  function refreshProgressUI() {
    const count = LAB_ORDER.filter((id) => state.cleared[id]).length;
    if (elClearedCount) elClearedCount.textContent = `${count} of ${LAB_ORDER.length}`;
    if (elClearedRank) {
      elClearedRank.textContent =
        count === 6
          ? "field exercises completed — Wing VI Principal Statistician"
          : "field exercises logged to STEM Passport";
    }
    document.querySelectorAll("[data-done]").forEach((el) => {
      const id = el.getAttribute("data-done");
      el.textContent = state.cleared[id] ? "✓" : "";
    });
  }

  function setTelemetry(items) {
    elTelemetry.innerHTML = items
      .map((it) => `<span class="st-ledger-item"><span class="st-ledger-lbl">${it.label}:</span> <span class="st-ledger-val">${it.val}</span></span>`)
      .join("");
  }

  function addSlider(parent, label, min, max, step, value, fmtFn, onChange) {
    const f = document.createElement("div"); f.className = "st-ctrl-field";
    const h = document.createElement("div"); h.className = "st-ctrl-head";
    const l = document.createElement("span"); l.textContent = label;
    const v = document.createElement("span"); v.className = "val"; v.textContent = fmtFn(value);
    h.appendChild(l); h.appendChild(v);
    const inp = document.createElement("input");
    inp.type = "range"; inp.min = String(min); inp.max = String(max); inp.step = String(step); inp.value = String(value);
    inp.addEventListener("input", () => {
      const val = parseFloat(inp.value);
      v.textContent = fmtFn(val);
      onChange(val);
      render();
    });
    f.appendChild(h); f.appendChild(inp); parent.appendChild(f);
  }

  function addButtons(parent, label, items, activeVal, onClick) {
    const f = document.createElement("div"); f.className = "st-ctrl-field";
    const h = document.createElement("div"); h.className = "st-ctrl-head"; h.textContent = label;
    const row = document.createElement("div"); row.className = "st-mode-row";
    items.forEach((it) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "st-mode-btn" + (it.val === activeVal ? " is-active" : "");
      b.textContent = it.label;
      b.addEventListener("click", () => { onClick(it.val); buildControls(state.activeLab); render(); });
      row.appendChild(b);
    });
    f.appendChild(h); f.appendChild(row); parent.appendChild(f);
  }

  function buildControls(labId) {
    elControls.innerHTML = "";
    if (labId === "phack") {
      addButtons(elControls, "Correction Mode", [
        { val: "raw", label: "Uncorrected (α = 0.05)" },
        { val: "bonf", label: "Bonferroni (α / m)" },
      ], state.phack.bonferroni ? "bonf" : "raw", (v) => { state.phack.bonferroni = v === "bonf"; });
      addSlider(elControls, "Number of Pure-Noise Tests (m)", 1, 40, 1, state.phack.numTests, (v) => `${Math.round(v)} tests`, (v) => { state.phack.numTests = Math.round(v); });
      addButtons(elControls, "Experiment Presets", [
        { val: "jelly20", label: "20 Jellybeans (Raw)" },
        { val: "jelly20_bonf", label: "20 Jellybeans + Bonferroni" },
        { val: "reroll", label: "Reroll Sample" },
      ], "", (v) => {
        if (v === "jelly20") { state.phack.numTests = 20; state.phack.bonferroni = false; state.phack.seed = 20261220; }
        else if (v === "jelly20_bonf") { state.phack.numTests = 20; state.phack.bonferroni = true; }
        else { state.phack.seed += 17; }
      });
    } else if (labId === "abpower") {
      const calcNow = S.analyzeABPower(state.abpower);
      const sliderMax = Math.max(18000, Math.ceil(calcNow.requiredN80 * 1.35));
      addButtons(elControls, "Sample Size Presets", [
        { val: "tiny", label: "Underpowered (n=400)" },
        { val: "pow80", label: "Auto-Size for 80% Power" },
      ], "", (v) => {
        if (v === "tiny") { state.abpower.nPerArm = 400; state.abpower.relLift = 0.15; }
        else {
          const calc = S.analyzeABPower(state.abpower);
          state.abpower.nPerArm = Math.min(5000000, calc.requiredN80);
        }
      });
      addSlider(elControls, "Users per Arm (n)", 200, sliderMax, Math.max(100, Math.round(sliderMax / 200)), state.abpower.nPerArm, (v) => `${Math.round(v).toLocaleString()}`, (v) => { state.abpower.nPerArm = Math.round(v); });
      addSlider(elControls, "Baseline Conversion p₀ (%)", 2, 40, 1, state.abpower.p0 * 100, (v) => `${Math.round(v)}%`, (v) => { state.abpower.p0 = v / 100; });
      addSlider(elControls, "Target Relative Lift MDE (%)", 5, 45, 1, state.abpower.relLift * 100, (v) => `+${Math.round(v)}%`, (v) => { state.abpower.relLift = v / 100; });
    } else if (labId === "simpson") {
      addButtons(elControls, "Case-Mix Allocation Presets", [
        { val: "paradox", label: "Confounded Paradox (85% vs 15%)" },
        { val: "balanced", label: "Randomized 50/50 (Unbiased)" },
      ], "", (v) => {
        if (v === "paradox") { state.simpson.shareA_easy = 0.85; state.simpson.shareB_easy = 0.15; }
        else { state.simpson.shareA_easy = 0.50; state.simpson.shareB_easy = 0.50; }
      });
      addSlider(elControls, "Treatment A Share in Easy Cases", 10, 90, 5, Math.round(state.simpson.shareA_easy * 100), (v) => `${Math.round(v)}% Easy`, (v) => { state.simpson.shareA_easy = v / 100; });
      addSlider(elControls, "Treatment B Share in Easy Cases", 10, 90, 5, Math.round(state.simpson.shareB_easy * 100), (v) => `${Math.round(v)}% Easy`, (v) => { state.simpson.shareB_easy = v / 100; });
    } else if (labId === "bootstrap") {
      addButtons(elControls, "Dataset", [
        { val: "salaries", label: "Skewed Salaries ($420k Outlier)" },
        { val: "exam_scores", label: "Symmetric Exam Scores" },
      ], state.bootstrap.datasetId, (v) => { state.bootstrap.datasetId = v; });
      addButtons(elControls, "Resampled Statistic", [
        { val: "mean", label: "Bootstrap Mean" },
        { val: "median", label: "Bootstrap Median (Robust)" },
      ], state.bootstrap.stat, (v) => { state.bootstrap.stat = v; });
      addSlider(elControls, "Bootstrap Resamples (B)", 200, 1500, 100, state.bootstrap.B, (v) => `${Math.round(v)} draws`, (v) => { state.bootstrap.B = Math.round(v); });
    } else if (labId === "confound") {
      addButtons(elControls, "Causal Graph Scenarios", [
        { val: "spurious", label: "Pure Confounder (Ice Cream/Heat)" },
        { val: "causal", label: "Genuine Direct Causal X → Y" },
      ], "", (v) => {
        if (v === "spurious") { state.confound.confStrength = 1.9; state.confound.directCausal = 0.0; }
        else { state.confound.confStrength = 0.3; state.confound.directCausal = 1.1; }
      });
      addSlider(elControls, "Hidden Confounder Z Strength", 0.0, 2.4, 0.1, state.confound.confStrength, (v) => v.toFixed(1), (v) => { state.confound.confStrength = v; });
      addSlider(elControls, "True Direct Effect X → Y", -0.5, 1.5, 0.1, state.confound.directCausal, (v) => v.toFixed(1), (v) => { state.confound.directCausal = v; });
    } else if (labId === "bayes") {
      addButtons(elControls, "Prior & Evidence Presets", [
        { val: "biased_small", label: "Biased Prior + Tiny Data (n=6)" },
        { val: "biased_big", label: "Biased Prior + Strong Data (n=130)" },
      ], "", (v) => {
        if (v === "biased_small") { state.bayes = { alpha0: 16, beta0: 2, trials: 6, trueRate: 0.30 }; }
        else { state.bayes = { alpha0: 16, beta0: 2, trials: 130, trueRate: 0.30 }; }
      });
      addSlider(elControls, "Prior α₀ (Optimistic Pseudo-Wins)", 1, 24, 1, state.bayes.alpha0, (v) => `α₀=${Math.round(v)}`, (v) => { state.bayes.alpha0 = Math.round(v); });
      addSlider(elControls, "Prior β₀ (Skeptical Pseudo-Losses)", 1, 24, 1, state.bayes.beta0, (v) => `β₀=${Math.round(v)}`, (v) => { state.bayes.beta0 = Math.round(v); });
      addSlider(elControls, "Observed Trials (n)", 0, 200, 5, state.bayes.trials, (v) => `n=${Math.round(v)}`, (v) => { state.bayes.trials = Math.round(v); });
      addSlider(elControls, "True Data Success Rate (%)", 10, 90, 5, Math.round(state.bayes.trueRate * 100), (v) => `${Math.round(v)}%`, (v) => { state.bayes.trueRate = v / 100; });
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(280, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function drawGridBg(w, h) {
    ctx.fillStyle = "#FAF6EE";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(182, 128, 22, 0.22)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 40; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  function renderPHack(w, h) {
    const sim = S.simulatePHacking(state.phack);
    if (!sim.bonferroni && sim.m >= 20 && sim.fwerRaw > 0.60 && sim.falsePositives >= 1) state.phack.seenRawHigh = true;
    if (sim.bonferroni && sim.m >= 20 && sim.fwerActive <= 0.05) state.phack.seenBonf = true;

    const narrow = w < 460;
    const padL = narrow ? 30 : 54, padR = narrow ? 12 : 24, padT = narrow ? 46 : 44, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;

    // Bar plot of p-values for each independent null test (drawn FIRST so threshold & pill sit on top!)
    const barW = Math.max(3, pw / sim.m - (narrow ? 2 : 3));
    const mapY = (p) => padT + (1 - p) * ph;

    sim.tests.forEach((t, idx) => {
      const x = padL + idx * (pw / sim.m) + 1;
      const y = mapY(t.pVal);
      ctx.fillStyle = t.significant ? "#A81D32" : "#1B4696";
      ctx.fillRect(x, y, barW, padT + ph - y);
    });

    // Significance threshold line drawn ON TOP of bars
    const yThr = mapY(sim.effAlpha);
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "#A81D32";
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(padL, yThr); ctx.lineTo(padL + pw, yThr); ctx.stroke();
    ctx.restore();

    // Threshold label in a high-contrast dark pill badge in the clear upper-right band (NEVER covered by bars!)
    const thrLabel = narrow
      ? `α = ${sim.effAlpha.toFixed(4)} (${sim.bonferroni ? "Bonf." : "Raw"})`
      : `Threshold α = ${sim.effAlpha.toFixed(4)} (${sim.bonferroni ? "Bonferroni" : "Uncorrected"})`;
    ctx.font = narrow ? "700 11px Georgia, 'Palatino Linotype', serif" : "700 11.5px Georgia, 'Palatino Linotype', serif";
    const pillW = Math.min(pw - 8, ctx.measureText(thrLabel).width + 16);
    const pillX = padL + pw - pillW - 4;
    const pillY = padT + 4;
    ctx.fillStyle = "rgba(255, 253, 248, 0.96)";
    ctx.strokeStyle = "#A81D32";
    ctx.lineWidth = 1.4;
    ctx.fillRect(pillX, pillY, pillW, 20);
    ctx.strokeRect(pillX, pillY, pillW, 20);
    ctx.fillStyle = "#A81D32";
    ctx.textAlign = "left";
    ctx.fillText(thrLabel, pillX + 8, pillY + 14, pillW - 14);

    ctx.strokeStyle = "#8B6214";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
    ctx.fillStyle = "#9A6700";
    ctx.font = narrow ? "700 11px Georgia, 'Palatino Linotype', serif" : "700 11.5px Georgia, 'Palatino Linotype', serif";
    const topCap = narrow
      ? `True Null H₀ · Crimson = False Alarms`
      : `True Null H₀ (Zero Real Effect) · Bars below crimson line = False Discoveries`;
    ctx.fillText(topCap, padL, 18, w - padL - 8);
    ctx.fillStyle = "#321C3D";
    const botCap = narrow
      ? `Tests #1–#${sim.m} | Min p = ${sim.minP.toFixed(4)}`
      : `Test #1 → #${sim.m}  |  Lowest random p-value = ${sim.minP.toFixed(4)}`;
    ctx.fillText(botCap, padL, h - 14, w - padL - 8);

    const questOk = state.phack.seenRawHigh && state.phack.seenBonf;
    setTelemetry([
      { label: "Active FWER", val: `${(sim.fwerActive * 100).toFixed(1)}%` },
      { label: "False Positives", val: `${sim.falsePositives} / ${sim.m}` },
      { label: "Effective α", val: sim.effAlpha.toFixed(4) },
      { label: "Min Random p", val: sim.minP.toFixed(4) },
    ]);

    return {
      questOk,
      questProgress: `Raw p-Hacking False Alarm: ${state.phack.seenRawHigh ? "✓" : "0/1"} · Bonferroni FWER≤5%: ${state.phack.seenBonf ? "✓" : "0/1"}`,
      formulaHtml: `<p class="math-line">FWER = 1 &minus; (1 &minus; &alpha;<sub>eff</sub>)<sup><var>m</var></sup> = <strong>${(sim.fwerActive * 100).toFixed(2)}%</strong></p><p class="math-line">Raw (${sim.m} tests at &alpha; = 0.05): ${(sim.fwerRaw * 100).toFixed(1)}% &nbsp;|&nbsp; Bonferroni &alpha;/<var>m</var> = ${(sim.alpha / sim.m).toFixed(4)}</p>`,
    };
  }

  function renderABPower(w, h) {
    const res = S.analyzeABPower(state.abpower);
    if (res.power < 0.40) state.abpower.seenUnder = true;
    if (res.power >= 0.80 && state.abpower.relLift <= 0.205) state.abpower.seenPow80 = true;

    const narrow = w < 460;
    const padL = narrow ? 34 : 56, padR = narrow ? 12 : 24, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxN = Math.max(12000, res.requiredN80 * 1.45, state.abpower.nPerArm * 1.15);
    const mapX = (n) => padL + (n / maxN) * pw;
    const mapY = (p) => padT + (1 - p) * ph;

    // 80% Power Target Line
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = "#0E6B4E";
    ctx.beginPath(); ctx.moveTo(padL, mapY(0.80)); ctx.lineTo(padL + pw, mapY(0.80)); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#0E6B4E"; ctx.font = narrow ? "700 9.5px Georgia, 'Palatino Linotype', serif" : "700 11px Georgia, 'Palatino Linotype', serif";
    const tgtText = narrow
      ? `80% Target: n* = ${res.requiredN80.toLocaleString()}/arm`
      : `80% Industry Power Target (Need n* = ${res.requiredN80.toLocaleString()} / arm)`;
    ctx.fillText(tgtText, padL + 6, mapY(0.80) - 7, pw - 10);

    // Power curve vs sample size n
    ctx.strokeStyle = "#1B4696"; ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let k = 0; k <= 80; k++) {
      const n = Math.max(50, (k / 80) * maxN);
      const pwVal = S.analyzeABPower({ ...state.abpower, nPerArm: n }).power;
      const x = mapX(n), y = mapY(pwVal);
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Current n dot
    ctx.fillStyle = res.power >= 0.80 ? "#0E6B4E" : "#A81D32";
    ctx.beginPath(); ctx.arc(mapX(state.abpower.nPerArm), mapY(res.power), 7, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = "#8B6214";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
    ctx.fillStyle = "#9A6700";
    ctx.fillText(narrow ? `POWER (1−β) vs SAMPLE SIZE n` : `STATISTICAL POWER (1 − β) vs SAMPLE SIZE PER ARM`, padL, 18, w - padL - 8);
    ctx.fillStyle = "#321C3D";
    const botText = narrow
      ? `n: 0→${Math.round(maxN).toLocaleString()} (${(res.p0 * 100).toFixed(0)}%→${(res.p1 * 100).toFixed(1)}%)`
      : `Sample Size n per arm: 0 → ${Math.round(maxN).toLocaleString()}  (Control ${(res.p0 * 100).toFixed(1)}% → Variant ${(res.p1 * 100).toFixed(2)}%)`;
    ctx.fillText(botText, padL, h - 14, w - padL - 8);

    const questOk = state.abpower.seenUnder && state.abpower.seenPow80;
    setTelemetry([
      { label: "Power (1 − β)", val: `${(res.power * 100).toFixed(1)}%` },
      { label: "Miss Risk (β)", val: `${(res.beta * 100).toFixed(1)}%` },
      { label: "Need for 80%", val: `${res.requiredN80.toLocaleString()}/arm` },
      { label: "p₀ → p₁ Lift", val: `${(res.p0 * 100).toFixed(1)}% → ${(res.p1 * 100).toFixed(2)}%` },
    ]);

    return {
      questOk,
      questProgress: `Underpowered (<40%): ${state.abpower.seenUnder ? "✓" : "0/1"} · Powered (≥80%, lift≤20%): ${state.abpower.seenPow80 ? "✓" : "0/1"}`,
      formulaHtml: `<p class="math-line">Power = 1 &minus; &beta; = <strong>${(res.power * 100).toFixed(1)}%</strong> &nbsp;|&nbsp; Miss risk &beta; = ${(res.beta * 100).toFixed(1)}%</p><p class="math-line">Required <var>n</var><sup>*</sup> (80% power, &alpha; = 0.05) = <strong>${res.requiredN80.toLocaleString()}</strong> users per arm</p>`,
    };
  }

  function renderSimpson(w, h) {
    const res = S.analyzeSimpson(state.simpson);
    const isBalanced = Math.abs(state.simpson.shareA_easy - state.simpson.shareB_easy) < 0.005;
    if (res.paradoxActive) state.simpson.seenParadox = true;
    if (!res.paradoxActive && Math.abs(state.simpson.shareA_easy - 0.5) < 0.06 && Math.abs(state.simpson.shareB_easy - 0.5) < 0.06) {
      state.simpson.seenBalanced = true;
    }

    const narrow = w < 460;
    const pooledLabel = res.paradoxActive
      ? (narrow ? "POOLED (FLIP!)" : "POOLED TOTAL (PARADOX FLIP!)")
      : isBalanced
      ? (narrow ? "POOLED (UNBIASED)" : "POOLED TOTAL (UNBIASED)")
      : (narrow ? "POOLED (CONFOUNDED)" : "POOLED (NO FLIP, CONFOUNDED)");

    const groups = [
      { lbl: narrow ? "MILD / EASY" : "Subgroup 1: MILD / EASY", a: res.rateA_easy, b: res.rateB_easy, sub: `A:${res.nA_easy} B:${res.nB_easy}` },
      { lbl: narrow ? "SEVERE / HARD" : "Subgroup 2: SEVERE / HARD", a: res.rateA_hard, b: res.rateB_hard, sub: `A:${res.nA_hard} B:${res.nB_hard}` },
      { lbl: pooledLabel, a: res.aggA, b: res.aggB, sub: "A:200 B:200", pooled: true },
    ];

    const padX = narrow ? 8 : 40, colW = (w - padX * 2) / 3;
    const baseY = h - (narrow ? 64 : 76), maxH = h - (narrow ? 140 : 155);

    groups.forEach((g, idx) => {
      const gx = padX + idx * colW;
      const bw = Math.min(54, colW * (narrow ? 0.30 : 0.28));
      const xA = gx + colW * (narrow ? 0.14 : 0.22);
      const xB = gx + colW * (narrow ? 0.54 : 0.54);
      const hA = g.a * maxH, hB = g.b * maxH;

      if (g.pooled) {
        const strokeC = res.paradoxActive ? "#A81D32" : isBalanced ? "#0E6B4E" : "#9A6700";
        const fillC = res.paradoxActive ? "rgba(168, 29, 50, 0.11)" : isBalanced ? "rgba(14, 107, 78, 0.12)" : "rgba(182, 128, 22, 0.12)";
        ctx.fillStyle = fillC;
        ctx.strokeStyle = strokeC;
        ctx.lineWidth = 2;
        ctx.fillRect(gx + 3, 24, colW - 6, h - 42);
        ctx.strokeRect(gx + 3, 24, colW - 6, h - 42);
      }

      ctx.fillStyle = "#1B4696"; ctx.fillRect(xA, baseY - hA, bw, hA);
      ctx.fillStyle = "#0E6B4E"; ctx.fillRect(xB, baseY - hB, bw, hB);

      ctx.textAlign = "center";
      ctx.font = narrow ? "700 9.5px Georgia, 'Palatino Linotype', serif" : "700 12px Georgia, 'Palatino Linotype', serif";
      const lblA = narrow ? `A ${(g.a * 100).toFixed(0)}%` : `A ${(g.a * 100).toFixed(1)}%`;
      const lblB = narrow ? `B ${(g.b * 100).toFixed(0)}%` : `B ${(g.b * 100).toFixed(1)}%`;
      const yA = baseY - hA - 7;
      let yB = baseY - hB - 7;
      if (narrow && Math.abs(yA - yB) < 12) yB = yA - 12;
      ctx.fillStyle = "#1B4696"; ctx.fillText(lblA, xA + bw / 2, yA, colW * 0.46);
      ctx.fillStyle = "#0E6B4E"; ctx.fillText(lblB, xB + bw / 2, yB, colW * 0.46);

      ctx.fillStyle = g.pooled ? (res.paradoxActive ? "#A81D32" : isBalanced ? "#0E6B4E" : "#9A6700") : "#9A6700";
      ctx.font = narrow ? "700 9px 'Segoe UI', 'Trebuchet MS', sans-serif" : "700 11px 'Segoe UI', 'Trebuchet MS', sans-serif";
      ctx.fillText(g.lbl, gx + colW / 2, baseY + 20, colW - 8);
      ctx.fillStyle = "#321C3D";
      ctx.font = narrow ? "500 8.5px Georgia, 'Palatino Linotype', serif" : "500 10px Georgia, 'Palatino Linotype', serif";
      ctx.fillText(g.sub, gx + colW / 2, baseY + 34, colW - 8);
    });
    ctx.textAlign = "left";

    const mildGap = ((res.rateB_easy - res.rateA_easy) * 100).toFixed(1);
    const hardGap = ((res.rateB_hard - res.rateA_hard) * 100).toFixed(1);
    const poolGapVal = (res.aggB - res.aggA) * 100;
    const poolGap = (poolGapVal >= 0 ? "+" : "") + poolGapVal.toFixed(1);
    const statusText = res.paradoxActive
      ? "ACTIVE REVERSAL!"
      : isBalanced
      ? "UNBIASED / RESOLVED ✓"
      : "NO FLIP, CONFOUNDED";
    const formulaTag = res.paradoxActive
      ? "CONFOUNDING REVERSAL!"
      : isBalanced
      ? "Unbiased (equal mix)"
      : "No reversal, still confounded (unequal mix)";

    const questOk = state.simpson.seenParadox && state.simpson.seenBalanced;
    setTelemetry([
      { label: "Subgroup Gaps", val: `B +${mildGap} / +${hardGap} pts` },
      { label: "Pooled A vs B", val: `${(res.aggA * 100).toFixed(1)}% vs ${(res.aggB * 100).toFixed(1)}% (${poolGap})` },
      { label: "Paradox Status", val: statusText },
      { label: "Easy Mix (A/B)", val: `${Math.round(state.simpson.shareA_easy * 100)}% / ${Math.round(state.simpson.shareB_easy * 100)}%` },
    ]);

    return {
      questOk,
      questProgress: `Paradox Triggered: ${state.simpson.seenParadox ? "✓" : "0/1"} · Balanced 50/50 Resolved: ${state.simpson.seenBalanced ? "✓" : "0/1"}`,
      formulaHtml: `<p class="math-line">Within subgroups: Mild <var>B</var> leads by +${mildGap} pts &nbsp;|&nbsp; Severe <var>B</var> leads by +${hardGap} pts</p><p class="math-line">Pooled: <var>A</var> = ${(res.aggA * 100).toFixed(1)}% vs <var>B</var> = ${(res.aggB * 100).toFixed(1)}% (gap ${poolGap} pts &middot; ${formulaTag})</p>`,
    };
  }

  function renderBootstrap(w, h) {
    const res = S.runBootstrap(state.bootstrap);
    if (state.bootstrap.datasetId === "salaries" && state.bootstrap.stat === "mean") state.bootstrap.seenMean = true;
    if (state.bootstrap.datasetId === "salaries" && state.bootstrap.stat === "median") state.bootstrap.seenMedian = true;

    const narrow = w < 460;
    const padL = narrow ? 28 : 52, padR = narrow ? 12 : 24, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const minV = Math.min(...res.boots), maxV = Math.max(...res.boots);
    const span = Math.max(1e-6, maxV - minV);
    const bins = 28;
    const counts = new Array(bins).fill(0);
    res.boots.forEach((v) => {
      const bi = Math.min(bins - 1, Math.floor(((v - minV) / span) * bins));
      counts[bi]++;
    });
    const maxC = Math.max(1, ...counts);

    const mapX = (v) => padL + ((v - minV) / span) * pw;

    // 95% CI shaded band
    ctx.fillStyle = "rgba(14, 107, 78, 0.15)";
    ctx.fillRect(mapX(res.ciLow), padT, mapX(res.ciHigh) - mapX(res.ciLow), ph);

    counts.forEach((cnt, idx) => {
      const bx = padL + (idx / bins) * pw;
      const bw = pw / bins - 2;
      const bh = (cnt / maxC) * (ph - 12);
      const midVal = minV + ((idx + 0.5) / bins) * span;
      const inCI = midVal >= res.ciLow && midVal <= res.ciHigh;
      ctx.fillStyle = inCI ? "#1B4696" : "#5D218B";
      ctx.fillRect(bx + 1, padT + ph - bh, Math.max(2, bw), bh);
    });

    // Observed marker
    ctx.strokeStyle = "#9A6700"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(mapX(res.observed), padT); ctx.lineTo(mapX(res.observed), padT + ph); ctx.stroke();

    ctx.strokeStyle = "#8B6214";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();
    ctx.fillStyle = "#9A6700"; ctx.font = narrow ? "700 9.5px Georgia, 'Palatino Linotype', serif" : "700 11px Georgia, 'Palatino Linotype', serif";
    ctx.fillText(
      narrow ? `BOOTSTRAP (${res.B} · ${res.stat.toUpperCase()})` : `BOOTSTRAP SAMPLING DISTRIBUTION (${res.B} RESAMPLES · ${res.stat.toUpperCase()})`,
      padL, 18, w - padL - 8
    );
    ctx.fillStyle = "#0E6B4E";
    ctx.fillText(
      narrow ? `95% CI: [${res.ciLow.toFixed(1)}, ${res.ciHigh.toFixed(1)}] (W=${res.ciWidth.toFixed(1)})` : `95% Percentile CI: [${res.ciLow.toFixed(1)}, ${res.ciHigh.toFixed(1)}]  (Width = ${res.ciWidth.toFixed(1)})`,
      padL, h - 14, w - padL - 8
    );

    const questOk = state.bootstrap.seenMean && state.bootstrap.seenMedian;
    setTelemetry([
      { label: `Observed ${res.stat}`, val: res.observed.toFixed(1) },
      { label: "95% Boot CI", val: `[${res.ciLow.toFixed(1)}, ${res.ciHigh.toFixed(1)}]` },
      { label: "CI Width", val: res.ciWidth.toFixed(1) },
      { label: "Bootstrap SE", val: res.bootSE.toFixed(2) },
    ]);

    return {
      questOk,
      questProgress: `Skewed Mean Inspected: ${state.bootstrap.seenMean ? "✓" : "0/1"} · Robust Median Inspected: ${state.bootstrap.seenMedian ? "✓" : "0/1"}`,
      formulaHtml: `<p class="math-line">Sample Mean = <strong>${res.obsMean.toFixed(1)}</strong> &nbsp;vs&nbsp; Sample Median = <strong>${res.obsMedian.toFixed(1)}</strong></p><p class="math-line">${res.stat === "mean" ? "Mean" : "Median"} 95% Percentile CI = [${res.ciLow.toFixed(1)}, ${res.ciHigh.toFixed(1)}] &nbsp;(SE = ${res.bootSE.toFixed(2)})</p>`,
    };
  }

  function renderConfound(w, h) {
    const sim = S.simulateConfounder(state.confound);
    const narrow = w < 460;
    const padL = narrow ? 28 : 52, padR = narrow ? 12 : 26, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const xs = sim.points.map((p) => p.x), ys = sim.points.map((p) => p.y);
    const xMin = Math.min(...xs) - 0.5, xMax = Math.max(...xs) + 0.5;
    const yMin = Math.min(...ys) - 0.5, yMax = Math.max(...ys) + 0.5;
    const mapX = (x) => padL + ((x - xMin) / Math.max(1e-6, xMax - xMin)) * pw;
    const mapY = (y) => padT + (1 - (y - yMin) / Math.max(1e-6, yMax - yMin)) * ph;

    ctx.strokeStyle = "#8B6214";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    // Color points by hidden confounder Z (Cold Cobalt -> Warm Gold -> Hot Magenta!)
    sim.points.forEach((pt) => {
      const col = pt.z > 0.7 ? "#A81D32" : pt.z < -0.7 ? "#1B4696" : "#9A6700";
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(mapX(pt.x), mapY(pt.y), 4.5, 0, Math.PI * 2); ctx.fill();
    });

    ctx.font = narrow ? "700 9.5px Georgia, 'Palatino Linotype', serif" : "700 11px Georgia, 'Palatino Linotype', serif";
    if (narrow) {
      ctx.fillStyle = "#A81D32"; ctx.fillText("● Hot Z", padL, 18, pw * 0.34);
      ctx.fillStyle = "#9A6700"; ctx.fillText("● Mid Z", padL + pw * 0.34, 18, pw * 0.32);
      ctx.fillStyle = "#1B4696"; ctx.fillText("● Cool Z", padL + pw * 0.66, 18, pw * 0.34);
    } else {
      ctx.fillStyle = "#A81D32"; ctx.fillText("● Hot Z (>+0.7)", padL, 18);
      ctx.fillStyle = "#9A6700"; ctx.fillText("● Mid Z", padL + 130, 18);
      ctx.fillStyle = "#1B4696"; ctx.fillText("● Cool Z (<−0.7)", padL + 210, 18);
    }
    ctx.fillStyle = "#321C3D";
    ctx.fillText(
      narrow ? `X vs Y · Colored by Confounder Z (Heat)` : `X (Ice Cream) vs Y (Drownings) · Colored by Hidden Confounder Z (Heat)`,
      padL, h - 14, w - padL - 8
    );

    const questOk = Math.abs(state.confound.directCausal) < 0.05 && Math.abs(sim.rXY) >= 0.75 && Math.abs(sim.rPartial) <= 0.18;
    setTelemetry([
      { label: "Raw Pearson r", val: sim.rXY.toFixed(3) },
      { label: "Partial r·Z", val: sim.rPartial.toFixed(3) },
      { label: "True X → Y", val: state.confound.directCausal.toFixed(1) },
      { label: "Verdict", val: sim.spuriousIllusion ? "Spurious" : Math.abs(sim.rPartial) > 0.35 ? "Causal link" : "Weak" },
    ]);

    return {
      questOk,
      questProgress: `Direct X→Y=${state.confound.directCausal.toFixed(1)} (need 0.0) · Raw r=${sim.rXY.toFixed(2)} (≥0.75) · Partial r·Z=${sim.rPartial.toFixed(2)} (≤0.18)`,
      formulaHtml: `<p class="math-line"><var>r</var><sub><var>XY</var></sub> = ${sim.rXY.toFixed(3)}, &nbsp; <var>r</var><sub><var>XZ</var></sub> = ${sim.rXZ.toFixed(3)}, &nbsp; <var>r</var><sub><var>YZ</var></sub> = ${sim.rYZ.toFixed(3)}</p><p class="math-line"><var>r</var><sub><var>XY</var>&middot;<var>Z</var></sub> = <span class="math-frac"><span class="num"><var>r</var><sub><var>XY</var></sub> &minus; <var>r</var><sub><var>XZ</var></sub>&middot;<var>r</var><sub><var>YZ</var></sub></span><span class="den\">&radic;((1 &minus; <var>r</var><sub><var>XZ</var></sub><sup>2</sup>)(1 &minus; <var>r</var><sub><var>YZ</var></sub><sup>2</sup>))</span></span> = <strong>${sim.rPartial.toFixed(3)}</strong></p>`,
    };
  }

  function renderBayes(w, h) {
    const res = S.updateBetaPosterior(state.bayes);
    const narrow = w < 460;
    const padL = narrow ? 28 : 52, padR = narrow ? 12 : 24, padT = narrow ? 46 : 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxY = Math.max(2.0, ...res.priorCurve.map((p) => p.y), ...res.postCurve.map((p) => p.y)) * 1.12;
    const mapX = (x) => padL + x * pw;
    const mapY = (y) => padT + (1 - y / maxY) * ph;

    // 95% Credible Interval fill under posterior
    ctx.fillStyle = "rgba(14, 107, 78, 0.18)";
    ctx.beginPath();
    ctx.moveTo(mapX(res.criLow), padT + ph);
    res.postCurve.forEach((pt) => {
      if (pt.x >= res.criLow && pt.x <= res.criHigh) ctx.lineTo(mapX(pt.x), mapY(pt.y));
    });
    ctx.lineTo(mapX(res.criHigh), padT + ph);
    ctx.closePath();
    ctx.fill();

    // Prior curve (dashed magenta)
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = "#A81D32"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    res.priorCurve.forEach((pt, i) => { const x = mapX(pt.x), y = mapY(pt.y); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke(); ctx.restore();

    // Posterior curve (solid emerald)
    ctx.strokeStyle = "#0E6B4E"; ctx.lineWidth = 3.2;
    ctx.beginPath();
    res.postCurve.forEach((pt, i) => { const x = mapX(pt.x), y = mapY(pt.y); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke();

    // True rate vertical line
    ctx.strokeStyle = "#9A6700"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mapX(state.bayes.trueRate), padT); ctx.lineTo(mapX(state.bayes.trueRate), padT + ph); ctx.stroke();

    ctx.strokeStyle = "#8B6214";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    ctx.font = narrow ? "700 9.5px Georgia, 'Palatino Linotype', serif" : "700 11px Georgia, 'Palatino Linotype', serif";
    if (narrow) {
      ctx.fillStyle = "#A81D32"; ctx.fillText(`-- Prior Beta(${res.alpha0},${res.beta0})`, padL, 15, pw * 0.54);
      ctx.fillStyle = "#9A6700"; ctx.fillText(`| True ${(state.bayes.trueRate * 100).toFixed(0)}%`, padL + pw * 0.58, 15, pw * 0.42);
      ctx.fillStyle = "#0E6B4E"; ctx.fillText(`━ Posterior Beta(${res.alphaPost},${res.betaPost})`, padL, 31, pw);
    } else {
      ctx.fillStyle = "#A81D32"; ctx.fillText(`--- Prior Beta(${res.alpha0},${res.beta0})`, padL, 18);
      ctx.fillStyle = "#0E6B4E"; ctx.fillText(`━━ Posterior Beta(${res.alphaPost},${res.betaPost})`, padL + 175, 18);
      ctx.fillStyle = "#9A6700"; ctx.fillText(`| True ${(state.bayes.trueRate * 100).toFixed(0)}%`, padL + 385, 18);
    }
    ctx.fillStyle = "#321C3D";
    ctx.fillText(
      narrow ? `θ ∈ (0,1) | 95% CrI: [${res.criLow.toFixed(2)}, ${res.criHigh.toFixed(2)}]` : `Parameter θ ∈ (0, 1)  |  95% Credible Interval: [${res.criLow.toFixed(2)}, ${res.criHigh.toFixed(2)}]`,
      padL, h - 14, w - padL - 8
    );

    const questOk =
      state.bayes.alpha0 >= 14 &&
      state.bayes.beta0 <= 4 &&
      state.bayes.trueRate <= 0.35 &&
      state.bayes.trials >= 100 &&
      res.postMean < 0.45 &&
      res.criWidth < 0.18;

    setTelemetry([
      { label: "Prior Mean", val: `${(res.priorMean * 100).toFixed(1)}%` },
      { label: "Posterior Mean", val: `${(res.postMean * 100).toFixed(1)}%` },
      { label: "95% Credible Int.", val: `[${res.criLow.toFixed(2)}, ${res.criHigh.toFixed(2)}]` },
      { label: "Evidence (k/n)", val: `${res.successes} / ${res.trials}` },
    ]);

    return {
      questOk,
      questProgress: `Prior ${(res.priorMean * 100).toFixed(0)}% (≥78%) → Posterior ${(res.postMean * 100).toFixed(1)}% (<45%) · n=${res.trials} (≥100) · CrI width=${res.criWidth.toFixed(2)}`,
      formulaHtml: `<p class="math-line">Beta(${res.alpha0}, ${res.beta0}) + (${res.successes} wins, ${res.trials - res.successes} losses) &rarr; <strong>Beta(${res.alphaPost}, ${res.betaPost})</strong></p><p class="math-line">Posterior mean = <strong>${(res.postMean * 100).toFixed(1)}%</strong> &nbsp;|&nbsp; SD = ${res.postSD.toFixed(3)}</p>`,
    };
  }

  function render() {
    const { w, h } = resizeCanvas();
    drawGridBg(w, h);
    const lab = state.activeLab;
    const meta = LAB_META[lab];

    elCode.textContent = meta.code;
    elTitle.textContent = meta.title;
    elHint.textContent = meta.hint;
    elQuestTitle.textContent = meta.questTitle;
    elQuestDesc.textContent = meta.questDesc;

    let out;
    if (lab === "phack") out = renderPHack(w, h);
    else if (lab === "abpower") out = renderABPower(w, h);
    else if (lab === "simpson") out = renderSimpson(w, h);
    else if (lab === "bootstrap") out = renderBootstrap(w, h);
    else if (lab === "confound") out = renderConfound(w, h);
    else out = renderBayes(w, h);

    if (out.questOk) recordStatsCleared(lab);
    const isDone = Boolean(state.cleared[lab]);
    elQuestBox.classList.toggle("is-cleared", isDone);
    elQuestStatus.textContent = isDone ? `✓ CLEARED · ${out.questProgress}` : out.questProgress;

    if (state.explainTab === "plain") elExplainBody.textContent = meta.plain;
    else if (state.explainTab === "math") elExplainBody.textContent = "Live statistical equations updating instantaneously with your parameters:";
    else elExplainBody.textContent = meta.world;
    elFormula.innerHTML = out.formulaHtml;
  }

  document.querySelectorAll(".st-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lab");
      if (!LAB_META[id]) return;
      state.activeLab = id;
      document.querySelectorAll(".st-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      buildControls(id);
      render();
    });
  });

  document.querySelectorAll("[data-explain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.explainTab = btn.getAttribute("data-explain");
      document.querySelectorAll("[data-explain]").forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  const swList = document.getElementById("st-sw-list");
  const swDetail = document.getElementById("st-sw-detail");
  if (swList && swDetail) {
    let activeSw = SWITCHBOARD[0].id;
    function renderSw() {
      swList.innerHTML = "";
      SWITCHBOARD.forEach((app) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "st-sw-btn" + (app.id === activeSw ? " is-active" : "");
        b.innerHTML = `<span>${app.title}</span><span>→</span>`;
        b.addEventListener("click", () => { activeSw = app.id; renderSw(); });
        swList.appendChild(b);
      });
      const cur = SWITCHBOARD.find((a) => a.id === activeSw) || SWITCHBOARD[0];
      swDetail.innerHTML = `<div class="st-sw-tag">${cur.tag}</div><h3>${cur.title}</h3><p>${cur.summary}</p><div class="st-sw-eq">${cur.eqHtml}</div>`;
    }
    renderSw();
  }

  window.addEventListener("resize", render);
  refreshProgressUI();
  buildControls(state.activeLab);
  render();
})();
