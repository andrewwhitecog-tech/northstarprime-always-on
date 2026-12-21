/**
 * PRISM Economics, Game Theory & Personal Finance Observatory — Interactive Exchange Canvas Controller
 * EDUCATIONAL SIMULATION ONLY — connects econ-core.js to live visual charts, Boss Quests,
 * Everyday Money Switchboard, and shared NspStemPassport.
 */
(function () {
  "use strict";

  const E = window.PrismEconCore;
  if (!E) return;

  const LAB_ORDER = ["nash", "market", "compound", "inflation", "kelly", "bubble"];

  const LAB_META = {
    nash: {
      code: "ECON 01 · GAME THEORY",
      title: "2×2 Nash Equilibrium & Strategic Dominance Lab",
      hint: "Switch between classic economic games or tweak payoff cells to uncover Pure Nash traps and exact Mixed-Strategy probabilities (p*, q*)!",
      questTitle: "Boss Quest 01 · Trap & Randomizer",
      questDesc: "Explore BOTH a Social Dilemma (Prisoner's Dilemma where unique Pure Nash is worse than cooperation) AND an Interior Mixed-Strategy Nash Equilibrium (0 < p*, q* < 1)!",
      plain: "A Nash Equilibrium isn't necessarily the 'best' outcome — it's simply a resting state where NO single player can improve their payoff by changing only their own move. In a Prisoner's Dilemma, individual rationality leads straight to mutual loss. In zero-sum games like Matching Pennies or penalty kicks, being predictable gets crushed — only mixed randomization is unexploitable!",
      world: "Streaming & airline price wars, OPEC oil quotas, sports penalty kicks, climate treaties, and auction bidding strategies."
    },
    market: {
      code: "ECON 02 · MICROECONOMICS & WELFARE",
      title: "Supply, Demand, Excise Tax Incidence & Deadweight Loss",
      hint: "Raise the Per-Unit Excise Tax T and vary Demand vs Supply slopes to watch the Deadweight Loss triangle grow quadratically (∝ T²) and see which side truly pays the tax!",
      questTitle: "Boss Quest 02 · Inelastic Burden Proof",
      questDesc: "Impose an excise tax (T ≥ $10) with active trade (Q_t > 5) where Buyers absorb ≥ 75% of the economic tax burden (steep inelastic demand slope relative to supply)!",
      plain: "Who REALLY pays a sales or excise tax? Not whoever writes the check to the government! Economic tax incidence depends strictly on relative elasticity: the less flexible (steeper, more inelastic) side gets stuck with the bill. Meanwhile, every trade killed by the tax wedge carves out the crimson Deadweight Loss triangle — which quadruples when you double the tax!",
      world: "Gasoline & cigarette excise taxes, prescription drug pricing, housing rent-control shortages, and rideshare surge clearing."
    },
    compound: {
      code: "ECON 03 · QUANTITATIVE PERSONAL FINANCE",
      title: "Compound Interest, Expense-Ratio Fee Drag & Real Wealth",
      hint: "Slide the Annual Fund Fee from 0.03% (low-cost index) up to 1.50% (high-fee active) over 30–40 years to watch 'tiny' 1% fees quietly siphon away hundreds of thousands of dollars!",
      questTitle: "Boss Quest 03 · Catch the Invisible 1% Fee",
      questDesc: "On a realistic long horizon (≥ 30 yr, monthly ≤ $600, return ≤ 8%): (1) Expose a Fee Drag Trap ≥ $100,000 at fee ≥ 1.20%, THEN (2) Slash the fee to ≤ 0.10% to reclaim it!",
      plain: "Compounding is exponential — which means fees compound AGAINST you exponentially too! A 1.25% annual fee sounds tiny on a brochure, yet over 35 years it doesn't take 1.25% of your nest egg — it eats roughly 25% of your entire ending wealth! Always compare both fees AND Fisher real inflation-adjusted purchasing power.",
      world: "401(k) & Roth IRA index funds (0.03%–0.08% ER) vs high-fee wrap accounts (1.0%–1.5%+), student loan amortization, and starting at age 22 vs 32."
    },
    inflation: {
      code: "ECON 04 · MACROECONOMICS & FISHER EQUATION",
      title: "Inflation, Exact Fisher Real Return & Purchasing Power",
      hint: "Compare nominal interest rates against inflation π to see why positive nominal interest can still LOSE real purchasing power — and how exact Fisher beats i − π at high inflation!",
      questTitle: "Boss Quest 04 · Beat Real Erosion",
      questDesc: "Observe BOTH (1) Negative Real Return (r_real < −1.5% while nominal interest i > 0) AND (2) Positive Real Growth (r_real ≥ +2.0% with inflation π ≥ 2.0%)!",
      plain: "A 2% savings account during 5% inflation isn't growing your wealth — it's shrinking your grocery cart by nearly 3% every single year! The exact Fisher equation (1 + r_real) = (1 + i)/(1 + π) measures what your dollars can actually BUY, not just the number printed on your statement.",
      world: "TIPS inflation-protected bonds, negotiating real cost-of-living raises, fixed-rate mortgages during inflation, and Rule of 72 doubling/halving."
    },
    kelly: {
      code: "ECON 05 · RISK SIZING & PROBABILITY (SIMULATION ONLY)",
      title: "Kelly Criterion & The Over-Betting Ruin Cliff",
      hint: "Slide Bet Fraction f past optimal Full Kelly f* into the crimson Over-Betting Cliff — watch a POSITIVE-EV winning edge flip to NEGATIVE log-growth and crash toward zero!",
      questTitle: "Boss Quest 05 · Tame the Kelly Cliff",
      questDesc: "On a positive edge (EV > 8%): (1) Trigger the Over-Betting Ruin Trap (f > f* with expected log-growth g(f) < −0.005), AND (2) Dial back into the Optimal Zone (0.45f* ≤ f ≤ 1.05f*)!",
      plain: "Even if you have a genuine 60/40 winning edge, betting too large on each round will STILL wipe you out! Because a −50% loss requires a +100% gain just to break even, long-run wealth is governed by geometric log-growth g(f) = p·ln(1+bf) + q·ln(1−f). Half-Kelly captures 75% of Full Kelly's growth rate with dramatically smoother drawdowns.",
      world: "Portfolio position sizing, insurance underwriting reserves, venture capital check sizing, and Ed Thorp's quantitative risk math."
    },
    bubble: {
      code: "ECON 06 · MARKET STRUCTURE & LEVERAGE (SIMULATION ONLY)",
      title: "Speculative Bubbles, Leverage Ratios & Margin-Call Wipeout",
      hint: "Pick an entry month near the bubble crest and dial Leverage L from 1× Cash up to 10× Margin — watch how a mere −1/L drawdown triggers permanent liquidation!",
      questTitle: "Boss Quest 06 · Survive the Margin Call",
      questDesc: "Witness BOTH (1) a Leveraged Wipeout (L ≥ 3× getting permanently liquidated to $0 during the crash) AND (2) Unlevered 1× Cash surviving the exact same cycle!",
      plain: "Leverage amplifies gains on the way up, but introduces an asymmetric trap on the way down: at 5× leverage, a routine −20% drop erases 100% of your equity (−1/L = −20%) and triggers a forced margin call at the exact bottom. Unlevered 1× cash bends during the storm and survives to recover; liquidated margin accounts stay at $0 forever.",
      world: "1929 & 2008 margin cascades, crypto perpetual futures liquidations, Archegos 5× swap blowup, and home-equity down-payment buffers."
    }
  };

  const SWITCHBOARD = [
    {
      id: "fees",
      tag: "COMPOUNDING · ECON 03",
      title: "Why a 'Small' 1.25% Fund Fee Costs $200,000+",
      summary: "Young investors often glance at a 1.25% expense ratio and assume it costs 1.25% of their money. Because fees are shaved off EVERY single year before compounding, you lose both the fee AND all future decades of compounding those dollars would have generated.",
      eq: "35 yr @ $500/mo, 8% gross: 0.03% index ≈ $1.14M vs 1.25% active ≈ $865k → ~$275,000 lost to fees alone!"
    },
    {
      id: "tax_inc",
      tag: "MICROECONOMICS · ECON 02",
      title: "Why Gas & Insulin Taxes Land on Buyers",
      summary: "Politicians argue over whether to levy an excise tax on corporations or consumers, but supply-and-demand geometry proves statutory labels don't decide economic burden — relative elasticity does. When commuters or patients cannot easily walk away, prices rise nearly dollar-for-dollar.",
      eq: "Buyer Share = b_d / (b_d + b_s)  |  Deadweight Loss = ½ · T · (Q* − Q_t) = T² / (2(b_d + b_s))"
    },
    {
      id: "nash_apps",
      tag: "GAME THEORY · ECON 01",
      title: "Price Wars, Streaming Tiers & Penalty Kicks",
      summary: "Why do competing coffee shops cluster on opposite corners of the same intersection, and why do soccer penalty takers mix left and right unpredictably? Pure and mixed-strategy Nash equilibria predict both without needing anyone to read minds.",
      eq: "Mixed Nash: choose your probability p* to make your OPPONENT indifferent between their strategies!"
    },
    {
      id: "real_raise",
      tag: "MACROECONOMICS · ECON 04",
      title: "The '3% Raise' Illusion During 5% Inflation",
      summary: "Getting a 3% nominal pay raise feels like progress — until 5% CPI inflation leaves your paycheck buying 1.9% LESS rent and groceries than last year. Always check real purchasing power via the exact Fisher equation.",
      eq: "Exact Fisher: r_real = (1 + 0.03) / (1 + 0.05) − 1 = −1.90% real wage cut!"
    },
    {
      id: "kelly_size",
      tag: "RISK SIZING · ECON 05",
      title: "Why Volatility Tax Punishes Oversized Bets",
      summary: "Lose 50% and you need +100% just to get back to even. That mathematical asymmetry (Jensen's inequality on concave ln(W)) is why sizing above Full Kelly f* turns even a profitable strategy into eventual ruin.",
      eq: "Full Kelly f* = (bp − q)/b  |  Half-Kelly (0.5 f*) gives 75% of max log-growth with ¼ the variance!"
    },
    {
      id: "leverage_trap",
      tag: "MARKET BUBBLES · ECON 06",
      title: "Why 5× Leverage Turns a −20% Dip Into $0",
      summary: "Buying an asset with 80% borrowed margin means a mere 20% decline consumes 100% of your collateral. Even if the asset triples next year, a forced margin liquidation locks in zero permanently.",
      eq: "Equity E_t = E_0 · (1 + L · r_t)  →  Wipeout threshold r_liq = −1 / L (5× = −20%, 10× = −10%)"
    }
  ];

  const state = {
    activeLab: "nash",
    explainTab: "plain",
    cleared: {},
    nash: {
      presetId: "prisoners",
      matrix: JSON.parse(JSON.stringify(E.GAME_PRESETS.prisoners.matrix)),
      seenDilemma: false,
      seenMixed: false,
    },
    market: {
      ad: 120,
      bd: 1.0,
      as: 16,
      bs: 1.0,
      tax: 0,
    },
    compound: {
      initial: 2000,
      monthly: 500,
      years: 35,
      nominalRate: 0.08,
      feeRate: 0.005, // starts at 0.50% so student explores both high-fee trap and low-fee index!
      inflationRate: 0.025,
      seenTrap: false,
      seenLowFee: false,
    },
    inflation: {
      inflation: 0.035,
      nominalInterest: 0.035, // starts at 0% real so student explores both negative & positive real regimes!
      wageGrowth: 0.03,
      years: 25,
      seenNegReal: false,
      seenPosReal: false,
    },
    kelly: {
      p: 0.60,
      b: 1.0,
      userFrac: 0.30, // starts slightly over f*=0.20 (still g>0) so student explores both Ruin Cliff and Optimal Zone
      seenRuin: false,
      seenOpt: false,
    },
    bubble: {
      peakMult: 2.8,
      entryMonth: 23,
      leverage: 2, // starts at 2x (survives or barely dips) so student tests both >=3x wipeout & 1x cash!
      seenWipeout: false,
      seenCashSurvive: false,
    },
  };

  if (window.NspStemPassport) {
    const pData = window.NspStemPassport.load();
    if (Array.isArray(pData.econ)) {
      pData.econ.forEach((id) => { state.cleared[id] = true; });
    }
  }

  const canvas = document.getElementById("econ-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  if (!canvas || !ctx) return;

  const elCode = document.getElementById("ec-lab-code");
  const elTitle = document.getElementById("ec-lab-title");
  const elHint = document.getElementById("ec-lab-hint");
  const elControls = document.getElementById("ec-controls");
  const elTelemetry = document.getElementById("ec-telemetry");
  const elQuestCard = document.getElementById("ec-quest-card");
  const elQuestTitle = document.getElementById("ec-quest-title");
  const elQuestDesc = document.getElementById("ec-quest-desc");
  const elQuestStatus = document.getElementById("ec-quest-status");
  const elExplainBody = document.getElementById("ec-explain-body");
  const elFormula = document.getElementById("ec-formula");
  const elClearedCount = document.getElementById("ec-cleared-count");
  const elClearedRank = document.getElementById("ec-cleared-rank");

  function fmtMoney(v) {
    if (Math.abs(v) >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
    if (Math.abs(v) >= 1e3) return `$${Math.round(v).toLocaleString()}`;
    return `$${v.toFixed(1)}`;
  }

  function recordEconCleared(labId) {
    if (!state.cleared[labId]) {
      state.cleared[labId] = true;
      if (window.NspStemPassport) {
        window.NspStemPassport.recordCleared("econ", labId);
      }
      refreshProgressUI();
    }
  }

  function refreshProgressUI() {
    const count = LAB_ORDER.filter((id) => state.cleared[id]).length;
    if (elClearedCount) elClearedCount.textContent = `${count} / ${LAB_ORDER.length}`;
    if (elClearedRank) {
      elClearedRank.textContent =
        count === 6
          ? "Wing V Grand Economist · All 6 Cleared!"
          : count >= 3
          ? "Quantitative Fellow · Synced to Passport"
          : "Exchange Ready · Syncs to 34-Quest STEM Passport";
    }
    document.querySelectorAll("[data-done]").forEach((el) => {
      const id = el.getAttribute("data-done");
      el.textContent = state.cleared[id] ? "✓" : "";
    });
  }

  function setTelemetry(items) {
    elTelemetry.innerHTML = items
      .map((it) => `<div class="ec-tel-cell"><div class="ec-tel-lbl">${it.label}</div><div class="ec-tel-val">${it.val}</div></div>`)
      .join("");
  }

  function addSlider(parent, label, min, max, step, value, fmtFn, onChange) {
    const field = document.createElement("div");
    field.className = "ec-ctrl-field";
    const head = document.createElement("div");
    head.className = "ec-ctrl-head";
    const sLbl = document.createElement("span"); sLbl.textContent = label;
    const sVal = document.createElement("span"); sVal.className = "val"; sVal.textContent = fmtFn(value);
    head.appendChild(sLbl); head.appendChild(sVal);
    const inp = document.createElement("input");
    inp.type = "range"; inp.min = String(min); inp.max = String(max); inp.step = String(step); inp.value = String(value);
    inp.addEventListener("input", () => {
      const v = parseFloat(inp.value);
      sVal.textContent = fmtFn(v);
      onChange(v);
      render();
    });
    field.appendChild(head); field.appendChild(inp); parent.appendChild(field);
  }

  function addButtons(parent, label, items, activeVal, onClick) {
    const field = document.createElement("div");
    field.className = "ec-ctrl-field";
    const head = document.createElement("div");
    head.className = "ec-ctrl-head";
    head.textContent = label;
    const row = document.createElement("div");
    row.className = "ec-btn-row";
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ec-chip" + (it.val === activeVal ? " is-active" : "");
      btn.textContent = it.label;
      btn.addEventListener("click", () => {
        onClick(it.val);
        buildControls(state.activeLab);
        render();
      });
      row.appendChild(btn);
    });
    field.appendChild(head); field.appendChild(row); parent.appendChild(field);
  }

  function buildControls(labId) {
    elControls.innerHTML = "";
    if (labId === "nash") {
      addButtons(
        elControls,
        "Classic 2×2 Strategic Games",
        [
          { val: "prisoners", label: "Prisoner's Dilemma" },
          { val: "stag_hunt", label: "Stag Hunt" },
          { val: "chicken", label: "Chicken (Hawk-Dove)" },
          { val: "matching_pennies", label: "Matching Pennies" },
        ],
        state.nash.presetId,
        (id) => {
          state.nash.presetId = id;
          state.nash.matrix = JSON.parse(JSON.stringify(E.GAME_PRESETS[id].matrix));
        }
      );
      addSlider(elControls, "Mutual Cooperation Payoff (Cell 1,1)", -10, 12, 1, state.nash.matrix[0][0][0], (v) => `${v}`, (v) => {
        state.nash.matrix[0][0][0] = v; state.nash.matrix[0][0][1] = v;
      });
      addSlider(elControls, "Mutual Defection Payoff (Cell 2,2)", -12, 8, 1, state.nash.matrix[1][1][0], (v) => `${v}`, (v) => {
        state.nash.matrix[1][1][0] = v; state.nash.matrix[1][1][1] = v;
      });
    } else if (labId === "market") {
      addButtons(
        elControls,
        "Market Elasticity Scenarios",
        [
          { val: "balanced", label: "Balanced 50/50" },
          { val: "inelastic_buyer", label: "Inelastic Necessity (Gas/Insulin)" },
          { val: "inelastic_seller", label: "Inelastic Supply (Fixed Land)" },
        ],
        "",
        (p) => {
          if (p === "balanced") state.market = { ad: 120, bd: 1.0, as: 16, bs: 1.0, tax: 20 };
          else if (p === "inelastic_buyer") state.market = { ad: 140, bd: 2.1, as: 16, bs: 0.5, tax: 24 };
          else state.market = { ad: 120, bd: 0.5, as: 16, bs: 2.0, tax: 24 };
        }
      );
      addSlider(elControls, "Per-Unit Excise Tax T ($)", 0, 50, 2, state.market.tax, (v) => `$${v}`, (v) => { state.market.tax = v; });
      addSlider(elControls, "Demand Steepness b_d (Higher = Inelastic)", 0.3, 2.5, 0.1, state.market.bd, (v) => v.toFixed(1), (v) => { state.market.bd = v; });
      addSlider(elControls, "Supply Steepness b_s (Higher = Inelastic)", 0.3, 2.5, 0.1, state.market.bs, (v) => v.toFixed(1), (v) => { state.market.bs = v; });
    } else if (labId === "compound") {
      addButtons(
        elControls,
        "Fund Fee Comparison Presets",
        [
          { val: "index", label: "Low-Cost Index (0.03%)" },
          { val: "active", label: "High-Fee Active (1.35%)" },
        ],
        "",
        (p) => { state.compound.feeRate = p === "index" ? 0.0003 : 0.0135; }
      );
      addSlider(elControls, "Monthly Contribution ($)", 100, 1200, 50, state.compound.monthly, (v) => `$${v}/mo`, (v) => { state.compound.monthly = v; });
      addSlider(elControls, "Time Horizon (Years)", 10, 45, 1, state.compound.years, (v) => `${v} yr`, (v) => { state.compound.years = v; });
      addSlider(elControls, "Annual Expense Ratio Fee (%)", 0.03, 2.00, 0.02, state.compound.feeRate * 100, (v) => `${v.toFixed(2)}%`, (v) => { state.compound.feeRate = v / 100; });
      addSlider(elControls, "Gross Nominal Return (%)", 3, 10, 0.5, state.compound.nominalRate * 100, (v) => `${v.toFixed(1)}%`, (v) => { state.compound.nominalRate = v / 100; });
    } else if (labId === "inflation") {
      addButtons(
        elControls,
        "Macro Regimes",
        [
          { val: "erosion", label: "Cash Erosion (π=5%, i=1.5%)" },
          { val: "real_gain", label: "Real Growth (π=2.5%, i=6.5%)" },
          { val: "stagflation", label: "High Inflation (π=9%, i=5%)" },
        ],
        "",
        (p) => {
          if (p === "erosion") { state.inflation.inflation = 0.05; state.inflation.nominalInterest = 0.015; }
          else if (p === "real_gain") { state.inflation.inflation = 0.025; state.inflation.nominalInterest = 0.065; }
          else { state.inflation.inflation = 0.09; state.inflation.nominalInterest = 0.05; }
        }
      );
      addSlider(elControls, "Annual Inflation π (%)", 0.5, 12.0, 0.5, state.inflation.inflation * 100, (v) => `${v.toFixed(1)}%`, (v) => { state.inflation.inflation = v / 100; });
      addSlider(elControls, "Nominal Yield i (%)", 0.0, 12.0, 0.5, state.inflation.nominalInterest * 100, (v) => `${v.toFixed(1)}%`, (v) => { state.inflation.nominalInterest = v / 100; });
      addSlider(elControls, "Annual Wage Growth (%)", 0.0, 10.0, 0.5, state.inflation.wageGrowth * 100, (v) => `${v.toFixed(1)}%`, (v) => { state.inflation.wageGrowth = v / 100; });
    } else if (labId === "kelly") {
      addButtons(
        elControls,
        "Sizing Presets (Sim Only)",
        [
          { val: "half", label: "Half-Kelly (0.5f*)" },
          { val: "full", label: "Full Kelly (f*)" },
          { val: "ruin", label: "Over-Bet Ruin (2.5f*)" },
        ],
        "",
        (p) => {
          const kRes = E.analyzeKelly(state.kelly);
          const fStar = Math.max(0, Number(kRes.fStar || 0));
          if (p === "half") state.kelly.userFrac = Number((0.5 * fStar).toFixed(2));
          else if (p === "full") state.kelly.userFrac = Number(fStar.toFixed(2));
          else state.kelly.userFrac = fStar > 0 ? Math.min(0.85, Number((2.5 * fStar).toFixed(2))) : 0.25;
        }
      );
      addSlider(elControls, "Win Probability p", 0.45, 0.75, 0.01, state.kelly.p, (v) => `${Math.round(v * 100)}%`, (v) => { state.kelly.p = v; });
      addSlider(elControls, "Net Payout Odds b (1.0 = Even)", 0.6, 2.5, 0.1, state.kelly.b, (v) => `${v.toFixed(1)}:1`, (v) => { state.kelly.b = v; });
      addSlider(elControls, "Your Bet Fraction f (% of Bankroll)", 0.00, 0.85, 0.01, state.kelly.userFrac, (v) => `${Math.round(v * 100)}%`, (v) => { state.kelly.userFrac = v; });
    } else if (labId === "bubble") {
      addButtons(
        elControls,
        "Leverage Scenarios (Sim Only)",
        [
          { val: "cash", label: "1× Cash (Unlevered)" },
          { val: "lev5", label: "5× Margin (−20% Wipeout)" },
          { val: "lev10", label: "10× Margin (−10% Wipeout)" },
        ],
        "",
        (p) => { state.bubble.leverage = p === "cash" ? 1 : p === "lev5" ? 5 : 10; }
      );
      addSlider(elControls, "Leverage Ratio L", 1, 10, 1, state.bubble.leverage, (v) => `${v}×`, (v) => { state.bubble.leverage = v; });
      addSlider(elControls, "Entry Month (Bubble Peaks @ Mo 26)", 6, 32, 1, state.bubble.entryMonth, (v) => `Month ${v}`, (v) => { state.bubble.entryMonth = v; });
      addSlider(elControls, "Euphoria Peak Multiple", 1.8, 4.0, 0.2, state.bubble.peakMult, (v) => `${v.toFixed(1)}× V_f`, (v) => { state.bubble.peakMult = v; });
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

  function clearStage(w, h) {
    ctx.fillStyle = "#040a0e";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(245, 197, 66, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 40; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  function renderNash(w, h) {
    const preset = E.GAME_PRESETS[state.nash.presetId];
    const mat = state.nash.matrix;
    const sol = E.solve2x2Game(mat);
    if (sol.isSocialDilemma) state.nash.seenDilemma = true;
    if (sol.mixedNash) state.nash.seenMixed = true;

    // Responsive 2x2 Strategic Matrix + Mixed Equilibrium Panel (works cleanly down to 320px!)
    const compact = w < 560;
    const mx = compact ? 74 : 140;
    const my = compact ? 54 : 86;
    const cellW = compact ? Math.max(92, (w - mx - 16) / 2) : Math.min(185, (w - 340) / 2);
    const cellH = compact ? 74 : 98;

    ctx.fillStyle = "#F5C542";
    ctx.font = compact ? "700 11px 'Cinzel', serif" : "700 13px 'Cinzel', serif";
    ctx.textAlign = "center";
    ctx.fillText("PLAYER B (COLUMN)", mx + cellW, compact ? 22 : 34);
    ctx.font = compact ? "700 9.5px 'JetBrains Mono', monospace" : "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#00E5FF";
    ctx.fillText(preset.colLabels[0], mx + cellW * 0.5, my - 10);
    ctx.fillText(preset.colLabels[1], mx + cellW * 1.5, my - 10);

    ctx.save();
    ctx.fillStyle = "#10F5A8";
    ctx.textAlign = "right";
    ctx.fillText(preset.rowLabels[0], mx - 10, my + cellH * 0.5 + 4);
    ctx.fillText(preset.rowLabels[1], mx - 10, my + cellH * 1.5 + 4);
    ctx.restore();

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const x = mx + c * cellW;
        const y = my + r * cellH;
        const isNash = sol.pureNash.some((n) => n.r === r && n.c === c);
        ctx.fillStyle = isNash ? "rgba(16, 245, 168, 0.22)" : "rgba(12, 22, 34, 0.9)";
        ctx.strokeStyle = isNash ? "#10F5A8" : "rgba(245, 197, 66, 0.55)";
        ctx.lineWidth = isNash ? 3 : 1.5;
        ctx.fillRect(x + 4, y + 4, cellW - 8, cellH - 8);
        ctx.strokeRect(x + 4, y + 4, cellW - 8, cellH - 8);

        ctx.textAlign = "center";
        ctx.fillStyle = "#F7FFF9";
        ctx.font = compact ? "700 16px 'JetBrains Mono', monospace" : "700 22px 'JetBrains Mono', monospace";
        ctx.fillText(`(${mat[r][c][0]}, ${mat[r][c][1]})`, x + cellW / 2, y + cellH / 2 + 2);

        if (isNash) {
          ctx.fillStyle = "#F5C542";
          ctx.font = compact ? "700 8.5px 'JetBrains Mono', monospace" : "700 10px 'JetBrains Mono', monospace";
          ctx.fillText(compact ? "★ PURE NASH" : "★ PURE NASH EQUILIBRIUM", x + cellW / 2, y + cellH - 12);
        }
      }
    }

    // Strategy Box (Right on desktop, stacked cleanly below matrix on narrow mobile!)
    const rx = compact ? 16 : mx + cellW * 2 + 28;
    const ry = compact ? my + cellH * 2 + 10 : my + 4;
    const rw = compact ? w - 32 : Math.max(150, w - rx - 22);
    const rh = compact ? Math.max(58, h - ry - 46) : cellH * 2 - 8;
    ctx.fillStyle = "rgba(8, 16, 26, 0.94)";
    ctx.strokeStyle = "#A855F7";
    ctx.lineWidth = 1.6;
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.textAlign = "left";
    ctx.fillStyle = "#F5C542";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText("MIXED-STRATEGY NASH", rx + 12, ry + 20);
    ctx.fillStyle = "#F7FFF9";
    ctx.font = compact ? "600 11px 'Space Grotesk', sans-serif" : "600 11.5px 'Space Grotesk', sans-serif";
    if (sol.mixedNash) {
      if (compact) {
        ctx.fillStyle = "#10F5A8";
        ctx.fillText(`p*=${(sol.mixedNash.pStar * 100).toFixed(1)}% | q*=${(sol.mixedNash.qStar * 100).toFixed(1)}%`, rx + 12, ry + 39);
        ctx.fillStyle = "#FFF1CC";
        ctx.fillText(`E[uA]=${sol.mixedNash.expRow.toFixed(2)}, E[uB]=${sol.mixedNash.expCol.toFixed(2)}`, rx + 12, ry + 54);
      } else {
        ctx.fillStyle = "#10F5A8";
        ctx.fillText(`p* (Row 1) = ${(sol.mixedNash.pStar * 100).toFixed(1)}%`, rx + 12, ry + 58);
        ctx.fillStyle = "#00E5FF";
        ctx.fillText(`q* (Col 1) = ${(sol.mixedNash.qStar * 100).toFixed(1)}%`, rx + 12, ry + 86);
        ctx.fillStyle = "#FFF1CC";
        ctx.fillText(`E[uA] = ${sol.mixedNash.expRow.toFixed(2)}`, rx + 12, ry + 120);
        ctx.fillText(`E[uB] = ${sol.mixedNash.expCol.toFixed(2)}`, rx + 12, ry + 144);
      }
    } else {
      ctx.fillStyle = "#FF2A6D";
      ctx.fillText(compact ? "No interior mixed Nash (Strict dominance lock)" : "No interior mixed Nash", rx + 12, ry + (compact ? 42 : 62), rw - 24);
      if (!compact) {
        ctx.fillStyle = "#FFF1CC";
        ctx.fillText("(Strict dominance drives", rx + 12, ry + 88);
        ctx.fillText("pure-strategy lock!)", rx + 12, ry + 108);
      }
    }

    ctx.fillStyle = "#FFF1CC";
    if (compact) {
      ctx.font = "600 10.5px 'Space Grotesk', sans-serif";
      const words = String(preset.note || "").split(" ");
      let line1 = "";
      let line2 = "";
      const maxW = w - 32;
      for (const word of words) {
        const cand = line1 ? line1 + " " + word : word;
        if (!line2 && ctx.measureText(cand).width <= maxW) {
          line1 = cand;
        } else {
          line2 = line2 ? line2 + " " + word : word;
        }
      }
      ctx.fillText(line1, 16, h - 26, maxW);
      if (line2) ctx.fillText(line2, 16, h - 11, maxW);
    } else {
      ctx.font = "600 12px 'Space Grotesk', sans-serif";
      ctx.fillText(preset.note, 28, h - 22, w - 56);
    }

    const questOk = state.nash.seenDilemma && state.nash.seenMixed;
    setTelemetry([
      { label: "Pure Nash Count", val: `${sol.pureNash.length}` },
      { label: "Dominant Move", val: sol.rowDominant !== null ? preset.rowLabels[sol.rowDominant] : "None" },
      { label: "Mixed (p*, q*)", val: sol.mixedNash ? `${Math.round(sol.mixedNash.pStar * 100)}% / ${Math.round(sol.mixedNash.qStar * 100)}%` : "Pure Only" },
      { label: "Social Dilemma", val: sol.isSocialDilemma ? "YES (TRAP!)" : "NO" },
    ]);

    return {
      questOk,
      questProgress: `Social Dilemma: ${state.nash.seenDilemma ? "✓" : "0/1"} · Interior Mixed Nash: ${state.nash.seenMixed ? "✓" : "0/1"}`,
      formula: `Game: ${preset.name}\nPure Nash Cells: ${sol.pureNash.map((n) => `(${n.r + 1},${n.c + 1})`).join(", ") || "None (0)"}\nMixed Equilibrium: ${sol.mixedNash ? `p*=${sol.mixedNash.pStar.toFixed(3)}, q*=${sol.mixedNash.qStar.toFixed(3)}` : "None"}`,
    };
  }

  function renderMarket(w, h) {
    const m = E.analyzeMarket(state.market);
    const padL = 56, padR = 26, padT = 34, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxQ = Math.max(80, m.qFree * 1.45);
    const maxP = Math.max(150, m.ad * 1.08);
    const mapQ = (q) => padL + (q / maxQ) * pw;
    const mapP = (p) => padT + (1 - p / maxP) * ph;

    // Shaded Welfare Regions (CS emerald, PS cyan, Tax Revenue gold, DWL crimson!)
    if (m.qTax > 0) {
      // Consumer Surplus
      ctx.fillStyle = "rgba(16, 245, 168, 0.22)";
      ctx.beginPath(); ctx.moveTo(mapQ(0), mapP(m.ad)); ctx.lineTo(mapQ(m.qTax), mapP(m.pBuyer)); ctx.lineTo(mapQ(0), mapP(m.pBuyer)); ctx.closePath(); ctx.fill();
      // Producer Surplus
      ctx.fillStyle = "rgba(0, 229, 255, 0.22)";
      ctx.beginPath(); ctx.moveTo(mapQ(0), mapP(m.as)); ctx.lineTo(mapQ(m.qTax), mapP(m.pSeller)); ctx.lineTo(mapQ(0), mapP(m.pSeller)); ctx.closePath(); ctx.fill();
      // Tax Revenue Rectangle
      if (m.tax > 0) {
        ctx.fillStyle = "rgba(245, 197, 66, 0.30)";
        ctx.fillRect(mapQ(0), mapP(m.pBuyer), mapQ(m.qTax) - mapQ(0), mapP(m.pSeller) - mapP(m.pBuyer));
        // Deadweight Loss Triangle
        ctx.fillStyle = "rgba(255, 42, 109, 0.45)";
        ctx.beginPath();
        ctx.moveTo(mapQ(m.qTax), mapP(m.pBuyer));
        ctx.lineTo(mapQ(m.qFree), mapP(m.pFree));
        ctx.lineTo(mapQ(m.qTax), mapP(m.pSeller));
        ctx.closePath();
        ctx.fill();
      }
    }

    // Axes
    ctx.strokeStyle = "rgba(245,197,66,0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    // Demand Line
    ctx.strokeStyle = "#10F5A8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mapQ(0), mapP(m.ad)); ctx.lineTo(mapQ(Math.min(maxQ, m.ad / m.bd)), mapP(Math.max(0, m.ad - m.bd * Math.min(maxQ, m.ad / m.bd)))); ctx.stroke();

    // Supply Line (parametrically clipped at top border maxP to preserve exact slope b_s!)
    const qSupEnd = Math.min(maxQ, (maxP - m.as) / m.bs);
    const pSupEnd = m.as + m.bs * qSupEnd;
    ctx.strokeStyle = "#00E5FF"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mapQ(0), mapP(m.as)); ctx.lineTo(mapQ(qSupEnd), mapP(pSupEnd)); ctx.stroke();

    // Equilibrium Dot
    ctx.fillStyle = "#F5C542";
    ctx.beginPath(); ctx.arc(mapQ(m.qFree), mapP(m.pFree), 6, 0, Math.PI * 2); ctx.fill();

    // Legend
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = "#10F5A8"; ctx.fillText("■ CS", padL, 18);
    ctx.fillStyle = "#00E5FF"; ctx.fillText("■ PS", padL + 60, 18);
    ctx.fillStyle = "#F5C542"; ctx.fillText("■ Tax Rev", padL + 120, 18);
    ctx.fillStyle = "#FF2A6D"; ctx.fillText("▲ Deadweight Loss", padL + 215, 18);
    ctx.fillStyle = "#FFF1CC"; ctx.fillText(`Quantity Q  (Free Q*=${m.qFree.toFixed(1)}, Taxed Q_t=${m.qTax.toFixed(1)})`, padL, h - 14);

    const questOk = m.tax >= 10 && m.qTax > 5 && m.buyerShare >= 0.75;
    setTelemetry([
      { label: "Buyer / Seller Burden", val: `${Math.round(m.buyerShare * 100)}% / ${Math.round(m.sellerShare * 100)}%` },
      { label: "Buyer / Seller Price", val: `$${m.pBuyer.toFixed(1)} / $${m.pSeller.toFixed(1)}` },
      { label: "Tax Revenue", val: fmtMoney(m.taxRevenue) },
      { label: "Deadweight Loss", val: fmtMoney(m.dwl) },
    ]);

    return {
      questOk,
      questProgress: `Tax=$${m.tax} (≥$10) · Buyer Share=${Math.round(m.buyerShare * 100)}% (need ≥75%) · Q_t=${m.qTax.toFixed(1)}`,
      formula: `Demand: P = ${m.ad} − ${m.bd.toFixed(1)}Q  |  Supply: P = ${m.as} + ${m.bs.toFixed(1)}Q\nFree Eq: (Q*=${m.qFree.toFixed(1)}, P*=$${m.pFree.toFixed(1)})  →  Taxed Q_t=${m.qTax.toFixed(1)}\nDWL = ½·T·(Q*−Q_t) = $${m.dwl.toFixed(1)}  |  Buyer Share = b_d/(b_d+b_s) = ${(m.buyerShare * 100).toFixed(1)}%`,
    };
  }

  function renderCompound(w, h) {
    const s = state.compound;
    const sim = E.simulateCompoundWealth(s);
    const validHorizon = s.years >= 30 && s.monthly <= 600 && s.nominalRate <= 0.081;
    if (validHorizon && s.feeRate >= 0.012 && sim.feeDragNominal >= 100000) state.compound.seenTrap = true;
    if (validHorizon && s.feeRate <= 0.001) state.compound.seenLowFee = true;

    const padL = 68, padR = 26, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxV = Math.max(100000, sim.benchmarkNominal * 1.08);
    const mapX = (yr) => padL + (yr / s.years) * pw;
    const mapY = (v) => padT + (1 - v / maxV) * ph;

    ctx.strokeStyle = "rgba(245,197,66,0.65)";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    function drawCurve(fn, col, lw, dash) {
      ctx.save();
      if (dash) ctx.setLineDash(dash);
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      ctx.beginPath();
      sim.series.forEach((pt, idx) => {
        const x = mapX(pt.year), y = mapY(fn(pt));
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    }

    // Fee drag shaded area between 0.03% benchmark and active portfolio
    ctx.fillStyle = "rgba(255, 42, 109, 0.22)";
    ctx.beginPath();
    sim.series.forEach((pt, idx) => {
      const x = mapX(pt.year), y = mapY(pt.benchmarkNominal);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    for (let i = sim.series.length - 1; i >= 0; i--) {
      ctx.lineTo(mapX(sim.series[i].year), mapY(sim.series[i].nominal));
    }
    ctx.closePath();
    ctx.fill();

    drawCurve((pt) => pt.benchmarkNominal, "#10F5A8", 2.6, [6, 4]);
    drawCurve((pt) => pt.nominal, "#F5C542", 3.2, null);
    drawCurve((pt) => pt.real, "#00E5FF", 2.4, null);
    drawCurve((pt) => pt.contributed, "#A855F7", 1.8, null);

    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = "#10F5A8"; ctx.fillText("--- 0.03% Index", padL, 18);
    ctx.fillStyle = "#F5C542"; ctx.fillText("━━ Your Nominal", padL + 135, 18);
    ctx.fillStyle = "#00E5FF"; ctx.fillText("━━ Real (Today's $)", padL + 275, 18);
    ctx.fillStyle = "#FF2A6D"; ctx.fillText("■ Lost to Fees", padL + 435, 18);
    ctx.fillStyle = "#FFF1CC"; ctx.fillText(`Year 0 → ${s.years}  (Total Contributed: ${fmtMoney(sim.totalContributed)})`, padL, h - 14);

    const questOk = state.compound.seenTrap && state.compound.seenLowFee;
    setTelemetry([
      { label: "Final Nominal", val: fmtMoney(sim.finalNominal) },
      { label: "Final Real (2.5% π)", val: fmtMoney(sim.finalReal) },
      { label: "Lost to Fee Drag", val: fmtMoney(sim.feeDragNominal) },
      { label: "Fee Impact (%)", val: `${(sim.feeDragPct * 100).toFixed(1)}%` },
    ]);

    return {
      questOk,
      questProgress: `Exposed ≥$100k Fee Trap (≥1.2%): ${state.compound.seenTrap ? "✓" : "0/1"} · Low-Fee Index (≤0.10%): ${state.compound.seenLowFee ? "✓" : "0/1"}`,
      formula: `Net Monthly Rate = (${(s.nominalRate * 100).toFixed(1)}% − ${(s.feeRate * 100).toFixed(2)}%) / 12\n0.03% Benchmark: ${fmtMoney(sim.benchmarkNominal)}  vs  Yours: ${fmtMoney(sim.finalNominal)}\nFee Drag Destroyed: ${fmtMoney(sim.feeDragNominal)}  |  Real Purchasing Power: ${fmtMoney(sim.finalReal)}`,
    };
  }

  function renderInflation(w, h) {
    const s = state.inflation;
    const sim = E.simulateInflation(s);
    if (s.nominalInterest > 0 && sim.realRateExact < -0.015) state.inflation.seenNegReal = true;
    if (s.inflation >= 0.02 && sim.realRateExact >= 0.02) state.inflation.seenPosReal = true;

    const padL = 56, padR = 26, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxY = Math.max(160, sim.finalSavingsReal * 1.15);
    const mapX = (yr) => padL + (yr / s.years) * pw;
    const mapY = (v) => padT + (1 - v / maxY) * ph;

    ctx.strokeStyle = "rgba(245,197,66,0.65)";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    // $100 Real Parity Reference
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.beginPath(); ctx.moveTo(padL, mapY(100)); ctx.lineTo(padL + pw, mapY(100)); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#FFF1CC"; ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.fillText("$100 Real Parity", padL + 8, mapY(100) - 5);

    function plot(fn, col, lw) {
      ctx.strokeStyle = col; ctx.lineWidth = lw;
      ctx.beginPath();
      sim.series.forEach((pt, idx) => {
        const x = mapX(pt.year), y = mapY(fn(pt));
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    plot((pt) => pt.savingsReal, "#10F5A8", 3.2);
    plot((pt) => pt.wageReal, "#00E5FF", 2.4);
    plot((pt) => pt.cashReal, "#FF2A6D", 2.8);

    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#10F5A8"; ctx.fillText("━━ Real Savings ($100)", padL, 18);
    ctx.fillStyle = "#00E5FF"; ctx.fillText("━━ Real Wage Index", padL + 175, 18);
    ctx.fillStyle = "#FF2A6D"; ctx.fillText("━━ Idle Cash Purchasing Power", padL + 340, 18);
    ctx.fillStyle = "#FFF1CC"; ctx.fillText(`Years 0 → ${s.years}  (Exact Halving Time: ${sim.halvingYearsExact.toFixed(1)} yr vs Rule-of-72: ${sim.halvingRule72.toFixed(1)} yr)`, padL, h - 14);

    const questOk = state.inflation.seenNegReal && state.inflation.seenPosReal;
    setTelemetry([
      { label: "Exact Fisher r_real", val: `${(sim.realRateExact * 100).toFixed(2)}%` },
      { label: "Approx (i − π)", val: `${(sim.realRateApprox * 100).toFixed(2)}%` },
      { label: "Idle $100 in 25y", val: `$${sim.finalCashReal.toFixed(1)}` },
      { label: "Real Savings 25y", val: `$${sim.finalSavingsReal.toFixed(1)}` },
    ]);

    return {
      questOk,
      questProgress: `Negative Real Return (<−1.5%): ${state.inflation.seenNegReal ? "✓" : "0/1"} · Positive Real (≥+2%): ${state.inflation.seenPosReal ? "✓" : "0/1"}`,
      formula: `Exact Fisher: r_real = (1 + i)/(1 + π) − 1 = ${(sim.realRateExact * 100).toFixed(2)}%\nLinear Approx: i − π = ${(sim.realRateApprox * 100).toFixed(2)}%  (Gap: ${(sim.fisherGap * 100).toFixed(2)}%)\nCash Halving: ln(2)/ln(1+π) = ${sim.halvingYearsExact.toFixed(1)} yr`,
    };
  }

  function renderKelly(w, h) {
    const s = state.kelly;
    const sim = E.analyzeKelly(s);
    if (sim.expectedEdge > 0.08 && s.userFrac > sim.fStar && sim.gUser < -0.005) state.kelly.seenRuin = true;
    if (sim.expectedEdge > 0.08 && s.userFrac >= 0.45 * sim.fStar && s.userFrac <= 1.05 * sim.fStar && sim.gUser > 0) state.kelly.seenOpt = true;

    // Split Stage: Left = Expected Log-Growth Curve g(f) vs f; Right = Seeded 80-Round Bankroll Paths!
    const splitX = Math.round(w * 0.48);
    const padL = 52, padT = 36, padB = 46;
    const lw = splitX - padL - 18, lh = h - padT - padB;
    const gMin = -0.10, gMax = Math.max(0.05, sim.gStar * 1.45);
    const mapF = (f) => padL + (f / 0.92) * lw;
    const mapG = (g) => padT + ((gMax - Math.max(gMin, g)) / (gMax - gMin)) * lh;

    // Zero growth line
    ctx.strokeStyle = "rgba(255,42,109,0.65)"; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(padL, mapG(0)); ctx.lineTo(padL + lw, mapG(0)); ctx.stroke(); ctx.setLineDash([]);

    // g(f) curve
    ctx.strokeStyle = "#F5C542"; ctx.lineWidth = 2.8;
    ctx.beginPath();
    sim.curve.forEach((pt, idx) => {
      const x = mapF(pt.f), y = mapG(pt.g);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // f* optimal dot + user dot
    ctx.fillStyle = "#10F5A8";
    ctx.beginPath(); ctx.arc(mapF(sim.fStar), mapG(sim.gStar), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = sim.overBettingRuin ? "#FF2A6D" : "#00E5FF";
    ctx.beginPath(); ctx.arc(mapF(s.userFrac), mapG(sim.gUser), 7, 0, Math.PI * 2); ctx.fill();

    ctx.font = "700 10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#F5C542"; ctx.fillText("LOG-GROWTH g(f) vs BET SIZE f", padL, 18);
    ctx.fillStyle = "#FF2A6D"; ctx.fillText("RUIN ZONE (g < 0)", padL + lw - 110, mapG(0) + 16);

    // Right Panel: Log-scale Bankroll Paths
    const rx0 = splitX + 24, rw = w - rx0 - 20;
    ctx.strokeStyle = "rgba(0,229,255,0.45)";
    ctx.strokeRect(rx0, padT, rw, lh);
    ctx.fillStyle = "#10F5A8"; ctx.fillText("80-ROUND BANKROLL (LOG SCALE · SIM)", rx0, 18);

    const logMin = Math.log10(1), logMax = Math.log10(Math.max(400, ...sim.paths.map((pt) => Math.max(pt.full, pt.half, pt.user))));
    const mapR = (r) => rx0 + (r / 80) * rw;
    const mapW = (val) => padT + ((logMax - Math.max(logMin, Math.log10(Math.max(0.5, val)))) / (logMax - logMin)) * lh;

    [["half", "#00E5FF", 2.0], ["full", "#10F5A8", 2.4], ["user", sim.overBettingRuin ? "#FF2A6D" : "#F5C542", 2.8]].forEach(([k, col, wid]) => {
      ctx.strokeStyle = col; ctx.lineWidth = wid;
      ctx.beginPath();
      sim.paths.forEach((pt, idx) => {
        const x = mapR(pt.round), y = mapW(pt[k]);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });

    const lastP = sim.paths[sim.paths.length - 1];
    const questOk = state.kelly.seenRuin && state.kelly.seenOpt;
    setTelemetry([
      { label: "Full Kelly f*", val: `${(sim.fStar * 100).toFixed(1)}%` },
      { label: "Your Log-Growth g(f)", val: `${(sim.gUser * 100).toFixed(2)}%/rd` },
      { label: "Expected Edge (EV)", val: `${sim.expectedEdge >= 0 ? "+" : ""}${(sim.expectedEdge * 100).toFixed(1)}%` },
      { label: "End Bankroll (Sim)", val: `$${lastP.user.toFixed(1)} (Full: $${lastP.full.toFixed(0)})` },
    ]);

    return {
      questOk,
      questProgress: `Over-Bet Ruin Cliff (g<0): ${state.kelly.seenRuin ? "✓" : "0/1"} · Optimal Kelly Zone: ${state.kelly.seenOpt ? "✓" : "0/1"}`,
      formula: `f* = (b·p − q)/b = ${(sim.fStar * 100).toFixed(1)}%  |  Half-Kelly = ${(sim.halfKelly * 100).toFixed(1)}%\ng(f) = p·ln(1+bf) + q·ln(1−f) = ${(sim.gUser * 100).toFixed(3)}% per round [EDUCATIONAL SIM]`,
    };
  }

  function renderBubble(w, h) {
    const s = state.bubble;
    const sim = E.simulateBubbleLeverage(s);
    if (s.leverage >= 3 && sim.liquidated) state.bubble.seenWipeout = true;
    if (s.leverage === 1 && !sim.liquidated && sim.minEquity > 0) state.bubble.seenCashSurvive = true;

    const padL = 56, padR = 26, padT = 36, padB = 46;
    const pw = w - padL - padR, ph = h - padT - padB;
    const maxVal = Math.max(300, ...sim.prices.map((p) => p.price), ...sim.equitySeries.map((e) => e.equity)) * 1.06;
    const mapT = (t) => padL + (t / 60) * pw;
    const mapV = (v) => padT + (1 - Math.max(0, v) / maxVal) * ph;

    ctx.strokeStyle = "rgba(245,197,66,0.65)";
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    // Fundamental value dashed
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "rgba(0, 229, 255, 0.55)";
    ctx.beginPath();
    sim.prices.forEach((pt, idx) => { const x = mapT(pt.t), y = mapV(pt.fundamental); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke(); ctx.restore();

    // Liquidation Price threshold line
    if (s.leverage > 1) {
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#FF2A6D";
      ctx.beginPath(); ctx.moveTo(mapT(s.entryMonth), mapV(sim.liqPrice)); ctx.lineTo(padL + pw, mapV(sim.liqPrice)); ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#FF2A6D"; ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.fillText(`MARGIN CALL WIPEOUT PRICE ($${sim.liqPrice.toFixed(0)} = −${(sim.liqDropPct * 100).toFixed(0)}%)`, mapT(s.entryMonth) + 6, mapV(sim.liqPrice) - 5);
    }

    // Market Price curve (gold)
    ctx.strokeStyle = "#F5C542"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    sim.prices.forEach((pt, idx) => { const x = mapT(pt.t), y = mapV(pt.price); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke();

    // 1x Cash Equity curve (cyan)
    ctx.strokeStyle = "#00E5FF"; ctx.lineWidth = 2.0;
    ctx.beginPath();
    sim.equitySeries.forEach((pt, idx) => { const x = mapT(pt.t), y = mapV(pt.cashEquity); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke();

    // Leveraged Equity curve (emerald or crimson if wiped!)
    ctx.strokeStyle = sim.liquidated ? "#FF2A6D" : "#10F5A8"; ctx.lineWidth = 3.2;
    ctx.beginPath();
    sim.equitySeries.forEach((pt, idx) => { const x = mapT(pt.t), y = mapV(pt.equity); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke();

    // Entry marker
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(mapT(s.entryMonth), mapV(sim.entryPrice), 5, 0, Math.PI * 2); ctx.fill();

    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#F5C542"; ctx.fillText("━━ Bubble Price", padL, 18);
    ctx.fillStyle = "#00E5FF"; ctx.fillText("━━ 1× Cash Equity", padL + 135, 18);
    ctx.fillStyle = sim.liquidated ? "#FF2A6D" : "#10F5A8"; ctx.fillText(`━━ ${s.leverage}× Account Equity`, padL + 285, 18);
    ctx.fillStyle = "#FFF1CC"; ctx.fillText(`Months 0 → 60  (Entry: Mo ${s.entryMonth} @ $${sim.entryPrice.toFixed(0)})`, padL, h - 14);

    const questOk = state.bubble.seenWipeout && state.bubble.seenCashSurvive;
    setTelemetry([
      { label: "Leverage / Wipeout", val: `${s.leverage}× (−${(sim.liqDropPct * 100).toFixed(0)}%)` },
      { label: "Account Status", val: sim.liquidated ? `LIQUIDATED (Mo ${sim.liqMonth})` : "SURVIVED ✓" },
      { label: `${s.leverage}× Final Equity`, val: `$${sim.finalEquity.toFixed(1)}` },
      { label: "1× Cash Final", val: `$${sim.finalCashEquity.toFixed(1)}` },
    ]);

    return {
      questOk,
      questProgress: `≥3× Liquidation Observed: ${state.bubble.seenWipeout ? "✓" : "0/1"} · 1× Cash Survival: ${state.bubble.seenCashSurvive ? "✓" : "0/1"}`,
      formula: `Equity: E_t = E_0 · (1 + L · r_t)  |  Wipeout Drawdown: r_liq = −1 / L = −${(sim.liqDropPct * 100).toFixed(1)}%\nEntry: $${sim.entryPrice.toFixed(1)}  →  ${sim.liquidated ? `WIPED OUT ($0) at Month ${sim.liqMonth}` : `Survived (Min Equity: $${sim.minEquity.toFixed(1)})`}`,
    };
  }

  function render() {
    const { w, h } = resizeCanvas();
    clearStage(w, h);
    const lab = state.activeLab;
    const meta = LAB_META[lab];

    elCode.textContent = meta.code;
    elTitle.textContent = meta.title;
    elHint.textContent = meta.hint;
    elQuestTitle.textContent = meta.questTitle;
    elQuestDesc.textContent = meta.questDesc;

    let out;
    if (lab === "nash") out = renderNash(w, h);
    else if (lab === "market") out = renderMarket(w, h);
    else if (lab === "compound") out = renderCompound(w, h);
    else if (lab === "inflation") out = renderInflation(w, h);
    else if (lab === "kelly") out = renderKelly(w, h);
    else out = renderBubble(w, h);

    if (out.questOk) recordEconCleared(lab);
    const isDone = Boolean(state.cleared[lab]);
    elQuestCard.classList.toggle("is-cleared", isDone);
    elQuestStatus.textContent = isDone ? `✓ CLEARED · ${out.questProgress}` : out.questProgress;

    if (state.explainTab === "plain") elExplainBody.textContent = meta.plain;
    else if (state.explainTab === "math") elExplainBody.textContent = "Live economic equations updating instantaneously with your parameters:";
    else elExplainBody.textContent = meta.world;
    elFormula.textContent = out.formula;
  }

  document.querySelectorAll(".ec-rail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lab");
      if (!LAB_META[id]) return;
      state.activeLab = id;
      document.querySelectorAll(".ec-rail-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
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

  const swList = document.getElementById("ec-sw-list");
  const swDetail = document.getElementById("ec-sw-detail");
  if (swList && swDetail) {
    let activeSw = SWITCHBOARD[0].id;
    function renderSw() {
      swList.innerHTML = "";
      SWITCHBOARD.forEach((app) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ec-sw-btn" + (app.id === activeSw ? " is-active" : "");
        b.innerHTML = `<span>${app.title}</span><span>→</span>`;
        b.addEventListener("click", () => { activeSw = app.id; renderSw(); });
        swList.appendChild(b);
      });
      const cur = SWITCHBOARD.find((a) => a.id === activeSw) || SWITCHBOARD[0];
      swDetail.innerHTML = `<div class="ec-sw-tag">${cur.tag}</div><h3>${cur.title}</h3><p>${cur.summary}</p><div class="ec-sw-eq">${cur.eq}</div>`;
    }
    renderSw();
  }

  window.addEventListener("resize", render);
  refreshProgressUI();
  buildControls(state.activeLab);
  render();
})();
