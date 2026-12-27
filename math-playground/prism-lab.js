/* PRISM Math Playground — Interactive 6-Lab Visual Canvas Engine
 * Makes AP Calculus, Linear Algebra, Fourier/Complex, DiffEq, Multivariable & Probability
 * genuinely fun, tactile, and intuitive through direct manipulation + Field Challenges.
 */
(function () {
  "use strict";

  const M = window.PrismMathCore;
  if (!M) return;

  const STORAGE_KEY = "nsp_prism_math_mastery_v1";
  const SPEEDRUN_BEST_KEY = "nsp_prism_math_speedrun_best_v1";
  const LAB_ORDER = ["calculus", "linear", "fourier", "diffeq", "multivariable", "probability", "taylor", "neural", "graph", "quantum"];

  const LAB_META = {
    calculus: {
      num: "01 · AP CALC AB/BC",
      shortTitle: "Derivative & Integral Surf",
      title: "Calculus — Derivative Speedometer & Integral Area Surf",
      level: "AP Calculus AB / BC · Calc I–II",
      hint: "DRAG directly on the graph to surf the curve and watch the tangent laser, slope f'(x), and Riemann area respond live!",
      questTitle: "Field Challenge 01 · Peak Hunter & Riemann Lock",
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
      questTitle: "Field Challenge 02 · Dimension Crusher",
      questDesc: "Drag î and ĵ onto a single nonzero 1D line (near-Rank-1 collinearity: |det(A)| / (‖î‖·‖ĵ‖) < 0.06 with a nonzero column — zero matrix & small full-rank matrices do not count)!",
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
      questTitle: "Field Challenge 03 · Harmonic Sculptor",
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
      questTitle: "Field Challenge 04 · Bifurcation Flip",
      questDesc: "Select 'Spiral Bifurcation Dial', drop at least 3 probes, and slide Stability τ from negative (Sink) past 0 into positive (Unstable Source)!",
      explain: {
        plain: "A differential equation doesn't tell you WHERE you are — it gives you a compass at every point telling you which way to move next. Drop a boat anywhere on the arrow map and follow the current: that glowing trail IS the solution curve!",
        math: (s) =>
          `${s.sys.formula}\n` +
          `${s.sys.paramLabel} = ${fmt(s.param)}   |   Active RK4 Probes: ${s.particles.length}\n` +
          `4th-Order Runge-Kutta step dt = 0.025 (low-drift smooth flow)`,
        world: (s) => s.sys.realWorld
      }
    },
    multivariable: {
      num: "05 · CALC III & AI",
      shortTitle: "Gradient Descent 3D",
      title: "Multivariable Calculus — 3D Surfaces, Saddles & Gradient Descent",
      level: "Calculus III · Machine Learning Optimization",
      hint: "CLICK on the 2D contour radar (right) to drop a marble, or DRAG the 3D surface (left) to rotate the landscape in real time!",
      questTitle: "Field Challenge 05 · Beat the Valley",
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
      hint: "DROP 150+ glowing orbs on the left to watch this 10-row board settle onto its Binomial(10, p) shape (with the gold Normal Bell Curve overlay as its CLT approximation), then slide Bayes' Base Rate on the right to see why rare-event tests fool people!",
      questTitle: "Field Challenge 06 · Paradox Breaker",
      questDesc: "Drop at least 150 orbs into the Galton Board AND discover a Bayes Paradox setting where a ≥95% accurate test still has < 25% real probability!",
      explain: {
        plain: "Left side (Binomial & Central Limit Theorem): dropping more orbs makes this 10-row histogram settle onto the exact Binomial(10, p) distribution. The smooth gold Normal Bell Curve is the CLT approximation — it gets tighter as the number of peg rows grows, and visibly diverges at 10 rows when bias p is pushed far from 50%. Right side (Bayes' Theorem): when a condition is rare (1%), even a tiny 5% false-alarm rate creates far more false alarms than true hits!",
        math: (s, b) =>
          `CLT: μ = n·p = ${fmt(s.rows * s.p)},   σ = √(np(1-p)) = ${fmt(Math.sqrt(s.rows * s.p * (1 - s.p)))}   (Drops: ${s.totalDropped})\n` +
          `Bayes: P(True|+) = TP / (TP + FP) = ${(b.tp * 100).toFixed(2)}% / ${((b.tp + b.fp) * 100).toFixed(2)}% = ${(b.posteriorPositive * 100).toFixed(1)}%`,
        world: () => "Medical screening, spam filters, clinical trials, self-driving radar fusion, A/B testing, and Wall Street risk modeling."
      }
    },
    taylor: {
      num: "07 · CALC BC",
      shortTitle: "Taylor Series Sculptor",
      title: "Taylor Series — Sculpting Any Curve from a Single Point",
      level: "AP Calculus BC · Numerical Analysis",
      hint: "DRAG horizontally to move the magenta error probe x, and slide Degree N or Center a to watch the 24K gold polynomial hug f(x) inside its emerald Radius of Convergence!",
      questTitle: "Field Challenge 07 · Polynomial Precision Lock",
      questDesc: "Set Target to sin(x) or e^x, place Probe near x = 2.0 (±0.35), and boost Degree N or shift Center a until Taylor Error < 0.0100!",
      explain: {
        plain: "Match a curve's height, slope, bend, and wiggle at ONE anchor point a — and a simple polynomial wraps around impossible functions like sin(x) and e^x like liquid gold. Watch ln(1+x) explode right outside its Radius of Convergence!",
        math: (s, res) =>
          `${s.tgt.formula}\n` +
          `Anchor a = ${fmt(res.center)}   |   Degree N = ${s.degree}   |   Radius R = ${Number.isFinite(res.radius) ? fmt(res.radius) : "∞"}\n` +
          `At x = ${fmt(s.probeX)}:  P_N(x) = ${fmt(res.approx)}  vs  f(x) = ${fmt(res.exact)}  (Err: ${Number.isFinite(res.error) ? res.error.toFixed(4) : "diverged"})`,
        world: (s) => s.tgt.realWorld
      }
    },
    neural: {
      num: "08 · AI BACKPROP",
      shortTitle: "Live Neural Net Lab",
      title: "Neural Networks — Live 2→6→1 Backpropagation & Decision Boundaries",
      level: "College Machine Learning · Multivariable Chain Rule",
      hint: "CLICK on the 2D boundary heatmap (left) to drop new Cyan or Magenta training points, and watch live Backpropagation warp the decision surface and synapse weights at 60fps!",
      questTitle: "Field Challenge 08 · Crack the Non-Linear XOR",
      questDesc: "Train the live 2→6→1 neural net on the non-linear XOR or Concentric Circle dataset until Accuracy ≥ 95% AND Loss < 0.15!",
      explain: {
        plain: "A single straight line can NEVER separate XOR or a concentric circle. Stack 6 hidden neurons (each a tilted bendy crease) and let the Chain Rule nudge every weight downhill — watch a curved boundary emerge out of pure calculus!",
        math: (s) =>
          `Architecture: 2 inputs → 6 tanh hidden → 1 sigmoid output  (25 live weights)\n` +
          `Epoch: ${s.net.epoch}   |   Loss (BCE): ${s.lastLoss.toFixed(4)}   |   Accuracy: ${(s.lastAcc * 100).toFixed(1)}%\n` +
          `Backprop: ∂L/∂W₁ = (p − y) · W₂ · (1 − h²) · x   (lr η = ${fmt(s.lr)})`,
        world: () => "Image recognition, speech-to-text, autonomous perception, medical diagnostics, and the feed-forward layers inside every LLM."
      }
    },
    graph: {
      num: "09 · GRAPH CS",
      shortTitle: "Dijkstra vs. A* Maze",
      title: "Graph Theory & Search — Dijkstra Flood vs. A* Geometric Compass",
      level: "Discrete Math · College Computer Science & Robotics",
      hint: "CLICK & DRAG directly on the grid to paint Walls or Amber Swamp (cost 5), then race Dijkstra against A* to see how a compass heuristic slashes wasted search!",
      questTitle: "Field Challenge 09 · Outsmart Blind Search",
      questDesc: "Select U-Trap Wall or Labyrinth, run A* (Manhattan or Euclidean), and reach the exact shortest path while exploring FEWER nodes than Dijkstra!",
      explain: {
        plain: "Dijkstra spreads evenly like spilled water — guaranteed shortest path, but checks corridors going the wrong way. A* adds one smart clue: f(n) = distance so far g(n) + straight-line compass guess h(n). Same optimal gold path, way fewer cells checked!",
        math: (s) =>
          `Algorithm: ${s.algo.toUpperCase()}   |   f(n) = g(n) + h(n)\n` +
          `Path Cost: ${Number.isFinite(s.sol.pathCost) ? s.sol.pathCost : "BLOCKED"}   |   Explored: ${s.sol.exploredCount} cells  (Dijkstra: ${s.dijBench.exploredCount})\n` +
          `Savings vs Dijkstra: ${Math.max(0, Math.round((1 - s.sol.exploredCount / Math.max(1, s.dijBench.exploredCount)) * 100))}% fewer nodes explored`,
        world: () => "Google Maps & Waze GPS routing, video-game NPC pathfinding, warehouse robots, and internet packet routing."
      }
    },
    quantum: {
      num: "10 · QUANTUM",
      shortTitle: "Interference & Bloch",
      title: "Quantum Mechanics — Double-Slit Interference & 3D Qubit Bloch Sphere",
      level: "College Physics · Quantum Computing & Linear Algebra",
      hint: "SLIDE Relative Phase φ toward π (180°) to cancel the center bright fringe into pure darkness, and click unitary gates (H, X, Y, Z, S, T) to rotate the qubit on the 3D Bloch sphere!",
      questTitle: "Field Challenge 10 · Superposition & Dark Fringe",
      questDesc: "Hit Hadamard (H) so Qubit is in 50/50 superposition (|z| < 0.05) AND dial Double-Slit Phase φ so center fringe cancels to I(0) < 0.05!",
      explain: {
        plain: "Classical chances only add up. Quantum amplitudes are spinning complex arrows: align two waves crest-to-crest for blazing emerald peaks, or flip one by 180° (π) so two bright beams cancel into total black! On the right, unitary quantum gates spin a qubit cleanly across the 3D Bloch sphere.",
        math: (s, b, i0) =>
          `Double-Slit Center Intensity I(0) = |1 + e^(iφ)|² / 4 = ${i0.toFixed(3)}   (φ = ${(s.phase * 180 / Math.PI).toFixed(0)}°)\n` +
          `Qubit |ψ⟩:  P(|0⟩) = ${(b.p0 * 100).toFixed(1)}%,   P(|1⟩) = ${(b.p1 * 100).toFixed(1)}%\n` +
          `Bloch Vector (x, y, z) = (${fmt(b.x)}, ${fmt(b.y)}, ${fmt(b.z)})   |   Last Gate: ${s.lastGate}`,
        world: () => "Quantum computers (Shor's & Grover's algorithms), laser interferometers (LIGO gravitational waves), MRI spin resonance, and semiconductor tunneling."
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
  const PASSPORT_KEY = "nsp_stem_trilogy_passport_v1";

  function syncStemPassport(labId) {
    if (!labId || LAB_ORDER.indexOf(labId) === -1) return;
    try {
      if (window.NspStemPassport && typeof window.NspStemPassport.recordCleared === "function") {
        window.NspStemPassport.recordCleared("math", labId);
        return;
      }
      const raw = window.localStorage.getItem(PASSPORT_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const data = parsed && typeof parsed === "object" ? parsed : {};
      const mathList = Array.isArray(data.math) ? data.math : [];
      if (mathList.indexOf(labId) === -1) {
        mathList.push(labId);
        data.math = mathList;
        if (!Array.isArray(data.science)) data.science = [];
        if (!Array.isArray(data.cs)) data.cs = [];
        if (!Array.isArray(data.bio)) data.bio = [];
        window.localStorage.setItem(PASSPORT_KEY, JSON.stringify(data));
      }
    } catch (_) {}
  }

  function saveMastery(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (_) {}
    LAB_ORDER.forEach((id) => {
      if (obj && obj[id]) syncStemPassport(id);
    });
  }

  // Global App State
  const state = {
    activeLab: "calculus",
    explainTab: "plain",
    mastery: loadMastery(),
    time: 0,
    paused: false,
    // Lab 1: Calculus (start at low slice count & asymmetric bounds so neither quest half is pre-cleared)
    calc: {
      curveId: "cubic",
      x: 0.65,
      a: -2.2,
      b: 1.4,
      n: 4,
      method: "left",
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
      running: false,
      userDropped: false,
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
    },
    // Lab 7: Taylor Series
    taylor: {
      targetId: "sin",
      degree: 5,
      center: 0.0,
      probeX: 2.0,
      dragging: false
    },
    // Lab 8: Live Neural Network Backprop (starts paused so Quest 08 requires learner action)
    neural: {
      datasetId: "xor",
      dataset: [],
      net: null,
      lr: 0.42,
      training: false,
      userInteracted: false,
      paintLabel: 1,
      lastLoss: 0.69,
      lastAcc: 0.5
    },
    // Lab 9: Graph Pathfinding (starts on Dijkstra so Quest 09 requires switching to A*)
    graph: {
      presetId: "utrap",
      algo: "dijkstra",
      brush: "wall",
      grid: [],
      cols: 22,
      rows: 14,
      start: { c: 4, r: 7 },
      goal: { c: 18, r: 7 },
      sol: null,
      dijBench: null,
      animStep: 999,
      painting: false
    },
    // Lab 10: Quantum Interference & Qubit Bloch Sphere
    quantum: {
      slitSep: 1.6,
      wavelength: 0.65,
      phase: 0.0,
      qubit: null,
      lastGate: "INIT |0⟩"
    },
    // Arcade 60s Boss Speedrun State
    speedrun: {
      active: false,
      timeLeft: 60.0,
      score: 0,
      combo: 1,
      missionIdx: 0,
      best: (function () {
        try { return parseInt(window.localStorage.getItem(SPEEDRUN_BEST_KEY) || "0", 10) || 0; } catch (_) { return 0; }
      })()
    }
  };

  function initNeuralLab(datasetId, autoStart) {
    state.neural.datasetId = datasetId;
    state.neural.dataset = M.generateNeuralDataset(datasetId, 64);
    state.neural.net = M.createNeuralNet(6, 20261220 + datasetId.length * 13);
    const st = M.trainNeuralEpoch(state.neural.net, state.neural.dataset, state.neural.lr);
    state.neural.lastLoss = st.loss;
    state.neural.lastAcc = st.acc;
    state.neural.training = Boolean(autoStart);
  }

  function recomputeGraph(animate) {
    state.graph.sol = M.solveGraphPath(state.graph.grid, state.graph.start, state.graph.goal, state.graph.algo);
    state.graph.dijBench = M.solveGraphPath(state.graph.grid, state.graph.start, state.graph.goal, "dijkstra");
    state.graph.animStep = animate ? 1 : state.graph.sol.visitOrder.length;
  }

  function initGraphLab(presetId) {
    state.graph.presetId = presetId;
    const p = M.createGraphPreset(presetId, 22, 14);
    state.graph.cols = p.cols;
    state.graph.rows = p.rows;
    state.graph.grid = p.grid;
    state.graph.start = p.start;
    state.graph.goal = p.goal;
    recomputeGraph(true);
  }

  function initQuantumLab() {
    state.quantum.qubit = M.qubitFromAngles(0, 0);
    state.quantum.lastGate = "INIT |0⟩";
  }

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

  function dropMarble(x, y, fromUser) {
    state.multi.mx = Math.max(-2.4, Math.min(2.4, x));
    state.multi.my = Math.max(-2.4, Math.min(2.4, y));
    state.multi.trail = [{ x: state.multi.mx, y: state.multi.my }];
    if (fromUser !== false) {
      state.multi.userDropped = true;
      state.multi.running = true;
    } else {
      state.multi.running = false;
    }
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
    const w = Math.max(160, Math.round(rect.width));
    const h = Math.max(160, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function markCleared(labId) {
    syncStemPassport(labId);
    if (!state.mastery[labId]) {
      state.mastery[labId] = true;
      saveMastery(state.mastery);
      updateMasteryUI();
    }
  }

  // Hydrate shared STEM Passport from any already-cleared local math quests
  LAB_ORDER.forEach((id) => {
    if (state.mastery[id]) syncStemPassport(id);
  });

  function updateMasteryUI() {
    const clearedCount = LAB_ORDER.filter((id) => state.mastery[id]).length;
    if (elMasteryBadge) {
      elMasteryBadge.textContent = `Field Challenges: ${clearedCount} / ${LAB_ORDER.length} Cleared`;
    }
    const elBest = document.getElementById("speedrun-best-badge");
    if (elBest) {
      elBest.textContent = `Speedrun Best: ${state.speedrun.best} pts`;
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
        dropMarble(1.25, 0.95, true);
      });
      addButtons("Optimizer Direction", [
        { id: "descent", label: "Gradient Descent (-∇f)" },
        { id: "ascent", label: "Gradient Ascent (+∇f)" }
      ], state.multi.mode, (id) => {
        state.multi.mode = id;
        state.multi.userDropped = true;
        state.multi.running = true;
      });
      addSlider("Learning Rate η", 0.02, 0.55, 0.01, state.multi.lr, fmt, (v) => { state.multi.lr = v; state.multi.userDropped = true; state.multi.running = true; });
      addButtons("Marble Controls", [
        { id: "drop", label: "Random Drop", extra: "pm-btn--gold" },
        { id: "toggle", label: state.multi.running ? "Pause Marble" : "▶ Roll Marble", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "drop") dropMarble((Math.random() - 0.5) * 3.8, (Math.random() - 0.5) * 3.8, true);
        if (id === "toggle") {
          state.multi.running = !state.multi.running;
          if (state.multi.running) state.multi.userDropped = true;
        }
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
    } else if (labId === "taylor") {
      addButtons("Target Function f(x)", [
        { id: "sin", label: "sin(x)" },
        { id: "exp", label: "e^x" },
        { id: "cos", label: "cos(x)" },
        { id: "ln1p", label: "ln(1+x) [R=1+a]" },
        { id: "geom", label: "1/(1−0.5x) [Pole]" }
      ], state.taylor.targetId, (id) => {
        state.taylor.targetId = id;
        if (id === "ln1p") { state.taylor.center = 0.0; state.taylor.probeX = 0.7; }
        else if (id === "geom") { state.taylor.center = 0.0; state.taylor.probeX = 1.2; }
        else { state.taylor.probeX = 2.0; }
      });
      addSlider("Polynomial Degree N", 0, 15, 1, state.taylor.degree, (v) => `N = ${Math.round(v)}`, (v) => { state.taylor.degree = Math.round(v); });
      addSlider("Anchor Center a", -1.8, 1.8, 0.1, state.taylor.center, fmt, (v) => { state.taylor.center = v; });
      addSlider("Probe Point x", -3.0, 3.0, 0.05, state.taylor.probeX, fmt, (v) => { state.taylor.probeX = v; });
    } else if (labId === "neural") {
      addButtons("2D Classification Dataset", [
        { id: "xor", label: "XOR (Non-Linear)" },
        { id: "circle", label: "Concentric Circle" },
        { id: "moons", label: "Two Moons" },
        { id: "linear", label: "Linear Split" }
      ], state.neural.datasetId, (id) => {
        state.neural.userInteracted = true;
        initNeuralLab(id, true);
      });
      addButtons("Training Engine", [
        { id: "toggle", label: state.neural.training ? "Pause Training" : "▶ Start Training", extra: "pm-btn--gold" },
        { id: "step50", label: "+50 Epochs", extra: "pm-btn--gold" },
        { id: "reset", label: "Reset Weights", extra: "pm-btn--magenta" }
      ], null, (id) => {
        state.neural.userInteracted = true;
        if (id === "toggle") state.neural.training = !state.neural.training;
        else if (id === "step50") {
          for (let i = 0; i < 50; i++) {
            const st = M.trainNeuralEpoch(state.neural.net, state.neural.dataset, state.neural.lr);
            state.neural.lastLoss = st.loss;
            state.neural.lastAcc = st.acc;
          }
        } else if (id === "reset") {
          initNeuralLab(state.neural.datasetId, false);
        }
      });
      addButtons("Click-to-Add Point Class", [
        { id: "c1", label: "Add Cyan (Class 1)" },
        { id: "c0", label: "Add Magenta (Class 0)" }
      ], state.neural.paintLabel === 1 ? "c1" : "c0", (id) => {
        state.neural.paintLabel = id === "c1" ? 1 : 0;
      });
      addSlider("Learning Rate η", 0.05, 1.2, 0.05, state.neural.lr, fmt, (v) => { state.neural.lr = v; });
    } else if (labId === "graph") {
      addButtons("Search Algorithm", [
        { id: "dijkstra", label: "Dijkstra (Blind Flood)" },
        { id: "astar_manhattan", label: "A* (Manhattan)" },
        { id: "astar_euclid", label: "A* (Euclidean)" },
        { id: "greedy", label: "Greedy Best-First" }
      ], state.graph.algo, (id) => {
        state.graph.algo = id;
        recomputeGraph(true);
      });
      addButtons("Maze Preset", [
        { id: "utrap", label: "U-Trap Wall" },
        { id: "swamp", label: "Swamp Shortcut" },
        { id: "labyrinth", label: "Labyrinth" },
        { id: "open", label: "Open Arena" }
      ], state.graph.presetId, (id) => {
        initGraphLab(id);
      });
      addButtons("Paint Brush (Drag Grid)", [
        { id: "wall", label: "Wall (Blocked)" },
        { id: "swamp", label: "Swamp (Cost 5)" },
        { id: "erase", label: "Erase (Cost 1)" },
        { id: "replay", label: "Replay Wave", extra: "pm-btn--gold" }
      ], state.graph.brush, (id) => {
        if (id === "replay") recomputeGraph(true);
        else state.graph.brush = id;
      });
    } else if (labId === "quantum") {
      addButtons("Apply Unitary Qubit Gates", [
        { id: "H", label: "Hadamard (H)", extra: "pm-btn--gold" },
        { id: "X", label: "Pauli-X (Flip)" },
        { id: "Y", label: "Pauli-Y" },
        { id: "Z", label: "Pauli-Z (Phase)" },
        { id: "S", label: "S (90° Phase)" },
        { id: "T", label: "T (45° Phase)" },
        { id: "RESET", label: "Reset |0⟩", extra: "pm-btn--magenta" }
      ], null, (id) => {
        if (id === "RESET") {
          initQuantumLab();
        } else {
          state.quantum.qubit = M.applyQuantumGate(state.quantum.qubit, id);
          state.quantum.lastGate = `${id} Gate`;
        }
      });
      addSlider("Double-Slit Phase φ (Cancel at 180°)", 0, Math.PI * 2, 0.05, state.quantum.phase, (v) => `${Math.round((v * 180) / Math.PI)}°`, (v) => { state.quantum.phase = v; });
      addSlider("Slit Separation d", 0.6, 2.8, 0.1, state.quantum.slitSep, fmt, (v) => { state.quantum.slitSep = v; });
      addSlider("Wavelength λ", 0.35, 1.2, 0.05, state.quantum.wavelength, fmt, (v) => { state.quantum.wavelength = v; });
    }

    elControls.appendChild(group);
  }

  // ---------------------------------------------------------------------------
  // LIVE FIGURE NOTES & EXPLANATION UPDATER
  // ---------------------------------------------------------------------------
  function setTelemetry(items) {
    elTelemetry.innerHTML = items.map((it) =>
      `<span class="pm-note-item"><strong class="pm-note-label">${it.label}:</strong> <span class="pm-note-val">${it.val}</span></span>`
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
      const n1 = Math.hypot(state.lin.a, state.lin.c);
      const n2 = Math.hypot(state.lin.b, state.lin.d);
      const maxNorm = Math.max(n1, n2);
      const minNorm = Math.min(n1, n2);
      const exactZeroCol = minNorm < 1e-9;
      const normArea = exactZeroCol ? 0 : Math.abs(info.det) / (n1 * n2);
      questOk = maxNorm >= 0.5 && (exactZeroCol || normArea < 0.06);
      questProgress = questOk
        ? `NEAR-RANK-1 COLLAPSE LOCKED! (‖col‖ max=${maxNorm.toFixed(2)}, norm area=${normArea.toFixed(3)}; exact det=0 with nonzero column is Rank 1)`
        : `max‖col‖=${maxNorm.toFixed(2)} (≥0.50) · |det|/(‖î‖‖ĵ‖)=${normArea.toFixed(2)} (target <0.06) — align î & ĵ on one nonzero line!`;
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
      questOk = state.multi.userDropped && state.multi.mode === "descent" && gnorm < 0.08 && nearMin;
      questProgress = !surf.globalMin
        ? "Saddle has no global minimum — switch to Twin Basin or Rosenbrock Canyon to land in a basin!"
        : (!state.multi.userDropped
          ? "Click the contour map, press 'Random Drop', or press '▶ Roll Marble' to guide Gradient Descent into the valley!"
          : `|∇f| = ${gnorm.toFixed(3)} (target < 0.08) · Distance to Basin: ${Math.hypot(state.multi.mx - surf.globalMin.x, state.multi.my - surf.globalMin.y).toFixed(2)}`);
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
      const overallAcc = b.tp + b.tn;
      const paradoxOk = overallAcc >= 0.95 && state.prob.sensitivity >= 0.95 && b.posteriorPositive < 0.25;
      questOk = cltOk && paradoxOk;
      questProgress = `Orbs: ${state.prob.totalDropped}/150  ·  Overall Acc: ${(overallAcc * 100).toFixed(1)}% (≥95%) · P(True|+): ${(b.posteriorPositive * 100).toFixed(1)}% (<25%): ${paradoxOk ? "PROVED!" : "Keep tuning"}`;
    } else if (labId === "taylor") {
      const tgt = M.TAYLOR_TARGETS[state.taylor.targetId];
      const res = M.evalTaylor(state.taylor.targetId, state.taylor.center, state.taylor.degree, state.taylor.probeX);
      setTelemetry([
        { label: "Degree N", val: `N = ${state.taylor.degree}` },
        { label: "Anchor a", val: fmt(res.center) },
        { label: `P_N(${fmt(state.taylor.probeX)})`, val: fmt(res.approx) },
        { label: "Residual Err", val: Number.isFinite(res.error) ? res.error.toFixed(4) : "∞" }
      ]);
      formulaText = meta.explain.math({ ...state.taylor, tgt }, res);
      worldText = meta.explain.world({ tgt });
      const targetOk = state.taylor.targetId === "sin" || state.taylor.targetId === "exp";
      const probeOk = Math.abs(state.taylor.probeX - 2.0) <= 0.35;
      const errOk = Number.isFinite(res.error) && res.error < 0.01;
      questOk = targetOk && probeOk && errOk;
      questProgress = `Target (sin/e^x): ${targetOk ? "OK" : state.taylor.targetId} · x≈2: ${probeOk ? "OK" : fmt(state.taylor.probeX)} · Err<0.01: ${errOk ? "LOCKED!" : (Number.isFinite(res.error) ? res.error.toFixed(4) : "∞")}`;
    } else if (labId === "neural") {
      setTelemetry([
        { label: "Epoch", val: `${state.neural.net.epoch}` },
        { label: "Accuracy", val: `${(state.neural.lastAcc * 100).toFixed(1)}%` },
        { label: "BCE Loss", val: state.neural.lastLoss.toFixed(4) },
        { label: "Dataset", val: state.neural.datasetId.toUpperCase() }
      ]);
      formulaText = meta.explain.math(state.neural);
      worldText = meta.explain.world();
      const nonlin = state.neural.datasetId === "xor" || state.neural.datasetId === "circle";
      questOk = state.neural.userInteracted && nonlin && state.neural.lastAcc >= 0.95 && state.neural.lastLoss < 0.15;
      questProgress = !state.neural.userInteracted
        ? "Press '▶ Start Training' or '+50 Epochs' to train XOR / Circle to ≥95% Acc & Loss <0.15!"
        : `Dataset: ${state.neural.datasetId.toUpperCase()} · Acc: ${(state.neural.lastAcc * 100).toFixed(0)}%/95% · Loss: ${state.neural.lastLoss.toFixed(3)} (<0.15)`;
    } else if (labId === "graph") {
      const sol = state.graph.sol;
      const dij = state.graph.dijBench;
      const savings = Math.max(0, Math.round((1 - sol.exploredCount / Math.max(1, dij.exploredCount)) * 100));
      setTelemetry([
        { label: "Algorithm", val: state.graph.algo.replace("astar_", "A* ").toUpperCase() },
        { label: "Path Cost", val: Number.isFinite(sol.pathCost) ? `${sol.pathCost}` : "BLOCKED" },
        { label: "Nodes Checked", val: `${sol.exploredCount}` },
        { label: "vs Dijkstra", val: `${savings}% saved` }
      ]);
      formulaText = meta.explain.math(state.graph);
      worldText = meta.explain.world();
      const isAstar = state.graph.algo.startsWith("astar");
      const hardMaze = state.graph.presetId === "utrap" || state.graph.presetId === "labyrinth";
      questOk = isAstar && hardMaze && sol.found && sol.pathCost === dij.pathCost && sol.exploredCount < dij.exploredCount;
      questProgress = isAstar
        ? `Optimal Cost ${sol.pathCost} · Explored ${sol.exploredCount} vs Dijkstra ${dij.exploredCount} (${savings}% saved!)`
        : `Switch to A* (Manhattan or Euclidean) on U-Trap or Labyrinth to beat Dijkstra (${dij.exploredCount} nodes)!`;
    } else if (labId === "quantum") {
      const b = M.qubitToBloch(state.quantum.qubit);
      const i0 = M.doubleSlitIntensity(0, state.quantum.slitSep, state.quantum.wavelength, state.quantum.phase, 6.0);
      setTelemetry([
        { label: "Center I(0)", val: i0.toFixed(3) },
        { label: "Phase φ", val: `${Math.round((state.quantum.phase * 180) / Math.PI)}°` },
        { label: "P(|0⟩) / P(|1⟩)", val: `${Math.round(b.p0 * 100)}% / ${Math.round(b.p1 * 100)}%` },
        { label: "Last Gate", val: state.quantum.lastGate }
      ]);
      formulaText = meta.explain.math(state.quantum, b, i0);
      worldText = meta.explain.world();
      const superpos = Math.abs(b.z) < 0.05;
      const darkFringe = i0 < 0.05;
      questOk = superpos && darkFringe;
      questProgress = `50/50 Superposition (Hit H): ${superpos ? "LOCKED" : `P(|0⟩)=${Math.round(b.p0 * 100)}%`} · Dark Fringe I(0)<0.05: ${darkFringe ? "CANCELLED!" : i0.toFixed(2)}`;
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

    // True proportional area so green (TP) vs magenta (FP) visually matches the exact posterior bar below
    const prevW = Math.max(1.5, bw * b.prevalence);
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

  // LAB 7: TAYLOR SERIES SCULPTOR RENDERER
  function renderTaylor(w, h) {
    const tgt = M.TAYLOR_TARGETS[state.taylor.targetId];
    const [xMin, xMax] = tgt.domain;
    const [yMin, yMax] = tgt.yRange;
    const pad = 36;
    const mapX = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
    const mapY = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);

    drawGrid(w, h, mapX, mapY, xMin, xMax, yMin, yMax);

    const probe = M.evalTaylor(state.taylor.targetId, state.taylor.center, state.taylor.degree, state.taylor.probeX);

    // Highlight Radius of Convergence Band when finite
    if (Number.isFinite(probe.radius)) {
      const rLeft = Math.max(xMin, probe.center - probe.radius);
      const rRight = Math.min(xMax, probe.center + probe.radius);
      ctx.save();
      ctx.fillStyle = "rgba(16, 245, 168, 0.10)";
      ctx.fillRect(mapX(rLeft), pad, mapX(rRight) - mapX(rLeft), h - 2 * pad);
      ctx.strokeStyle = "#FF3355";
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);
      [probe.center - probe.radius, probe.center + probe.radius].forEach((bx) => {
        if (bx > xMin && bx < xMax) {
          ctx.beginPath(); ctx.moveTo(mapX(bx), pad); ctx.lineTo(mapX(bx), h - pad); ctx.stroke();
        }
      });
      ctx.setLineDash([]);
      ctx.fillStyle = "#FF3355";
      ctx.font = "800 11px monospace";
      ctx.fillText(`CONVERGENCE RADIUS R = ${fmt(probe.radius)}`, mapX(rLeft) + 8, pad + 16);
      ctx.restore();
    }

    // Target Function f(x) in Electric Cyan
    ctx.save();
    ctx.strokeStyle = "#00E5FF";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "#00E5FF";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const y = tgt.f(x);
      if (!Number.isFinite(y) || y < yMin - 2 || y > yMax + 2) { started = false; continue; }
      const px = mapX(x), py = mapY(y);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Taylor Polynomial P_N(x) in 24K Gold
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 3.0;
    ctx.shadowColor = "#F5C542";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    started = false;
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const val = M.evalTaylor(state.taylor.targetId, probe.center, state.taylor.degree, x).approx;
      if (!Number.isFinite(val) || val < yMin - 4 || val > yMax + 4) { started = false; continue; }
      const px = mapX(x), py = mapY(Math.max(yMin - 1, Math.min(yMax + 1, val)));
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Anchor Point a Jewel
    const ay = tgt.f(probe.center);
    if (Number.isFinite(ay)) {
      ctx.fillStyle = "#10F5A8";
      ctx.beginPath(); ctx.arc(mapX(probe.center), mapY(ay), 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.stroke();
    }

    // Residual Error Gap at Probe x
    const px = mapX(Math.max(xMin, Math.min(xMax, state.taylor.probeX)));
    if (Number.isFinite(probe.exact) && Number.isFinite(probe.approx)) {
      const y1 = mapY(Math.max(yMin, Math.min(yMax, probe.exact)));
      const y2 = mapY(Math.max(yMin, Math.min(yMax, probe.approx)));
      ctx.strokeStyle = "#FF2A85";
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(px, y1); ctx.lineTo(px, y2); ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(px, y2, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FF2A85";
      ctx.font = "800 12px monospace";
      ctx.fillText(`err = ${probe.error.toFixed(4)}`, Math.min(w - 115, Math.max(14, px + 10)), Math.max(26, Math.min(h - 24, (y1 + y2) / 2)));
    }

    ctx.fillStyle = "#00E5FF"; ctx.font = "800 12px sans-serif";
    ctx.fillText(`— Exact ${tgt.name}`, 16, 20);
    ctx.fillStyle = "#F5C542";
    ctx.fillText(`— Taylor P_${state.taylor.degree}(x)`, 126, 20);
    ctx.fillStyle = "#10F5A8";
    ctx.fillText(`● Anchor a=${fmt(probe.center)}`, 252, 20);
    ctx.restore();
  }

  // LAB 8: LIVE NEURAL NETWORK BACKPROP RENDERER
  function renderNeural(w, h) {
    // Advance 3 training epochs per animation frame when training is active
    if (!state.paused && state.neural.training && state.neural.net) {
      for (let k = 0; k < 3; k++) {
        const st = M.trainNeuralEpoch(state.neural.net, state.neural.dataset, state.neural.lr);
        state.neural.lastLoss = st.loss;
        state.neural.lastAcc = st.acc;
      }
    }

    const splitX = Math.floor(w * 0.56);
    const pad = 22;
    const mapSize = Math.min(splitX - 2 * pad, h - 54);
    const mx0 = pad + Math.floor((splitX - 2 * pad - mapSize) / 2);
    const my0 = 34;

    ctx.save();
    // LEFT: Live 2D Decision Boundary Heatmap
    const cells = 28;
    const cw = mapSize / cells;
    for (let ix = 0; ix < cells; ix++) {
      for (let iy = 0; iy < cells; iy++) {
        const x = -1.1 + ((ix + 0.5) / cells) * 2.2;
        const y = 1.1 - ((iy + 0.5) / cells) * 2.2;
        const p = M.evalNeuralNet(state.neural.net, x, y).out;
        // Magenta (0) <-> Deep Indigo (0.5) <-> Electric Cyan (1)
        const r = Math.round(255 * (1 - p) * 0.72 + 12);
        const g = Math.round(229 * p * 0.72 + 10);
        const b = Math.round(135 + 115 * Math.abs(p - 0.5) * 2);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(mx0 + ix * cw, my0 + iy * cw, cw + 0.7, cw + 0.7);
      }
    }
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(mx0, my0, mapSize, mapSize);

    // Training Data Dots
    state.neural.dataset.forEach((pt) => {
      const sx = mx0 + ((pt.x + 1.1) / 2.2) * mapSize;
      const sy = my0 + ((1.1 - pt.y) / 2.2) * mapSize;
      ctx.fillStyle = pt.label === 1 ? "#00E5FF" : "#FF2A85";
      ctx.strokeStyle = "#050508";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx, sy, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Divider
    ctx.strokeStyle = "rgba(245, 197, 66, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(splitX, 12); ctx.lineTo(splitX, h - 12); ctx.stroke();

    // RIGHT TOP: Live 2 -> 6 -> 1 Weight Graph
    const gx0 = splitX + 24;
    const gw = w - gx0 - 20;
    const gTop = 44;
    const gH = Math.floor((h - 90) * 0.62);
    const net = state.neural.net;

    const inPos = [
      { x: gx0 + 18, y: gTop + gH * 0.30, label: "x" },
      { x: gx0 + 18, y: gTop + gH * 0.70, label: "y" }
    ];
    const hidPos = [];
    for (let j = 0; j < net.H; j++) {
      hidPos.push({ x: gx0 + gw * 0.52, y: gTop + ((j + 0.5) / net.H) * gH });
    }
    const outPos = { x: gx0 + gw - 18, y: gTop + gH * 0.5, label: "ŷ" };

    // Edges In -> Hidden
    for (let j = 0; j < net.H; j++) {
      for (let i = 0; i < 2; i++) {
        const wt = net.W1[j][i];
        ctx.strokeStyle = wt >= 0 ? "rgba(0, 229, 255, 0.78)" : "rgba(255, 42, 133, 0.78)";
        ctx.lineWidth = Math.min(4.5, 0.7 + Math.abs(wt) * 0.95);
        ctx.beginPath(); ctx.moveTo(inPos[i].x, inPos[i].y); ctx.lineTo(hidPos[j].x, hidPos[j].y); ctx.stroke();
      }
      const w2 = net.W2[j];
      ctx.strokeStyle = w2 >= 0 ? "rgba(16, 245, 168, 0.85)" : "rgba(255, 42, 133, 0.85)";
      ctx.lineWidth = Math.min(4.8, 0.8 + Math.abs(w2) * 0.85);
      ctx.beginPath(); ctx.moveTo(hidPos[j].x, hidPos[j].y); ctx.lineTo(outPos.x, outPos.y); ctx.stroke();
    }

    // Nodes
    const drawNode = (pt, col, lbl) => {
      ctx.fillStyle = "#050508"; ctx.strokeStyle = col; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (lbl) {
        ctx.fillStyle = "#FFFFFF"; ctx.font = "800 11px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(lbl, pt.x, pt.y + 1); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      }
    };
    inPos.forEach((n) => drawNode(n, "#00E5FF", n.label));
    hidPos.forEach((n, j) => drawNode(n, "#F5C542", `h${j + 1}`));
    drawNode(outPos, "#10F5A8", outPos.label);

    // RIGHT BOTTOM: Live Loss Curve Plot
    const lTop = gTop + gH + 26;
    const lH = h - lTop - 18;
    ctx.fillStyle = "#0A0618";
    ctx.strokeStyle = "rgba(0, 229, 255, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.fillRect(gx0, lTop, gw, lH);
    ctx.strokeRect(gx0, lTop, gw, lH);

    const hist = net.lossHistory;
    if (hist.length > 1) {
      ctx.strokeStyle = "#10F5A8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      hist.forEach((lv, idx) => {
        const lx = gx0 + (idx / Math.max(1, hist.length - 1)) * gw;
        const ly = lTop + lH - Math.min(1, lv / 0.85) * (lH - 10) - 4;
        if (idx === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
      });
      ctx.stroke();
    }

    ctx.fillStyle = "#00E5FF"; ctx.font = "800 12px sans-serif";
    ctx.fillText("DECISION BOUNDARY (Click to Add Points)", mx0, 22);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("LIVE SYNAPSE WEIGHTS (2 → 6 → 1)", gx0, 22);
    ctx.fillStyle = "#10F5A8"; ctx.font = "800 11px monospace";
    ctx.fillText(`LOSS CURVE: ${state.neural.lastLoss.toFixed(4)}  |  ACC: ${(state.neural.lastAcc * 100).toFixed(1)}%`, gx0 + 6, lTop - 6);
    ctx.restore();
  }

  // LAB 9: GRAPH PATHFINDER (DIJKSTRA VS A*) RENDERER
  function renderGraph(w, h) {
    const g = state.graph;
    if (!g.sol) return;
    if (!state.paused && g.animStep < g.sol.visitOrder.length) {
      g.animStep = Math.min(g.sol.visitOrder.length, g.animStep + 4);
    }

    const padX = 24, padTop = 36, padBot = 24;
    const cellW = Math.floor((w - 2 * padX) / g.cols);
    const cellH = Math.floor((h - padTop - padBot) / g.rows);
    const cell = Math.max(10, Math.min(cellW, cellH));
    const gridW = cell * g.cols;
    const gridH = cell * g.rows;
    const ox = Math.floor((w - gridW) / 2);
    const oy = padTop + Math.floor((h - padTop - padBot - gridH) / 2);

    const visitedSet = new Set();
    for (let i = 0; i < g.animStep; i++) {
      const v = g.sol.visitOrder[i];
      visitedSet.add(`${v.c},${v.r}`);
    }
    const pathSet = new Set();
    if (g.animStep >= g.sol.visitOrder.length) {
      g.sol.path.forEach((p) => pathSet.add(`${p.c},${p.r}`));
    }

    ctx.save();
    for (let r = 0; r < g.rows; r++) {
      for (let c = 0; c < g.cols; c++) {
        const x = ox + c * cell;
        const y = oy + r * cell;
        const k = `${c},${r}`;
        const val = g.grid[r][c];
        let fill = "#0B071A";
        if (val === 1) fill = "#25144D";
        else if (val === 2) fill = "#5C3508";
        if (visitedSet.has(k) && val !== 1) {
          fill = val === 2 ? "#7C4A12" : "#2D166B";
        }
        if (pathSet.has(k)) fill = "#F5C542";
        if (c === g.start.c && r === g.start.r) fill = "#10F5A8";
        if (c === g.goal.c && r === g.goal.r) fill = "#FF2A85";

        ctx.fillStyle = fill;
        ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        ctx.strokeStyle = val === 1 ? "#9D4EDD" : "rgba(0, 229, 255, 0.22)";
        ctx.lineWidth = val === 1 ? 1.5 : 0.8;
        ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);
      }
    }

    // Optimal Gold Laser Line over path centers
    if (g.animStep >= g.sol.visitOrder.length && g.sol.path.length > 1) {
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#F5C542";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      g.sol.path.forEach((p, idx) => {
        const px = ox + (p.c + 0.5) * cell;
        const py = oy + (p.r + 0.5) * cell;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Labels S and G
    ctx.fillStyle = "#050508";
    ctx.font = `900 ${Math.max(10, Math.floor(cell * 0.52))}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("S", ox + (g.start.c + 0.5) * cell, oy + (g.start.r + 0.5) * cell + 1);
    ctx.fillText("G", ox + (g.goal.c + 0.5) * cell, oy + (g.goal.r + 0.5) * cell + 1);
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";

    ctx.fillStyle = "#10F5A8"; ctx.font = "800 12px sans-serif";
    ctx.fillText("■ Start (S)", ox, 22);
    ctx.fillStyle = "#FF2A85"; ctx.fillText("■ Goal (G)", ox + 86, 22);
    ctx.fillStyle = "#9D4EDD"; ctx.fillText("■ Explored Wave", ox + 172, 22);
    ctx.fillStyle = "#F5C542"; ctx.fillText("■ Shortest Path", ox + 296, 22);
    ctx.restore();
  }

  // LAB 10: QUANTUM DOUBLE-SLIT INTERFERENCE + 3D BLOCH SPHERE RENDERER
  function renderQuantum(w, h) {
    const q = state.quantum;
    const splitX = Math.floor(w * 0.57);
    const pad = 20;

    ctx.save();
    // LEFT: Animated Double-Slit Interference Pool + Detector Screen Intensity
    const poolX = pad;
    const poolY = 34;
    const poolW = Math.floor((splitX - 2 * pad) * 0.72);
    const poolH = h - 54;
    const screenX = poolX + poolW + 10;
    const screenW = splitX - screenX - 16;

    const cols = 32, rows = 28;
    const cw = poolW / cols, ch = poolH / rows;
    const k = (2 * Math.PI) / Math.max(0.2, q.wavelength);
    const omega = state.time * 4.2;

    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const x = 0.4 + (ix / cols) * 5.6;
        const y = -2.8 + (iy / rows) * 5.6;
        const r1 = Math.hypot(x, y - q.slitSep * 0.5);
        const r2 = Math.hypot(x, y + q.slitSep * 0.5);
        const amp = 0.5 * (Math.cos(k * r1 - omega) + Math.cos(k * r2 + q.phase - omega));
        const pos = Math.max(0, amp);
        const neg = Math.max(0, -amp);
        const r = Math.round(10 + neg * 235);
        const g = Math.round(10 + pos * 235);
        const b = Math.round(28 + (pos + neg) * 210);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(poolX + ix * cw, poolY + iy * ch, cw + 0.8, ch + 0.8);
      }
    }
    ctx.strokeStyle = "#00E5FF";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(poolX, poolY, poolW, poolH);

    // Slit Barrier Marks on left wall
    const slit1Y = poolY + ((2.8 - q.slitSep * 0.5) / 5.6) * poolH;
    const slit2Y = poolY + ((2.8 + q.slitSep * 0.5) / 5.6) * poolH;
    ctx.fillStyle = "#F5C542";
    ctx.beginPath(); ctx.arc(poolX + 3, slit1Y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(poolX + 3, slit2Y, 5, 0, Math.PI * 2); ctx.fill();

    // Detector Screen Intensity I(y) Curve
    ctx.fillStyle = "#050508";
    ctx.strokeStyle = "#F5C542";
    ctx.lineWidth = 1.4;
    ctx.fillRect(screenX, poolY, screenW, poolH);
    ctx.strokeRect(screenX, poolY, screenW, poolH);

    ctx.fillStyle = "rgba(16, 245, 168, 0.36)";
    ctx.strokeStyle = "#10F5A8";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(screenX, poolY);
    for (let i = 0; i <= 90; i++) {
      const y = -2.8 + (i / 90) * 5.6;
      const inten = M.doubleSlitIntensity(y, q.slitSep, q.wavelength, q.phase, 6.0);
      const sx = screenX + inten * (screenW - 6);
      const sy = poolY + (i / 90) * poolH;
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(screenX, poolY + poolH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center Fringe Marker
    const midY = poolY + poolH * 0.5;
    ctx.strokeStyle = "#FF2A85";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(screenX, midY); ctx.lineTo(screenX + screenW, midY); ctx.stroke();
    ctx.setLineDash([]);

    // Divider
    ctx.strokeStyle = "rgba(245, 197, 66, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(splitX, 12); ctx.lineTo(splitX, h - 12); ctx.stroke();

    // RIGHT: 3D Qubit Bloch Sphere
    const bx = splitX + (w - splitX) * 0.5;
    const by = h * 0.44;
    const R = Math.min(w - splitX - 54, h * 0.62) * 0.48;
    const bloch = M.qubitToBloch(q.qubit);

    // Outer sphere + Equator + Meridian
    ctx.strokeStyle = "rgba(0, 229, 255, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, by, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(245, 197, 66, 0.45)";
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(bx, by, R, R * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(bx, by, R * 0.36, R, 0, 0, Math.PI * 2); ctx.stroke();

    // Axes |0> and |1>
    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.beginPath(); ctx.moveTo(bx, by - R - 8); ctx.lineTo(bx, by + R + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - R - 8, by); ctx.lineTo(bx + R + 8, by); ctx.stroke();

    // Project Bloch Vector (x, y, z)
    const vx = bx + (bloch.y * 0.85 - bloch.x * 0.38) * R;
    const vy = by - (bloch.z * 0.96 - bloch.x * 0.24) * R;
    drawArrow({ x: bx, y: by }, { x: vx, y: vy }, "#10F5A8", 3.4);

    ctx.fillStyle = "#FFFFFF"; ctx.font = "800 12px monospace";
    ctx.fillText("|0⟩", bx - 10, by - R - 12);
    ctx.fillText("|1⟩", bx - 10, by + R + 22);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("|+⟩", bx - R * 0.55, by + R * 0.35);

    // Probability Bar P(|0>) vs P(|1>) below sphere
    const barX = splitX + 20;
    const barW = w - barX - 20;
    const barY = h - 54;
    ctx.fillStyle = "#00E5FF";
    ctx.fillRect(barX, barY, barW * bloch.p0, 22);
    ctx.fillStyle = "#FF2A85";
    ctx.fillRect(barX + barW * bloch.p0, barY, barW * bloch.p1, 22);
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.2;
    ctx.strokeRect(barX, barY, barW, 22);
    ctx.fillStyle = "#E8E0FF"; ctx.font = "800 11px monospace";
    ctx.fillText(`P(|0⟩)=${Math.round(bloch.p0 * 100)}%   P(|1⟩)=${Math.round(bloch.p1 * 100)}%`, barX, barY + 38);

    ctx.fillStyle = "#00E5FF"; ctx.font = "800 12px sans-serif";
    ctx.fillText("DOUBLE-SLIT QUANTUM WAVE + I(y)", poolX, 22);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("3D QUBIT BLOCH SPHERE", splitX + 18, 22);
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
    } else if (lab === "taylor") {
      state.taylor.dragging = true;
      updateTaylorDrag(p);
    } else if (lab === "neural") {
      addNeuralPointAtPointer(p);
    } else if (lab === "graph") {
      state.graph.painting = true;
      paintGraphAtPointer(p);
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
    } else if (lab === "taylor" && state.taylor.dragging) {
      updateTaylorDrag(p);
    } else if (lab === "graph" && state.graph.painting) {
      paintGraphAtPointer(p);
    }
  });

  canvas.addEventListener("pointerup", () => {
    state.calc.dragging = false;
    state.lin.dragTarget = null;
    state.ode.dragging = false;
    state.multi.dragging3D = false;
    state.taylor.dragging = false;
    state.graph.painting = false;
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
    // Exact inverse of renderFourier (cx = w * 0.5, cy = h * 0.44, scale = min(w, h) * 0.31)
    const scale = Math.min(p.w, p.h) * 0.31;
    const nx = (p.x - p.w * 0.5) / scale;
    const ny = (p.y - p.h * 0.44) / scale;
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

  function updateTaylorDrag(p) {
    const tgt = M.TAYLOR_TARGETS[state.taylor.targetId];
    const [xMin, xMax] = tgt.domain;
    const pad = 36;
    const x = xMin + ((p.x - pad) / (p.w - 2 * pad)) * (xMax - xMin);
    state.taylor.probeX = Math.max(xMin + 0.05, Math.min(xMax - 0.05, x));
    updateSideText();
  }

  function addNeuralPointAtPointer(p) {
    const splitX = Math.floor(p.w * 0.56);
    const pad = 22;
    const mapSize = Math.min(splitX - 2 * pad, p.h - 54);
    const mx0 = pad + Math.floor((splitX - 2 * pad - mapSize) / 2);
    const my0 = 34;
    if (p.x >= mx0 && p.x <= mx0 + mapSize && p.y >= my0 && p.y <= my0 + mapSize) {
      const x = -1.1 + ((p.x - mx0) / mapSize) * 2.2;
      const y = 1.1 - ((p.y - my0) / mapSize) * 2.2;
      state.neural.dataset.push({ x, y, label: state.neural.paintLabel });
      if (state.neural.dataset.length > 140) state.neural.dataset.shift();
      updateSideText();
    }
  }

  function paintGraphAtPointer(p) {
    const g = state.graph;
    const padX = 24, padTop = 36, padBot = 24;
    const cell = Math.max(10, Math.min(Math.floor((p.w - 2 * padX) / g.cols), Math.floor((p.h - padTop - padBot) / g.rows)));
    const ox = Math.floor((p.w - cell * g.cols) / 2);
    const oy = padTop + Math.floor((p.h - padTop - padBot - cell * g.rows) / 2);
    const c = Math.floor((p.x - ox) / cell);
    const r = Math.floor((p.y - oy) / cell);
    if (c < 0 || c >= g.cols || r < 0 || r >= g.rows) return;
    if ((c === g.start.c && r === g.start.r) || (c === g.goal.c && r === g.goal.r)) return;
    const nv = g.brush === "wall" ? 1 : (g.brush === "swamp" ? 2 : 0);
    if (g.grid[r][c] !== nv) {
      g.grid[r][c] = nv;
      recomputeGraph(false);
      updateSideText();
    }
  }

  // ---------------------------------------------------------------------------
  // ARCADE 60-SECOND BOSS SPEEDRUN MODE
  // ---------------------------------------------------------------------------
  const SPEEDRUN_MISSIONS = [
    {
      lab: "linear",
      text: "⚡ LINEAR: Align î & ĵ onto one nonzero 1D line (near-Rank-1)!",
      setup: () => { state.lin.a = 1.5; state.lin.b = 0.2; state.lin.c = 0.1; state.lin.d = 1.4; },
      check: () => {
        const n1 = Math.hypot(state.lin.a, state.lin.c);
        const n2 = Math.hypot(state.lin.b, state.lin.d);
        const minNorm = Math.min(n1, n2);
        const det = Math.abs(M.analyzeMatrix2x2(state.lin.a, state.lin.b, state.lin.c, state.lin.d).det);
        return Math.max(n1, n2) >= 0.5 && (minNorm < 1e-9 || det / (n1 * n2) < 0.06);
      }
    },
    {
      lab: "quantum",
      text: "⚡ QUANTUM: Hit Hadamard (H) for exact 50/50 superposition!",
      setup: () => { initQuantumLab(); },
      check: () => Math.abs(M.qubitToBloch(state.quantum.qubit).z) < 0.05
    },
    {
      lab: "taylor",
      text: "⚡ TAYLOR: Lock sin(x) at x = 2.0 until residual error < 0.01!",
      setup: () => { state.taylor.targetId = "sin"; state.taylor.center = 0; state.taylor.degree = 1; state.taylor.probeX = 2.0; },
      check: () => {
        const r = M.evalTaylor(state.taylor.targetId, state.taylor.center, state.taylor.degree, state.taylor.probeX);
        return Number.isFinite(r.error) && r.error < 0.01 && state.taylor.degree >= 5;
      }
    },
    {
      lab: "graph",
      text: "⚡ GRAPH: Beat Dijkstra's explored count using A* on U-Trap!",
      setup: () => { state.graph.algo = "dijkstra"; initGraphLab("utrap"); },
      check: () => state.graph.algo.startsWith("astar") && state.graph.sol.found && state.graph.sol.exploredCount < state.graph.dijBench.exploredCount
    },
    {
      lab: "linear",
      text: "⚡ LINEAR: Flip space inside-out so det(A) < -0.50!",
      setup: () => { state.lin.a = 1.2; state.lin.b = 0; state.lin.c = 0; state.lin.d = 1.2; },
      check: () => M.analyzeMatrix2x2(state.lin.a, state.lin.b, state.lin.c, state.lin.d).det < -0.50
    },
    {
      lab: "quantum",
      text: "⚡ QUANTUM: Cancel the center fringe to dark (I(0) < 0.05) with Phase φ!",
      setup: () => { state.quantum.phase = 0; },
      check: () => M.doubleSlitIntensity(0, state.quantum.slitSep, state.quantum.wavelength, state.quantum.phase, 6.0) < 0.05
    },
    {
      lab: "calculus",
      text: "⚡ CALCULUS: Surf to a flat peak/valley where |slope f'(x)| < 0.12!",
      setup: () => { state.calc.curveId = "cubic"; state.calc.x = 0.0; },
      check: () => Math.abs(M.CALC_CURVES[state.calc.curveId].df(state.calc.x)) < 0.12
    },
    {
      lab: "neural",
      text: "⚡ AI BACKPROP: Train XOR (click Start Training or +50 Epochs) to ≥ 92% accuracy!",
      setup: () => {
        state.neural.userInteracted = false;
        initNeuralLab("xor", false);
        state.speedrun.neuralStartEpoch = state.neural.net ? state.neural.net.epoch : 0;
      },
      check: () => Boolean(state.neural.userInteracted) && state.neural.net && state.neural.net.epoch > (state.speedrun.neuralStartEpoch || 0) && state.neural.lastAcc >= 0.92
    }
  ];

  const elSpeedHud = document.getElementById("speedrun-hud");
  const elSpeedMission = document.getElementById("speedrun-mission");
  const elSpeedTimer = document.getElementById("speedrun-timer");
  const elSpeedScore = document.getElementById("speedrun-score");
  const elSpeedCombo = document.getElementById("speedrun-combo");
  const elSpeedFill = document.getElementById("speedrun-fill");

  function loadSpeedrunMission(idx) {
    state.speedrun.missionIdx = idx % SPEEDRUN_MISSIONS.length;
    const m = SPEEDRUN_MISSIONS[state.speedrun.missionIdx];
    m.setup();
    selectLab(m.lab);
    if (elSpeedMission) elSpeedMission.textContent = m.text;
  }

  function syncSpeedrunScrollOffset() {
    if (elSpeedHud && elSpeedHud.classList.contains("is-open")) {
      const h = Math.ceil(elSpeedHud.getBoundingClientRect().height || elSpeedHud.offsetHeight || 0);
      document.documentElement.style.setProperty("--pm-speedrun-offset", `${h + 16}px`);
    } else {
      document.documentElement.style.setProperty("--pm-speedrun-offset", "0px");
    }
  }
  window.addEventListener("resize", syncSpeedrunScrollOffset);

  function scrollStageBelowSpeedrunHud() {
    syncSpeedrunScrollOffset();
    const stage = document.getElementById("playground-stage");
    if (!stage) return;
    const hudH = (elSpeedHud && elSpeedHud.classList.contains("is-open"))
      ? Math.ceil(elSpeedHud.getBoundingClientRect().height || elSpeedHud.offsetHeight || 0)
      : 0;
    const topBarOffset = window.innerWidth >= 1280 ? 72 : 16;
    const targetY = Math.max(0, Math.round(stage.getBoundingClientRect().top + window.scrollY - hudH - topBarOffset));
    try {
      window.scrollTo({ top: targetY, behavior: "instant" });
    } catch (_) {
      window.scrollTo(0, targetY);
    }
  }

  function startSpeedrun() {
    state.speedrun.active = true;
    state.speedrun.timeLeft = 60.0;
    state.speedrun.score = 0;
    state.speedrun.combo = 1;
    if (elSpeedHud) elSpeedHud.classList.add("is-open");
    if (btnSkipSpeed) btnSkipSpeed.style.display = "";
    if (btnStopSpeed) btnStopSpeed.textContent = "End Run";
    loadSpeedrunMission(0);
    updateSpeedrunHUD();
    scrollStageBelowSpeedrunHud();
    window.requestAnimationFrame(scrollStageBelowSpeedrunHud);
  }

  function endSpeedrun(finishedMsg) {
    state.speedrun.active = false;
    if (state.speedrun.score > state.speedrun.best) {
      state.speedrun.best = state.speedrun.score;
      try { window.localStorage.setItem(SPEEDRUN_BEST_KEY, String(state.speedrun.best)); } catch (_) {}
      updateMasteryUI();
    }
    if (finishedMsg && elSpeedMission) {
      elSpeedMission.textContent = finishedMsg;
      if (btnSkipSpeed) btnSkipSpeed.style.display = "none";
      if (btnStopSpeed) btnStopSpeed.textContent = "Close";
      syncSpeedrunScrollOffset();
    } else if (elSpeedHud) {
      elSpeedHud.classList.remove("is-open");
      if (btnSkipSpeed) btnSkipSpeed.style.display = "";
      if (btnStopSpeed) btnStopSpeed.textContent = "End Run";
      syncSpeedrunScrollOffset();
    }
  }

  function updateSpeedrunHUD() {
    if (elSpeedTimer) elSpeedTimer.textContent = `${Math.max(0, state.speedrun.timeLeft).toFixed(1)}s`;
    if (elSpeedScore) elSpeedScore.textContent = `Score: ${state.speedrun.score}`;
    if (elSpeedCombo) elSpeedCombo.textContent = `Combo: ${state.speedrun.combo}×`;
    if (elSpeedFill) elSpeedFill.style.width = `${Math.max(0, Math.min(100, (state.speedrun.timeLeft / 60) * 100))}%`;
  }

  const btnStartSpeed = document.getElementById("start-speedrun-btn");
  if (btnStartSpeed) btnStartSpeed.addEventListener("click", startSpeedrun);
  const btnSkipSpeed = document.getElementById("speedrun-skip-btn");
  if (btnSkipSpeed) btnSkipSpeed.addEventListener("click", () => {
    if (!state.speedrun.active) return;
    state.speedrun.combo = 1;
    loadSpeedrunMission(state.speedrun.missionIdx + 1);
    updateSpeedrunHUD();
  });
  const btnStopSpeed = document.getElementById("speedrun-stop-btn");
  if (btnStopSpeed) btnStopSpeed.addEventListener("click", () => endSpeedrun(null));

  // ---------------------------------------------------------------------------
  // TAB SWITCHING & MAIN ANIMATION LOOP
  // ---------------------------------------------------------------------------
  function selectLab(labId, opts) {
    if (!LAB_META[labId]) return;
    const o = opts || {};
    state.activeLab = labId;
    document.querySelectorAll(".pm-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.getAttribute("data-lab") === labId ? "true" : "false");
    });
    const shouldUpdateHash = o.updateHash !== false;
    if (shouldUpdateHash && window.location.hash !== `#${labId}`) {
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
  dropMarble(1.35, 1.05, false);
  dropGaltonOrbs(45);
  initNeuralLab("xor");
  initGraphLab("utrap");
  initQuantumLab();
  updateMasteryUI();

  const initialHash = (window.location.hash || "").replace("#", "");
  const isLabHash = Boolean(LAB_META[initialHash]);
  selectLab(isLabHash ? initialHash : "calculus", { updateHash: !initialHash || isLabHash });

  let lastTs = performance.now();
  let telemetryCounter = 0;

  function tick(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    state.time += dt;

    if (state.speedrun.active) {
      state.speedrun.timeLeft -= dt;
      const curM = SPEEDRUN_MISSIONS[state.speedrun.missionIdx];
      if (state.activeLab === curM.lab && curM.check()) {
        state.speedrun.score += 100 * state.speedrun.combo;
        state.speedrun.combo = Math.min(6, state.speedrun.combo + 1);
        state.speedrun.timeLeft = Math.min(60, state.speedrun.timeLeft + 4.0);
        loadSpeedrunMission(state.speedrun.missionIdx + 1);
      }
      if (state.speedrun.timeLeft <= 0) {
        state.speedrun.timeLeft = 0;
        endSpeedrun(`🏆 TIME UP! Final Score: ${state.speedrun.score} pts (Best: ${Math.max(state.speedrun.score, state.speedrun.best)})`);
      }
      updateSpeedrunHUD();
    }

    const { w, h } = resizeCanvas();
    ctx.fillStyle = "#050508";
    ctx.fillRect(0, 0, w, h);

    if (state.activeLab === "calculus") renderCalculus(w, h);
    else if (state.activeLab === "linear") renderLinear(w, h);
    else if (state.activeLab === "fourier") renderFourier(w, h, dt);
    else if (state.activeLab === "diffeq") renderDiffEq(w, h);
    else if (state.activeLab === "multivariable") renderMultivariable(w, h);
    else if (state.activeLab === "probability") renderProbability(w, h, dt);
    else if (state.activeLab === "taylor") renderTaylor(w, h);
    else if (state.activeLab === "neural") renderNeural(w, h);
    else if (state.activeLab === "graph") renderGraph(w, h);
    else if (state.activeLab === "quantum") renderQuantum(w, h);

    telemetryCounter++;
    if (telemetryCounter % 12 === 0 && (state.activeLab === "fourier" || state.activeLab === "multivariable" || state.activeLab === "probability" || state.activeLab === "diffeq" || state.activeLab === "neural" || state.activeLab === "graph" || state.activeLab === "quantum")) {
      updateSideText();
    }
    window.requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // MATH BOSS BATTLE & SHAREABLE CLASSROOM QUIZ CONTROLLER
  // ---------------------------------------------------------------------------
  const battle = {
    deck: null,
    idx: 0,
    score: 0,
    streak: 0,
    correctCount: 0,
    answered: false
  };

  const elBTopics = document.getElementById("battle-topics");
  const elBDiff = document.getElementById("battle-diff");
  const elBCount = document.getElementById("battle-count");
  const elBSeed = document.getElementById("battle-seed");
  const elBBossName = document.getElementById("battle-boss-name");
  const elBMeta = document.getElementById("battle-meta");
  const elBHpFill = document.getElementById("battle-hp-fill");
  const elBTag = document.getElementById("battle-tag");
  const elBQ = document.getElementById("battle-question");
  const elBChoices = document.getElementById("battle-choices");
  const elBFeedback = document.getElementById("battle-feedback");
  const elBFeedbackTitle = document.getElementById("battle-feedback-title");
  const elBFeedbackExp = document.getElementById("battle-feedback-exp");
  const elBNextBtn = document.getElementById("battle-next-btn");
  const elBOpenLabBtn = document.getElementById("battle-open-lab-btn");
  const elBShareStatus = document.getElementById("battle-share-status");

  function buildBattleShareUrl() {
    const seed = (elBSeed && elBSeed.value.trim()) || "202612";
    const topics = (elBTopics && elBTopics.value) || "all";
    const diff = (elBDiff && elBDiff.value) || "college";
    const count = (elBCount && elBCount.value) || "5";
    const base = window.location.origin && window.location.origin !== "null"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://northstarprime.net/math-playground/";
    return `${base}?battle=${encodeURIComponent(seed)}&topics=${encodeURIComponent(topics)}&diff=${encodeURIComponent(diff)}&n=${encodeURIComponent(count)}#boss-battle`;
  }

  function startBossBattle() {
    if (!elBQ || !elBChoices) return;
    const seed = parseInt((elBSeed && elBSeed.value) || "202612", 10) || 202612;
    const topics = (elBTopics && elBTopics.value) || "all";
    const difficulty = (elBDiff && elBDiff.value) || "college";
    const count = parseInt((elBCount && elBCount.value) || "5", 10) || 5;
    battle.deck = M.generateBattleDeck({ seed, topics, difficulty, count });
    battle.idx = 0;
    battle.score = 0;
    battle.streak = 0;
    battle.correctCount = 0;
    battle.answered = false;
    renderBattleQuestion();
  }

  function renderBattleQuestion() {
    if (!battle.deck) return;
    const total = battle.deck.questions.length;
    const hpPct = Math.max(0, Math.round((1 - battle.correctCount / total) * 100));
    if (elBHpFill) elBHpFill.style.width = `${hpPct}%`;
    if (elBBossName) {
      elBBossName.textContent = hpPct === 0
        ? `🏆 MATH CHALLENGE ROUND DEFEATED! (Seed #${battle.deck.seed})`
        : `MATH CHALLENGE ROUND · HP ${hpPct}% · Seed #${battle.deck.seed}`;
    }

    if (battle.idx >= total) {
      if (elBMeta) elBMeta.textContent = `COMPLETE · ${battle.correctCount}/${total} Correct · Score: ${battle.score}`;
      if (elBTag) elBTag.textContent = "BATTLE REPORT CARD";
      if (elBQ) {
        const pct = Math.round((battle.correctCount / total) * 100);
        elBQ.textContent = pct >= 80
          ? `VICTORY! You scored ${battle.score} pts (${battle.correctCount}/${total} · ${pct}%) on Seed #${battle.deck.seed}! Share this seed to challenge classmates.`
          : `Battle Complete: ${battle.score} pts (${battle.correctCount}/${total} · ${pct}%) on Seed #${battle.deck.seed}. Replay or jump into any visual lab to level up!`;
      }
      elBChoices.innerHTML = "";
      if (elBFeedback) elBFeedback.classList.remove("is-shown");
      return;
    }

    const q = battle.deck.questions[battle.idx];
    battle.answered = false;
    if (elBMeta) elBMeta.textContent = `Q ${battle.idx + 1} / ${total} · Score: ${battle.score} · Streak: ${battle.streak}`;
    if (elBTag) elBTag.textContent = q.tag;
    if (elBQ) elBQ.textContent = q.prompt;
    if (elBFeedback) elBFeedback.classList.remove("is-shown");

    const letters = ["A", "B", "C", "D"];
    elBChoices.innerHTML = "";
    q.choices.forEach((choiceText, ci) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pm-choice-btn";
      btn.setAttribute("data-choice-idx", String(ci));
      btn.textContent = `${letters[ci]})  ${choiceText}`;
      btn.addEventListener("click", () => handleBattleChoice(ci));
      elBChoices.appendChild(btn);
    });
  }

  function handleBattleChoice(chosenIdx) {
    if (battle.answered || !battle.deck) return;
    battle.answered = true;
    const q = battle.deck.questions[battle.idx];
    const ok = chosenIdx === q.correctIdx;

    if (ok) {
      battle.correctCount++;
      battle.streak++;
      battle.score += 100 * battle.streak;
    } else {
      battle.streak = 0;
    }

    elBChoices.querySelectorAll(".pm-choice-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIdx) btn.classList.add("is-correct");
      else if (idx === chosenIdx && !ok) btn.classList.add("is-wrong");
    });

    const total = battle.deck.questions.length;
    const hpPct = Math.max(0, Math.round((1 - battle.correctCount / total) * 100));
    if (elBHpFill) elBHpFill.style.width = `${hpPct}%`;
    if (elBBossName) elBBossName.textContent = `MATH CHALLENGE ROUND · HP ${hpPct}% · Seed #${battle.deck.seed}`;
    if (elBMeta) elBMeta.textContent = `Q ${battle.idx + 1} / ${total} · Score: ${battle.score} · Streak: ${battle.streak}`;

    if (elBFeedbackTitle) {
      elBFeedbackTitle.style.color = ok ? "#10F5A8" : "#FF2A85";
      elBFeedbackTitle.textContent = ok
        ? `✓ CRITICAL HIT! (+${100 * battle.streak} pts · Boss HP ${hpPct}%)`
        : `✗ SHIELD BLOCKED! Correct Answer: ${q.choices[q.correctIdx]}`;
    }
    if (elBFeedbackExp) elBFeedbackExp.textContent = q.explanation;
    if (elBNextBtn) elBNextBtn.textContent = battle.idx + 1 >= total ? "View Final Report →" : "Next Question →";
    if (elBOpenLabBtn) {
      elBOpenLabBtn.onclick = () => {
        selectLab(q.topic);
        const stg = document.getElementById("playground-stage");
        if (stg) stg.scrollIntoView({ behavior: "smooth" });
      };
    }
    if (elBFeedback) elBFeedback.classList.add("is-shown");
  }

  const btnBattleStart = document.getElementById("battle-start-btn");
  if (btnBattleStart) btnBattleStart.addEventListener("click", startBossBattle);
  const btnBattleRand = document.getElementById("battle-random-btn");
  if (btnBattleRand) btnBattleRand.addEventListener("click", () => {
    if (elBSeed) elBSeed.value = String(100000 + Math.floor(Math.random() * 899999));
    startBossBattle();
  });
  if (elBNextBtn) elBNextBtn.addEventListener("click", () => {
    battle.idx++;
    renderBattleQuestion();
  });
  const btnBattleShare = document.getElementById("battle-share-btn");
  if (btnBattleShare) btnBattleShare.addEventListener("click", () => {
    const shareUrl = buildBattleShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl);
      }
    } catch (_) {}
    if (elBShareStatus) {
      elBShareStatus.style.display = "inline-flex";
      elBShareStatus.textContent = `Copied Seed #${(elBSeed && elBSeed.value) || "202612"} Link!`;
      setTimeout(() => { elBShareStatus.style.display = "none"; }, 3500);
    }
  });

  // Auto-load classroom seed if ?battle=... is present in URL
  (function initBattleFromUrl() {
    let hasBattleParam = false;
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.has("battle")) {
        hasBattleParam = true;
        if (elBSeed) elBSeed.value = qs.get("battle") || "202612";
        if (elBTopics && qs.get("topics")) elBTopics.value = qs.get("topics");
        if (elBDiff && qs.get("diff")) elBDiff.value = qs.get("diff");
        if (elBCount && qs.get("n")) elBCount.value = qs.get("n");
      }
    } catch (_) {}
    startBossBattle();
    if (hasBattleParam || window.location.hash === "#boss-battle") {
      const sec = document.getElementById("boss-battle");
      if (sec) {
        window.requestAnimationFrame(() => {
          sec.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }
  })();

  // ---------------------------------------------------------------------------
  // REAL-WORLD EVERYDAY APPS SPLIT-STAGE SWITCHBOARD & SPOTLIGHT CONTROLLER
  // ---------------------------------------------------------------------------
  const REAL_WORLD_APPS = [
    {
      num: "01", cat: "Music · Audio · Headphones", pill: "LAB 03 · FOURIER EPICYCLES", lab: "fourier",
      btn: "Launch Live Fourier Lab →",
      title: "Spotify, Shazam & Noise-Canceling Headphones",
      plain: "Your headphones listen to engine roar, break that messy noise into pure spinning frequency circles (Fourier), flip those circles upside-down, and play the opposite wave so the roar cancels into silence. Spotify uses the exact same frequency trick to shrink songs 10× smaller by dropping tones your ears barely hear.",
      secret: "In One Line: Messy sound wave → pure spinning circles → delete what you don't want."
    },
    {
      num: "02", cat: "AI · Feeds · Face Filters", pill: "LAB 08 · NEURAL BACKPROP", lab: "neural",
      btn: "Train a Live Neural Net →",
      title: "ChatGPT, TikTok Feeds & Snapchat Filters",
      plain: "AI doesn't magically think — it stacks tiny matrix warps with smooth bends and guesses what comes next. Every time it guesses wrong during training, Backpropagation uses the Calculus Chain Rule to nudge millions of weights slightly toward the right answer until patterns lock in.",
      secret: "In One Line: Stack bendy warps + nudge every wrong guess downhill = machine learning."
    },
    {
      num: "03", cat: "3D Games · VR · CGI Movies", pill: "LAB 02 · LINEAR ALGEBRA", lab: "linear",
      btn: "Warp 2D Matrix Space Live →",
      title: "3D Video Games (Fortnite, Minecraft, Unreal Engine)",
      plain: "Every time you move your mouse or thumbstick to rotate a 3D game camera, your graphics card multiplies millions of character and building corners by a single rotation + perspective matrix 120 times a second. Eigenvectors even tell physics engines which axis a spinning object balances around!",
      secret: "In One Line: One 4×4 grid of numbers rotates an entire 3D world in a single frame."
    },
    {
      num: "04", cat: "GPS · Delivery · Rideshare", pill: "LAB 09 · GRAPH A* SEARCH", lab: "graph",
      btn: "Race Dijkstra vs. A* Live →",
      title: "Google Maps, Waze & DoorDash Fast Routing",
      plain: "Intersections are graph nodes, and traffic jams are expensive swamp tiles. Instead of blindly searching every road in the state (Dijkstra), GPS apps run A* Search — combining your real drive time so far with a straight-line compass estimate toward your destination to find the fastest route in milliseconds.",
      secret: "In One Line: Exact cost so far + smart compass guess = fastest route without wasted checks."
    },
    {
      num: "05", cat: "Cars · EVs · Fitness Watches", pill: "LAB 01 · AP CALCULUS", lab: "calculus",
      btn: "Surf Derivatives & Integrals →",
      title: "Car Speedometers, EV Battery Range & Apple Watch",
      plain: "Your speedometer calculates how fast your position is changing right now (derivative), while your EV range meter and calorie tracker add up thousands of tiny millisecond slices of power burn (integral) to predict whether you will reach the charger before hitting 0%.",
      secret: "In One Line: Instant speed = derivative; total distance or battery burned = integral."
    },
    {
      num: "06", cat: "Banking · Health · Spam", pill: "LAB 06 · BAYES & CLT", lab: "probability",
      btn: "Test the Bayes Paradox Live →",
      title: "Bank Fraud Alerts, Medical Tests & Insurance Pricing",
      plain: "Why does your card sometimes decline a totally normal coffee, or why can a 99%-accurate rare-disease test still be a false alarm? Bayes' Theorem weighs how rare fraud or disease is BEFORE overreacting to one alert — while the Bell Curve (CLT) lets insurers price risk across millions of drivers.",
      secret: "In One Line: Rare events create lots of false alarms — always check the base rate first."
    },
    {
      num: "07", cat: "AI Training · Robotics · Finance", pill: "LAB 05 · CALC III GRADIENTS", lab: "multivariable",
      btn: "Drop a 3D Gradient Marble →",
      title: "Self-Driving Vision & Auto-Tuning AI Models",
      plain: "Training a self-driving car's vision model means finding the lowest possible mistake rate across millions of road photos. Multivariable Calculus gives the model a 3D downhill compass (−∇f) so it rolls off the mountain of errors straight into the lowest-error valley.",
      secret: "In One Line: Feel the steepest downhill slope right under your boots and step carefully."
    },
    {
      num: "08", cat: "Weather · Medicine · Markets", pill: "LAB 04 · DIFF EQUATIONS", lab: "diffeq",
      btn: "Drop RK4 Phase Probes →",
      title: "10-Day Weather Forecasts, Caffeine Decay & Viral Growth",
      plain: "How fast espresso leaves your bloodstream, how a video goes viral, and how storms spin across oceans all follow Differential Equations (rules where current level drives future speed). Because tiny air-pressure nudges double every few days (chaos), 3-day forecasts stay sharp while 20-day ones split worlds!",
      secret: "In One Line: Today's level sets tomorrow's push — follow the arrows to see the future."
    },
    {
      num: "09", cat: "Phones · Rockets · UI Physics", pill: "LAB 07 · TAYLOR SERIES", lab: "taylor",
      btn: "Sculpt a Taylor Curve Live →",
      title: "Smartphone Chips, SpaceX Guidance & Smooth Scrolling",
      plain: "Computer chips inside phones and rockets don't have a built-in dictionary of sin(x) or e^x — they only add and multiply blazingly fast. Taylor Series replaces complex curves with quick 5-term polynomials accurate to 10+ decimals in billionths of a second!",
      secret: "In One Line: Turn hard curves into tiny add-and-multiply recipes chips run in nanoseconds."
    },
    {
      num: "10", cat: "Cameras · Lasers · Quantum", pill: "LAB 10 · QUANTUM WAVES", lab: "quantum",
      btn: "Flip Quantum Fringes Live →",
      title: "Anti-Glare Phone Lenses, MRI Scans & Quantum Chips",
      plain: "The thin purple sheen on eyeglasses and iPhone camera lenses uses exact wave cancellation (180° phase flip) so reflected glare waves erase each other into pure clarity! Quantum computers scale that same wave interference on 3D Bloch spheres so wrong answers cancel out and right answers amplify.",
      secret: "In One Line: Flip a wave half a cycle and two bright glares cancel into pure clarity."
    }
  ];

  (function initRealWorldApps() {
    const filterBtns = document.querySelectorAll("[data-app-filter]");
    const cards = Array.from(document.querySelectorAll("#real-world-apps-grid .pm-app-card"));
    const surpriseBtn = document.getElementById("apps-surprise-btn");
    const elNum = document.getElementById("app-stage-num");
    const elPill = document.getElementById("app-stage-pill");
    const elCat = document.getElementById("app-stage-cat");
    const elTitle = document.getElementById("app-stage-title");
    const elPlain = document.getElementById("app-stage-plain");
    const elSecret = document.getElementById("app-stage-secret");
    const elJump = document.getElementById("app-stage-jump");

    let activeIdx = 0;

    function selectApp(idx) {
      const item = REAL_WORLD_APPS[idx];
      if (!item) return;
      activeIdx = idx;
      if (elNum) elNum.textContent = item.num;
      if (elPill) elPill.textContent = item.pill;
      if (elCat) elCat.textContent = item.cat;
      if (elTitle) elTitle.textContent = item.title;
      if (elPlain) elPlain.textContent = item.plain;
      if (elSecret) elSecret.textContent = item.secret;
      if (elJump) {
        elJump.textContent = item.btn;
        elJump.setAttribute("data-jump-lab", item.lab);
      }
      cards.forEach((c, i) => {
        const isOn = i === idx;
        c.classList.toggle("is-spotlight", isOn);
        c.setAttribute("aria-current", isOn ? "true" : "false");
      });
    }

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const idx = parseInt(card.getAttribute("data-app-idx") || "0", 10);
        selectApp(idx);
      });
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-app-filter");
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        let firstVisible = -1;
        cards.forEach((card, i) => {
          const match = cat === "all" || card.getAttribute("data-app-cat") === cat;
          card.classList.toggle("is-hidden", !match);
          if (match && firstVisible === -1) firstVisible = i;
        });
        if (firstVisible !== -1) selectApp(firstVisible);
      });
    });

    if (elJump) {
      elJump.addEventListener("click", () => {
        const targetLab = elJump.getAttribute("data-jump-lab") || "fourier";
        selectLab(targetLab);
        const stg = document.getElementById("playground-stage");
        if (stg) stg.scrollIntoView({ behavior: "smooth" });
      });
    }

    if (surpriseBtn && cards.length > 0) {
      surpriseBtn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-app-filter") === "all"));
        cards.forEach((c) => c.classList.remove("is-hidden"));
        let idx = Math.floor(Math.random() * cards.length);
        if (idx === activeIdx) idx = (idx + 1) % cards.length;
        selectApp(idx);
      });
    }

    selectApp(0);
  })();

  window.requestAnimationFrame(tick);
})();
