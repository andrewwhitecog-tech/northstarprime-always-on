/* PrismMathCore — Pure mathematical engine for NorthStar PRISM Math Playground.
 * Zero DOM dependencies: works identically in browsers (window.PrismMathCore)
 * and Node.js (module.exports) for exact automated unit verification.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PrismMathCore = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. CALCULUS: Curves, Exact Derivatives, Riemann / Trap / Simpson Integrals
  // ---------------------------------------------------------------------------
  const CALC_CURVES = {
    wave: {
      id: "wave",
      name: "Ocean Sine Wave",
      formula: "f(x) = 2 sin(x) + 0.5 cos(2x)",
      derivFormula: "f'(x) = 2 cos(x) - sin(2x)",
      antiderivFormula: "F(x) = -2 cos(x) + 0.25 sin(2x)",
      domain: [-4, 4],
      yRange: [-3.2, 3.2],
      f: (x) => 2 * Math.sin(x) + 0.5 * Math.cos(2 * x),
      df: (x) => 2 * Math.cos(x) - Math.sin(2 * x),
      F: (x) => -2 * Math.cos(x) + 0.25 * Math.sin(2 * x),
      intuition: "Smooth periodic motion — every peak has slope 0, and the steepest climbs happen right as the wave crosses zero.",
      realWorld: "AC electricity, audio synthesis, spring suspension, and orbital tides."
    },
    cubic: {
      id: "cubic",
      name: "Rollercoaster Cubic",
      formula: "f(x) = 0.25 x³ - 1.5 x",
      derivFormula: "f'(x) = 0.75 x² - 1.5",
      antiderivFormula: "F(x) = 0.0625 x⁴ - 0.75 x²",
      domain: [-3.5, 3.5],
      yRange: [-3.5, 3.5],
      f: (x) => 0.25 * x * x * x - 1.5 * x,
      df: (x) => 0.75 * x * x - 1.5,
      F: (x) => 0.0625 * x * x * x * x - 0.75 * x * x,
      intuition: "Two turning points at x = ±√2 ≈ ±1.414 where the surfboard goes perfectly flat (slope = 0) before diving!",
      realWorld: "Rollercoaster spline design, Bezier animation curves, and marginal cost optimization."
    },
    gaussian: {
      id: "gaussian",
      name: "Bell Curve Pulse",
      formula: "f(x) = 2.6 e^(-0.45 x²)",
      derivFormula: "f'(x) = -2.34 x e^(-0.45 x²)",
      antiderivFormula: "Gaussian erf integral (numerical exact)",
      domain: [-4, 4],
      yRange: [-1.5, 3.2],
      f: (x) => 2.6 * Math.exp(-0.45 * x * x),
      df: (x) => -2.34 * x * Math.exp(-0.45 * x * x),
      F: null,
      intuition: "No elementary antiderivative — that is why numerical integration (Riemann & Simpson) is essential in real science!",
      realWorld: "Laser beam profiles, heat diffusion, quantum wavepackets, and statistics."
    },
    chirp: {
      id: "chirp",
      name: "Growing Resonance",
      formula: "f(x) = 0.75 x sin(1.5 x)",
      derivFormula: "f'(x) = 0.75 sin(1.5 x) + 1.125 x cos(1.5 x)",
      antiderivFormula: "Product-rule & integration-by-parts classic",
      domain: [-4, 4],
      yRange: [-3.4, 3.4],
      f: (x) => 0.75 * x * Math.sin(1.5 * x),
      df: (x) => 0.75 * Math.sin(1.5 * x) + 1.125 * x * Math.cos(1.5 * x),
      F: (x) => (0.75 / 2.25) * (Math.sin(1.5 * x) - 1.5 * x * Math.cos(1.5 * x)),
      intuition: "Watch the Product Rule in action: amplitude grows linearly while oscillation swings up and down, creating massive slopes outward.",
      realWorld: "Bridge resonance, radar chirp signals, and forced harmonic oscillators."
    },
    lorentzian: {
      id: "lorentzian",
      name: "Witch of Agnesi Peak",
      formula: "f(x) = 2.8 / (1 + x²)",
      derivFormula: "f'(x) = -5.6 x / (1 + x²)²",
      antiderivFormula: "F(x) = 2.8 arctan(x)",
      domain: [-4, 4],
      yRange: [-1.2, 3.3],
      f: (x) => 2.8 / (1 + x * x),
      df: (x) => (-5.6 * x) / Math.pow(1 + x * x, 2),
      F: (x) => 2.8 * Math.atan(x),
      intuition: "A simple rational fraction whose area magically reveals arctan(x) and π when integrated from -∞ to +∞!",
      realWorld: "Spectral emission lines in physics, Cauchy distributions, and filter resonance."
    }
  };

  function simpsonExact(fn, a, b, steps) {
    const n = Math.max(2, (steps || 200) % 2 === 0 ? (steps || 200) : (steps || 200) + 1);
    const h = (b - a) / n;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < n; i++) {
      sum += (i % 2 === 0 ? 2 : 4) * fn(a + i * h);
    }
    return (sum * h) / 3;
  }

  function integrateCurve(curveId, a, b, n, method) {
    const curve = CALC_CURVES[curveId] || CALC_CURVES.wave;
    const count = Math.max(1, Math.round(n));
    const dx = (b - a) / count;
    const bars = [];
    let approx = 0;

    for (let i = 0; i < count; i++) {
      const x0 = a + i * dx;
      const x1 = x0 + dx;
      let sampleX = x0 + 0.5 * dx;
      let y0 = curve.f(x0);
      let y1 = curve.f(x1);
      let area = 0;
      let height = 0;

      if (method === "left") {
        sampleX = x0;
        height = y0;
        area = height * dx;
      } else if (method === "right") {
        sampleX = x1;
        height = y1;
        area = height * dx;
      } else if (method === "trapezoid") {
        height = 0.5 * (y0 + y1);
        area = height * dx;
      } else {
        // midpoint default
        sampleX = x0 + 0.5 * dx;
        height = curve.f(sampleX);
        area = height * dx;
      }
      approx += area;
      bars.push({ x0, x1, y0, y1, sampleX, height, area });
    }

    const exact = curve.F ? curve.F(b) - curve.F(a) : simpsonExact(curve.f, a, b, 240);
    return {
      approx,
      exact,
      error: Math.abs(approx - exact),
      bars
    };
  }

  // ---------------------------------------------------------------------------
  // 2. LINEAR ALGEBRA: 2x2 Matrix Transforms, Determinant, Eigenvalues/Vectors
  // Matrix A = [[a, b], [c, d]] where col1 = i_hat = (a, c), col2 = j_hat = (b, d)
  // ---------------------------------------------------------------------------
  function analyzeMatrix2x2(a, b, c, d) {
    const det = a * d - b * c;
    const trace = a + d;
    const disc = trace * trace - 4 * det;
    const eps = 1e-7;

    let eigenType = "real_distinct";
    let eigenvalues = [];
    let eigenvectors = [];

    if (Math.abs(disc) < 1e-6) {
      const lam = trace / 2;
      eigenType = "real_repeated";
      eigenvalues = [{ re: lam, im: 0 }, { re: lam, im: 0 }];
      if (Math.abs(b) < eps && Math.abs(c) < eps && Math.abs(a - d) < eps) {
        // Scalar multiple of identity: every direction is an eigenvector
        eigenvectors = [{ lambda: lam, x: 1, y: 0 }, { lambda: lam, x: 0, y: 1 }];
      } else {
        const v = solveEigenvector2x2(a, b, c, d, lam);
        eigenvectors = v ? [{ lambda: lam, x: v.x, y: v.y }] : [];
      }
    } else if (disc > 0) {
      const sq = Math.sqrt(disc);
      const l1 = (trace + sq) / 2;
      const l2 = (trace - sq) / 2;
      eigenType = "real_distinct";
      eigenvalues = [{ re: l1, im: 0 }, { re: l2, im: 0 }];
      const v1 = solveEigenvector2x2(a, b, c, d, l1);
      const v2 = solveEigenvector2x2(a, b, c, d, l2);
      if (v1) eigenvectors.push({ lambda: l1, x: v1.x, y: v1.y });
      if (v2) eigenvectors.push({ lambda: l2, x: v2.x, y: v2.y });
    } else {
      const re = trace / 2;
      const im = Math.sqrt(-disc) / 2;
      eigenType = "complex_conjugate";
      eigenvalues = [{ re, im }, { re, im: -im }];
      eigenvectors = [];
    }

    const rank = Math.abs(det) > 1e-5 ? 2 : (Math.hypot(a, b, c, d) > 1e-5 ? 1 : 0);
    return {
      a, b, c, d,
      det,
      trace,
      disc,
      rank,
      orientation: det > 1e-5 ? "preserved" : (det < -1e-5 ? "flipped" : "collapsed"),
      eigenType,
      eigenvalues,
      eigenvectors
    };
  }

  function solveEigenvector2x2(a, b, c, d, lam) {
    const r1x = a - lam;
    const r1y = b;
    const r2x = c;
    const r2y = d - lam;
    const n1 = Math.hypot(r1x, r1y);
    const n2 = Math.hypot(r2x, r2y);
    let vx, vy;
    if (n1 >= n2 && n1 > 1e-8) {
      vx = -r1y;
      vy = r1x;
    } else if (n2 > 1e-8) {
      vx = -r2y;
      vy = r2x;
    } else {
      vx = 1;
      vy = 0;
    }
    const len = Math.hypot(vx, vy);
    if (len < 1e-12) return null;
    return { x: vx / len, y: vy / len };
  }

  function applyMatrix2x2(a, b, c, d, x, y) {
    return { x: a * x + b * y, y: c * x + d * y };
  }

  // ---------------------------------------------------------------------------
  // 3. COMPLEX NUMBERS & DISCRETE FOURIER TRANSFORM (EPICYCLES)
  // ---------------------------------------------------------------------------
  function generateContourPreset(presetId, sampleCount) {
    const N = sampleCount || 128;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const t = (2 * Math.PI * i) / N;
      if (presetId === "square") {
        // Parametric square waveform as (x=angle/pi, y=square) or closed square
        const side = Math.floor((4 * i) / N);
        const u = ((4 * i) / N) - side;
        if (side === 0) pts.push({ x: -1 + 2 * u, y: -1 });
        else if (side === 1) pts.push({ x: 1, y: -1 + 2 * u });
        else if (side === 2) pts.push({ x: 1 - 2 * u, y: 1 });
        else pts.push({ x: -1, y: 1 - 2 * u });
      } else if (presetId === "heart") {
        const x = (16 * Math.pow(Math.sin(t), 3)) / 15;
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 15;
        pts.push({ x, y });
      } else if (presetId === "star") {
        const r = 0.72 + 0.34 * Math.cos(5 * t);
        pts.push({ x: r * Math.cos(t), y: r * Math.sin(t) });
      } else if (presetId === "trefoil") {
        const x = 0.55 * (Math.sin(t) + 2 * Math.sin(2 * t)) / 1.5;
        const y = 0.55 * (Math.cos(t) - 2 * Math.cos(2 * t)) / 1.5;
        pts.push({ x, y });
      } else {
        // vorathEye: almond eye contour + inner harmonic flare
        const x = 1.15 * Math.cos(t);
        const y = 0.56 * Math.sin(t) * (1 - 0.28 * Math.cos(2 * t));
        pts.push({ x, y });
      }
    }
    return pts;
  }

  function computeDFT(points, maxTerms) {
    const N = points.length;
    if (N === 0) return [];
    const half = Math.floor(N / 2);
    const terms = [];
    for (let k = -half; k <= half; k++) {
      if (N % 2 === 0 && k === half) continue;
      let re = 0;
      let im = 0;
      for (let n = 0; n < N; n++) {
        const phi = (-2 * Math.PI * k * n) / N;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        re += points[n].x * c - points[n].y * s;
        im += points[n].x * s + points[n].y * c;
      }
      re /= N;
      im /= N;
      terms.push({
        freq: k,
        re,
        im,
        amp: Math.hypot(re, im),
        phase: Math.atan2(im, re)
      });
    }
    terms.sort((a, b) => b.amp - a.amp);
    return maxTerms ? terms.slice(0, maxTerms) : terms;
  }

  function evalEpicycles(terms, t, count) {
    const limit = Math.min(count || terms.length, terms.length);
    let x = 0;
    let y = 0;
    const joints = [{ x: 0, y: 0, amp: 0, freq: 0 }];
    for (let i = 0; i < limit; i++) {
      const term = terms[i];
      const angle = term.freq * t + term.phase;
      x += term.amp * Math.cos(angle);
      y += term.amp * Math.sin(angle);
      joints.push({ x, y, amp: term.amp, freq: term.freq });
    }
    return { x, y, joints };
  }

  function evalWaveHarmonic(waveType, x, harmonics) {
    let y = 0;
    const H = Math.max(1, Math.round(harmonics));
    for (let k = 1; k <= H; k++) {
      if (waveType === "square") {
        const n = 2 * k - 1;
        y += (4 / (Math.PI * n)) * Math.sin(n * x);
      } else if (waveType === "sawtooth") {
        const sign = k % 2 === 1 ? 1 : -1;
        y += (2 / Math.PI) * (sign / k) * Math.sin(k * x);
      } else {
        // triangle
        const n = 2 * k - 1;
        const sign = (k - 1) % 2 === 0 ? 1 : -1;
        y += (8 / (Math.PI * Math.PI)) * (sign / (n * n)) * Math.sin(n * x);
      }
    }
    return y;
  }

  // ---------------------------------------------------------------------------
  // 4. DIFFERENTIAL EQUATIONS: Vector Fields & RK4 Integrator
  // ---------------------------------------------------------------------------
  const ODE_SYSTEMS = {
    pendulum: {
      id: "pendulum",
      name: "Damped Pendulum Phase Portrait",
      formula: "θ' = ω,   ω' = -b·ω - g·sin(θ)",
      paramLabel: "Damping (b)",
      paramMin: 0.0,
      paramMax: 1.4,
      paramDefault: 0.25,
      xLabel: "Angle θ",
      yLabel: "Velocity ω",
      bounds: [-4.5, 4.5, -3.2, 3.2],
      field: (x, y, p) => ({ dx: y, dy: -p * y - 2.2 * Math.sin(x) }),
      intuition: "Closed ovals are endless swings; spirals show friction draining energy until the pendulum rests at θ = 0; wavy top lanes are spinning over the top!",
      realWorld: "Metronomes, Josephson superconducting junctions, and satellite attitude control."
    },
    predatorPrey: {
      id: "predatorPrey",
      name: "Predator–Prey (Lotka–Volterra)",
      formula: "x' = αx - βxy,   y' = δxy - γy",
      paramLabel: "Prey Growth (α)",
      paramMin: 0.4,
      paramMax: 2.2,
      paramDefault: 1.2,
      xLabel: "Rabbits (x)",
      yLabel: "Foxes (y)",
      bounds: [0, 4.8, 0, 4.8],
      field: (x, y, p) => ({
        dx: Math.max(0, x) * (p - 0.8 * Math.max(0, y)),
        dy: Math.max(0, y) * (0.65 * Math.max(0, x) - 1.1)
      }),
      intuition: "More rabbits feed more foxes → foxes surge and eat too many rabbits → foxes starve → rabbits bounce back in an endless ecological orbit!",
      realWorld: "Ecosystem cycling, predator-prey biology, and competing market shares."
    },
    vanderpol: {
      id: "vanderpol",
      name: "Van der Pol Heartbeat Cycle",
      formula: "x' = y,   y' = μ(1 - x²)y - x",
      paramLabel: "Nonlinearity (μ)",
      paramMin: 0.1,
      paramMax: 3.0,
      paramDefault: 1.4,
      xLabel: "Voltage (x)",
      yLabel: "Current (y)",
      bounds: [-3.5, 3.5, -4.5, 4.5],
      field: (x, y, p) => ({ dx: y, dy: p * (1 - x * x) * y - x }),
      intuition: "Drop a particle near the middle OR far outside — EVERY trajectory gets sucked onto the exact same glowing limit-cycle loop!",
      realWorld: "Human pacemaker neurons, vacuum-tube oscillators, and geological fault slips."
    },
    linearBifurcation: {
      id: "linearBifurcation",
      name: "Spiral Bifurcation Dial (Trace Flip)",
      formula: "x' = τx - 1.5y,   y' = 1.5x + τy",
      paramLabel: "Stability (τ)",
      paramMin: -1.0,
      paramMax: 1.0,
      paramDefault: -0.35,
      xLabel: "State x",
      yLabel: "State y",
      bounds: [-3.5, 3.5, -3.5, 3.5],
      field: (x, y, p) => ({ dx: p * x - 1.5 * y, dy: 1.5 * x + p * y }),
      intuition: "Slide τ past 0: when τ < 0 every orbit spirals IN (stable sink); at τ = 0 it forms pure circles; when τ > 0 it explodes OUT (unstable source)!",
      realWorld: "Control theory stability, aircraft wing flutter, and Hopf bifurcations."
    },
    duffing: {
      id: "duffing",
      name: "Double-Well Magnet Trap",
      formula: "x' = y,   y' = x - x³ - b·y",
      paramLabel: "Friction (b)",
      paramMin: 0.0,
      paramMax: 1.0,
      paramDefault: 0.2,
      xLabel: "Position (x)",
      yLabel: "Velocity (y)",
      bounds: [-2.4, 2.4, -2.0, 2.0],
      field: (x, y, p) => ({ dx: y, dy: x - x * x * x - p * y }),
      intuition: "Two competing magnetic valleys at x = -1 and x = +1 separated by a razor-edge saddle at x = 0. Tiny initial nudges pick opposite destinies!",
      realWorld: "Bistable computer memory switches, buckled beams, and phase transitions."
    }
  };

  function rk4Step(systemId, x, y, param, dt) {
    const sys = ODE_SYSTEMS[systemId] || ODE_SYSTEMS.pendulum;
    const f = (px, py) => sys.field(px, py, param);
    const k1 = f(x, y);
    const k2 = f(x + 0.5 * dt * k1.dx, y + 0.5 * dt * k1.dy);
    const k3 = f(x + 0.5 * dt * k2.dx, y + 0.5 * dt * k2.dy);
    const k4 = f(x + dt * k3.dx, y + dt * k3.dy);
    return {
      x: x + (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx),
      y: y + (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy)
    };
  }

  // ---------------------------------------------------------------------------
  // 5. MULTIVARIABLE CALCULUS: 3D Surfaces, Analytic Gradients & Hessians
  // ---------------------------------------------------------------------------
  const SURFACES = {
    twinValley: {
      id: "twinValley",
      name: "Twin Peaks & Global Basin",
      formula: "f(x,y) = 0.22(x² + y²) + 1.4 e^(-((x-1)²+(y-0.8)²)) - 1.7 e^(-((x+1)²+(y+0.8)²))",
      globalMin: { x: -0.8874, y: -0.7099 },
      f: (x, y) => {
        const p1 = Math.exp(-((x - 1) * (x - 1) + (y - 0.8) * (y - 0.8)));
        const p2 = Math.exp(-((x + 1) * (x + 1) + (y + 0.8) * (y + 0.8)));
        return 0.22 * (x * x + y * y) + 1.4 * p1 - 1.7 * p2;
      },
      grad: (x, y) => {
        const p1 = Math.exp(-((x - 1) * (x - 1) + (y - 0.8) * (y - 0.8)));
        const p2 = Math.exp(-((x + 1) * (x + 1) + (y + 0.8) * (y + 0.8)));
        return {
          gx: 0.44 * x - 2.8 * (x - 1) * p1 + 3.4 * (x + 1) * p2,
          gy: 0.44 * y - 2.8 * (y - 0.8) * p1 + 3.4 * (y + 0.8) * p2
        };
      },
      intuition: "Gradient descent follows -∇f downhill like a marble rolling off the magenta volcano straight into the glowing emerald valley!",
      realWorld: "Training neural networks (loss landscapes) and molecular energy minimization."
    },
    saddle: {
      id: "saddle",
      name: "Pringles Hyperbolic Saddle",
      formula: "f(x,y) = 0.35 (x² - y²)",
      globalMin: null,
      f: (x, y) => 0.35 * (x * x - y * y),
      grad: (x, y) => ({ gx: 0.7 * x, gy: -0.7 * y }),
      intuition: "At (0,0) the gradient is ZERO — yet it is NEITHER a minimum nor a maximum! Going along x climbs up, going along y plunges off the cliff.",
      realWorld: "Game theory Nash equilibria, mountain passes, and deep-learning saddle traps."
    },
    rosenbrock: {
      id: "rosenbrock",
      name: "Rosenbrock Banana Canyon",
      formula: "f(x,y) = 0.08[(1 - x)² + 4(y - x²)²]",
      globalMin: { x: 1.0, y: 1.0 },
      f: (x, y) => 0.08 * ((1 - x) * (1 - x) + 4 * Math.pow(y - x * x, 2)),
      grad: (x, y) => ({
        gx: 0.08 * (-2 * (1 - x) - 16 * x * (y - x * x)),
        gy: 0.08 * (8 * (y - x * x))
      }),
      intuition: "The famous optimization benchmark! Steep canyon walls make high learning rates bounce wildly back and forth instead of gliding to (1, 1).",
      realWorld: "Testing Adam / SGD / BFGS optimizers in AI and aerospace engineering."
    },
    ripple: {
      id: "ripple",
      name: "Quantum Ripple Bowl",
      formula: "f(x,y) = 0.18(x² + y²) - 0.75 cos(1.6 √(x²+y²))",
      globalMin: { x: 0, y: 0 },
      f: (x, y) => {
        const r = Math.hypot(x, y);
        return 0.18 * (x * x + y * y) - 0.75 * Math.cos(1.6 * r);
      },
      grad: (x, y) => {
        const r = Math.hypot(x, y);
        if (r < 1e-6) return { gx: 0, gy: 0 };
        const radial = 0.36 + (1.2 * Math.sin(1.6 * r)) / r;
        return { gx: radial * x, gy: radial * y };
      },
      intuition: "A ring of fake local minima traps naive marbles! Watch why starting position and momentum matter in non-convex optimization.",
      realWorld: "Protein folding, radar antenna arrays, and non-convex AI optimization."
    }
  };

  function gradientStep(surfaceId, x, y, lr, mode) {
    const surf = SURFACES[surfaceId] || SURFACES.twinValley;
    const g = surf.grad(x, y);
    const sign = mode === "ascent" ? 1 : -1;
    // Clamp step for stability inside viewport [-2.6, 2.6]
    const nx = Math.max(-2.6, Math.min(2.6, x + sign * lr * g.gx));
    const ny = Math.max(-2.6, Math.min(2.6, y + sign * lr * g.gy));
    return {
      x: nx,
      y: ny,
      z: surf.f(nx, ny),
      gx: g.gx,
      gy: g.gy,
      gnorm: Math.hypot(g.gx, g.gy)
    };
  }

  // ---------------------------------------------------------------------------
  // 6. PROBABILITY: Binomial / Normal CLT & Bayes' Theorem Area Explorer
  // ---------------------------------------------------------------------------
  function binomialPmf(n, k, p) {
    if (k < 0 || k > n) return 0;
    // Compute in log space for numerical stability
    let logC = 0;
    for (let i = 1; i <= k; i++) {
      logC += Math.log(n - k + i) - Math.log(i);
    }
    if (p <= 0) return k === 0 ? 1 : 0;
    if (p >= 1) return k === n ? 1 : 0;
    return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function normalPdf(x, mean, std) {
    if (std <= 1e-9) return 0;
    const z = (x - mean) / std;
    return Math.exp(-0.5 * z * z) / (std * Math.sqrt(2 * Math.PI));
  }

  function bayesBreakdown(prevalence, sensitivity, falsePositiveRate) {
    const prev = Math.max(0.0001, Math.min(0.9999, prevalence));
    const sens = Math.max(0.0001, Math.min(0.9999, sensitivity));
    const fpr = Math.max(0.0001, Math.min(0.9999, falsePositiveRate));

    const tp = prev * sens;
    const fn = prev * (1 - sens);
    const fp = (1 - prev) * fpr;
    const tn = (1 - prev) * (1 - fpr);
    const posTotal = tp + fp;
    const negTotal = tn + fn;
    const posteriorPositive = posTotal > 0 ? tp / posTotal : 0;
    const posteriorNegativeClear = negTotal > 0 ? tn / negTotal : 0;

    return {
      prevalence: prev,
      sensitivity: sens,
      falsePositiveRate: fpr,
      tp,
      fn,
      fp,
      tn,
      posTotal,
      negTotal,
      posteriorPositive,
      posteriorNegativeClear
    };
  }

  // ---------------------------------------------------------------------------
  // 7. AP CALC BC: TAYLOR SERIES SCULPTOR (Exact kth derivatives + Convergence R)
  // ---------------------------------------------------------------------------
  const TAYLOR_TARGETS = {
    sin: {
      id: "sin",
      name: "sin(x)",
      formula: "sin(x) = Σ [ sin(a + kπ/2) / k! ] (x − a)^k",
      domain: [-5.5, 5.5],
      yRange: [-2.6, 2.6],
      f: (x) => Math.sin(x),
      kthDeriv: (a, k) => Math.sin(a + (k * Math.PI) / 2),
      radiusOfConv: () => Infinity,
      intuition: "Infinite radius of convergence! Watch each extra odd term wrap further and further around the sine wave like a glowing golden ribbon.",
      realWorld: "Calculator trig chips, physics small-angle approximations (sin θ ≈ θ), and spacecraft orbital navigation."
    },
    exp: {
      id: "exp",
      name: "e^x",
      formula: "e^x = Σ [ e^a / k! ] (x − a)^k",
      domain: [-3.5, 3.2],
      yRange: [-1.0, 9.0],
      f: (x) => Math.exp(x),
      kthDeriv: (a) => Math.exp(a),
      radiusOfConv: () => Infinity,
      intuition: "Every single derivative of e^x is e^x itself — the cleanest Taylor series in all of mathematics.",
      realWorld: "Compound interest, radioactive decay, matrix exponentials in robotics, and softmax in AI."
    },
    cos: {
      id: "cos",
      name: "cos(x)",
      formula: "cos(x) = Σ [ cos(a + kπ/2) / k! ] (x − a)^k",
      domain: [-5.5, 5.5],
      yRange: [-2.6, 2.6],
      f: (x) => Math.cos(x),
      kthDeriv: (a, k) => Math.cos(a + (k * Math.PI) / 2),
      radiusOfConv: () => Infinity,
      intuition: "Even symmetry around x = 0: cos(x) ≈ 1 − x²/2! + x⁴/4! − ... Watch how just a parabola matches the peak!",
      realWorld: "Pendulum potential energy, optics diffraction, and 3D rotation quaternions."
    },
    ln1p: {
      id: "ln1p",
      name: "ln(1 + x)",
      formula: "ln(1+x) = ln(1+a) + Σ (-1)^(k-1) (x−a)^k / [k (1+a)^k]",
      domain: [-0.92, 3.2],
      yRange: [-2.6, 2.2],
      f: (x) => (x > -0.999 ? Math.log(1 + x) : NaN),
      kthDeriv: (a, k) => {
        const u = Math.max(0.15, 1 + a);
        if (k === 0) return Math.log(u);
        let fact = 1;
        for (let i = 2; i < k; i++) fact *= i;
        return ((k - 1) % 2 === 0 ? 1 : -1) * fact / Math.pow(u, k);
      },
      radiusOfConv: (a) => Math.max(0.15, 1 + a),
      intuition: "WATCH THE WALL AT |x − a| = 1 + a! Because ln(1+x) hits an asymptote at x = -1, NO matter how high degree N gets, the polynomial explodes outside its Radius of Convergence!",
      realWorld: "Information entropy, financial log-returns, and understanding why numerical power series diverge."
    },
    geom: {
      id: "geom",
      name: "1 / (1 − 0.5x)",
      formula: "1/(1−0.5x) = Σ 0.5^k (x−a)^k / (1−0.5a)^(k+1)",
      domain: [-3.2, 1.85],
      yRange: [-1.5, 6.5],
      f: (x) => (Math.abs(1 - 0.5 * x) > 0.02 ? 1 / (1 - 0.5 * x) : NaN),
      kthDeriv: (a, k) => {
        const u = Math.max(0.25, 1 - 0.5 * a);
        let fact = 1;
        for (let i = 2; i <= k; i++) fact *= i;
        return fact * Math.pow(0.5, k) / Math.pow(u, k + 1);
      },
      radiusOfConv: (a) => Math.abs(2 - a),
      intuition: "A pole hides at x = 2! Notice how moving the center a closer to 2 shrinks the emerald convergence zone, while moving a left widens it!",
      realWorld: "Digital signal IIR filters, control-system poles, and geometric series economics."
    }
  };

  function evalTaylor(targetId, center, degree, x) {
    const tgt = TAYLOR_TARGETS[targetId] || TAYLOR_TARGETS.sin;
    const deg = Math.max(0, Math.min(18, Math.round(degree)));
    const safeCenter = targetId === "ln1p" ? Math.max(-0.7, Math.min(1.8, center))
      : (targetId === "geom" ? Math.max(-1.8, Math.min(1.4, center)) : center);
    const dx = x - safeCenter;
    let sum = 0;
    let fact = 1;
    let pow = 1;
    for (let k = 0; k <= deg; k++) {
      if (k > 0) {
        fact *= k;
        pow *= dx;
      }
      sum += (tgt.kthDeriv(safeCenter, k) / fact) * pow;
    }
    const exact = tgt.f(x);
    return {
      approx: sum,
      exact,
      error: Number.isFinite(exact) ? Math.abs(exact - sum) : NaN,
      center: safeCenter,
      radius: tgt.radiusOfConv(safeCenter)
    };
  }

  // ---------------------------------------------------------------------------
  // 8. COLLEGE AI / CALC III: LIVE 2->6->1 NEURAL NETWORK BACKPROP ENGINE
  // ---------------------------------------------------------------------------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateNeuralDataset(kind, count) {
    const rng = mulberry32(20261220 + (kind.length * 97));
    const n = count || 64;
    const pts = [];
    for (let i = 0; i < n; i++) {
      if (kind === "xor") {
        const q = i % 4;
        const sx = q === 0 || q === 2 ? 1 : -1;
        const sy = q === 0 || q === 1 ? 1 : -1;
        const x = sx * (0.25 + rng() * 0.65);
        const y = sy * (0.25 + rng() * 0.65);
        pts.push({ x, y, label: sx * sy > 0 ? 1 : 0 });
      } else if (kind === "circle") {
        const inside = i % 2 === 0;
        const ang = rng() * Math.PI * 2;
        const r = inside ? rng() * 0.44 : 0.66 + rng() * 0.28;
        pts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), label: inside ? 1 : 0 });
      } else if (kind === "moons") {
        const top = i % 2 === 0;
        const ang = rng() * Math.PI;
        const noiseX = (rng() - 0.5) * 0.14;
        const noiseY = (rng() - 0.5) * 0.14;
        if (top) {
          pts.push({ x: 0.62 * Math.cos(ang) - 0.22 + noiseX, y: 0.62 * Math.sin(ang) - 0.12 + noiseY, label: 1 });
        } else {
          pts.push({ x: 0.62 * Math.cos(ang) + 0.22 + noiseX, y: -0.62 * Math.sin(ang) + 0.18 + noiseY, label: 0 });
        }
      } else {
        // linear diagonal
        const x = (rng() - 0.5) * 1.85;
        const y = (rng() - 0.5) * 1.85;
        pts.push({ x, y, label: y > 0.7 * x - 0.1 ? 1 : 0 });
      }
    }
    return pts;
  }

  function createNeuralNet(hiddenSize, seed) {
    const H = hiddenSize || 6;
    const rng = mulberry32(seed || 424242);
    const W1 = [];
    const b1 = [];
    const W2 = [];
    for (let j = 0; j < H; j++) {
      W1.push([(rng() - 0.5) * 2.2, (rng() - 0.5) * 2.2]);
      b1.push((rng() - 0.5) * 0.6);
      W2.push((rng() - 0.5) * 1.8);
    }
    return { H, W1, b1, W2, b2: 0.0, epoch: 0, lossHistory: [] };
  }

  function sigmoid(z) {
    if (z >= 0) {
      const ez = Math.exp(-z);
      return 1 / (1 + ez);
    }
    const ez = Math.exp(z);
    return ez / (1 + ez);
  }

  function evalNeuralNet(net, x, y) {
    const h = new Array(net.H);
    let z2 = net.b2;
    for (let j = 0; j < net.H; j++) {
      const z1 = net.W1[j][0] * x + net.W1[j][1] * y + net.b1[j];
      const act = Math.tanh(z1);
      h[j] = act;
      z2 += net.W2[j] * act;
    }
    return { out: sigmoid(z2), h };
  }

  function trainNeuralEpoch(net, dataset, lr) {
    const N = dataset.length;
    if (N === 0) return { loss: 0, acc: 1 };
    const H = net.H;
    const dW1 = Array.from({ length: H }, () => [0, 0]);
    const db1 = new Array(H).fill(0);
    const dW2 = new Array(H).fill(0);
    let db2 = 0;
    let totalLoss = 0;
    let correct = 0;

    for (let i = 0; i < N; i++) {
      const pt = dataset[i];
      const fwd = evalNeuralNet(net, pt.x, pt.y);
      const p = Math.max(1e-7, Math.min(1 - 1e-7, fwd.out));
      totalLoss += -(pt.label * Math.log(p) + (1 - pt.label) * Math.log(1 - p));
      if ((p >= 0.5 ? 1 : 0) === pt.label) correct++;

      // Binary cross-entropy + sigmoid simplifies cleanly to dz2 = p - y
      const dz2 = fwd.out - pt.label;
      db2 += dz2;
      for (let j = 0; j < H; j++) {
        dW2[j] += dz2 * fwd.h[j];
        const dz1 = dz2 * net.W2[j] * (1 - fwd.h[j] * fwd.h[j]);
        db1[j] += dz1;
        dW1[j][0] += dz1 * pt.x;
        dW1[j][1] += dz1 * pt.y;
      }
    }

    const scale = lr / N;
    net.b2 -= scale * db2;
    for (let j = 0; j < H; j++) {
      net.W2[j] -= scale * dW2[j];
      net.b1[j] -= scale * db1[j];
      net.W1[j][0] -= scale * dW1[j][0];
      net.W1[j][1] -= scale * dW1[j][1];
    }
    net.epoch++;
    const loss = totalLoss / N;
    const acc = correct / N;
    net.lossHistory.push(loss);
    if (net.lossHistory.length > 140) net.lossHistory.shift();
    return { loss, acc };
  }

  // ---------------------------------------------------------------------------
  // 9. DISCRETE MATH / CS: WEIGHTED GRAPH PATHFINDER (DIJKSTRA vs A* vs GREEDY)
  // Grid values: 0 = open (cost 1), 1 = wall, 2 = swamp/mud (cost 5)
  // ---------------------------------------------------------------------------
  function createGraphPreset(presetId, cols, rows) {
    const W = cols || 22;
    const H = rows || 14;
    const grid = Array.from({ length: H }, () => new Array(W).fill(0));
    let start = { c: 2, r: Math.floor(H / 2) };
    let goal = { c: W - 3, r: Math.floor(H / 2) };

    if (presetId === "utrap") {
      // Classic U-shaped obstacle demonstrating A* vs Dijkstra vs Greedy
      for (let r = 2; r <= H - 3; r++) grid[r][12] = 1;
      for (let c = 6; c <= 12; c++) { grid[2][c] = 1; grid[H - 3][c] = 1; }
      start = { c: 4, r: 7 };
      goal = { c: 18, r: 7 };
    } else if (presetId === "swamp") {
      // Direct path through high-cost mud vs clean detour
      for (let r = 2; r <= H - 3; r++) {
        for (let c = 8; c <= 13; c++) grid[r][c] = 2;
      }
      grid[1][10] = 1; grid[1][11] = 1;
      start = { c: 2, r: 7 };
      goal = { c: 19, r: 7 };
    } else if (presetId === "labyrinth") {
      for (let r = 1; r <= H - 2; r++) {
        if (r !== 2) grid[r][6] = 1;
        if (r !== H - 3) grid[r][11] = 1;
        if (r !== 4) grid[r][16] = 1;
      }
      for (let c = 7; c <= 10; c++) grid[6][c] = 2;
      start = { c: 2, r: 10 };
      goal = { c: 19, r: 3 };
    }
    grid[start.r][start.c] = 0;
    grid[goal.r][goal.c] = 0;
    return { cols: W, rows: H, grid, start, goal };
  }

  function solveGraphPath(grid, start, goal, algo) {
    const H = grid.length;
    const W = grid[0].length;
    const key = (c, r) => `${c},${r}`;
    const hFn = (c, r) => {
      if (algo === "dijkstra") return 0;
      if (algo === "astar_manhattan" || algo === "greedy") {
        return Math.abs(c - goal.c) + Math.abs(r - goal.r);
      }
      return Math.hypot(c - goal.c, r - goal.r);
    };

    const gScore = new Map();
    const cameFrom = new Map();
    const closed = new Set();
    const visitOrder = [];

    const sKey = key(start.c, start.r);
    gScore.set(sKey, 0);
    const open = [{ c: start.c, r: start.r, g: 0, f: hFn(start.c, start.r) }];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let found = false;

    while (open.length > 0) {
      let bestIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f) bestIdx = i;
      }
      const cur = open.splice(bestIdx, 1)[0];
      const ck = key(cur.c, cur.r);
      if (closed.has(ck)) continue;
      closed.add(ck);
      visitOrder.push({ c: cur.c, r: cur.r });

      if (cur.c === goal.c && cur.r === goal.r) {
        found = true;
        break;
      }

      for (const [dc, dr] of dirs) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        if (nc < 0 || nc >= W || nr < 0 || nr >= H) continue;
        if (grid[nr][nc] === 1) continue;
        const nk = key(nc, nr);
        if (closed.has(nk)) continue;
        const stepCost = grid[nr][nc] === 2 ? 5 : 1;
        const tentG = cur.g + stepCost;
        if (tentG < (gScore.has(nk) ? gScore.get(nk) : Infinity)) {
          gScore.set(nk, tentG);
          cameFrom.set(nk, cur);
          const fScore = algo === "greedy" ? hFn(nc, nr) : tentG + hFn(nc, nr);
          open.push({ c: nc, r: nr, g: tentG, f: fScore });
        }
      }
    }

    const path = [];
    let pathCost = Infinity;
    if (found) {
      let cur = { c: goal.c, r: goal.r };
      pathCost = gScore.get(key(goal.c, goal.r));
      while (cur) {
        path.push({ c: cur.c, r: cur.r });
        const prev = cameFrom.get(key(cur.c, cur.r));
        cur = prev ? { c: prev.c, r: prev.r } : null;
      }
      path.reverse();
    }

    return {
      found,
      algo,
      path,
      pathCost,
      visitOrder,
      exploredCount: visitOrder.length
    };
  }

  // ---------------------------------------------------------------------------
  // 10. QUANTUM MECHANICS: DOUBLE-SLIT INTERFERENCE & QUBIT BLOCH SPHERE
  // ---------------------------------------------------------------------------
  function doubleSlitIntensity(yScreen, slitSep, wavelength, relPhase, screenDist) {
    const L = screenDist || 6.0;
    const r1 = Math.hypot(L, yScreen - slitSep * 0.5);
    const r2 = Math.hypot(L, yScreen + slitSep * 0.5);
    const k = (2 * Math.PI) / Math.max(0.15, wavelength);
    const re = Math.cos(k * r1) + Math.cos(k * r2 + relPhase);
    const im = Math.sin(k * r1) + Math.sin(k * r2 + relPhase);
    return (re * re + im * im) / 4.0; // Normalized 0..1
  }

  function qubitFromAngles(theta, phi) {
    return {
      a: { re: Math.cos(theta / 2), im: 0 },
      b: { re: Math.sin(theta / 2) * Math.cos(phi), im: Math.sin(theta / 2) * Math.sin(phi) }
    };
  }

  function cMul(u, v) {
    return { re: u.re * v.re - u.im * v.im, im: u.re * v.im + u.im * v.re };
  }
  function cAdd(u, v) {
    return { re: u.re + v.re, im: u.im + v.im };
  }

  function applyQuantumGate(qubit, gateName) {
    const s2 = Math.SQRT1_2;
    const { a, b } = qubit;
    let na, nb;
    if (gateName === "X") {
      na = b; nb = a;
    } else if (gateName === "Y") {
      na = cMul({ re: 0, im: -1 }, b);
      nb = cMul({ re: 0, im: 1 }, a);
    } else if (gateName === "Z") {
      na = a; nb = { re: -b.re, im: -b.im };
    } else if (gateName === "H") {
      na = { re: (a.re + b.re) * s2, im: (a.im + b.im) * s2 };
      nb = { re: (a.re - b.re) * s2, im: (a.im - b.im) * s2 };
    } else if (gateName === "S") {
      na = a; nb = cMul({ re: 0, im: 1 }, b);
    } else if (gateName === "T") {
      na = a; nb = cMul({ re: s2, im: s2 }, b);
    } else {
      na = { re: 1, im: 0 }; nb = { re: 0, im: 0 };
    }
    const norm = Math.hypot(na.re, na.im, nb.re, nb.im) || 1;
    return {
      a: { re: na.re / norm, im: na.im / norm },
      b: { re: nb.re / norm, im: nb.im / norm }
    };
  }

  function qubitToBloch(qubit) {
    const { a, b } = qubit;
    const p0 = a.re * a.re + a.im * a.im;
    const p1 = b.re * b.re + b.im * b.im;
    // a* * b = (a.re - i a.im)(b.re + i b.im)
    const abRe = a.re * b.re + a.im * b.im;
    const abIm = a.re * b.im - a.im * b.re;
    return {
      x: 2 * abRe,
      y: 2 * abIm,
      z: p0 - p1,
      p0,
      p1
    };
  }

  // ---------------------------------------------------------------------------
  // 11. PROCEDURAL CLASSROOM BOSS BATTLE & SHAREABLE QUIZ ENGINE (Seeded PRNG)
  // ---------------------------------------------------------------------------
  const BATTLE_TOPIC_PRESETS = {
    all: ["calculus", "linear", "fourier", "diffeq", "multivariable", "probability", "taylor", "neural", "graph", "quantum"],
    calc: ["calculus", "taylor", "diffeq", "multivariable"],
    linai: ["linear", "multivariable", "neural", "quantum"],
    statsgraph: ["probability", "graph", "fourier", "linear"]
  };

  function makeChoices(rng, correctStr, distractors) {
    const uniq = [correctStr];
    for (const d of distractors) {
      if (d !== correctStr && !uniq.includes(d)) uniq.push(d);
      if (uniq.length === 4) break;
    }
    if (uniq.length < 4) {
      throw new Error(`Insufficient distinct distractors for answer "${correctStr}" (got ${uniq.length})`);
    }
    // Fisher-Yates deterministic shuffle
    for (let i = uniq.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = uniq[i]; uniq[i] = uniq[j]; uniq[j] = tmp;
    }
    return { choices: uniq, correctIdx: uniq.indexOf(correctStr) };
  }

  function genSingleQuestion(rng, topic, diff) {
    const ri = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
    const scale = diff === "boss" ? 2 : (diff === "college" ? 1 : 0);

    if (topic === "calculus") {
      if (scale === 0) {
        const a = ri(2, 6), b = ri(1, 7), x = ri(1, 5);
        const ans = 2 * a * x + b;
        const pack = makeChoices(rng, `${ans}`, [
          `${a * x * x + b * x}`, `${2 * a * x}`, `${a * x + b}`, `${ans + 2}`, `${ans - 2}`, `${ans + 4}`
        ]);
        return {
          topic, tag: "01 · AP CALCULUS",
          prompt: `For f(x) = ${a}x² + ${b}x, what is the exact instantaneous slope f'(${x})?`,
          ...pack,
          explanation: `Power Rule: f'(x) = ${2 * a}x + ${b}. Plugging in x = ${x} gives ${2 * a}(${x}) + ${b} = ${ans}.`
        };
      }
      if (scale === 1) {
        const k = ri(1, 5), upper = ri(2, 5);
        const ans = k * upper * upper * upper;
        const pack = makeChoices(rng, `${ans}`, [
          `${3 * k * upper * upper}`, `${k * upper * upper}`, `${ans + k * upper}`, `${Math.max(1, ans - k)}`, `${ans + 2 * k}`, `${ans + 3 * upper}`
        ]);
        return {
          topic, tag: "01 · COLLEGE CALCULUS",
          prompt: `Evaluate the exact definite integral: ∫[0 to ${upper}] ${3 * k}x² dx.`,
          ...pack,
          explanation: `Antiderivative of ${3 * k}x² is ${k}x³. By the Fundamental Theorem: ${k}(${upper})³ − 0 = ${ans}.`
        };
      }
      // Boss: Chain Rule derivative or two-term definite integral
      if (rng() < 0.5) {
        const a = ri(2, 5), b = ri(1, 5), x = ri(1, 4);
        const ans = 2 * a * (a * x + b);
        const pack = makeChoices(rng, `${ans}`, [
          `${2 * (a * x + b)}`, `${(a * x + b) * (a * x + b)}`, `${a * (a * x + b)}`, `${ans + 2 * a}`, `${Math.max(1, ans - 2 * a)}`, `${ans + 4}`
        ]);
        return {
          topic, tag: "01 · BOSS CALCULUS",
          prompt: `By the Chain Rule, what is d/dx [(${a}x + ${b})²] evaluated at x = ${x}?`,
          ...pack,
          explanation: `d/dx[(${a}x + ${b})²] = 2(${a}x + ${b})·${a} = ${2 * a}(${a}·${x} + ${b}) = ${ans}.`
        };
      }
      const k = ri(1, 4), m = ri(1, 5), u = ri(2, 4);
      const ans = k * (Math.pow(u, 4) - 1) + m * (u * u - 1);
      const pack = makeChoices(rng, `${ans}`, [
        `${k * Math.pow(u, 4) + m * u * u}`, `${4 * k * Math.pow(u, 3) + 2 * m * u}`, `${ans + k + m}`, `${Math.max(1, ans - m)}`, `${ans + 4}`, `${ans + 8}`
      ]);
      return {
        topic, tag: "01 · BOSS CALCULUS",
        prompt: `Evaluate the exact definite integral: ∫[1 to ${u}] (${4 * k}x³ + ${2 * m}x) dx.`,
        ...pack,
        explanation: `Antiderivative is ${k}x⁴ + ${m}x². Evaluating at ${u} minus at 1 gives (${k * Math.pow(u, 4) + m * u * u}) − (${k + m}) = ${ans}.`
      };
    }

    if (topic === "linear") {
      if (scale === 0) {
        const a = ri(1, 5), d = ri(1, 5), b = ri(-3, 4), c = ri(-2, 3);
        const det = a * d - b * c;
        const pack = makeChoices(rng, `${det}`, [
          `${a * d + b * c}`, `${a * c - b * d}`, `${a + d}`, `${det + 2}`, `${det - 2}`, `${det + 4}`, `${det - 4}`
        ]);
        return {
          topic, tag: "02 · LINEAR ALGEBRA",
          prompt: `What is the area scale factor det(A) of matrix A = [[${a}, ${b}], [${c}, ${d}]]?`,
          ...pack,
          explanation: `det(A) = ad − bc = (${a})(${d}) − (${b})(${c}) = ${a * d} − (${b * c}) = ${det}.`
        };
      }
      if (scale === 1) {
        const l1 = ri(-4, 6), l2 = ri(-4, 6), b = ri(1, 7);
        const tr = l1 + l2;
        const pack = makeChoices(rng, `${tr}`, [
          `${l1 * l2}`, `${l1 - l2}`, `${l1 + l2 + b}`, `${tr + 2}`, `${tr - 2}`, `${tr + 4}`
        ]);
        return {
          topic, tag: "02 · COLLEGE LINEAR",
          prompt: `For upper-triangular matrix A = [[${l1}, ${b}], [0, ${l2}]], what is the sum of its eigenvalues (trace)?`,
          ...pack,
          explanation: `Eigenvalues of an upper-triangular matrix lie on the diagonal (${l1} and ${l2}), so trace(A) = ${l1} + ${l2} = ${tr}.`
        };
      }
      // Boss: det(kA) = k^2 det(A)
      const k = ri(2, 4), a = ri(1, 5), d = ri(1, 5), b = ri(1, 3), c = ri(1, 3);
      const detA = a * d - b * c;
      const ans = k * k * detA;
      const pack = makeChoices(rng, `${ans}`, [
        `${k * detA}`, `${detA}`, `${k * k * (a * d + b * c)}`, `${ans + k}`, `${ans - k}`, `${ans + 2 * k}`
      ]);
      return {
        topic, tag: "02 · BOSS LINEAR",
        prompt: `For 2×2 matrix A = [[${a}, ${b}], [${c}, ${d}]], what is det(${k}A)?`,
        ...pack,
        explanation: `For any 2×2 matrix, det(${k}A) = ${k}²·det(A) = ${k * k} × (${detA}) = ${ans}.`
      };
    }

    if (topic === "fourier") {
      if (scale === 0) {
        const a = ri(1, 5), b = ri(1, 5);
        const ans = `${-b} + ${a}i`;
        const pack = makeChoices(rng, ans, [`${b} + ${a}i`, `${-a} + ${b}i`, `${a} - ${b}i`, `${b} - ${a}i`, `${-b} - ${a}i`]);
        return {
          topic, tag: "03 · COMPLEX & FOURIER",
          prompt: `Rotating z = ${a} + ${b}i by +90° (multiplying by i) lands on which complex number?`,
          ...pack,
          explanation: `i(${a} + ${b}i) = ${a}i + ${b}i² = ${-b} + ${a}i (since i² = −1).`
        };
      }
      if (scale === 1) {
        const a = ri(2, 8), b = ri(1, 7);
        const ans = a * a + b * b;
        const pack = makeChoices(rng, `${ans}`, [
          `${a + b}`, `${Math.abs(a * a - b * b)}`, `${2 * a * b}`, `${ans + 2}`, `${Math.max(1, ans - 2)}`, `${ans + 4}`
        ]);
        return {
          topic, tag: "03 · COLLEGE COMPLEX",
          prompt: `What is the squared modulus |z|² = z·z̄ of complex phasor z = ${a} + ${b}i?`,
          ...pack,
          explanation: `|${a} + ${b}i|² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${ans}.`
        };
      }
      // Boss: Full complex multiplication
      const a = ri(1, 5), b = ri(1, 5), c = ri(1, 5), d = ri(1, 5);
      const re = a * c - b * d, im = a * d + b * c;
      const ans = `${re} + ${im}i`;
      const pack = makeChoices(rng, ans, [
        `${a * c + b * d} + ${im}i`, `${re} + ${Math.abs(a * d - b * c)}i`, `${a * c} + ${b * d}i`, `${re + 2} + ${im}i`, `${re - 2} + ${im}i`
      ]);
      return {
        topic, tag: "03 · BOSS COMPLEX",
        prompt: `Compute the exact complex product (${a} + ${b}i)(${c} + ${d}i).`,
        ...pack,
        explanation: `(${a}·${c} − ${b}·${d}) + (${a}·${d} + ${b}·${c})i = ${re} + ${im}i.`
      };
    }

    if (topic === "diffeq") {
      if (scale === 0) {
        const tau = rng() < 0.5 ? -ri(1, 6) : ri(1, 6);
        const omega = ri(1, 5);
        const ans = tau < 0 ? "Stable Sink (spirals IN to 0)" : "Unstable Source (spirals OUT)";
        const pack = makeChoices(rng, ans, [
          tau < 0 ? "Unstable Source (spirals OUT)" : "Stable Sink (spirals IN to 0)",
          "Neutral Center (closed circles)",
          "Saddle Point (1 stable, 1 unstable axis)"
        ]);
        return {
          topic, tag: "04 · DIFF EQUATIONS",
          prompt: `A linear phase portrait has complex eigenvalues λ = ${tau} ± ${omega}i. How do orbits behave?`,
          ...pack,
          explanation: `Real part Re(λ) = ${tau} controls radius growth e^(${tau}t): negative spirals IN (sink), positive expands OUT (source).`
        };
      }
      if (scale === 1) {
        const kind = ri(0, 2);
        let l1, l2, ans;
        if (kind === 0) { l1 = -ri(1, 6); l2 = -ri(1, 6); if (l1 === l2) l2 -= 1; ans = "Stable Node (all trajectories decay to 0)"; }
        else if (kind === 1) { l1 = ri(1, 6); l2 = ri(1, 6); if (l1 === l2) l2 += 1; ans = "Unstable Node (all trajectories diverge)"; }
        else { l1 = -ri(1, 6); l2 = ri(1, 6); ans = "Saddle Point (1 decaying, 1 growing eigendirection)"; }
        const pack = makeChoices(rng, ans, [
          "Stable Node (all trajectories decay to 0)",
          "Unstable Node (all trajectories diverge)",
          "Saddle Point (1 decaying, 1 growing eigendirection)",
          "Neutral Center (closed periodic orbits)"
        ]);
        return {
          topic, tag: "04 · COLLEGE DIFF EQ",
          prompt: `A 2D linear ODE system has distinct real eigenvalues λ₁ = ${l1} and λ₂ = ${l2}. Classify the origin equilibrium.`,
          ...pack,
          explanation: `With real eigenvalues (${l1}, ${l2}): both negative = Stable Node, both positive = Unstable Node, opposite signs = Saddle Point.`
        };
      }
      // Boss: Characteristic trace-determinant check for parameterized matrix
      const tr = -ri(2, 9), det = ri(1, 15);
      const disc = tr * tr - 4 * det;
      const ans = disc < 0 ? "Stable Spiral Sink (tr < 0, Δ < 0)" : (disc > 0 ? "Stable Node (tr < 0, det > 0, Δ > 0)" : "Critically Damped Stable Node (Δ = 0)");
      const pack = makeChoices(rng, ans, [
        "Stable Spiral Sink (tr < 0, Δ < 0)",
        "Stable Node (tr < 0, det > 0, Δ > 0)",
        "Critically Damped Stable Node (Δ = 0)",
        "Saddle Point (det < 0)",
        "Unstable Spiral Source (tr > 0, Δ < 0)"
      ]);
      return {
        topic, tag: "04 · BOSS DIFF EQ",
        prompt: `A 2×2 autonomous system dx/dt = Ax has trace(A) = ${tr} and det(A) = ${det}. Using Δ = tr² − 4·det, classify the origin.`,
        ...pack,
        explanation: `Here Δ = (${tr})² − 4(${det}) = ${disc} with tr < 0 and det > 0, giving: ${ans}.`
      };
    }

    if (topic === "multivariable") {
      if (scale === 0) {
        const cx = ri(1, 5), cy = ri(1, 5), x = ri(1, 4), y = ri(1, 4);
        const gx = 2 * cx * x, gy = 2 * cy * y;
        const ans = `(${gx}, ${gy})`;
        const pack = makeChoices(rng, ans, [
          `(${cx * x}, ${cy * y})`, `(${gy}, ${gx})`, `(${-gx}, ${-gy})`, `(${gx + 2}, ${gy})`, `(${gx}, ${gy + 2})`
        ]);
        return {
          topic, tag: "05 · CALC III / GRADIENTS",
          prompt: `For surface f(x, y) = ${cx}x² + ${cy}y², what is the steepest-uphill gradient ∇f(${x}, ${y})?`,
          ...pack,
          explanation: `∂f/∂x = ${2 * cx}x = ${gx} and ∂f/∂y = ${2 * cy}y = ${gy}, so ∇f = (${gx}, ${gy}).`
        };
      }
      if (scale === 1) {
        const a = ri(1, 5), b = ri(1, 5), x = ri(1, 3), y = ri(1, 3);
        const gx = 2 * a * x, gy = 2 * b * y;
        // Directional derivative along unit vector u = (3/5, 4/5) -> scale f by 5 so result is exact integer!
        const ans = 3 * gx + 4 * gy;
        const pack = makeChoices(rng, `${ans}`, [
          `${4 * gx + 3 * gy}`, `${gx + gy}`, `${Math.abs(3 * gx - 4 * gy)}`, `${ans + 5}`, `${Math.max(1, ans - 5)}`, `${ans + 10}`
        ]);
        return {
          topic, tag: "05 · COLLEGE CALC III",
          prompt: `For f(x, y) = ${5 * a}x² + ${5 * b}y², what is the directional derivative D_u f(${x}, ${y}) along unit vector u = (3/5, 4/5)?`,
          ...pack,
          explanation: `∇f(${x}, ${y}) = (${5 * gx}, ${5 * gy}). Taking ∇f · (3/5, 4/5) = 3(${gx}) + 4(${gy}) = ${ans}.`
        };
      }
      // Boss: Mixed second partial derivative ∂²f/∂x∂y at (1, 1)
      const a = ri(1, 5), b = ri(1, 6), p = ri(2, 4), q = ri(2, 4);
      const ans = a * p * q + b;
      const pack = makeChoices(rng, `${ans}`, [
        `${a * p * q}`, `${a * (p + q) + b}`, `${a * p + b}`, `${ans + 2}`, `${ans + 3}`, `${ans + 5}`, `${Math.max(1, ans - 3)}`
      ]);
      return {
        topic, tag: "05 · BOSS CALC III",
        prompt: `For f(x, y) = ${a}x^${p}y^${q} + ${b}xy, what is the mixed partial derivative ∂²f/∂x∂y evaluated at (1, 1)?`,
        ...pack,
        explanation: `∂f/∂x = ${a * p}x^${p - 1}y^${q} + ${b}y, so ∂²f/∂x∂y = ${a * p * q}x^${p - 1}y^${q - 1} + ${b}. At (1, 1) that equals ${ans}.`
      };
    }

    if (topic === "probability") {
      if (scale === 0) {
        const n = ri(4, 10) * 10;
        const pNum = [2, 3, 5, 7, 8][ri(0, 4)];
        const p = pNum / 10;
        const mu = Math.round(n * p);
        const pack = makeChoices(rng, `${mu}`, [
          `${n - mu}`, `${Math.round(mu / 2)}`, `${mu + 5}`, `${mu + 10}`, `${Math.max(1, mu - 5)}`, `${n}`
        ]);
        return {
          topic, tag: "06 · STATS & PROBABILITY",
          prompt: `A Galton board drops an orb through n = ${n} peg rows with right-turn probability p = ${p.toFixed(1)}. What is the theoretical Binomial mean μ = np?`,
          ...pack,
          explanation: `For Binomial(n, p), expected value μ = n·p = ${n} × ${p.toFixed(1)} = ${mu}.`
        };
      }
      if (scale === 1) {
        const n = ri(2, 8) * 25;
        const pNum = [2, 4, 5, 6, 8][ri(0, 4)];
        const p = pNum / 10;
        const variance = Math.round(n * p * (1 - p) * 100) / 100;
        const fmtExact = (v) => Number.isInteger(v) ? `${v}` : `${Number(v.toFixed(2))}`;
        const vStr = fmtExact(variance);
        const pack = makeChoices(rng, vStr, [
          fmtExact(Math.round(n * p * 100) / 100),
          fmtExact(Math.round(variance * 2 * 100) / 100),
          fmtExact(Math.max(1, Math.round(variance * 50) / 100)),
          fmtExact(Math.round((variance + 5) * 100) / 100),
          fmtExact(Math.round((variance + 8) * 100) / 100),
          fmtExact(Math.round((variance + 12) * 100) / 100),
          `${n}`
        ]);
        return {
          topic, tag: "06 · COLLEGE PROBABILITY",
          prompt: `For Binomial(n = ${n}, p = ${p.toFixed(1)}), what is the exact variance σ² = np(1 − p)?`,
          ...pack,
          explanation: `σ² = ${n} × ${p.toFixed(1)} × ${(1 - p).toFixed(1)} = ${vStr}.`
        };
      }
      // Boss: Bayes Posterior P(True | +) rounded to 1 decimal place
      const tp = ri(1, 5) * 10, fp = ri(1, 6) * 10;
      const totalPos = tp + fp;
      const pct = Math.round((tp / totalPos) * 1000) / 10;
      const ans = `${pct.toFixed(1)}%`;
      const pack = makeChoices(rng, ans, [
        `${(100 - pct).toFixed(1)}%`, `${Math.min(99, pct + 15).toFixed(1)}%`, `${Math.max(1, pct - 12).toFixed(1)}%`, `${Math.min(99.5, pct + 25).toFixed(1)}%`, `${Math.max(2.5, pct - 20).toFixed(1)}%`, `${((pct + 7.5) % 95 + 2).toFixed(1)}%`
      ]);
      return {
        topic, tag: "06 · BOSS BAYES",
        prompt: `In a screening cohort, a test produces ${tp} True Positives and ${fp} False Positives. By Bayes' Theorem, what is the posterior P(True | +) (to one decimal place)?`,
        ...pack,
        explanation: `P(True | +) = TP / (TP + FP) = ${tp} / (${tp} + ${fp}) = ${tp}/${totalPos} ≈ ${ans}.`
      };
    }

    if (topic === "taylor") {
      if (scale === 0) {
        const shift = ri(1, 12);
        const ans = `R = ${shift}`;
        const pack = makeChoices(rng, ans, [
          `R = ${shift * 2}`, "R = ∞ (converges everywhere)", `R = ${shift + 1}`, `R = ${shift + 3}`
        ]);
        return {
          topic, tag: "07 · TAYLOR SERIES",
          prompt: `What is the Radius of Convergence R of the Taylor series for f(x) = 1 / (${shift} − x) centered at a = 0?`,
          ...pack,
          explanation: `The nearest pole sits at x = ${shift}, distance ${shift} from center a = 0, so R = ${shift}.`
        };
      }
      if (scale === 1) {
        const pole = ri(4, 15), center = [-5, -4, -3, -2, -1, 1, 2, 3][ri(0, 7)];
        const R = Math.abs(pole - center);
        const ans = `R = ${R}`;
        const pack = makeChoices(rng, ans, [
          `R = ${pole}`, `R = ${Math.abs(pole + center) || pole + 2}`, `R = ${R + 2}`, `R = ${Math.max(1, R - 2)}`, "R = ∞"
        ]);
        return {
          topic, tag: "07 · COLLEGE TAYLOR",
          prompt: `What is the Radius of Convergence R of the Taylor series for f(x) = 1 / (${pole} − x) centered at a = ${center}?`,
          ...pack,
          explanation: `Distance from center a = ${center} to pole x = ${pole} is |${pole} − (${center})| = ${R}, so R = ${R}.`
        };
      }
      // Boss: Exact geometric/Taylor coefficient c_n of 1/(1 - k*x) = sum k^n x^n
      const k = ri(2, 5), n = ri(2, 5);
      const ans = Math.pow(k, n);
      const pack = makeChoices(rng, `${ans}`, [
        `${k * n}`, `${Math.pow(k, n - 1)}`, `${Math.pow(k, n) * n}`, `${ans + k}`, `${Math.max(1, ans - k)}`
      ]);
      return {
        topic, tag: "07 · BOSS TAYLOR",
        prompt: `In the Maclaurin series of f(x) = 1 / (1 − ${k}x), what is the exact coefficient of x^${n}?`,
        ...pack,
        explanation: `1/(1 − ${k}x) = Σ (${k}x)^n = Σ ${k}^n x^n, so the x^${n} coefficient is ${k}^${n} = ${ans}.`
      };
    }

    if (topic === "neural") {
      if (scale === 0) {
        const w0 = ri(1, 6);
        const pTenths = [6, 7, 8, 9][ri(0, 3)];
        const p = pTenths / 10;
        const lr = [0.5, 1.0][ri(0, 1)];
        const wNew = (w0 - lr * (p - 1.0)).toFixed(2);
        const pack = makeChoices(rng, wNew, [
          (w0 + lr * (p - 1.0)).toFixed(2),
          (w0 + lr * p).toFixed(2),
          (w0 - lr * p).toFixed(2),
          (w0 + 0.5).toFixed(2)
        ]);
        return {
          topic, tag: "08 · AI BACKPROP",
          prompt: `A sigmoid neuron with w = ${w0}.0 predicts p = ${p.toFixed(1)} for true label y = 1.0 (h = 1.0, η = ${lr.toFixed(1)}). After 1 step w ← w − η(p − y)h, what is the new weight?`,
          ...pack,
          explanation: `dL/dw = (${p.toFixed(1)} − 1.0)(1) = ${(p - 1).toFixed(1)}. Updating w = ${w0}.0 − ${lr.toFixed(1)}(${(p - 1).toFixed(1)}) = ${wNew}.`
        };
      }
      if (scale === 1) {
        const w1 = ri(-3, 5), x1 = ri(1, 4), w2 = ri(-3, 5), x2 = ri(1, 4), b = ri(-4, 4);
        const z = w1 * x1 + w2 * x2 + b;
        const ans = Math.max(0, z);
        const pack = makeChoices(rng, `${ans}`, [
          `${z === ans ? -ans - 1 : z}`, `${Math.abs(z) + 2}`, `${ans + 3}`, `${ans + 1}`, `${ans + 5}`, `${ans + 7}`, `${-Math.abs(z) - 2}`
        ]);
        return {
          topic, tag: "08 · COLLEGE NEURAL",
          prompt: `A ReLU neuron receives x = (${x1}, ${x2}) with weights w = (${w1}, ${w2}) and bias b = ${b}. What is output ReLU(w·x + b)?`,
          ...pack,
          explanation: `Pre-activation z = (${w1})(${x1}) + (${w2})(${x2}) + (${b}) = ${z}. ReLU(z) = max(0, ${z}) = ${ans}.`
        };
      }
      // Boss: Exact chain-rule gradient dL/dw for squared error L = 0.5*(w*x - y)^2
      const w = ri(1, 5), x = ri(2, 5), y = ri(1, 14);
      const grad = (w * x - y) * x;
      const pack = makeChoices(rng, `${grad}`, [
        `${w * x - y}`, `${(w * x - y) * w}`, `${-grad}`, `${grad + x}`, `${grad - x}`, `${grad + 2}`, `${grad - 2}`, `${grad + 4}`
      ]);
      return {
        topic, tag: "08 · BOSS BACKPROP",
        prompt: `For squared loss L = ½(wx − y)² with w = ${w}, input x = ${x}, and target y = ${y}, what is the exact gradient ∂L/∂w?`,
        ...pack,
        explanation: `By the Chain Rule, ∂L/∂w = (wx − y)·x = (${w * x} − ${y})·${x} = ${grad}.`
      };
    }

    if (topic === "graph") {
      if (scale === 0) {
        const gCost = ri(4, 14), dx = ri(2, 7), dy = ri(1, 6);
        const h = dx + dy, f = gCost + h;
        const pack = makeChoices(rng, `f = ${f}`, [
          `f = ${gCost}`, `f = ${h}`, `f = ${gCost + Math.max(dx, dy)}`, `f = ${f + 2}`, `f = ${Math.max(1, f - 2)}`, `f = ${f + 4}`
        ]);
        return {
          topic, tag: "09 · GRAPH A* SEARCH",
          prompt: `A* (Manhattan) reaches node N with path cost g(N) = ${gCost}, sitting ${dx} columns and ${dy} ${dy === 1 ? "row" : "rows"} from the goal. What is f(N) = g(N) + h(N)?`,
          ...pack,
          explanation: `Manhattan heuristic h(N) = |Δx| + |Δy| = ${dx} + ${dy} = ${h}. Total A* priority f(N) = ${gCost} + ${h} = ${f}.`
        };
      }
      if (scale === 1) {
        const trueDist = ri(8, 22);
        const over = rng() < 0.5;
        const hVal = over ? trueDist + ri(1, 6) : Math.max(1, trueDist - ri(0, 6));
        const ans = over ? "Inadmissible (overestimates true remaining cost)" : "Admissible (never overestimates true remaining cost)";
        const pack = makeChoices(rng, ans, [
          "Admissible (never overestimates true remaining cost)",
          "Inadmissible (overestimates true remaining cost)",
          "Exact Optimal (only when h = 0)",
          "Undefined without edge weights"
        ]);
        return {
          topic, tag: "09 · COLLEGE A* SEARCH",
          prompt: `At node N, the true shortest remaining distance to the goal is h*(N) = ${trueDist}, while a heuristic predicts h(N) = ${hVal}. Is h admissible here?`,
          ...pack,
          explanation: `Admissibility requires h(N) ≤ h*(N). Since ${hVal} ${over ? ">" : "≤"} ${trueDist}, the heuristic is ${over ? "inadmissible" : "admissible"}.`
        };
      }
      // Boss: Weighted A* priority f_w(N) = g + w*h
      const gCost = ri(3, 12), dx = ri(2, 7), dy = ri(1, 6), weight = ri(2, 4);
      const h = dx + dy, fw = gCost + weight * h;
      const pack = makeChoices(rng, `f = ${fw}`, [
        `f = ${gCost + h}`, `f = ${weight * (gCost + h)}`, `f = ${weight * gCost + h}`, `f = ${fw + weight}`, `f = ${Math.max(1, fw - weight)}`
      ]);
      return {
        topic, tag: "09 · BOSS GRAPH SEARCH",
        prompt: `Weighted A* uses weight w = ${weight} in f(N) = g(N) + w·h(N). With g(N) = ${gCost} and Manhattan offset (${dx}, ${dy}), what is f(N)?`,
        ...pack,
        explanation: `h(N) = ${dx} + ${dy} = ${h}, so f(N) = ${gCost} + ${weight}(${h}) = ${fw}.`
      };
    }

    // quantum — rich distinct AP / College / Boss banks
    if (scale === 0) {
      const ops = [
        { prompt: "A qubit starts in |0⟩ (100% chance of 0). You apply the Hadamard gate H once. What is P(|1⟩)?", ans: "50% (0.50)", dist: ["100% (1.00)", "0% (0.00)", "25% (0.25)"], exp: "H|0⟩ = (|0⟩ + |1⟩)/√2 puts the qubit on the Bloch equator: |1/√2|² = 0.50." },
        { prompt: "You apply the Hadamard gate H TWICE to |0⟩: H(H|0⟩). What state do you measure?", ans: "100% |0⟩ (H² = I)", dist: ["100% |1⟩", "50% |0⟩ / 50% |1⟩", "25% |0⟩ / 75% |1⟩"], exp: "Hadamard is its own inverse (H² = I), returning 100% |0⟩." },
        { prompt: "A qubit starts in |0⟩. You apply the Pauli-X (bit-flip) gate once. What is P(|1⟩)?", ans: "100% (1.00)", dist: ["0% (0.00)", "50% (0.50)", "75% (0.75)"], exp: "Pauli-X flips |0⟩ directly to |1⟩, so P(|1⟩) = 100%." },
        { prompt: "A qubit starts in |1⟩. You apply Pauli-X twice: X(X|1⟩). What state do you measure?", ans: "100% |1⟩ (X² = I)", dist: ["100% |0⟩", "50% |0⟩ / 50% |1⟩", "75% |1⟩"], exp: "Pauli-X is self-inverse (X² = I), restoring 100% |1⟩." },
        { prompt: "A qubit starts in |1⟩. You apply the Hadamard gate H once to get |−⟩ = (|0⟩ − |1⟩)/√2. What is P(|0⟩)?", ans: "50% (0.50)", dist: ["0% (0.00)", "100% (1.00)", "25% (0.25)"], exp: "Measurement depends on squared magnitude: |1/√2|² = 0.50 for both |0⟩ and |1⟩." },
        { prompt: "A qubit starts in |0⟩. You apply the Pauli-Z phase gate once. What is P(|0⟩)?", ans: "100% (1.00)", dist: ["50% (0.50)", "0% (0.00)", "25% (0.25)"], exp: "Z|0⟩ = |0⟩ leaves the computational |0⟩ state unchanged, so P(|0⟩) = 100%." },
      ];
      const pick = ops[ri(0, ops.length - 1)];
      const pack = makeChoices(rng, pick.ans, pick.dist);
      return { topic: "quantum", tag: "10 · QUANTUM BLOCH", prompt: pick.prompt, ...pack, explanation: pick.exp };
    }
    if (scale === 1) {
      const rotAngles = [
        { deg: 60, p1: "25% (0.25)", p0: "75% (0.75)", exp1: "sin²(60°/2) = sin²(30°) = (1/2)² = 0.25 (25%).", exp0: "cos²(60°/2) = cos²(30°) = (√3/2)² = 0.75 (75%)." },
        { deg: 90, p1: "50% (0.50)", p0: "50% (0.50)", exp1: "sin²(90°/2) = sin²(45°) = (√2/2)² = 0.50 (50%).", exp0: "cos²(90°/2) = cos²(45°) = (√2/2)² = 0.50 (50%)." },
        { deg: 120, p1: "75% (0.75)", p0: "25% (0.25)", exp1: "sin²(120°/2) = sin²(60°) = (√3/2)² = 0.75 (75%).", exp0: "cos²(120°/2) = cos²(60°) = (1/2)² = 0.25 (25%)." },
        { deg: 180, p1: "100% (1.00)", p0: "0% (0.00)", exp1: "sin²(180°/2) = sin²(90°) = 1.00 (100%).", exp0: "cos²(180°/2) = cos²(90°) = 0.00 (0%)." },
      ];
      const gateSeqs = [
        { prompt: "Apply H, then Z, then H to |0⟩ (i.e. H·Z·H|0⟩). What state do you measure?", ans: "100% |1⟩ (HZH = X)", dist: ["100% |0⟩", "50% |0⟩ / 50% |1⟩", "25% |1⟩"], exp: "H maps |0⟩ → |+⟩, Z flips phase to |−⟩, and H maps |−⟩ → |1⟩ (identity HZH = X)." },
        { prompt: "Apply H, then X, then H to |0⟩ (i.e. H·X·H|0⟩). What state do you measure?", ans: "100% |0⟩ (HXH = Z)", dist: ["100% |1⟩", "50% |0⟩ / 50% |1⟩", "75% |0⟩"], exp: "HXH = Z, and Z|0⟩ = |0⟩, so you measure 100% |0⟩." },
        { prompt: "Apply H, then Z, then H to |1⟩ (i.e. H·Z·H|1⟩). What state do you measure?", ans: "100% |0⟩ (HZH = X)", dist: ["100% |1⟩", "50% |0⟩ / 50% |1⟩", "75% |1⟩"], exp: "Since HZH = X, applying it to |1⟩ flips it cleanly to 100% |0⟩." },
      ];
      if (rng() < 0.55) {
        const item = rotAngles[ri(0, rotAngles.length - 1)];
        const askOne = rng() < 0.5;
        const ans = askOne ? item.p1 : item.p0;
        const pack = makeChoices(rng, ans, ["0% (0.00)", "25% (0.25)", "50% (0.50)", "75% (0.75)", "100% (1.00)"]);
        return {
          topic: "quantum", tag: "10 · COLLEGE QUANTUM",
          prompt: `A qubit starts at |0⟩ and undergoes a Bloch rotation R_y(${item.deg}°). What is P(${askOne ? "|1⟩" : "|0⟩"})?`,
          ...pack,
          explanation: `For R_y(θ)|0⟩, P(|1⟩) = sin²(θ/2) and P(|0⟩) = cos²(θ/2). Here P(${askOne ? "|1⟩" : "|0⟩"}) = ${askOne ? item.exp1 : item.exp0}`
        };
      }
      const g = gateSeqs[ri(0, gateSeqs.length - 1)];
      const pack = makeChoices(rng, g.ans, g.dist);
      return { topic: "quantum", tag: "10 · COLLEGE QUANTUM", prompt: g.prompt, ...pack, explanation: g.exp };
    }
    // Boss Quantum: Born rule normalization across 17 distinct amplitude-squared values
    const p0Pct = ri(1, 17) * 5; // 5%..85%
    const p1Pct = 100 - p0Pct;
    const ans = `${p1Pct}%`;
    const pack = makeChoices(rng, ans, [
      `${p0Pct}%`, `${Math.min(95, p1Pct + 10)}%`, `${Math.max(5, p1Pct - 10)}%`, `${Math.round(p1Pct / 2)}%`
    ]);
    return {
      topic: "quantum", tag: "10 · BOSS QUANTUM",
      prompt: `A normalized single-qubit state |ψ⟩ = α|0⟩ + β|1⟩ has |α|² = ${(p0Pct / 100).toFixed(2)}. By the Born Rule (|α|² + |β|² = 1), what is P(|1⟩)?`,
      ...pack,
      explanation: `Normalization requires |β|² = 1 − |α|² = 1 − ${(p0Pct / 100).toFixed(2)} = ${(p1Pct / 100).toFixed(2)} (${p1Pct}%).`
    };
  }

  function generateBattleDeck(opts) {
    const o = opts || {};
    const seed = Math.abs(parseInt(o.seed, 10) || 202612) % 999999 || 202612;
    const presetKey = BATTLE_TOPIC_PRESETS[o.topics] ? o.topics : "all";
    const pool = BATTLE_TOPIC_PRESETS[presetKey].slice();
    const diff = ["ap", "college", "boss"].includes(o.difficulty) ? o.difficulty : "college";
    const count = Math.max(3, Math.min(15, parseInt(o.count, 10) || 5));
    const rng = mulberry32(seed * 31 + count * 7 + diff.length * 13);

    // Deterministic Fisher-Yates shuffle of topic pool for round-robin coverage
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }

    const questions = [];
    const seenPrompts = new Set();
    for (let i = 0; i < count; i++) {
      const baseTopic = pool[i % pool.length];
      let chosen = null;
      for (let attempt = 0; attempt < 64; attempt++) {
        const candidateTopic = attempt < 40 ? baseTopic : pool[(i + attempt) % pool.length];
        const q = genSingleQuestion(rng, candidateTopic, diff);
        if (!seenPrompts.has(q.prompt)) {
          seenPrompts.add(q.prompt);
          chosen = q;
          break;
        }
      }
      if (!chosen) {
        const q = genSingleQuestion(rng, baseTopic, diff);
        seenPrompts.add(q.prompt);
        chosen = q;
      }
      questions.push(chosen);
    }
    return { seed, topics: presetKey, difficulty: diff, count, questions };
  }

  return {
    CALC_CURVES,
    integrateCurve,
    simpsonExact,
    analyzeMatrix2x2,
    applyMatrix2x2,
    generateContourPreset,
    computeDFT,
    evalEpicycles,
    evalWaveHarmonic,
    ODE_SYSTEMS,
    rk4Step,
    SURFACES,
    gradientStep,
    binomialPmf,
    normalPdf,
    bayesBreakdown,
    TAYLOR_TARGETS,
    evalTaylor,
    generateNeuralDataset,
    createNeuralNet,
    evalNeuralNet,
    trainNeuralEpoch,
    createGraphPreset,
    solveGraphPath,
    doubleSlitIntensity,
    qubitFromAngles,
    applyQuantumGate,
    qubitToBloch,
    BATTLE_TOPIC_PRESETS,
    generateBattleDeck
  };
});
