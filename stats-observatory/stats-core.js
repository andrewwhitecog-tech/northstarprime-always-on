/**
 * PRISM Data Science, Statistics & Experimental Design Observatory — Pure Computational Kernel
 * Zero DOM dependencies: shared identically between browser canvas labs and Node.js unit tests.
 *
 * 6 Rigorous AP Statistics / College Data Science & Causal Inference Engines:
 *   STAT 01: p-Hacking & Multiple Comparisons Trap (Exact FWER & Bonferroni Correction)
 *   STAT 02: A/B Testing, Statistical Power (1 - β) & Sample Size Calculator
 *   STAT 03: Simpson's Paradox Visual Explorer (Subgroup Dominance vs Pooled Reversal)
 *   STAT 04: Nonparametric Bootstrap Confidence Intervals (Mean vs Robust Median)
 *   STAT 05: Correlation vs Causation — Hidden Confounder & Exact Partial Correlation r_{XY·Z}
 *   STAT 06: Sequential Bayesian Updating (Exact Beta-Binomial Conjugate Posterior & 95% CrI)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PrismStatsCore = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function mulberry32(a) {
    let t = a >>> 0;
    return function () {
      t = (t + 0x6d2b79f5) >>> 0;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randNormal(rng) {
    const u1 = Math.max(1e-12, rng());
    const u2 = rng();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }

  // High-precision erf (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y =
      1 -
      (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) *
        Math.exp(-ax * ax);
    return sign * y;
  }

  function normalCDF(z) {
    return 0.5 * (1 + erf(z / Math.SQRT2));
  }

  // Acklam-style rational approx for inverse normal CDF (accurate < 1e-6 across p in [1e-6, 1-1e-6])
  function normalInvCDF(p) {
    const pc = Math.max(1e-7, Math.min(1 - 1e-7, p));
    if (pc === 0.5) return 0;
    // Binary search on normalCDF for rock-solid exactness (< 1e-7)
    let lo = -6.0, hi = 6.0;
    for (let i = 0; i < 42; i++) {
      const mid = 0.5 * (lo + hi);
      if (normalCDF(mid) < pc) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  // =========================================================================
  // STAT 01: p-HACKING & MULTIPLE COMPARISONS TRAP
  // =========================================================================
  function simulatePHacking(opts) {
    const o = opts || {};
    const m = Math.max(1, Math.min(60, Math.round(Number.isFinite(o.numTests) ? o.numTests : 20)));
    const alpha = Math.max(0.005, Math.min(0.20, Number.isFinite(o.alpha) ? o.alpha : 0.05));
    const bonferroni = Boolean(o.bonferroni);
    const seed = Number.isFinite(o.seed) ? o.seed : 20261220;

    const effAlpha = bonferroni ? alpha / m : alpha;
    // Exact theoretical Family-Wise Error Rate under complete global null (independent tests)
    const fwerRaw = 1 - Math.pow(1 - alpha, m);
    const fwerActive = 1 - Math.pow(1 - effAlpha, m);

    const rng = mulberry32(seed + m * 31);
    const tests = [];
    let falsePositives = 0;
    let minP = 1.0;

    for (let i = 1; i <= m; i++) {
      // Under TRUE NULL H0, Z ~ N(0, 1) => exact two-tailed p = 2 * (1 - Phi(|Z|)) ~ Uniform(0, 1)
      const z = randNormal(rng);
      const pVal = Math.max(1e-6, Math.min(1.0, 2 * (1 - normalCDF(Math.abs(z)))));
      const sig = pVal < effAlpha;
      if (sig) falsePositives++;
      if (pVal < minP) minP = pVal;
      tests.push({ id: i, z, pVal, significant: sig });
    }

    return {
      m,
      alpha,
      bonferroni,
      effAlpha,
      fwerRaw,
      fwerActive,
      falsePositives,
      minP,
      tests,
    };
  }

  // =========================================================================
  // STAT 02: A/B TESTING, STATISTICAL POWER & SAMPLE SIZE
  // =========================================================================
  function analyzeABPower(opts) {
    const o = opts || {};
    const p0 = Math.max(0.01, Math.min(0.90, Number.isFinite(o.p0) ? o.p0 : 0.10));
    const relLift = Math.max(0.02, Math.min(0.80, Number.isFinite(o.relLift) ? o.relLift : 0.15));
    const nPerArm = Math.max(50, Math.min(5000000, Math.round(Number.isFinite(o.nPerArm) ? o.nPerArm : 1500)));
    const alpha = Math.max(0.005, Math.min(0.20, Number.isFinite(o.alpha) ? o.alpha : 0.05));

    const p1 = Math.min(0.99, p0 * (1 + relLift));
    const diff = p1 - p0;
    const pBar = 0.5 * (p0 + p1);
    const zCrit = normalInvCDF(1 - alpha / 2);

    const seNull = Math.sqrt((2 * pBar * (1 - pBar)) / nPerArm);
    const seAlt = Math.sqrt((p0 * (1 - p0) + p1 * (1 - p1)) / nPerArm);

    // Two-sided normal power: P(Z > (zCrit*seNull - diff)/seAlt) + P(Z < (-zCrit*seNull - diff)/seAlt)
    const powerUpper = 1 - normalCDF((zCrit * seNull - diff) / Math.max(1e-12, seAlt));
    const powerLower = normalCDF((-zCrit * seNull - diff) / Math.max(1e-12, seAlt));
    const power = Math.max(0, Math.min(1, powerUpper + powerLower));
    const beta = 1 - power;

    // Exact textbook required sample size per arm for 80% power
    const zBeta80 = normalInvCDF(0.80);
    const num = zCrit * Math.sqrt(2 * pBar * (1 - pBar)) + zBeta80 * Math.sqrt(p0 * (1 - p0) + p1 * (1 - p1));
    const requiredN80 = Math.ceil((num * num) / Math.max(1e-12, diff * diff));

    return {
      p0, p1, relLift, diff, nPerArm, alpha, zCrit,
      seNull, seAlt, power, beta, requiredN80,
    };
  }

  // =========================================================================
  // STAT 03: SIMPSON'S PARADOX VISUAL EXPLORER
  // =========================================================================
  function analyzeSimpson(opts) {
    const o = opts || {};
    // Subgroup 1 ("Mild / Easy"): Treatment B beats A (e.g. 92% vs 86%)
    // Subgroup 2 ("Severe / Hard"): Treatment B STILL beats A (e.g. 72% vs 62%)
    // Confounding allocation share wA_easy = fraction of A given to Easy cases, wB_easy = fraction of B given to Easy cases
    const rA_easy = Number.isFinite(o.rA_easy) ? o.rA_easy : 0.86;
    const rB_easy = Number.isFinite(o.rB_easy) ? o.rB_easy : 0.92;
    const rA_hard = Number.isFinite(o.rA_hard) ? o.rA_hard : 0.62;
    const rB_hard = Number.isFinite(o.rB_hard) ? o.rB_hard : 0.72;

    const totalA = 200;
    const totalB = 200;
    const shareA_easy = Math.max(0.05, Math.min(0.95, Number.isFinite(o.shareA_easy) ? o.shareA_easy : 0.80));
    const shareB_easy = Math.max(0.05, Math.min(0.95, Number.isFinite(o.shareB_easy) ? o.shareB_easy : 0.20));

    const nA_easy = Math.round(totalA * shareA_easy);
    const nA_hard = totalA - nA_easy;
    const nB_easy = Math.round(totalB * shareB_easy);
    const nB_hard = totalB - nB_easy;

    const succA_easy = Math.round(nA_easy * rA_easy);
    const succA_hard = Math.round(nA_hard * rA_hard);
    const succB_easy = Math.round(nB_easy * rB_easy);
    const succB_hard = Math.round(nB_hard * rB_hard);

    const rateA_easy = succA_easy / nA_easy;
    const rateA_hard = succA_hard / nA_hard;
    const rateB_easy = succB_easy / nB_easy;
    const rateB_hard = succB_hard / nB_hard;

    const aggA = (succA_easy + succA_hard) / totalA;
    const aggB = (succB_easy + succB_hard) / totalB;

    const bWinsBothSubgroups = rateB_easy > rateA_easy && rateB_hard > rateA_hard;
    const aWinsAggregate = aggA > aggB;
    const paradoxActive = bWinsBothSubgroups && aWinsAggregate;

    return {
      nA_easy, nA_hard, nB_easy, nB_hard,
      rateA_easy, rateA_hard, rateB_easy, rateB_hard,
      aggA, aggB,
      bWinsBothSubgroups,
      aWinsAggregate,
      paradoxActive,
    };
  }

  // =========================================================================
  // STAT 04: NONPARAMETRIC BOOTSTRAP CONFIDENCE INTERVALS
  // =========================================================================
  const BOOTSTRAP_DATASETS = {
    salaries: {
      name: "Startup Salaries ($k) — Right-Skewed Outlier",
      values: [48, 52, 54, 55, 58, 60, 61, 63, 64, 66, 68, 70, 72, 75, 78, 82, 88, 95, 110, 420],
    },
    exam_scores: {
      name: "AP Exam Scores — Symmetric Bell",
      values: [68, 72, 74, 76, 77, 79, 80, 81, 82, 83, 83, 84, 85, 86, 87, 88, 89, 91, 93, 96],
    },
  };

  function arrayMean(arr) {
    return arr.reduce((s, v) => s + v, 0) / Math.max(1, arr.length);
  }

  function arrayMedian(arr) {
    const s = arr.slice().sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 === 1 ? s[mid] : 0.5 * (s[mid - 1] + s[mid]);
  }

  function runBootstrap(opts) {
    const o = opts || {};
    const datasetId = o.datasetId && BOOTSTRAP_DATASETS[o.datasetId] ? o.datasetId : "salaries";
    const values = Array.isArray(o.values) ? o.values.slice() : BOOTSTRAP_DATASETS[datasetId].values.slice();
    const stat = o.stat === "median" ? "median" : "mean";
    const B = Math.max(100, Math.min(2000, Math.round(Number.isFinite(o.B) ? o.B : 600)));
    const seed = Number.isFinite(o.seed) ? o.seed : 20261220;

    const observed = stat === "median" ? arrayMedian(values) : arrayMean(values);
    const obsMean = arrayMean(values);
    const obsMedian = arrayMedian(values);

    const rng = mulberry32(seed + B);
    const n = values.length;
    const boots = [];
    for (let b = 0; b < B; b++) {
      const sample = new Array(n);
      for (let i = 0; i < n; i++) {
        sample[i] = values[Math.floor(rng() * n)];
      }
      boots.push(stat === "median" ? arrayMedian(sample) : arrayMean(sample));
    }
    boots.sort((a, b) => a - b);

    const ciLow = boots[Math.floor(0.025 * B)];
    const ciHigh = boots[Math.min(B - 1, Math.floor(0.975 * B))];
    const bootMean = arrayMean(boots);
    const bootSE = Math.sqrt(boots.reduce((s, v) => s + (v - bootMean) * (v - bootMean), 0) / Math.max(1, B - 1));

    return {
      datasetId,
      stat,
      B,
      values,
      observed,
      obsMean,
      obsMedian,
      ciLow,
      ciHigh,
      ciWidth: ciHigh - ciLow,
      bootSE,
      boots,
    };
  }

  // =========================================================================
  // STAT 05: CORRELATION VS CAUSATION — CONFOUNDER & PARTIAL CORRELATION
  // =========================================================================
  function pearsonR(xs, ys) {
    const n = xs.length;
    const mx = arrayMean(xs), my = arrayMean(ys);
    let num = 0, dx2 = 0, dy2 = 0;
    for (let i = 0; i < n; i++) {
      const dx = xs[i] - mx, dy = ys[i] - my;
      num += dx * dy;
      dx2 += dx * dx;
      dy2 += dy * dy;
    }
    return num / Math.max(1e-12, Math.sqrt(dx2 * dy2));
  }

  function simulateConfounder(opts) {
    const o = opts || {};
    const confStrength = Math.max(0, Math.min(2.5, Number.isFinite(o.confStrength) ? o.confStrength : 1.6));
    const directCausal = Math.max(-1.0, Math.min(1.5, Number.isFinite(o.directCausal) ? o.directCausal : 0.0));
    const n = Math.max(30, Math.min(240, Math.round(Number.isFinite(o.n) ? o.n : 90)));
    const seed = Number.isFinite(o.seed) ? o.seed : 20261220;

    const rng = mulberry32(seed);
    const zs = [], xs = [], ys = [], points = [];
    for (let i = 0; i < n; i++) {
      const z = randNormal(rng); // Hidden Confounder Z (e.g. Summer Heat!)
      const x = confStrength * z + 0.75 * randNormal(rng); // Ice Cream Sales X
      const y = confStrength * z + directCausal * x + 0.75 * randNormal(rng); // Drowning Incidents Y
      zs.push(z); xs.push(x); ys.push(y);
      points.push({ x, y, z });
    }

    const rXY = pearsonR(xs, ys);
    const rXZ = pearsonR(xs, zs);
    const rYZ = pearsonR(ys, zs);
    // Exact 1st-order partial correlation controlling for confounder Z
    const denom = Math.sqrt(Math.max(1e-12, (1 - rXZ * rXZ) * (1 - rYZ * rYZ)));
    const rPartial = (rXY - rXZ * rYZ) / denom;

    return {
      n, confStrength, directCausal,
      points, rXY, rXZ, rYZ, rPartial,
      spuriousIllusion: Math.abs(rXY) >= 0.70 && Math.abs(rPartial) <= 0.18,
    };
  }

  // =========================================================================
  // STAT 06: SEQUENTIAL BAYESIAN UPDATING (BETA-BINOMIAL CONJUGATE)
  // =========================================================================
  function logGamma(z) {
    // Lanczos approximation (accurate ~15 digits)
    const p = [
      676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7,
    ];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    let x = 0.99999999999980993;
    const z1 = z - 1;
    for (let i = 0; i < p.length; i++) x += p[i] / (z1 + i + 1);
    const t = z1 + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z1 + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function betaPDF(x, a, b) {
    if (x <= 0 || x >= 1) return 0;
    const logB = logGamma(a) + logGamma(b) - logGamma(a + b);
    return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - logB);
  }

  // Exact Regularized Incomplete Beta Function I_x(a, b) via Lentz continued fraction (< 1e-10 accuracy)
  function betacf(a, b, x) {
    const MAXIT = 200;
    const EPS = 3e-12;
    const FPMIN = 1e-30;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1;
    let d = 1 - (qab * x) / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= MAXIT; m++) {
      const m2 = 2 * m;
      let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      h *= d * c;
      aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }

  function betaCDF(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) {
      return (bt * betacf(a, b, x)) / a;
    }
    return 1 - (bt * betacf(b, a, 1 - x)) / b;
  }

  function betaInvCDF(p, a, b) {
    const pc = Math.max(1e-12, Math.min(1 - 1e-12, p));
    let lo = 0, hi = 1;
    for (let i = 0; i < 48; i++) {
      const mid = 0.5 * (lo + hi);
      if (betaCDF(mid, a, b) < pc) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function updateBetaPosterior(opts) {
    const o = opts || {};
    const alpha0 = Math.max(0.5, Math.min(50, Number.isFinite(o.alpha0) ? o.alpha0 : 2));
    const beta0 = Math.max(0.5, Math.min(50, Number.isFinite(o.beta0) ? o.beta0 : 2));
    const trials = Math.max(0, Math.min(500, Math.round(Number.isFinite(o.trials) ? o.trials : 20)));
    const trueRate = Math.max(0.05, Math.min(0.95, Number.isFinite(o.trueRate) ? o.trueRate : 0.70));
    const successes = Number.isFinite(o.successes)
      ? Math.max(0, Math.min(trials, Math.round(o.successes)))
      : Math.round(trials * trueRate);

    const alphaPost = alpha0 + successes;
    const betaPost = beta0 + (trials - successes);
    const priorMean = alpha0 / (alpha0 + beta0);
    const postMean = alphaPost / (alphaPost + betaPost);
    const postSD = Math.sqrt((alphaPost * betaPost) / (Math.pow(alphaPost + betaPost, 2) * (alphaPost + betaPost + 1)));

    // Exact equal-tail 95% credible interval via regularized incomplete beta CDF (captures ALL endpoint mass!)
    const criLow = betaInvCDF(0.025, alphaPost, betaPost);
    const criHigh = betaInvCDF(0.975, alphaPost, betaPost);

    const steps = 200;
    const dx = 1 / steps;
    const priorCurve = [];
    const postCurve = [];
    for (let i = 1; i < steps; i++) {
      const x = i * dx;
      priorCurve.push({ x, y: betaPDF(x, alpha0, beta0) });
      postCurve.push({ x, y: betaPDF(x, alphaPost, betaPost) });
    }

    return {
      alpha0, beta0, trials, successes,
      alphaPost, betaPost,
      priorMean, postMean, postSD,
      criLow, criHigh,
      criWidth: criHigh - criLow,
      priorCurve, postCurve,
    };
  }

  return {
    BOOTSTRAP_DATASETS,
    erf,
    normalCDF,
    normalInvCDF,
    simulatePHacking,
    analyzeABPower,
    analyzeSimpson,
    runBootstrap,
    pearsonR,
    simulateConfounder,
    betaPDF,
    betaCDF,
    betaInvCDF,
    updateBetaPosterior,
  };
});
