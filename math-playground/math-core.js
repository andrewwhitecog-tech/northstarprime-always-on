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
      globalMin: { x: -0.94, y: -0.75 },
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
    bayesBreakdown
  };
});
