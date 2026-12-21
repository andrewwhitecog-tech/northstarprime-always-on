/**
 * PRISM Economics, Game Theory & Personal Finance Observatory — Pure Computational Kernel
 * Zero DOM dependencies: shared identically between browser canvas labs and Node.js unit tests.
 * EDUCATIONAL SIMULATION ONLY — zero financial advice, zero real trades.
 *
 * 6 Rigorous AP Micro/Macro, Game Theory & Quantitative Personal Finance Engines:
 *   ECON 01: 2×2 Game Theory — Pure & Mixed-Strategy Nash Equilibria + Strict Dominance
 *   ECON 02: Supply, Demand, Excise Tax Incidence & Deadweight Loss (Welfare Geometry)
 *   ECON 03: Compound Interest, Expense-Ratio Fee Drag & Fisher Real Wealth
 *   ECON 04: Inflation, Exact Fisher Equation & Real Purchasing Power Erosion
 *   ECON 05: Kelly Criterion & Risk-of-Ruin Log-Growth Bankroll Lab (Educational Sim)
 *   ECON 06: Speculative Bubbles, Leverage Ratio (1x–10x) & Margin-Call Wipeout
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PrismEconCore = api;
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

  // =========================================================================
  // ECON 01: 2x2 GAME THEORY — PURE & MIXED NASH EQUILIBRIA
  // =========================================================================
  const GAME_PRESETS = {
    prisoners: {
      name: "Prisoner's Dilemma",
      rowLabels: ["Cooperate", "Defect"],
      colLabels: ["Cooperate", "Defect"],
      // matrix[r][c] = [rowPayoff, colPayoff]
      matrix: [
        [[-1, -1], [-10, 0]],
        [[0, -10], [-5, -5]],
      ],
      note: "Both players have a strictly dominant strategy to Defect, trapping them at (-5,-5) even though (-1,-1) is strictly better for both!",
    },
    stag_hunt: {
      name: "Stag Hunt (Trust & Coordination)",
      rowLabels: ["Hunt Stag", "Hunt Hare"],
      colLabels: ["Hunt Stag", "Hunt Hare"],
      matrix: [
        [[8, 8], [0, 4]],
        [[4, 0], [4, 4]],
      ],
      note: "Two pure Nash equilibria: high-trust (Stag, Stag) = (8,8) and safe-bet (Hare, Hare) = (4,4), separated by a mixed equilibrium at p*=q*=0.50.",
    },
    chicken: {
      name: "Chicken / Hawk-Dove (Brinkmanship)",
      rowLabels: ["Swerve", "Straight"],
      colLabels: ["Swerve", "Straight"],
      matrix: [
        [[2, 2], [0, 6]],
        [[6, 0], [-10, -10]],
      ],
      note: "Two asymmetric pure Nash equilibria plus an interior mixed equilibrium where each driver plays Swerve with probability p* = q* = 71.43% (Straight = 28.57% each), yielding a joint collision outcome probability of (1 - p*)(1 - q*) = 8.16%.",
    },
    matching_pennies: {
      name: "Matching Pennies (Zero-Sum)",
      rowLabels: ["Heads", "Tails"],
      colLabels: ["Heads", "Tails"],
      matrix: [
        [[1, -1], [-1, 1]],
        [[-1, 1], [1, -1]],
      ],
      note: "Zero pure-strategy Nash equilibria! Any predictable move gets exploited — only unpredictable 50/50 randomization is Nash optimal.",
    },
  };

  function solve2x2Game(matrix) {
    const a00 = Number(matrix[0][0][0]), b00 = Number(matrix[0][0][1]);
    const a01 = Number(matrix[0][1][0]), b01 = Number(matrix[0][1][1]);
    const a10 = Number(matrix[1][0][0]), b10 = Number(matrix[1][0][1]);
    const a11 = Number(matrix[1][1][0]), b11 = Number(matrix[1][1][1]);

    const pureNash = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const aCur = matrix[r][c][0];
        const aAlt = matrix[1 - r][c][0];
        const bCur = matrix[r][c][1];
        const bAlt = matrix[r][1 - c][1];
        if (aCur >= aAlt && bCur >= bAlt) {
          pureNash.push({ r, c, payoffs: [aCur, bCur] });
        }
      }
    }

    // Strict dominance checks
    let rowDominant = null;
    if (a00 > a10 && a01 > a11) rowDominant = 0;
    else if (a10 > a00 && a11 > a01) rowDominant = 1;

    let colDominant = null;
    if (b00 > b01 && b10 > b11) colDominant = 0;
    else if (b01 > b00 && b11 > b10) colDominant = 1;

    // Exact interior mixed-strategy Nash equilibrium (0 < p* < 1, 0 < q* < 1)
    const denomQ = (a00 - a10) + (a11 - a01);
    const denomP = (b00 - b01) + (b11 - b10);
    let mixedNash = null;
    if (Math.abs(denomQ) > 1e-9 && Math.abs(denomP) > 1e-9) {
      const qStar = (a11 - a01) / denomQ; // Col plays col 0 with prob qStar
      const pStar = (b11 - b10) / denomP; // Row plays row 0 with prob pStar
      if (pStar > 1e-6 && pStar < 1 - 1e-6 && qStar > 1e-6 && qStar < 1 - 1e-6) {
        const expRow = qStar * a00 + (1 - qStar) * a01;
        const expCol = pStar * b00 + (1 - pStar) * b10;
        mixedNash = {
          pStar,
          qStar,
          expRow,
          expCol,
        };
      }
    }

    // Check if there exists a unique pure Nash strictly Pareto-dominated by another cell (Dilemma!)
    let isSocialDilemma = false;
    if (pureNash.length === 1) {
      const [na, nb] = pureNash[0].payoffs;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          if (matrix[r][c][0] > na && matrix[r][c][1] > nb) {
            isSocialDilemma = true;
          }
        }
      }
    }

    return {
      pureNash,
      rowDominant,
      colDominant,
      mixedNash,
      isSocialDilemma,
    };
  }

  // =========================================================================
  // ECON 02: SUPPLY, DEMAND, EXCISE TAX INCIDENCE & DEADWEIGHT LOSS
  // =========================================================================
  function analyzeMarket(opts) {
    const o = opts || {};
    const ad = Math.max(20, Number.isFinite(o.ad) ? o.ad : 120); // Demand intercept
    const bd = Math.max(0.1, Number.isFinite(o.bd) ? o.bd : 1.2); // Demand slope magnitude (steeper = more inelastic)
    const as = Math.max(0, Number.isFinite(o.as) ? o.as : 12); // Supply intercept
    const bs = Math.max(0.1, Number.isFinite(o.bs) ? o.bs : 0.8); // Supply slope
    const tax = Math.max(0, Number.isFinite(o.tax) ? o.tax : 0); // Per-unit excise tax

    const qFree = Math.max(0, (ad - as) / (bd + bs));
    const pFree = as + bs * qFree;
    const csFree = 0.5 * (ad - pFree) * qFree;
    const psFree = 0.5 * (pFree - as) * qFree;

    const qTax = Math.max(0, (ad - as - tax) / (bd + bs));
    const pBuyer = qTax > 0 ? ad - bd * qTax : ad;
    const pSeller = qTax > 0 ? as + bs * qTax : as;
    const effectiveTax = qTax > 0 ? tax : Math.max(0, ad - as);

    const cs = 0.5 * Math.max(0, ad - pBuyer) * qTax;
    const ps = 0.5 * Math.max(0, pSeller - as) * qTax;
    const taxRevenue = effectiveTax * qTax;
    const dwl = 0.5 * effectiveTax * (qFree - qTax);

    // Exact tax incidence shares (independent of statutory payer!)
    const buyerBurdenPerUnit = Math.max(0, pBuyer - pFree);
    const sellerBurdenPerUnit = Math.max(0, pFree - pSeller);
    const totalBurden = buyerBurdenPerUnit + sellerBurdenPerUnit;
    const buyerShare = totalBurden > 1e-9 ? buyerBurdenPerUnit / totalBurden : bd / (bd + bs);
    const sellerShare = 1 - buyerShare;

    return {
      ad, bd, as, bs, tax,
      qFree, pFree, csFree, psFree,
      qTax, pBuyer, pSeller,
      cs, ps, taxRevenue, dwl,
      buyerBurdenPerUnit,
      sellerBurdenPerUnit,
      buyerShare,
      sellerShare,
      totalSurplusFree: csFree + psFree,
      totalSurplusTax: cs + ps + taxRevenue,
    };
  }

  // =========================================================================
  // ECON 03: COMPOUND INTEREST, EXPENSE RATIO FEE DRAG & REAL WEALTH
  // =========================================================================
  function simulateCompoundWealth(opts) {
    const o = opts || {};
    const initial = Math.max(0, Number.isFinite(o.initial) ? o.initial : 2000);
    const monthly = Math.max(0, Number.isFinite(o.monthly) ? o.monthly : 400);
    const years = Math.max(1, Math.min(50, Math.round(Number.isFinite(o.years) ? o.years : 35)));
    const nominalRate = Math.max(0, Number.isFinite(o.nominalRate) ? o.nominalRate : 0.08);
    const feeRate = Math.max(0, Math.min(0.04, Number.isFinite(o.feeRate) ? o.feeRate : 0.0003));
    const inflationRate = Math.max(0, Math.min(0.15, Number.isFinite(o.inflationRate) ? o.inflationRate : 0.025));

    const benchFee = 0.0003; // 0.03% low-cost index benchmark
    const rNetM = (nominalRate - feeRate) / 12;
    const rBenchM = (nominalRate - benchFee) / 12;

    let bal = initial;
    let balBench = initial;
    let contrib = initial;
    const series = [];

    for (let yr = 0; yr <= years; yr++) {
      const deflator = Math.pow(1 + inflationRate, yr);
      series.push({
        year: yr,
        nominal: bal,
        real: bal / deflator,
        benchmarkNominal: balBench,
        benchmarkReal: balBench / deflator,
        contributed: contrib,
      });
      if (yr < years) {
        for (let m = 0; m < 12; m++) {
          bal = bal * (1 + rNetM) + monthly;
          balBench = balBench * (1 + rBenchM) + monthly;
          contrib += monthly;
        }
      }
    }

    const last = series[series.length - 1];
    const feeDragNominal = Math.max(0, last.benchmarkNominal - last.nominal);
    const feeDragPct = last.benchmarkNominal > 1e-9 ? feeDragNominal / last.benchmarkNominal : 0;

    return {
      series,
      finalNominal: last.nominal,
      finalReal: last.real,
      benchmarkNominal: last.benchmarkNominal,
      totalContributed: last.contributed,
      growthEarnedNominal: last.nominal - last.contributed,
      feeDragNominal,
      feeDragPct,
    };
  }

  // =========================================================================
  // ECON 04: INFLATION, EXACT FISHER EQUATION & PURCHASING POWER
  // =========================================================================
  function simulateInflation(opts) {
    const o = opts || {};
    const inflation = Math.max(0, Math.min(0.25, Number.isFinite(o.inflation) ? o.inflation : 0.04));
    const nominalInterest = Math.max(0, Math.min(0.25, Number.isFinite(o.nominalInterest) ? o.nominalInterest : 0.015));
    const wageGrowth = Math.max(0, Math.min(0.20, Number.isFinite(o.wageGrowth) ? o.wageGrowth : 0.03));
    const years = Math.max(5, Math.min(40, Math.round(Number.isFinite(o.years) ? o.years : 25)));

    // Exact Fisher equation vs linear approximation
    const realRateExact = (1 + nominalInterest) / (1 + inflation) - 1;
    const realRateApprox = nominalInterest - inflation;
    const halvingYearsExact = inflation > 1e-6 ? Math.log(2) / Math.log(1 + inflation) : Infinity;
    const halvingRule72 = inflation > 1e-6 ? 72 / (inflation * 100) : Infinity;

    const series = [];
    for (let yr = 0; yr <= years; yr++) {
      const cpi = Math.pow(1 + inflation, yr);
      const cashReal = 100 / cpi;
      const savingsReal = (100 * Math.pow(1 + nominalInterest, yr)) / cpi;
      const wageReal = (100 * Math.pow(1 + wageGrowth, yr)) / cpi;
      series.push({ year: yr, cpi, cashReal, savingsReal, wageReal });
    }

    return {
      series,
      realRateExact,
      realRateApprox,
      fisherGap: Math.abs(realRateExact - realRateApprox),
      halvingYearsExact,
      halvingRule72,
      finalCashReal: series[series.length - 1].cashReal,
      finalSavingsReal: series[series.length - 1].savingsReal,
    };
  }

  // =========================================================================
  // ECON 05: KELLY CRITERION & RISK-OF-RUIN LOG-GROWTH BANKROLL LAB
  // =========================================================================
  function kellyLogGrowth(f, p, b) {
    if (f <= 0) return 0;
    if (f >= 1) return -Infinity;
    const q = 1 - p;
    return p * Math.log(1 + b * f) + q * Math.log(1 - f);
  }

  function analyzeKelly(opts) {
    const o = opts || {};
    const p = Math.max(0.05, Math.min(0.95, Number.isFinite(o.p) ? o.p : 0.58));
    const b = Math.max(0.2, Math.min(5.0, Number.isFinite(o.b) ? o.b : 1.0));
    const userFrac = Math.max(0, Math.min(0.95, Number.isFinite(o.userFrac) ? o.userFrac : 0.35));
    const rounds = Math.max(20, Math.min(200, Math.round(Number.isFinite(o.rounds) ? o.rounds : 80)));
    const seed = Number.isFinite(o.seed) ? o.seed : 20261220;

    const q = 1 - p;
    const expectedEdge = b * p - q;
    const fStar = Math.max(0, expectedEdge / b);
    const halfKelly = 0.5 * fStar;

    const gStar = kellyLogGrowth(fStar, p, b);
    const gHalf = kellyLogGrowth(halfKelly, p, b);
    const gUser = kellyLogGrowth(userFrac, p, b);

    // Deterministic seeded single-trajectory realization (all 3 strategies face exact same coin flips!)
    const rng = mulberry32(seed);
    let wUser = 100, wFull = 100, wHalf = 100;
    const paths = [{ round: 0, user: wUser, full: wFull, half: wHalf }];
    for (let r = 1; r <= rounds; r++) {
      const win = rng() < p;
      wUser *= win ? (1 + b * userFrac) : (1 - userFrac);
      wFull *= win ? (1 + b * fStar) : (1 - fStar);
      wHalf *= win ? (1 + b * halfKelly) : (1 - halfKelly);
      paths.push({ round: r, user: wUser, full: wFull, half: wHalf });
    }

    // Growth curve g(f) vs f across [0, 0.92]
    const curve = [];
    for (let k = 0; k <= 92; k++) {
      const f = k / 100;
      curve.push({ f, g: kellyLogGrowth(f, p, b) });
    }

    return {
      p, q, b,
      expectedEdge,
      fStar,
      halfKelly,
      userFrac,
      gStar,
      gHalf,
      gUser,
      overBettingRuin: expectedEdge > 0 && gUser < 0,
      paths,
      curve,
    };
  }

  // =========================================================================
  // ECON 06: SPECULATIVE BUBBLES, LEVERAGE & MARGIN-CALL WIPEOUT
  // =========================================================================
  function simulateBubbleLeverage(opts) {
    const o = opts || {};
    const peakMult = Math.max(1.4, Math.min(4.5, Number.isFinite(o.peakMult) ? o.peakMult : 2.6));
    const entryMonth = Math.max(0, Math.min(40, Math.round(Number.isFinite(o.entryMonth) ? o.entryMonth : 18)));
    const leverage = Math.max(1, Math.min(10, Number.isFinite(o.leverage) ? o.leverage : 4));
    const months = 60;
    const fundamental = 100;

    // Smooth euphoric bubble peaking around month 26, crashing to overshoot low around month 40, recovering to fundamental
    const prices = [];
    for (let t = 0; t <= months; t++) {
      const boom = (peakMult - 1) * fundamental * Math.exp(-Math.pow((t - 26) / 8.5, 2));
      const panic = -26 * Math.exp(-Math.pow((t - 40) / 6.0, 2));
      const drift = 0.25 * t; // modest fundamental growth
      const price = Math.max(20, fundamental + drift + boom + panic);
      prices.push({ t, price, fundamental: fundamental + drift });
    }

    const entryPrice = prices[entryMonth].price;
    const liqDropPct = 1 / leverage; // exact wipeout drawdown = -1/L
    const liqPrice = leverage > 1 ? entryPrice * (1 - liqDropPct) : 0;

    let liquidated = false;
    let liqMonth = null;
    let minEquity = 100;
    const equitySeries = [];

    for (let t = 0; t <= months; t++) {
      if (t < entryMonth) {
        equitySeries.push({ t, equity: 100, cashEquity: 100 });
        continue;
      }
      const ret = (prices[t].price - entryPrice) / entryPrice;
      const cashEq = Math.max(0, 100 * (1 + ret));
      let levEq = liquidated ? 0 : 100 * (1 + leverage * ret);
      if (leverage > 1 && levEq <= 0) {
        levEq = 0;
        if (!liquidated) {
          liquidated = true;
          liqMonth = t;
        }
      }
      if (levEq < minEquity) minEquity = levEq;
      equitySeries.push({ t, equity: levEq, cashEquity: cashEq });
    }

    return {
      prices,
      equitySeries,
      entryMonth,
      entryPrice,
      leverage,
      liqDropPct,
      liqPrice,
      liquidated,
      liqMonth,
      minEquity,
      finalEquity: equitySeries[equitySeries.length - 1].equity,
      finalCashEquity: equitySeries[equitySeries.length - 1].cashEquity,
    };
  }

  return {
    GAME_PRESETS,
    solve2x2Game,
    analyzeMarket,
    simulateCompoundWealth,
    simulateInflation,
    kellyLogGrowth,
    analyzeKelly,
    simulateBubbleLeverage,
  };
});
