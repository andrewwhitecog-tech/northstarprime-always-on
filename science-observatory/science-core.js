/**
 * PRISM Physics & Chemistry Observatory — Pure Computational Kernel (science-core.js)
 * Zero DOM dependencies; exports cleanly to both browser (window.PrismScienceCore) and Node ESM/CJS tests.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PrismScienceCore = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const G_SIM = 42000; // scaled gravitational constant for crisp orbital canvas kinematics
  const R_GAS = 8.314462618; // J / (mol * K)
  const C14_HALF_LIFE_YEARS = 5730;

  /* --------------------------------------------------------------------------
   * 1. ORBITAL MECHANICS & GRAVITY SLINGSHOT (RK4 Inverse-Square Integrator)
   * ------------------------------------------------------------------------*/
  function orbitalAccel(x, y, mu) {
    const r2 = x * x + y * y;
    const r = Math.sqrt(r2);
    const softened = Math.max(r, 12);
    const invR3 = 1 / (softened * softened * softened);
    return { ax: -mu * x * invR3, ay: -mu * y * invR3, r };
  }

  function stepOrbitRK4(state, dt, mu) {
    const { x, y, vx, vy } = state;
    const a1 = orbitalAccel(x, y, mu);
    const k1x = vx, k1y = vy, k1vx = a1.ax, k1vy = a1.ay;

    const a2 = orbitalAccel(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y, mu);
    const k2x = vx + 0.5 * dt * k1vx, k2y = vy + 0.5 * dt * k1vy;
    const k2vx = a2.ax, k2vy = a2.ay;

    const a3 = orbitalAccel(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y, mu);
    const k3x = vx + 0.5 * dt * k2vx, k3y = vy + 0.5 * dt * k2vy;
    const k3vx = a3.ax, k3vy = a3.ay;

    const a4 = orbitalAccel(x + dt * k3x, y + dt * k3y, mu);
    const k4x = vx + dt * k3vx, k4y = vy + dt * k3vy;
    const k4vx = a4.ax, k4vy = a4.ay;

    return {
      x: x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
      y: y + (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y),
      vx: vx + (dt / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx),
      vy: vy + (dt / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy),
    };
  }

  function orbitalMetrics(state, mu) {
    const r = Math.hypot(state.x, state.y);
    const v = Math.hypot(state.vx, state.vy);
    const vCirc = Math.sqrt(mu / Math.max(r, 1e-6));
    const vEsc = Math.sqrt((2 * mu) / Math.max(r, 1e-6));
    const specificEnergy = 0.5 * v * v - mu / Math.max(r, 1e-6);
    const angularMomentum = state.x * state.vy - state.y * state.vx; // L_z = r x v
    // Eccentricity vector magnitude: e = sqrt(1 + 2*E*L^2 / mu^2)
    const eSq = Math.max(0, 1 + (2 * specificEnergy * angularMomentum * angularMomentum) / (mu * mu));
    const eccentricity = Math.sqrt(eSq);
    let regime = "Elliptical Bound Orbit";
    if (eccentricity < 0.06) regime = "Near-Circular Orbit";
    else if (specificEnergy >= 0) regime = "Hyperbolic Escape Trajectory";
    return { r, v, vCirc, vEsc, specificEnergy, angularMomentum, eccentricity, regime };
  }

  /* --------------------------------------------------------------------------
   * 2. ELECTROMAGNETIC FIELD SCULPTOR (Coulomb Superposition & Potential)
   * ------------------------------------------------------------------------*/
  function electricFieldAt(px, py, charges, kE) {
    const K = kE || 9000;
    let ex = 0;
    let ey = 0;
    let potential = 0;
    for (let i = 0; i < charges.length; i++) {
      const c = charges[i];
      const dx = px - c.x;
      const dy = py - c.y;
      const r2 = dx * dx + dy * dy + 196; // smooth core radius 14px
      const r = Math.sqrt(r2);
      const factor = (K * c.q) / (r2 * r);
      ex += factor * dx;
      ey += factor * dy;
      potential += (K * c.q) / r;
    }
    const mag = Math.hypot(ex, ey);
    return { ex, ey, mag, potential };
  }

  /* --------------------------------------------------------------------------
   * 3. SNELL'S LAW & OPTICAL PRISM RAY TRACER (Cauchy Dispersion & TIR)
   * ------------------------------------------------------------------------*/
  function cauchyIndex(baseN, wavelengthNm, dispersionCoeff) {
    // Cauchy formula around 550nm green reference
    const B = dispersionCoeff != null ? dispersionCoeff : 0.014;
    const lamUm = wavelengthNm / 1000;
    const refUm = 0.55;
    return baseN + B * (1 / (lamUm * lamUm) - 1 / (refUm * refUm));
  }

  function snellRefract(thetaIncDeg, n1, n2) {
    const clampedDeg = Math.max(0, Math.min(89.5, thetaIncDeg));
    const theta1 = (clampedDeg * Math.PI) / 180;
    const sinTheta2 = (n1 / n2) * Math.sin(theta1);
    const hasCritical = n1 > n2;
    const criticalAngleDeg = hasCritical ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
    if (Math.abs(sinTheta2) > 1) {
      return {
        thetaIncDeg: clampedDeg,
        thetaRefDeg: null,
        totalInternalReflection: true,
        criticalAngleDeg,
        reflectance: 1.0,
      };
    }
    const theta2 = Math.asin(sinTheta2);
    const thetaRefDeg = (theta2 * 180) / Math.PI;
    // Unpolarized Fresnel reflectance approximation
    const c1 = Math.cos(theta1);
    const c2 = Math.cos(theta2);
    const rs = ((n1 * c1 - n2 * c2) / Math.max(1e-9, n1 * c1 + n2 * c2)) ** 2;
    const rp = ((n1 * c2 - n2 * c1) / Math.max(1e-9, n1 * c2 + n2 * c1)) ** 2;
    const reflectance = 0.5 * (rs + rp);
    return {
      thetaIncDeg: clampedDeg,
      thetaRefDeg,
      totalInternalReflection: false,
      criticalAngleDeg,
      reflectance,
    };
  }

  /* --------------------------------------------------------------------------
   * 4. IDEAL GAS & MAXWELL-BOLTZMANN KINETIC CHAMBER (PV = nRT)
   * ------------------------------------------------------------------------*/
  function idealGasMetrics(moles, tempK, volumeL, molarMassGPerMol) {
    const n = Math.max(0.1, moles);
    const T = Math.max(50, tempK);
    const V_m3 = Math.max(0.5, volumeL) / 1000; // 1 L = 1e-3 m^3
    const pressurePa = (n * R_GAS * T) / V_m3;
    const pressureAtm = pressurePa / 101325;
    const M_kg = Math.max(0.002, (molarMassGPerMol || 28.013) / 1000); // default N2 = 28 g/mol
    const vRms = Math.sqrt((3 * R_GAS * T) / M_kg);
    const vMean = Math.sqrt((8 * R_GAS * T) / (Math.PI * M_kg));
    const vMostProb = Math.sqrt((2 * R_GAS * T) / M_kg);
    return {
      pressurePa,
      pressureAtm,
      vRms,
      vMean,
      vMostProb,
      internalEnergyJ: 1.5 * n * R_GAS * T,
    };
  }

  function maxwellBoltzmannPdf(speed, tempK, molarMassGPerMol) {
    const M_kg = Math.max(0.002, (molarMassGPerMol || 28.013) / 1000);
    const a = M_kg / (2 * R_GAS * Math.max(50, tempK));
    const norm = 4 * Math.PI * Math.pow(a / Math.PI, 1.5);
    return norm * speed * speed * Math.exp(-a * speed * speed);
  }

  /* --------------------------------------------------------------------------
   * 5. CHEMICAL EQUILIBRIUM & LE CHATELIER REACTOR (A + B <-> C + D)
   * ------------------------------------------------------------------------*/
  function vanthoffKeq(kRef, deltaHkJ, tempK, tRef) {
    const Tref = tRef || 298.15;
    const T = Math.max(200, tempK);
    const dH_J = deltaHkJ * 1000;
    const lnRatio = -(dH_J / R_GAS) * (1 / T - 1 / Tref);
    const clamped = Math.max(-18, Math.min(18, lnRatio));
    return kRef * Math.exp(clamped);
  }

  function reactionQuotient(cA, cB, cC, cD) {
    const denom = Math.max(1e-9, cA * cB);
    return (cC * cD) / denom;
  }

  function stepEquilibrium(conc, params, dt) {
    // Reversible elementary reaction A + B <-> C + D
    const keq = vanthoffKeq(params.kRef, params.deltaHkJ, params.tempK, 298.15);
    // Arrhenius speed multiplier + catalyst lowers activation energy (speeds both directions equally!)
    const catBoost = params.catalyst ? 2.6 : 1.0;
    const tempBoost = Math.exp(-3200 * (1 / Math.max(200, params.tempK) - 1 / 298.15));
    const kForwardBase = 0.22 * catBoost * Math.min(8, Math.max(0.15, tempBoost));
    // Balance kf/kr = keq cleanly with stable upper bound
    const scale = Math.min(1, 0.85 / Math.max(1, keq, 1 / Math.max(1e-4, keq)));
    const kf = kForwardBase * Math.sqrt(Math.max(1e-4, keq)) * scale;
    const kr = kf / Math.max(1e-5, keq);

    const rateF = kf * conc.A * conc.B;
    const rateR = kr * conc.C * conc.D;
    const net = rateF - rateR;
    const maxDelta = net > 0 ? Math.min(conc.A, conc.B) * 0.45 : -Math.min(conc.C, conc.D) * 0.45;
    const delta = net > 0 ? Math.min(net * dt, maxDelta) : Math.max(net * dt, maxDelta);

    const next = {
      A: Math.max(0.001, conc.A - delta),
      B: Math.max(0.001, conc.B - delta),
      C: Math.max(0.001, conc.C + delta),
      D: Math.max(0.001, conc.D + delta),
    };
    const Q = reactionQuotient(next.A, next.B, next.C, next.D);
    let direction = "At Dynamic Equilibrium (Q ≈ Keq)";
    if (Q < keq * 0.92) direction = "Shifting Right -> Forming Products (Q < Keq)";
    else if (Q > keq * 1.08) direction = "Shifting Left <- Reforming Reactants (Q > Keq)";
    return { conc: next, keq, Q, rateF, rateR, direction };
  }

  /* --------------------------------------------------------------------------
   * 6. HALF-LIFE RADIOACTIVE DECAY & CARBON-14 DATING VAULT
   * ------------------------------------------------------------------------*/
  function decayFraction(elapsedTime, halfLife) {
    const hl = Math.max(1e-6, halfLife);
    return Math.pow(0.5, Math.max(0, elapsedTime) / hl);
  }

  function carbon14AgeYears(remainingFraction, halfLifeYears) {
    const hl = halfLifeYears || C14_HALF_LIFE_YEARS;
    const f = Math.min(1, Math.max(1e-6, remainingFraction));
    const lambda = Math.LN2 / hl;
    return -Math.log(f) / lambda;
  }

  function seededRandom(seed) {
    let s = (seed >>> 0) || 1337;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  return {
    G_SIM,
    R_GAS,
    C14_HALF_LIFE_YEARS,
    orbitalAccel,
    stepOrbitRK4,
    orbitalMetrics,
    electricFieldAt,
    cauchyIndex,
    snellRefract,
    idealGasMetrics,
    maxwellBoltzmannPdf,
    vanthoffKeq,
    reactionQuotient,
    stepEquilibrium,
    decayFraction,
    carbon14AgeYears,
    seededRandom,
  };
});
