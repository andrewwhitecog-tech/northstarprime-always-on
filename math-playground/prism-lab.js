/* PRISM Math Playground — Interactive 6-Lab Visual Canvas Engine
 * Makes AP Calculus, Linear Algebra, Fourier/Complex, DiffEq, Multivariable & Probability
 * genuinely fun, tactile, and intuitive through direct manipulation + Boss Quests.
 */
(function () {
  "use strict";

  const M = window.PrismMathCore;
  if (!M) return;

  const STORAGE_KEY = "nsp_prism_math_mastery_v1";
  const LAB_ORDER = ["calculus", "linear", "fourier", "diffeq", "multivariable", "probability"];

  const LAB_META = {
    calculus: {
      num: "01 · AP CALC AB/BC",
      shortTitle: "Derivative & Integral Surf",
      title: "Calculus — Derivative Speedometer & Integral Area Surf",
      level: "AP Calculus AB / BC · Calc I–II",
      hint: "DRAG directly on the graph to surf the curve and watch the tangent laser, slope f'(x), and Riemann area respond live!",
      questTitle: "Boss Quest 01 · Peak Hunter & Riemann Lock",
      questDesc: "Find a flat peak or valley where |slope f'(x)| < 0.12 AND boost Riemann rectangles until Integration Error < 0.03.",
      explain: {
        plain: "A derivative is just your instant speedometer (how steep the hill is right under your feet). An integral is your odometer (adding up all the tiny slices of height × width to get total area). Drag the glowing cyan surfer to feel the Fundamental Theorem of Calculus in your hands.",
        math: (s, res) =>
          `${s.curve.formula}\n` +
          `At x = ${fmt(s.x)}:  f(x) = ${fmt(s.curve.f(s.x))},   f'(x) = ${fmt(s.curve.df(s.x))}\n` +
          `∫[${fmt(s.a)}, ${fmt(s.b)}] f(t) dt  ≈  ${fmt(res.approx)}  (Exact: ${fmt(res.exact)},  Err: ${res.error.toFixed(4)})`,
        world: (s) => s.curve.realWorld
      }
    },
    linear: {
      num: "02 · LINEAR ALGEBRA",
      shortTitle: "Matrix Space Warper",
      title: "Linear Algebra — Live Matrix Warper & Eigenvector Hunter",
      level: "College Linear Algebra · 3D Graphics & AI",
      hint: "DRAG the glowing cyan î and magenta ĵ arrow tips directly on the grid! Watch space warp, area scale by det(A), and golden eigenvectors lock in.",
      questTitle: "Boss Quest 02 · Dimension Crusher",
      questDesc: "Drag î and ĵ (or use a preset) to collapse the entire 2D plane onto a 1D line so |det(A)| < 0.08 (Rank 1 Singularity)!",
      explain: {
        plain: "Stop thinking of a matrix as a boring box of numbers. Column 1 is simply where the x-arrow î lands; Column 2 is where the y-arrow ĵ lands. Every point in space rides along smoothly. The Determinant is just how much the golden unit square stretches (or flips inside-out if negative!). Eigenvectors are the rare golden arrows that stay on their exact original line.",
        math: (s, info) => {
          const eStr = info.eigenType === "complex_conjugate"
            ? `λ = ${fmt(info.eigenvalues[0].re)} ± ${fmt(Math.abs(info.eigenvalues[0].im))}i  (Pure Rotation/Spiral!)`
            : info.eigenvalues.map((e, i) => `λ${i + 1} = ${fmt(e.re)}`).join(",   ");
          return `A = [ ${fmt(s.a)}  ${fmt(s.b)} ]\n    [ ${fmt(s.c)}  ${fmt(s.d)} ]\n` +
            `det(A) = ${fmt(info.det)}   |   tr(A) = ${fmt(info.trace)}   |   Rank = ${info.rank}\n${eStr}`;
        },
        world: () => "3D video-game cameras, Google PageRank eigenvectors, facial recognition (PCA/SVD), quantum mechanics, and every Transformer layer in AI."
      }
    },
    fourier: {
      num: "03 · COMPLEX & FOURIER",
      shortTitle: "Epicycle Orbit Synth",
      title: "Complex Numbers & Fourier Epicycles — Draw Anything with Circles",
      level: "Precalc / Complex Analysis / Signals & Systems",
      hint: "SWITCH to Freehand Draw mode and sketch ANY closed shape on the canvas — the Discrete Fourier Transform immediately turns your drawing into spinning complex circles!",
      questTitle: "Boss Quest 03 · Harmonic Sculptor",
      questDesc: "Either tune Harmonic Circles to ≥ 18 on any preset OR sketch your own custom closed loop and watch the DFT trace it live!",
      explain: {
        plain: "Multiplying by i just rotates an arrow 90° counterclockwise, so e^(i·k·t) is simply a circle spinning at speed k. Fourier's jaw-dropping discovery: stack enough spinning circles tip-to-tail and you can draw ANY shape or build ANY sound wave in the universe.",
        math: (s) =>
          `z(t) = Σ c_k · e^(i · k · t)   [Active Epicycles: ${s.harmonics} / ${s.terms.length}]\n` +
          `Euler's Identity:  e^(iθ) = cos(θ) + i·sin(θ)\n` +
          `Top Harmonic: k = ${s.terms[0] ? s.terms[0].freq : 0},  radius |c_k| = ${s.terms[0] ? fmt(s.terms[0].amp) : "0.00"}`,
        world: () => "MP3 & Spotify compression, JPEG images, Wi-Fi/5G modulation, MRI brain scans, noise-canceling headphones, and Shazam."
      }
    },
    diffeq: {
      num: "04 · DIFF EQUATIONS",
      shortTitle: "Vector Field Drift",
      title: "Differential Equations — Live Phase Portraits & RK4 Flows",
      level: "AP Calc BC · College ODEs & Chaos Theory",
      hint: "CLICK or DRAG anywhere inside the vector field to release glowing RK4 probes and watch orbits, sinks, limit cycles, and bifurcations unfold live!",
      questTitle: "Boss Quest 04 · Bifurcation Flip",
      questDesc: "Select 'Spiral Bifurcation Dial', drop at least 3 probes, and slide Stability τ from negative (Sink) past 0 into positive (Unstable Source)!",
      explain: {
        plain: "A differential equation doesn't tell you WHERE you are — it gives you a compass at every point telling you which way to move next. Drop a boat anywhere on the arrow map and follow the current: that glowing trail IS the solution curve!",
        math: (s) =>
          `${s.sys.formula}\n` +
          `${s.sys.paramLabel} = ${fmt(s.param)}   |   Active RK4 Probes: ${s.particles.length}\n` +
          `4th-Order Runge-Kutta step dt = 0.025 (energy-preserving smooth flow)`,
        world: (s) => s.sys.realWorld
      }
    },
    multivariable: {
      num: "05 · CALC III & AI",
      shortTitle: "Gradient Descent 3D",
      title: "Multivariable Calculus — 3D Surfaces, Saddles & Gradient Descent",
      level: "Calculus III · Machine Learning Optimization",
      hint: "CLICK on the 2D contour radar (right) to drop a marble, or DRAG the 3D surface (left) to rotate the landscape in real time!",
      questTitle: "Boss Quest 05 · Beat the Valley",
      questDesc: "Drop a marble on 'Twin Peaks & Global Basin' or 'Rosenbrock Canyon' and guide Gradient Descent until |∇f| < 0.08 near the global minimum!",
      explain: {
        plain: "In 3D, a function is a mountain range. The gradient vector ∇f always points straight UPHILL along the steepest climb. Flip it backwards (-∇f) and a marble rolls straight downhill into the valley — which is literally the exact algorithm training modern AI neural networks!",
        math: (s) => {
          const g = s.surf.grad(s.mx, s.my);
          return `${s.surf.formula}\n` +
            `Marble (${fmt(s.mx)}, ${fmt(s.my)}) -> height z = ${fmt(s.surf.f(s.mx, s.my))}\n` +
            `∇f = (${fmt(g.gx)}, ${fmt(g.gy)})   |   |∇f| = ${fmt(Math.hypot(g.gx, g.gy))}   |   η = ${fmt(s.lr)}`;
        },
        world: (s) => s.surf.realWorld
      }
    },
    probability: {
      num: "06 · PROBABILITY & BAYES",
      shortTitle: "Galton CLT & Bayes",
      title: "Probability — Galton Chaos Board (CLT) & Visual Bayes Paradox",
      level: "AP Statistics · College Probability & Data Science",
      hint: "DROP 200 glowing orbs on the left to watch pure coin-flip chaos magically form a Normal Bell Curve, then slide Bayes' Base Rate on the right to see why rare-event tests fool people!",
      questTitle: "Boss Quest 06 · Paradox Breaker",
      questDesc: "Drop at least 150 orbs into the Galton Board AND discover a Bayes Paradox setting where a ≥95% accurate test still has < 25% real probability!",
      explain: {
        plain: "Left side (Central Limit Theorem): every single orb bounces randomly, yet hundreds of independent bounces ALWAYS converge into the exact smooth golden Bell Curve. Right side (Bayes' Theorem): when a condition is rare (1%), even a tiny 5% false-alarm rate creates way more false alarms than real hits — see the glowing area box prove it instantly!",
        math: (s, b) =>
          `CLT: μ = n·p = ${fmt(s.rows * s.p)},   σ = √(np(1-p)) = ${fmt(Math.sqrt(s.rows * s.p * (1 - s.p)))}   (Drops: ${s.totalDropped})\n` +
          `Bayes: P(True|+) = TP / (TP + FP) = ${(b.tp * 100).toFixed(2)}% / ${((b.tp + b.fp) * 100).toFixed(2)}% = ${(b.posteriorPositive * 100).toFixed(1)}%`,
        world: () => "Medical screening, spam filters, clinical trials, self-driving radar fusion, A/B testing, and Wall Street risk modeling."
      }
    }
  };

  function fmt(n) {
    if (!Number.isFinite(n)) return "0.00";
    const clean = Math.abs(n) < 1e-4 ? 0 : n;
    return clean.toFixed(2);
  }

  // Persistence for cleared boss quests
  function loadMastery() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed ? parsed : {};
    } catch (_) {
      return {};
    }
  }
  function saveMastery(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (_) {}
  }

  // Global App State
  const state = {
    activeLab: "calculus",
    explainTab: "plain",
    mastery: loadMastery(),
    time: 0,
    paused: false,
    // Lab 1: Calculus
    calc: {
      curveId: "cubic",
      x: 0.65,
      a: -2.2,
      b: 2.2,
      n: 12,
      method: "midpoint",
      showDeriv: true,
      dragging: false
    },
    // Lab 2: Linear Algebra
    lin: {
      a: 1.5, b: 0.6, c: 0.2, d: 1.2,
      showEigen: true,
      showUnitSquare: true,
      dragTarget: null // 'i' | 'j' | null
    },
    // Lab 3: Fourier Epicycles
    fourier: {
      presetId: "vorathEye",
      harmonics: 14,
      terms: [],
      trace: [],
      t: 0,
      speed: 1.0,
      drawMode: false,
      drawing: false,
      rawDraw: [],
      customDrawn: false
    },
    // Lab 4: DiffEq
    ode: {
      systemId: "pendulum",
      param: 0.25,
      particles: [],
      seenNegTau: false,
      seenPosTau: false,
      dragging: false
    },
    // Lab 5: Multivariable
    multi: {
      surfaceId: "twinValley",
      lr: 0.16,
      mode: "descent",
      mx: 1.35,
      my: 1.05,
      trail: [],
      yaw: 0.68,
      pitch: 0.58,
      running: true,
      dragging3D: false,
      lastPtr: null
    },
    // Lab 6: Probability & Bayes
    prob: {
      rows: 10,
      p: 0.5,
      bins: new Array(11).fill(0),
      orbs: [],
      totalDropped: 0,
      prevalence: 0.015,
      sensitivity: 0.96,
      fpr: 0.06
    }
  };

  // Initialize Fourier preset & ODE initial particles
  function initFourierPreset(presetId) {
    state.fourier.presetId = presetId;
    state.fourier.drawMode = false;
    const pts = M.generateContourPreset(presetId, 128);
    state.fourier.terms = M.computeDFT(pts, 48);
    state.fourier.trace = [];
    // Pre-seed 65% of an orbit so students immediately see both the traced shape and live spinning circles
    for (let i = 0; i <= 96; i++) {
      const ang = (i / 96) * Math.PI * 1.45;
      const ev = M.evalEpicycles(state.fourier.terms, ang, state.fourier.harmonics);
      state.fourier.trace.push({ x: ev.x, y: ev.y });
    }
    state.fourier.t = Math.PI * 1.45;
  }

  function seedOdeParticles(systemId) {
    const sys = M.ODE_SYSTEMS[systemId];
    const [x0, x1, y0, y1] = sys.bounds;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const rx = (x1 - x0) * 0.28;
    const ry = (y1 - y0) * 0.28;
    const colors = ["#00E5FF", "#FF2A85", "#10F5A8", "#F5C542", "#9D4EDD"];
    state.ode.particles = [];
    for (let i = 0; i < 5; i++) {
      const ang = (i * 2 * Math.PI) / 5 + 0.35;
      const px = cx + rx * Math.cos(ang) * (0.55 + 0.14 * i);
      const py = cy + ry * Math.sin(ang) * (0.55 + 0.14 * i);
      state.ode.particles.push({ x: px, y: py, color: colors[i % colors.length], trail: [{ x: px, y: py }] });
    }
  }

  function resetGalton() {
    state.prob.bins = new Array(state.prob.rows + 1).fill(0);
    state.prob.orbs = [];
    state.prob.totalDropped = 0;
  }

  function dropGaltonOrbs(count) {
    const colors = ["#00E5FF", "#F5C542", "#FF2A85", "#10F5A8"];
    for (let i = 0; i < count; i++) {
      if (state.prob.orbs.length < 180) {
        state.prob.orbs.push({
          row: 0,
          col: 0,
          progress: -Math.random() * 0.9,
          color: colors[(state.prob.totalDropped + i) % colors.length]
        });
      } else {
        // Fast statistical tally for huge batches while keeping animation silky 60fps
        let rights = 0;
        for (let r = 0; r < state.prob.rows; r++) {
          if (Math.random() < state.prob.p) rights++;
        }
        state.prob.bins[rights] = (state.prob.bins[rights] || 0) + 1;
        state.prob.totalDropped++;
      }
    }
  }

  function dropMarble(x, y) {
    state.multi.mx = Math.max(-2.4, Math.min(2.4, x));
    state.multi.my = Math.max(-2.4, Math.min(2.4, y));
    state.multi.trail = [{ x: state.multi.mx, y: state.multi.my }];
    state.multi.running = true;
  }

  // DOM References
  const canvas = document.getElementById("prism-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const elTitle = document.getElementById("lab-title");
  const elLevel = document.getElementById("lab-level");
  const elHint = document.getElementById("lab-hint");
  const elControls = document.getElementById("lab-controls");
  const elTelemetry = document.getElementById("lab-telemetry");
  const elExplainBody = document.getElementById("explain-body");
  const elFormulaBox = document.getElementById("formula-box");
  const elQuestCard = document.getElementById("quest-card");
  const elQuestTitle = document.getElementById("quest-title");
  const elQuestDesc = document.getElementById("quest-desc");
  const elQuestStatus = document.getElementById("quest-status");
  const elMasteryBadge = document.getElementById("mastery-badge");

  if (!canvas || !ctx) return;

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function markCleared(labId) {
    if (!state.mastery[labId]) {
      state.mastery[labId] = true;
      saveMastery(state.mastery);
      updateMasteryUI();
    }
  }

  function updateMasteryUI() {
    const clearedCount = LAB_ORDER.filter((id) => state.mastery[id]).length;
    if (elMasteryBadge) {
      elMasteryBadge.textContent = `Boss Quests: ${clearedCount} / 6 Cleared`;
    }
    document.querySelectorAll(".pm-tab").forEach((btn) => {
      const id = btn.getAttribute("data-lab");
      const badge = btn.querySelector(".pm-tab-done");
      if (badge) {
        badge.textContent = state.mastery[id] ? "✓" : "";
      }
    });
  }

  // ---------------------------------------------------------------------------
  // DYNAMIC CONTROLS BUILDER PER LAB
  // ---------------------------------------------------------------------------
  function buildControls(labId) {
    elControls.innerHTML = "";
    const group = document.createElement("div");
    group.className = "pm-ctrl-group";

    const addButtons = (label, items, activeVal, onClick) => {
      const field = document.createElement("div");
      field.className = "pm-field";
      const head = document.createElement("div");
      head.className = "pm-field-head";
      head.innerHTML = `<span>${label}</span>`;
      const row = document.createElement("div");
      row.className = "pm-btn-row";
      items.forEach((it) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pm-btn" + (it.id === activeVal ? " is-active" : "") + (it.extra ? " " + it.extra : "");
        b.textContent = it.label;
        b.addEventListener("click", () => {
          onClick(it.id);
          buildControls(labId);
          updateSideText();
        });
        row.appendChild(b);
      });
      field.appendChild(head);
      field.appendChild(row);
      group.appendChild(field);
    };

    const addSlider = (label, min, max, step, val, formatFn, onInput) => {
      const field = document.createElement("div");
      field.className = "pm-field";
      const head = document.createElement("div");
      head.className = "pm-field-head";
      const spLabel = document.createElement("span");
      spLabel.textContent = label;
      const spVal = document.createElement("span");
      spVal.className = "pm-field-val";
      spVal.textContent = formatFn(val);
      head.appendChild(spLabel);
      head.appendChild(spVal);

      const inp = document.createElement("input");
      inp.type = "range";
      inp.className = "pm-range";
      inp.min = String(min);
      inp.max = String(max);
      inp.step = String(step);
      inp.value = String(val);
      inp.setAttribute("aria-label", label);
      inp.addEventListener("input", () => {
        const num = parseFloat(inp.value);
        spVal.textContent = formatFn(num);
        onInput(num);
        updateSideText();
      });

      field.appendChild(head);
      field.appendChild(inp);
      group.appendChild(field);
    };

    if (labId === "calculus") {
      addButtons("Curve Function", [
        { id: "cubic", label: "x³ - 1.5x" },
        { id: "wave", label: "Sine Wave" },
        { id: "gaussian", label: "Bell Curve" },
        { id: "chirp", label: "x·sin(x)" },
        { id: "lorentzian", label: "1/(1+x²)" }
      ], state.calc.curveId, (id) => {
        state.calc.curveId = id;
      });
      addButtons("Riemann Method", [
        { id: "midpoint", label: "Midpoint" },
        { id: "trapezoid", label: "Trapezoid" },
        { id: "left", label: "Left" },
        { id: "right", label: "Right" }
      ], state.calc.method, (id) => {
        state.calc.method = id;
      });
      addSlider("Surfer Position x", -3.2, 3.2, 0.02, state.calc.x, (v) => fmt(v), (v) => { state.calc.x = v; });
      addSlider("Riemann Slices (N)", 4, 80, 1, state.calc.n, (v) => `${Math.round(v)} bars`, (v) => { state.calc.n = Math.round(v); });
      addSlider("Upper Integral Limit b", -2.0, 3.4, 0.05, state.calc.b, (v) => fmt(v), (v) => { state.calc.b = v; });
      addButtons("Visual Layers", [
        { id: "deriv", label: state.calc.showDeriv ? "Hide f'(x) Curve" : "Show f'(x) Curve", extra: "pm-btn--magenta" }
      ], null, () => { state.calc.showDeriv = !state.calc.showDeriv; });
    } else if (labId === "linear") {
      const presets = [
        { id: "ident", label: "Identity", m: [1, 0, 0, 1] },
        { id: "rot45", label: "Rotate 45°", m: [0.71, -0.71, 0.71, 0.71] },
        { id: "shear", label: "Shear", m: [1, 1.2, 0, 1] },
        { id: "reflect", label: "Flip (det<0)", m: [0.6, 0.8, 0.8, -0.6] },
        { id: "collapse", label: "Collapse (det=0)", m: [1.4, 0.7, 0.8, 0.4] },
        { id: "hyper", label: "Hyperbolic", m: [1.6, 0.5, 0.5, 0.8] }
      ];
      addButtons("Matrix Presets", presets.map((p) => ({ id: p.id, label: p.label })), null, (id) => {
        const p = presets.find((x) => x.id === id);
        if (p) {
          [state.lin.a, state.lin.b, state.lin.c, state.lin.d] = p.m;
        }
      });
      addSlider("î x-coord (a)", -2.5, 2.5, 0.05, state.lin.a, fmt, (v) => { state.lin.a = v; });
      addSlider("î y-coord (c)", -2.5, 2.5, 0.05, state.lin.c, fmt, (v) => { state.lin.c = v; });
      addSlider("ĵ x-coord (b)", -2.5, 2.5, 0.05, state.lin.b, fmt, (v) => { state.lin.b = v; });
      addSlider("ĵ y-coord (d)", -2.5, 2.5, 0.05, state.lin.d, fmt, (v) => { state.lin.d = v; });
      addButtons("Overlaid Guides", [
        { id: "eigen", label: state.lin.showEigen ? "Eigenvectors: ON" : "Eigenvectors: OFF", extra: state.lin.showEigen ? "is-active" : "" },
        { id: "sq", label: state.lin.showUnitSquare ? "Unit Area: ON" : "Unit Area: OFF", extra: state.lin.showUnitSquare ? "is-active" : "" }
      ], null, (id) => {
        if (id === "eigen") state.lin.showEigen = !state.lin.showEigen;
        if (id === "sq") state.lin.showUnitSquare = !state.lin.showUnitSquare;
      });
    } else if (labId === "fourier") {
      addButtons("Epicycle Shape", [
        { id: "vorathEye", label: "Cosmic Eye" },
        { id: "heart", label: "Heart" },
        { id: "star", label: "5-Point Star" },
        { id: "square", label: "Square" },
        { id: "trefoil", label: "Trefoil Knot" }
      ], state.fourier.drawMode ? null : state.fourier.presetId, (id) => {
        initFourierPreset(id);
      });
      addButtons("Custom Sketch Mode", [
        {
          id: "draw",
          label: state.fourier.drawMode ? "Drawing Active — Sketch on Canvas!" : "Draw Your Own Shape!",
          extra: "pm-btn--gold"
        },
        { id: "clear", label: "Restart Trace", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "draw") {
          state.fourier.drawMode = !state.fourier.drawMode;
          state.fourier.rawDraw = [];
        } else {
          state.fourier.trace = [];
          state.fourier.t = 0;
        }
      });
      addSlider("Spinning Circles (Harmonics)", 1, Math.max(1, state.fourier.terms.length || 48), 1, state.fourier.harmonics,
        (v) => `${Math.round(v)} circles`,
        (v) => {
          state.fourier.harmonics = Math.round(v);
          state.fourier.trace = [];
        });
      addSlider("Orbit Speed", 0.2, 2.5, 0.1, state.fourier.speed, (v) => `${v.toFixed(1)}×`, (v) => { state.fourier.speed = v; });
    } else if (labId === "diffeq") {
      addButtons("Dynamical System", [
        { id: "pendulum", label: "Pendulum" },
        { id: "predatorPrey", label: "Fox & Rabbit" },
        { id: "vanderpol", label: "Heartbeat Cycle" },
        { id: "linearBifurcation", label: "Spiral Bifurcation" },
        { id: "duffing", label: "Magnet Trap" }
      ], state.ode.systemId, (id) => {
        state.ode.systemId = id;
        state.ode.param = M.ODE_SYSTEMS[id].paramDefault;
        state.ode.seenNegTau = false;
        state.ode.seenPosTau = false;
        seedOdeParticles(id);
      });
      const sys = M.ODE_SYSTEMS[state.ode.systemId];
      addSlider(sys.paramLabel, sys.paramMin, sys.paramMax, 0.05, state.ode.param, fmt, (v) => {
        state.ode.param = v;
        if (state.ode.systemId === "linearBifurcation") {
          if (v <= -0.15) state.ode.seenNegTau = true;
          if (v >= 0.15) state.ode.seenPosTau = true;
        }
      });
      addButtons("Flow Controls", [
        { id: "seed", label: "Drop 5 New Probes", extra: "pm-btn--gold" },
        { id: "clear", label: "Clear Trails", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "seed") seedOdeParticles(state.ode.systemId);
        if (id === "clear") state.ode.particles = [];
      });
    } else if (labId === "multivariable") {
      addButtons("3D Loss Landscape", [
        { id: "twinValley", label: "Twin Basin" },
        { id: "saddle", label: "Pringles Saddle" },
        { id: "rosenbrock", label: "Rosenbrock Canyon" },
        { id: "ripple", label: "Quantum Ripple" }
      ], state.multi.surfaceId, (id) => {
        state.multi.surfaceId = id;
        dropMarble(1.25, 0.95);
      });
      addButtons("Optimizer Direction", [
        { id: "descent", label: "Gradient Descent (-∇f)" },
        { id: "ascent", label: "Gradient Ascent (+∇f)" }
      ], state.multi.mode, (id) => {
        state.multi.mode = id;
        state.multi.running = true;
      });
      addSlider("Learning Rate η", 0.02, 0.55, 0.01, state.multi.lr, fmt, (v) => { state.multi.lr = v; });
      addButtons("Marble Controls", [
        { id: "drop", label: "Random Drop", extra: "pm-btn--gold" },
        { id: "toggle", label: state.multi.running ? "Pause Marble" : "Resume Marble", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "drop") dropMarble((Math.random() - 0.5) * 3.8, (Math.random() - 0.5) * 3.8);
        if (id === "toggle") state.multi.running = !state.multi.running;
      });
    } else if (labId === "probability") {
      addButtons("Galton Orb Launcher (CLT)", [
        { id: "d10", label: "+15 Orbs", extra: "pm-btn--gold" },
        { id: "d100", label: "+150 Orbs", extra: "pm-btn--gold" },
        { id: "reset", label: "Reset Board", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "d10") dropGaltonOrbs(15);
        if (id === "d100") dropGaltonOrbs(150);
        if (id === "reset") resetGalton();
      });
      addSlider("Galton Bias p (Right Turn)", 0.15, 0.85, 0.05, state.prob.p, (v) => `${Math.round(v * 100)}%`, (v) => {
        state.prob.p = v;
        resetGalton();
        dropGaltonOrbs(35);
      });
      addSlider("Bayes: True Base Rate", 0.005, 0.35, 0.005, state.prob.prevalence, (v) => `${(v * 100).toFixed(1)}%`, (v) => { state.prob.prevalence = v; });
      addSlider("Bayes: Test Sensitivity", 0.60, 0.99, 0.01, state.prob.sensitivity, (v) => `${Math.round(v * 100)}%`, (v) => { state.prob.sensitivity = v; });
      addSlider("Bayes: False Alarm Rate", 0.01, 0.25, 0.01, state.prob.fpr, (v) => `${Math.round(v * 100)}%`, (v) => { state.prob.fpr = v; });
    }

    elControls.appendChild(group);
  }

  // ---------------------------------------------------------------------------
  // TELEMETRY & EXPLANATION PANEL UPDATER
  // ---------------------------------------------------------------------------
  function setTelemetry(items) {
    elTelemetry.innerHTML = items.map((it) =>
      `<div class="pm-metric"><span class="pm-metric-label">${it.label}</span><span class="pm-metric-val">${it.val}</span></div>`
    ).join("");
  }

  function updateSideText() {
    const labId = state.activeLab;
    const meta = LAB_META[labId];
    elTitle.textContent = meta.title;
    elLevel.textContent = meta.level;
    elHint.textContent = meta.hint;
    elQuestTitle.textContent = meta.questTitle;
    elQuestDesc.textContent = meta.questDesc;

    let formulaText = "";
    let worldText = "";
    let questOk = false;
    let questProgress = "";

    if (labId === "calculus") {
      const curve = M.CALC_CURVES[state.calc.curveId];
      const res = M.integrateCurve(state.calc.curveId, state.calc.a, state.calc.b, state.calc.n, state.calc.method);
      const slope = curve.df(state.calc.x);
      setTelemetry([
        { label: "Position x", val: fmt(state.calc.x) },
        { label: "Slope f'(x)", val: fmt(slope) },
        { label: `Area (${state.calc.n} bars)`, val: fmt(res.approx) },
        { label: "Exact Error", val: res.error.toFixed(4) }
      ]);
      formulaText = meta.explain.math({ ...state.calc, curve }, res);
      worldText = meta.explain.world({ curve });
      const flatOk = Math.abs(slope) < 0.12;
      const errOk = res.error < 0.03;
      questOk = flatOk && errOk;
      questProgress = `Flat Peak (|f'|<0.12): ${flatOk ? "DONE" : `now ${Math.abs(slope).toFixed(2)}`}  ·  Area Err (<0.03): ${errOk ? "DONE" : res.error.toFixed(3)}`;
    } else if (labId === "linear") {
      const info = M.analyzeMatrix2x2(state.lin.a, state.lin.b, state.lin.c, state.lin.d);
      setTelemetry([
        { label: "det(A) Area", val: fmt(info.det) },
        { label: "Trace tr(A)", val: fmt(info.trace) },
        { label: "Matrix Rank", val: `${info.rank}D` },
        { label: "Eigenvalues", val: info.eigenType === "complex_conjugate" ? "Complex Rotate" : `${fmt(info.eigenvalues[0].re)}, ${fmt(info.eigenvalues[1].re)}` }
      ]);
      formulaText = meta.explain.math(state.lin, info);
      worldText = meta.explain.world();
      questOk = Math.abs(info.det) < 0.08;
      questProgress = questOk
        ? "SINGULARITY LOCKED! 2D plane squashed onto 1D line!"
        : `Current |det(A)| = ${Math.abs(info.det).toFixed(2)} — drag î & ĵ onto the same line until < 0.08!`;
    } else if (labId === "fourier") {
      const top = state.fourier.terms[0];
      setTelemetry([
        { label: "Active Circles", val: `${state.fourier.harmonics}` },
        { label: "Dominant Freq", val: top ? `k = ${top.freq}` : "0" },
        { label: "Mode", val: state.fourier.drawMode ? "Freehand" : state.fourier.presetId },
        { label: "Phase θ", val: `${((state.fourier.t % (2 * Math.PI)) * 180 / Math.PI).toFixed(0)}°` }
      ]);
      formulaText = meta.explain.math(state.fourier);
      worldText = meta.explain.world();
      questOk = state.fourier.harmonics >= 18 || state.fourier.customDrawn;
      questProgress = questOk
        ? (state.fourier.customDrawn ? "CUSTOM FOURIER SHAPE RECONSTRUCTED!" : "HIGH-HARMONIC LOCK ACHIEVED!")
        : `Circles: ${state.fourier.harmonics} / 18  (or switch to Freehand Draw!)`;
    } else if (labId === "diffeq") {
      const sys = M.ODE_SYSTEMS[state.ode.systemId];
      const regime = state.ode.systemId === "linearBifurcation"
        ? (state.ode.param < -0.05 ? "Stable Sink" : (state.ode.param > 0.05 ? "Unstable Source" : "Center Orbit"))
        : "Active Flow";
      setTelemetry([
        { label: "System", val: sys.id },
        { label: sys.paramLabel, val: fmt(state.ode.param) },
        { label: "RK4 Probes", val: `${state.ode.particles.length}` },
        { label: "Regime", val: regime }
      ]);
      formulaText = meta.explain.math({ ...state.ode, sys });
      worldText = meta.explain.world({ sys });
      questOk = state.ode.systemId === "linearBifurcation" && state.ode.seenNegTau && state.ode.seenPosTau && state.ode.particles.length >= 3;
      questProgress = state.ode.systemId !== "linearBifurcation"
        ? "Switch to 'Spiral Bifurcation' to unlock the stability flip quest!"
        : `Sink (τ<0): ${state.ode.seenNegTau ? "DONE" : "slide left"} · Source (τ>0): ${state.ode.seenPosTau ? "DONE" : "slide right"} · Probes: ${state.ode.particles.length}/3`;
    } else if (labId === "multivariable") {
      const surf = M.SURFACES[state.multi.surfaceId];
      const g = surf.grad(state.multi.mx, state.multi.my);
      const gnorm = Math.hypot(g.gx, g.gy);
      setTelemetry([
        { label: "Marble (x, y)", val: `(${fmt(state.multi.mx)}, ${fmt(state.multi.my)})` },
        { label: "Height f(x,y)", val: fmt(surf.f(state.multi.mx, state.multi.my)) },
        { label: "|∇f| Slope", val: fmt(gnorm) },
        { label: "Step Size η", val: fmt(state.multi.lr) }
      ]);
      formulaText = meta.explain.math({ ...state.multi, surf });
      worldText = meta.explain.world({ surf });
      const nearMin = surf.globalMin
        ? Math.hypot(state.multi.mx - surf.globalMin.x, state.multi.my - surf.globalMin.y) < 0.35
        : false;
      questOk = state.multi.mode === "descent" && gnorm < 0.08 && nearMin;
      questProgress = surf.globalMin
        ? `|∇f| = ${gnorm.toFixed(3)} (target < 0.08) · Distance to Basin: ${Math.hypot(state.multi.mx - surf.globalMin.x, state.multi.my - surf.globalMin.y).toFixed(2)}`
        : "Saddle has no global minimum — switch to Twin Basin or Rosenbrock Canyon to land in a basin!";
    } else if (labId === "probability") {
      const b = M.bayesBreakdown(state.prob.prevalence, state.prob.sensitivity, state.prob.fpr);
      setTelemetry([
        { label: "Galton Drops", val: `${state.prob.totalDropped}` },
        { label: "CLT Mean μ", val: fmt(state.prob.rows * state.prob.p) },
        { label: "Bayes P(True|+)", val: `${(b.posteriorPositive * 100).toFixed(1)}%` },
        { label: "False Alarms", val: `${(b.fp * 100).toFixed(1)}%` }
      ]);
      formulaText = meta.explain.math(state.prob, b);
      worldText = meta.explain.world();
      const cltOk = state.prob.totalDropped >= 150;
      const paradoxOk = state.prob.sensitivity >= 0.95 && b.posteriorPositive < 0.25;
      questOk = cltOk && paradoxOk;
      questProgress = `Orbs: ${state.prob.totalDropped}/150  ·  Paradox (Sens≥95% & P(True|+)<25%): ${paradoxOk ? "PROVED!" : `now ${(b.posteriorPositive * 100).toFixed(1)}%`}`;
    }

    if (questOk) markCleared(labId);
    const isDone = Boolean(state.mastery[labId]);
    elQuestCard.classList.toggle("is-cleared", isDone);
    elQuestStatus.textContent = isDone ? `✓ CLEARED · ${questProgress}` : questProgress;

    if (state.explainTab === "plain") {
      elExplainBody.textContent = meta.explain.plain;
    } else if (state.explainTab === "math") {
      elExplainBody.textContent = "Live substituted formula values update at 60fps as you manipulate the visual controls:";
    } else {
      elExplainBody.textContent = worldText;
    }
    elFormulaBox.textContent = formulaText;
  }

  // ---------------------------------------------------------------------------
  // CANVAS RENDERERS FOR ALL 6 LABS
  // ---------------------------------------------------------------------------
  function drawGrid(w, h, mapX, mapY, xMin, xMax, yMin, yMax) {
    ctx.save();
    ctx.strokeStyle = "rgba(157, 78, 221, 0.22)";
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      const px = mapX(x);
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      const py = mapY(y);
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
    }
    // Axes
    ctx.strokeStyle = "rgba(245, 197, 66, 0.65)";
    ctx.lineWidth = 1.6;
    const ox = mapX(0), oy = mapY(0);
    ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
    ctx.restore();
  }

  // LAB 1: CALCULUS RENDERER
  function renderCalculus(w, h) {
    const curve = M.CALC_CURVES[state.calc.curveId];
    const [xMin, xMax] = curve.domain;
    const [yMin, yMax] = curve.yRange;
    const pad = 34;
    const mapX = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
    const mapY = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);

    drawGrid(w, h, mapX, mapY, xMin, xMax, yMin, yMax);

    // Riemann Integral Bars
    const res = M.integrateCurve(state.calc.curveId, state.calc.a, state.calc.b, state.calc.n, state.calc.method);
    const y0px = mapY(0);
    res.bars.forEach((bar) => {
      const x0p = mapX(bar.x0);
      const x1p = mapX(bar.x1);
      const positive = bar.height >= 0;
      ctx.fillStyle = positive ? "rgba(16, 245, 168, 0.25)" : "rgba(255, 42, 133, 0.25)";
      ctx.strokeStyle = positive ? "rgba(16, 245, 168, 0.85)" : "rgba(255, 42, 133, 0.85)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      if (state.calc.method === "trapezoid") {
        ctx.moveTo(x0p, y0px);
        ctx.lineTo(x0p, mapY(bar.y0));
        ctx.lineTo(x1p, mapY(bar.y1));
        ctx.lineTo(x1p, y0px);
        ctx.closePath();
      } else {
        const hp = mapY(bar.height);
        ctx.rect(x0p, Math.min(y0px, hp), Math.max(1, x1p - x0p), Math.abs(hp - y0px));
      }
      ctx.fill();
      ctx.stroke();
    });

    // Optional Derivative Curve f'(x)
    if (state.calc.showDeriv) {
      ctx.save();
      ctx.strokeStyle = "#FF2A85";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = xMin + (i / 220) * (xMax - xMin);
        const px = mapX(x);
        const py = mapY(curve.df(x));
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Main Function Curve f(x)
    ctx.save();
    ctx.strokeStyle = "#00E5FF";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "#00E5FF";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const px = mapX(x);
      const py = mapY(curve.f(x));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Tangent Laser & Surfer Dot
    const sx = state.calc.x;
    const sy = curve.f(sx);
    const slope = curve.df(sx);
    const tx1 = sx - 1.15;
    const ty1 = sy + slope * (tx1 - sx);
    const tx2 = sx + 1.15;
    const ty2 = sy + slope * (tx2 - sx);

    ctx.save();
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 2.8;
    ctx.shadowColor = "#F5C542";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(mapX(tx1), mapY(ty1));
    ctx.lineTo(mapX(tx2), mapY(ty2));
    ctx.stroke();

    // Surfer point
    const spx = mapX(sx);
    const spy = mapY(sy);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(spx, spy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Slope callout badge
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#050508";
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 1.5;
    const tag = `slope = ${fmt(slope)}`;
    const tw = ctx.measureText(tag).width + 24;
    const bx = Math.min(w - tw - 12, Math.max(12, spx + 12));
    const by = Math.max(14, Math.min(h - 36, spy - 34));
    ctx.beginPath(); ctx.roundRect(bx, by, tw, 26, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5C542";
    ctx.font = "800 12px monospace";
    ctx.fillText(tag, bx + 10, by + 17);
    ctx.restore();

    // Legend
    ctx.fillStyle = "#00E5FF"; ctx.font = "800 12px sans-serif";
    ctx.fillText("— f(x)", 16, 20);
    ctx.fillStyle = "#FF2A85";
    ctx.fillText("-- f'(x) Slope", 74, 20);
    ctx.fillStyle = "#10F5A8";
    ctx.fillText("■ ∫ Area", 174, 20);
  }

  // LAB 2: LINEAR ALGEBRA RENDERER
  function renderLinear(w, h) {
    const scale = Math.min(w, h) / 7.5;
    const cx = w / 2;
    const cy = h / 2;
    const toScr = (x, y) => ({ x: cx + x * scale, y: cy - y * scale });
    const { a, b, c, d } = state.lin;
    const info = M.analyzeMatrix2x2(a, b, c, d);

    // Background faint original reference grid
    ctx.save();
    ctx.strokeStyle = "rgba(157, 78, 221, 0.16)";
    ctx.lineWidth = 1;
    for (let k = -5; k <= 5; k++) {
      const p1 = toScr(k, -5), p2 = toScr(k, 5);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      const q1 = toScr(-5, k), q2 = toScr(5, k);
      ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
    }

    // Transformed Neon Grid
    for (let k = -4; k <= 4; k++) {
      const v1 = M.applyMatrix2x2(a, b, c, d, k, -4);
      const v2 = M.applyMatrix2x2(a, b, c, d, k, 4);
      const s1 = toScr(v1.x, v1.y), s2 = toScr(v2.x, v2.y);
      ctx.strokeStyle = k === 0 ? "rgba(255, 42, 133, 0.7)" : "rgba(0, 229, 255, 0.34)";
      ctx.lineWidth = k === 0 ? 2 : 1.1;
      ctx.beginPath(); ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); ctx.stroke();

      const h1 = M.applyMatrix2x2(a, b, c, d, -4, k);
      const h2 = M.applyMatrix2x2(a, b, c, d, 4, k);
      const r1 = toScr(h1.x, h1.y), r2 = toScr(h2.x, h2.y);
      ctx.strokeStyle = k === 0 ? "rgba(0, 229, 255, 0.7)" : "rgba(255, 42, 133, 0.3)";
      ctx.lineWidth = k === 0 ? 2 : 1.1;
      ctx.beginPath(); ctx.moveTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.stroke();
    }

    // Unit Square Determinant Parallelogram
    if (state.lin.showUnitSquare) {
      const o = toScr(0, 0);
      const pi = toScr(a, c);
      const pj = toScr(b, d);
      const pij = toScr(a + b, c + d);
      ctx.fillStyle = info.det >= 0 ? "rgba(245, 197, 66, 0.24)" : "rgba(255, 51, 85, 0.28)";
      ctx.strokeStyle = info.det >= 0 ? "#F5C542" : "#FF3355";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y); ctx.lineTo(pi.x, pi.y); ctx.lineTo(pij.x, pij.y); ctx.lineTo(pj.x, pj.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Eigenvector Laser Lines
    if (state.lin.showEigen && info.eigenvectors.length > 0) {
      info.eigenvectors.forEach((ev, idx) => {
        const p1 = toScr(-4.5 * ev.x, -4.5 * ev.y);
        const p2 = toScr(4.5 * ev.x, 4.5 * ev.y);
        ctx.strokeStyle = idx === 0 ? "#10F5A8" : "#F5C542";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        ctx.setLineDash([]);

        // Scaled eigenvector arrow
        const tip = toScr(ev.x * ev.lambda, ev.y * ev.lambda);
        drawArrow(toScr(0, 0), tip, idx === 0 ? "#10F5A8" : "#F5C542", 2.5);
      });
    }

    // Basis Arrows i_hat (cyan) & j_hat (magenta) with big drag handles
    const origin = toScr(0, 0);
    const iTip = toScr(a, c);
    const jTip = toScr(b, d);
    drawArrow(origin, iTip, "#00E5FF", 3.6);
    drawArrow(origin, jTip, "#FF2A85", 3.6);

    drawHandle(iTip.x, iTip.y, "#00E5FF", "î");
    drawHandle(jTip.x, jTip.y, "#FF2A85", "ĵ");

    ctx.fillStyle = info.det < 0 ? "#FF3355" : "#F5C542";
    ctx.font = "800 13px monospace";
    const statusLabel = info.orientation === "collapsed"
      ? "COLLAPSED TO 1D LINE (det = 0!)"
      : (info.orientation === "flipped" ? `ORIENTATION FLIPPED · det = ${fmt(info.det)}` : `AREA SCALE · det = ${fmt(info.det)}`);
    ctx.fillText(statusLabel, 16, 24);
    ctx.restore();
  }

  function drawArrow(from, to, color, width) {
    const ang = Math.atan2(to.y - from.y, to.x - from.x);
    const head = 11;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - head * Math.cos(ang - 0.42), to.y - head * Math.sin(ang - 0.42));
    ctx.lineTo(to.x - head * Math.cos(ang + 0.42), to.y - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawHandle(x, y, color, label) {
    ctx.save();
    ctx.fillStyle = "#050508";
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 12px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y + 1);
    ctx.restore();
  }

  // LAB 3: FOURIER EPICYCLES RENDERER
  function renderFourier(w, h, dt) {
    const cx = w * 0.5;
    const cy = h * 0.44;
    const scale = Math.min(w, h) * 0.31;

    // Subtle polar radar rings & crosshairs so spatial phase is immediately legible
    ctx.save();
    ctx.strokeStyle = "rgba(157, 78, 221, 0.2)";
    ctx.lineWidth = 1;
    [0.5, 1.0, 1.45].forEach((r) => {
      ctx.beginPath(); ctx.arc(cx, cy, r * scale, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.beginPath(); ctx.moveTo(24, cy); ctx.lineTo(w - 24, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 18); ctx.lineTo(cx, h - 94); ctx.stroke();
    ctx.restore();

    if (state.fourier.drawMode) {
      ctx.save();
      ctx.strokeStyle = "rgba(245, 197, 66, 0.55)";
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.setLineDash([]);
      ctx.fillStyle = "#F5C542";
      ctx.font = "800 14px sans-serif";
      ctx.fillText("FREEHAND DFT MODE: Click & drag a closed shape anywhere — release to compute epicycles!", 28, 42);
      if (state.fourier.rawDraw.length > 1) {
        ctx.strokeStyle = "#00E5FF";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        state.fourier.rawDraw.forEach((p, idx) => {
          const sx = cx + p.x * scale;
          const sy = cy + p.y * scale;
          if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (!state.paused) {
      state.fourier.t = (state.fourier.t + dt * 0.85 * state.fourier.speed) % (2 * Math.PI);
    }

    const ev = M.evalEpicycles(state.fourier.terms, state.fourier.t, state.fourier.harmonics);
    state.fourier.trace.push({ x: ev.x, y: ev.y });
    if (state.fourier.trace.length > 320) state.fourier.trace.shift();

    // Draw Spinning Epicycle Circles & Arms
    ctx.save();
    for (let i = 1; i < ev.joints.length; i++) {
      const prev = ev.joints[i - 1];
      const curr = ev.joints[i];
      const px = cx + prev.x * scale;
      const py = cy + prev.y * scale;
      const nx = cx + curr.x * scale;
      const ny = cy + curr.y * scale;
      const rad = curr.amp * scale;

      if (rad > 1.2) {
        ctx.strokeStyle = i <= 4 ? "rgba(245, 197, 66, 0.72)" : "rgba(0, 229, 255, 0.38)";
        ctx.lineWidth = i <= 4 ? 1.8 : 1.1;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
    }

    // Glowing Reconstructed Trace
    if (state.fourier.trace.length > 1) {
      ctx.strokeStyle = "#FF2A85";
      ctx.lineWidth = 3.8;
      ctx.shadowColor = "#FF2A85";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      state.fourier.trace.forEach((pt, idx) => {
        const sx = cx + pt.x * scale;
        const sy = cy + pt.y * scale;
        if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
    }

    // Pen tip
    const tipX = cx + ev.x * scale;
    const tipY = cy + ev.y * scale;
    ctx.fillStyle = "#10F5A8";
    ctx.shadowColor = "#10F5A8";
    ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(tipX, tipY, 7, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;

    // Live Frequency Spectrum Bar Chart along bottom (Top 12 Active Harmonics |c_k|)
    const specH = 68;
    const specTop = h - specH - 12;
    const specLeft = 20;
    const specW = w - 40;
    ctx.fillStyle = "rgba(10, 6, 24, 0.88)";
    ctx.strokeStyle = "rgba(0, 229, 255, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.fillRect(specLeft, specTop, specW, specH);
    ctx.strokeRect(specLeft, specTop, specW, specH);

    const shown = Math.min(12, state.fourier.harmonics, state.fourier.terms.length);
    const maxAmp = Math.max(0.05, state.fourier.terms[0] ? state.fourier.terms[0].amp : 1);
    const barSlot = (specW - 16) / 12;
    for (let i = 0; i < shown; i++) {
      const term = state.fourier.terms[i];
      const bh = Math.max(4, (term.amp / maxAmp) * (specH - 26));
      const bx = specLeft + 8 + i * barSlot + 3;
      const by = specTop + specH - 16 - bh;
      ctx.fillStyle = i < 3 ? "#F5C542" : "#00E5FF";
      ctx.fillRect(bx, by, Math.max(4, barSlot - 8), bh);
      ctx.fillStyle = "#E8E0FF";
      ctx.font = "700 10px monospace";
      ctx.fillText(`k${term.freq}`, bx, specTop + specH - 4);
    }
    ctx.fillStyle = "#F5C542";
    ctx.font = "800 11px sans-serif";
    ctx.fillText("LIVE FOURIER AMPLITUDE SPECTRUM |c_k| (Spinning Circle Radii)", specLeft + 10, specTop - 4);
    ctx.restore();
  }

  // LAB 4: DIFFERENTIAL EQUATIONS PHASE PORTRAIT
  function renderDiffEq(w, h) {
    const sys = M.ODE_SYSTEMS[state.ode.systemId];
    const [xMin, xMax, yMin, yMax] = sys.bounds;
    const pad = 34;
    const mapX = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
    const mapY = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);

    drawGrid(w, h, mapX, mapY, xMin, xMax, yMin, yMax);

    // Vector field arrows
    const cols = 19, rows = 13;
    ctx.save();
    for (let ix = 0; ix <= cols; ix++) {
      for (let iy = 0; iy <= rows; iy++) {
        const x = xMin + (ix / cols) * (xMax - xMin);
        const y = yMin + (iy / rows) * (yMax - yMin);
        const v = sys.field(x, y, state.ode.param);
        const mag = Math.hypot(v.dx, v.dy);
        if (mag < 1e-5) continue;
        const len = Math.min(18, 6 + 4.5 * Math.log1p(mag));
        const ux = (v.dx / mag) * len;
        const uy = -(v.dy / mag) * len;
        const px = mapX(x);
        const py = mapY(y);
        const heat = Math.min(1, mag / 4.0);
        ctx.strokeStyle = `rgba(${Math.round(0 + 255 * heat)}, ${Math.round(229 - 140 * heat)}, ${Math.round(255 - 120 * heat)}, 0.52)`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(px - ux * 0.4, py - uy * 0.4);
        ctx.lineTo(px + ux * 0.6, py + uy * 0.6);
        ctx.stroke();
      }
    }

    // Advance & Draw RK4 Particles
    state.ode.particles.forEach((p) => {
      if (!state.paused) {
        const next = M.rk4Step(state.ode.systemId, p.x, p.y, state.ode.param, 0.025);
        if (Number.isFinite(next.x) && Number.isFinite(next.y) && Math.hypot(next.x, next.y) < 30) {
          p.x = next.x;
          p.y = next.y;
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 220) p.trail.shift();
        }
      }
      if (p.trail.length > 1) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        p.trail.forEach((pt, idx) => {
          const sx = mapX(pt.x), sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(mapX(p.x), mapY(p.y), 5.5, 0, Math.PI * 2); ctx.fill();
    });

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#F5C542";
    ctx.font = "800 12px sans-serif";
    ctx.fillText(`${sys.xLabel} →`, w - 108, h - 10);
    ctx.fillText(`↑ ${sys.yLabel}`, 14, 20);
    ctx.restore();
  }

  // LAB 5: MULTIVARIABLE 3D SURFACE + CONTOUR HEATMAP
  function renderMultivariable(w, h) {
    const surf = M.SURFACES[state.multi.surfaceId];

    // Step Gradient Marble
    if (!state.paused && state.multi.running) {
      const step = M.gradientStep(state.multi.surfaceId, state.multi.mx, state.multi.my, state.multi.lr * 0.22, state.multi.mode);
      state.multi.mx = step.x;
      state.multi.my = step.y;
      state.multi.trail.push({ x: step.x, y: step.y });
      if (state.multi.trail.length > 140) state.multi.trail.shift();
    }

    const splitX = Math.floor(w * 0.57);
    const pad = 18;

    // LEFT: Interactive Rotatable 3D Wireframe Surface
    const cx3 = splitX * 0.5;
    const cy3 = h * 0.54;
    const sc3 = Math.min(splitX, h) * 0.16;
    const cosY = Math.cos(state.multi.yaw), sinY = Math.sin(state.multi.yaw);
    const cosP = Math.cos(state.multi.pitch), sinP = Math.sin(state.multi.pitch);

    const proj = (x, y, z) => {
      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      const rz = z * cosP - ry * sinP;
      const py = ry * cosP + z * sinP;
      return { x: cx3 + rx * sc3, y: cy3 - rz * sc3, depth: py };
    };

    const gridN = 20;
    ctx.save();
    for (let i = 0; i <= gridN; i++) {
      const u = -2.4 + (i / gridN) * 4.8;
      ctx.beginPath();
      for (let j = 0; j <= gridN; j++) {
        const v = -2.4 + (j / gridN) * 4.8;
        const z = Math.max(-2.2, Math.min(2.6, surf.f(u, v)));
        const p = proj(u, v, z);
        if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = "rgba(0, 229, 255, 0.42)";
      ctx.lineWidth = 1.15;
      ctx.stroke();

      ctx.beginPath();
      for (let j = 0; j <= gridN; j++) {
        const v = -2.4 + (j / gridN) * 4.8;
        const z = Math.max(-2.2, Math.min(2.6, surf.f(v, u)));
        const p = proj(v, u, z);
        if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = "rgba(255, 42, 133, 0.36)";
      ctx.stroke();
    }

    // Trail & Marble in 3D
    if (state.multi.trail.length > 1) {
      ctx.strokeStyle = "#F5C542";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      state.multi.trail.forEach((pt, idx) => {
        const z = Math.max(-2.2, Math.min(2.6, surf.f(pt.x, pt.y)));
        const p = proj(pt.x, pt.y, z + 0.08);
        if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    }
    const mz = Math.max(-2.2, Math.min(2.6, surf.f(state.multi.mx, state.multi.my)));
    const mp = proj(state.multi.mx, state.multi.my, mz + 0.12);
    ctx.fillStyle = "#10F5A8";
    ctx.shadowColor = "#10F5A8";
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(mp.x, mp.y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;

    // Divider
    ctx.strokeStyle = "rgba(245, 197, 66, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(splitX, 12); ctx.lineTo(splitX, h - 12); ctx.stroke();

    // RIGHT: Clickable 2D Contour Heatmap Radar
    const rx0 = splitX + pad;
    const ry0 = 32;
    const rSize = Math.min(w - rx0 - pad, h - ry0 - pad);
    const cells = 28;
    const cellW = rSize / cells;

    for (let ix = 0; ix < cells; ix++) {
      for (let iy = 0; iy < cells; iy++) {
        const x = -2.4 + ((ix + 0.5) / cells) * 4.8;
        const y = 2.4 - ((iy + 0.5) / cells) * 4.8;
        const z = surf.f(x, y);
        const norm = Math.max(0, Math.min(1, (z + 1.5) / 3.2));
        // Emerald (low valley) -> Indigo -> Magenta (high peak)
        const r = Math.round(16 + norm * 239);
        const g = Math.round(245 * (1 - norm * 0.82));
        const b = Math.round(168 - norm * 35);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(rx0 + ix * cellW, ry0 + iy * cellW, cellW + 0.6, cellW + 0.6);
      }
    }
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(rx0, ry0, rSize, rSize);

    // Marble on 2D contour + gradient arrow
    const m2x = rx0 + ((state.multi.mx + 2.4) / 4.8) * rSize;
    const m2y = ry0 + ((2.4 - state.multi.my) / 4.8) * rSize;
    const grad = surf.grad(state.multi.mx, state.multi.my);
    const gLen = Math.hypot(grad.gx, grad.gy);
    if (gLen > 0.01) {
      const sign = state.multi.mode === "ascent" ? 1 : -1;
      const dx = (sign * grad.gx / gLen) * 24;
      const dy = -(sign * grad.gy / gLen) * 24;
      drawArrow({ x: m2x, y: m2y }, { x: m2x + dx, y: m2y + dy }, "#FFFFFF", 2.4);
    }
    ctx.fillStyle = "#050508";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(m2x, m2y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#00E5FF"; ctx.font = "800 12px sans-serif";
    ctx.fillText("3D SURFACE (Drag to Rotate)", 14, 22);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("2D CONTOUR (Click to Drop Marble)", rx0, 22);
    ctx.restore();
  }

  // LAB 6: PROBABILITY GALTON BOARD + BAYES VISUAL RECTANGLE
  function renderProbability(w, h, dt) {
    const splitX = Math.floor(w * 0.54);
    const rows = state.prob.rows;

    // Advance Falling Orbs
    if (!state.paused) {
      for (let i = state.prob.orbs.length - 1; i >= 0; i--) {
        const orb = state.prob.orbs[i];
        orb.progress += dt * 7.5;
        if (orb.progress >= 1) {
          orb.progress = 0;
          if (Math.random() < state.prob.p) orb.col++;
          orb.row++;
          if (orb.row >= rows) {
            state.prob.bins[orb.col] = (state.prob.bins[orb.col] || 0) + 1;
            state.prob.totalDropped++;
            state.prob.orbs.splice(i, 1);
          }
        }
      }
    }

    ctx.save();
    // LEFT: Galton Board + Theoretical Normal Curve
    const padL = 22;
    const boardW = splitX - 2 * padL;
    const pegTop = 44;
    const pegH = h * 0.44;
    const histTop = pegTop + pegH + 14;
    const histH = h - histTop - 26;

    // Pegs
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c <= r; c++) {
        const px = padL + boardW * 0.5 + (c - r * 0.5) * (boardW / (rows + 2));
        const py = pegTop + (r / rows) * pegH;
        ctx.fillStyle = "rgba(245, 197, 66, 0.72)";
        ctx.beginPath(); ctx.arc(px, py, 2.7, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Active Orbs
    state.prob.orbs.forEach((orb) => {
      if (orb.progress < 0) return;
      const r = orb.row + orb.progress;
      const px = padL + boardW * 0.5 + (orb.col - r * 0.5) * (boardW / (rows + 2));
      const py = pegTop + (r / rows) * pegH;
      ctx.fillStyle = orb.color;
      ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
    });

    // Empirical Histogram + Binomial/Normal Bell Curve
    const binCount = rows + 1;
    const binW = boardW / binCount;
    const total = Math.max(1, state.prob.totalDropped);
    const maxPmf = Math.max(0.28, M.binomialPmf(rows, Math.round(rows * state.prob.p), state.prob.p) * 1.25);

    for (let k = 0; k < binCount; k++) {
      const frac = state.prob.bins[k] / total;
      const bh = Math.min(histH, (frac / maxPmf) * histH);
      const bx = padL + k * binW + 2;
      const by = histTop + histH - bh;
      ctx.fillStyle = "rgba(0, 229, 255, 0.48)";
      ctx.strokeStyle = "#00E5FF";
      ctx.lineWidth = 1.2;
      ctx.fillRect(bx, by, Math.max(2, binW - 4), bh);
      ctx.strokeRect(bx, by, Math.max(2, binW - 4), bh);
    }

    // Theoretical Normal Bell Curve Overlay
    const mu = rows * state.prob.p;
    const sigma = Math.sqrt(rows * state.prob.p * (1 - state.prob.p));
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 2.6;
    ctx.shadowColor = "#F5C542";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const xk = (i / 80) * rows;
      const pdf = M.normalPdf(xk, mu, sigma);
      const px = padL + (xk + 0.5) * binW;
      const py = histTop + histH - Math.min(histH, (pdf / maxPmf) * histH);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Divider
    ctx.strokeStyle = "rgba(245, 197, 66, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(splitX, 12); ctx.lineTo(splitX, h - 12); ctx.stroke();

    // RIGHT: Visual Bayes' Theorem Area Explorer
    const bx0 = splitX + 20;
    const by0 = 46;
    const bw = w - bx0 - 20;
    const bh = h - by0 - 58;
    const b = M.bayesBreakdown(state.prob.prevalence, state.prob.sensitivity, state.prob.fpr);

    // Visual width exaggerates tiny prevalence slightly ONLY with clear scale label? No — let's keep true proportional bar + zoomed Positive-Test comparison bar right below so students see BOTH true area AND why FP dwarfs TP!
    const prevW = Math.max(12, bw * b.prevalence);
    const nonPrevW = bw - prevW;
    const tpH = bh * 0.56 * b.sensitivity;
    const fnH = bh * 0.56 * (1 - b.sensitivity);
    const fpH = bh * 0.56 * b.falsePositiveRate;
    const tnH = bh * 0.56 * (1 - b.falsePositiveRate);

    // True Positive (Emerald)
    ctx.fillStyle = "#10F5A8";
    ctx.fillRect(bx0, by0, prevW, tpH);
    // False Negative (Violet)
    ctx.fillStyle = "#9D4EDD";
    ctx.fillRect(bx0, by0 + tpH, prevW, fnH);
    // False Positive (Magenta)
    ctx.fillStyle = "#FF2A85";
    ctx.fillRect(bx0 + prevW, by0, nonPrevW, fpH);
    // True Negative (Deep Obsidian Indigo)
    ctx.fillStyle = "#120B2E";
    ctx.fillRect(bx0 + prevW, by0 + fpH, nonPrevW, tnH);
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx0, by0, bw, bh * 0.56);

    // Zoomed "If You Tested POSITIVE" Split Bar
    const barY = by0 + bh * 0.56 + 34;
    const barH = 38;
    const realFrac = b.posteriorPositive;
    ctx.fillStyle = "#10F5A8";
    ctx.fillRect(bx0, barY, bw * realFrac, barH);
    ctx.fillStyle = "#FF2A85";
    ctx.fillRect(bx0 + bw * realFrac, barY, bw * (1 - realFrac), barH);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx0, barY, bw, barH);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 12px sans-serif";
    ctx.fillText("CENTRAL LIMIT THEOREM (Galton)", padL, 24);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("BAYES AREA PARADOX", bx0, 24);
    ctx.fillStyle = "#E8E0FF";
    ctx.font = "700 12px monospace";
    ctx.fillText(`Given a POSITIVE test result:`, bx0, barY - 10);
    ctx.fillStyle = "#10F5A8";
    ctx.fillText(`REAL HIT: ${(realFrac * 100).toFixed(1)}%`, bx0, barY + barH + 18);
    ctx.fillStyle = "#FF2A85";
    ctx.fillText(`FALSE ALARM: ${((1 - realFrac) * 100).toFixed(1)}%`, bx0 + bw * 0.48, barY + barH + 18);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // POINTER INTERACTIONS ON CANVAS (DRAG, CLICK, DRAW, ROTATE)
  // ---------------------------------------------------------------------------
  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width, h: rect.height };
  }

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    const p = getPointerPos(e);
    const lab = state.activeLab;

    if (lab === "calculus") {
      state.calc.dragging = true;
      updateCalcDrag(p);
    } else if (lab === "linear") {
      const scale = Math.min(p.w, p.h) / 7.5;
      const cx = p.w / 2, cy = p.h / 2;
      const ix = cx + state.lin.a * scale, iy = cy - state.lin.c * scale;
      const jx = cx + state.lin.b * scale, jy = cy - state.lin.d * scale;
      const di = Math.hypot(p.x - ix, p.y - iy);
      const dj = Math.hypot(p.x - jx, p.y - jy);
      state.lin.dragTarget = di <= dj ? "i" : "j";
      updateLinearDrag(p);
    } else if (lab === "fourier" && state.fourier.drawMode) {
      state.fourier.drawing = true;
      state.fourier.rawDraw = [];
      pushFourierDrawPoint(p);
    } else if (lab === "diffeq") {
      state.ode.dragging = true;
      spawnOdeAtPointer(p);
    } else if (lab === "multivariable") {
      const splitX = Math.floor(p.w * 0.57);
      if (p.x >= splitX) {
        dropMarbleFromRadar(p, splitX);
      } else {
        state.multi.dragging3D = true;
        state.multi.lastPtr = p;
      }
    } else if (lab === "probability") {
      dropGaltonOrbs(15);
      updateSideText();
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const p = getPointerPos(e);
    const lab = state.activeLab;
    if (lab === "calculus" && state.calc.dragging) {
      updateCalcDrag(p);
    } else if (lab === "linear" && state.lin.dragTarget) {
      updateLinearDrag(p);
    } else if (lab === "fourier" && state.fourier.drawing) {
      pushFourierDrawPoint(p);
    } else if (lab === "diffeq" && state.ode.dragging && Math.random() < 0.25) {
      spawnOdeAtPointer(p);
    } else if (lab === "multivariable" && state.multi.dragging3D && state.multi.lastPtr) {
      state.multi.yaw += (p.x - state.multi.lastPtr.x) * 0.012;
      state.multi.pitch = Math.max(0.15, Math.min(1.25, state.multi.pitch + (p.y - state.multi.lastPtr.y) * 0.01));
      state.multi.lastPtr = p;
    }
  });

  canvas.addEventListener("pointerup", () => {
    state.calc.dragging = false;
    state.lin.dragTarget = null;
    state.ode.dragging = false;
    state.multi.dragging3D = false;
    if (state.fourier.drawing) {
      state.fourier.drawing = false;
      if (state.fourier.rawDraw.length >= 12) {
        state.fourier.terms = M.computeDFT(state.fourier.rawDraw, 48);
        state.fourier.harmonics = Math.min(28, state.fourier.terms.length);
        state.fourier.drawMode = false;
        state.fourier.customDrawn = true;
        state.fourier.trace = [];
        state.fourier.t = 0;
        buildControls("fourier");
        updateSideText();
      }
    }
  });

  function updateCalcDrag(p) {
    const curve = M.CALC_CURVES[state.calc.curveId];
    const [xMin, xMax] = curve.domain;
    const pad = 34;
    const x = xMin + ((p.x - pad) / (p.w - 2 * pad)) * (xMax - xMin);
    state.calc.x = Math.max(xMin + 0.1, Math.min(xMax - 0.1, x));
    updateSideText();
  }

  function updateLinearDrag(p) {
    const scale = Math.min(p.w, p.h) / 7.5;
    const cx = p.w / 2, cy = p.h / 2;
    const vx = Math.max(-2.5, Math.min(2.5, (p.x - cx) / scale));
    const vy = Math.max(-2.5, Math.min(2.5, (cy - p.y) / scale));
    if (state.lin.dragTarget === "i") {
      state.lin.a = vx; state.lin.c = vy;
    } else if (state.lin.dragTarget === "j") {
      state.lin.b = vx; state.lin.d = vy;
    }
    updateSideText();
  }

  function pushFourierDrawPoint(p) {
    const scale = Math.min(p.w, p.h) * 0.34;
    const nx = (p.x - p.w * 0.5) / scale;
    const ny = (p.y - p.h * 0.5) / scale;
    const last = state.fourier.rawDraw[state.fourier.rawDraw.length - 1];
    if (!last || Math.hypot(nx - last.x, ny - last.y) > 0.04) {
      state.fourier.rawDraw.push({ x: nx, y: ny });
    }
  }

  function spawnOdeAtPointer(p) {
    const sys = M.ODE_SYSTEMS[state.ode.systemId];
    const [xMin, xMax, yMin, yMax] = sys.bounds;
    const pad = 34;
    const x = xMin + ((p.x - pad) / (p.w - 2 * pad)) * (xMax - xMin);
    const y = yMax - ((p.y - pad) / (p.h - 2 * pad)) * (yMax - yMin);
    const colors = ["#00E5FF", "#FF2A85", "#10F5A8", "#F5C542", "#9D4EDD"];
    state.ode.particles.push({
      x, y,
      color: colors[state.ode.particles.length % colors.length],
      trail: [{ x, y }]
    });
    if (state.ode.particles.length > 24) state.ode.particles.shift();
    updateSideText();
  }

  function dropMarbleFromRadar(p, splitX) {
    const pad = 18;
    const rx0 = splitX + pad;
    const ry0 = 32;
    const rSize = Math.min(p.w - rx0 - pad, p.h - ry0 - pad);
    const nx = -2.4 + ((p.x - rx0) / rSize) * 4.8;
    const ny = 2.4 - ((p.y - ry0) / rSize) * 4.8;
    dropMarble(nx, ny);
    updateSideText();
  }

  // ---------------------------------------------------------------------------
  // TAB SWITCHING & MAIN ANIMATION LOOP
  // ---------------------------------------------------------------------------
  function selectLab(labId) {
    if (!LAB_META[labId]) return;
    state.activeLab = labId;
    document.querySelectorAll(".pm-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.getAttribute("data-lab") === labId ? "true" : "false");
    });
    if (window.location.hash !== `#${labId}`) {
      try { window.history.replaceState(null, "", `#${labId}`); } catch (_) {}
    }
    buildControls(labId);
    updateSideText();
  }

  document.querySelectorAll(".pm-tab").forEach((btn) => {
    btn.addEventListener("click", () => selectLab(btn.getAttribute("data-lab")));
  });

  document.querySelectorAll(".pm-explain-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.explainTab = btn.getAttribute("data-explain");
      document.querySelectorAll(".pm-explain-tab").forEach((b) => {
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      updateSideText();
    });
  });

  const printBtn = document.getElementById("print-study-sheet");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Initial setup
  initFourierPreset("vorathEye");
  seedOdeParticles("pendulum");
  dropMarble(1.35, 1.05);
  dropGaltonOrbs(45);
  updateMasteryUI();

  const initialHash = (window.location.hash || "").replace("#", "");
  selectLab(LAB_META[initialHash] ? initialHash : "calculus");

  let lastTs = performance.now();
  let telemetryCounter = 0;

  function tick(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    state.time += dt;

    const { w, h } = resizeCanvas();
    ctx.fillStyle = "#050508";
    ctx.fillRect(0, 0, w, h);

    if (state.activeLab === "calculus") renderCalculus(w, h);
    else if (state.activeLab === "linear") renderLinear(w, h);
    else if (state.activeLab === "fourier") renderFourier(w, h, dt);
    else if (state.activeLab === "diffeq") renderDiffEq(w, h);
    else if (state.activeLab === "multivariable") renderMultivariable(w, h);
    else if (state.activeLab === "probability") renderProbability(w, h, dt);

    telemetryCounter++;
    if (telemetryCounter % 12 === 0 && (state.activeLab === "fourier" || state.activeLab === "multivariable" || state.activeLab === "probability" || state.activeLab === "diffeq")) {
      updateSideText();
    }
    window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
})();
