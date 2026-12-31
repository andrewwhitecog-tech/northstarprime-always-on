/* PRISM Wing VII · Everyday Engineering & Live Circuits Core Numerical Engine
 * Pure analytical & RK4 solvers + deterministic Classroom Boss Battle generator.
 * Dual-exported for browser (window.NspEngCore) and Node unit tests (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.NspEngCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // ENG 01: Kirchhoff Series-Parallel & Exact Thevenin Equivalent (R1 series with R2 || R3)
  function solveKirchhoff(vs, r1, r2, r3, faultMode) {
    const V = Math.max(0.1, Number(vs));
    const R1 = Math.max(1, Number(r1));
    let R2 = Math.max(1, Number(r2));
    let R3 = Math.max(1, Number(r3));
    if (faultMode === "open_r3") R3 = 1e9;
    const rPar = faultMode === "short_r3" ? 0.5 : (R2 * R3) / (R2 + R3);
    const rEq = R1 + rPar;
    const iTotal = V / rEq;
    const vNode = iTotal * rPar;
    const i2 = vNode / R2;
    const i3 = faultMode === "open_r3" ? 0 : (faultMode === "short_r3" ? vNode / 0.5 : vNode / R3);
    const pTotal = V * iTotal;
    const pR1 = iTotal * iTotal * R1;
    // Thevenin seen by R3 load (open-circuit across R2)
    const vTh = V * (R2 / (R1 + R2));
    const rTh = (R1 * R2) / (R1 + R2);
    const questCleared = Math.abs(vNode - 5.0) <= 0.15 && pTotal < 1.0 && faultMode === "normal";
    return { V, R1, R2, R3, rPar, rEq, iTotal, vNode, i2, i3, pTotal, pR1, vTh, rTh, faultMode: faultMode || "normal", questCleared };
  }

  // ENG 02: First-Order RC Low-Pass / High-Pass Filter & Exact Bode Transfer Function
  function solveRCFilter(rOhm, cMicroF, freqHz, mode) {
    const R = Math.max(10, Number(rOhm));
    const C = Math.max(1e-9, Number(cMicroF) * 1e-6);
    const f = Math.max(1, Number(freqHz));
    const fc = 1 / (2 * Math.PI * R * C);
    const ratio = f / fc;
    const isHP = mode === "highpass";
    const gainLin = isHP ? (ratio / Math.sqrt(1 + ratio * ratio)) : (1 / Math.sqrt(1 + ratio * ratio));
    const gainDb = 20 * Math.log10(Math.max(1e-6, gainLin));
    const phaseDeg = isHP
      ? (90 - (Math.atan(ratio) * 180) / Math.PI)
      : (-Math.atan(ratio) * 180) / Math.PI;
    const tauMs = R * C * 1000;
    const questCleared = !isHP && Math.abs(fc - 1000) <= 60 && Math.abs(Math.abs(phaseDeg) - 45) <= 3.0;
    return { R, C, freqHz: f, fc, gainLin, gainDb, phaseDeg, tauMs, mode: isHP ? "highpass" : "lowpass", questCleared };
  }

  // ENG 03: Ideal Op-Amp (Inverting / Non-Inverting) with Supply Rail Clipping (±Vcc)
  function solveOpAmp(rInK, rFK, vInPeak, vRail, topology) {
    const Rin = Math.max(0.5, Number(rInK));
    const Rf = Math.max(0.5, Number(rFK));
    const vin = Math.max(0.1, Number(vInPeak));
    const vcc = Math.max(3, Number(vRail));
    const isInv = topology !== "noninverting";
    const gain = isInv ? -(Rf / Rin) : (1 + Rf / Rin);
    const idealPeak = Math.abs(gain) * vin;
    const clipped = idealPeak > vcc;
    // Exact clipped fraction of sine wave cycle
    const clipFrac = clipped ? (1 - (2 / Math.PI) * Math.asin(clamp(vcc / idealPeak, 0, 1))) : 0;
    const samples = [];
    for (let i = 0; i <= 160; i++) {
      const th = (i / 160) * 4 * Math.PI;
      const vi = vin * Math.sin(th);
      const voRaw = gain * vi;
      const vo = clamp(voRaw, -vcc, vcc);
      samples.push({ th, vi, vo, voRaw });
    }
    return {
      Rin, Rf, vin, vcc, topology: isInv ? "inverting" : "noninverting",
      gain, idealPeak, actualPeak: Math.min(idealPeak, vcc), clipped, clipPct: clipFrac * 100, samples
    };
  }

  // ENG 04: Symmetric 3-Bay Warren Bridge Truss — Full 11-Member Joint-by-Joint Static Equilibrium
  // Bottom deck joints B0(0), B1(b), B2(2b), B3(3b); Top chord joints T0(0.5b), T1(1.5b), T2(2.5b) at h = 0.5*b*tan(theta).
  // Load F at u = 3*posFrac is distributed linearly to the two adjacent bottom deck joints (exact beam-stringer transfer).
  function solveTruss(loadKN, posFrac, angleDeg, materialKey) {
    const MATS = {
      steel: { name: "Structural Steel (A36)", yieldMPa: 250, areaCm2: 12.0 },
      aluminum: { name: "6061-T6 Aluminum", yieldMPa: 276, areaCm2: 12.0 },
      titanium: { name: "Ti-6Al-4V Titanium", yieldMPa: 880, areaCm2: 10.0 },
    };
    const mat = MATS[materialKey] || MATS.steel;
    const F = Math.max(5, Number(loadKN));
    const x = clamp(Number(posFrac), 0.15, 0.85);
    const thetaRad = (clamp(Number(angleDeg), 18, 68) * Math.PI) / 180;
    const sinT = Math.sin(thetaRad);
    const cosT = Math.cos(thetaRad);

    // Distribute vertical load F onto the two adjacent bottom deck joints
    const u = x * 3;
    const bayIdx = Math.min(2, Math.max(0, Math.floor(u)));
    const wRight = u - bayIdx;
    const P = [0, 0, 0, 0];
    P[bayIdx] = F * (1 - wRight);
    P[bayIdx + 1] = F * wRight;

    // External vertical support reactions (kN)
    const rLeft = F * (1 - x);
    const rRight = F * x;

    // Joint-by-joint equilibrium (positive = tension, negative = compression)
    // Joint B0:
    const d0 = -(rLeft - P[0]) / sinT;          // B0-T0
    const bc0 = -d0 * cosT;                     // B0-B1
    // Joint T0:
    const d1 = -d0;                             // T0-B1
    const tc0 = (d0 - d1) * cosT;               // T0-T1
    // Joint B1:
    const d2 = -d1 + P[1] / sinT;               // B1-T1
    const bc1 = bc0 + (d1 - d2) * cosT;         // B1-B2
    // Joint T1:
    const d3 = -d2;                             // T1-B2
    const tc1 = tc0 + (d2 - d3) * cosT;         // T1-T2
    // Joint B2:
    const d4 = -d3 + P[2] / sinT;               // B2-T2
    const bc2 = bc1 + (d3 - d4) * cosT;         // B2-B3
    // Joint T2:
    const d5 = -d4;                             // T2-B3

    const members = [
      { id: "BC0", label: "Bottom Chord B0–B1", kind: "bottom", forceKN: bc0 },
      { id: "BC1", label: "Middle Bottom Chord B1–B2", kind: "bottom", forceKN: bc1 },
      { id: "BC2", label: "Bottom Chord B2–B3", kind: "bottom", forceKN: bc2 },
      { id: "TC0", label: "Top Chord T0–T1", kind: "top", forceKN: tc0 },
      { id: "TC1", label: "Top Chord T1–T2", kind: "top", forceKN: tc1 },
      { id: "D0", label: "End Diagonal B0–T0", kind: "diag", forceKN: d0 },
      { id: "D1", label: "Diagonal T0–B1", kind: "diag", forceKN: d1 },
      { id: "D2", label: "Interior Diagonal B1–T1", kind: "diag", forceKN: d2 },
      { id: "D3", label: "Interior Diagonal T1–B2", kind: "diag", forceKN: d3 },
      { id: "D4", label: "Diagonal B2–T2", kind: "diag", forceKN: d4 },
      { id: "D5", label: "End Diagonal T2–B3", kind: "diag", forceKN: d5 },
    ];

    let gov = members[0];
    let diagCompKN = 0;
    let maxTopChordKN = 0;
    let maxBottomChordKN = 0;
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      const mag = Math.abs(m.forceKN);
      if (mag > Math.abs(gov.forceKN)) gov = m;
      if (m.kind === "diag" && m.forceKN < 0 && mag > diagCompKN) diagCompKN = mag;
      if (m.kind === "top" && mag > maxTopChordKN) maxTopChordKN = mag;
      if (m.kind === "bottom" && mag > maxBottomChordKN) maxBottomChordKN = mag;
    }

    const chordTensKN = maxBottomChordKN;
    const maxMemberKN = Math.abs(gov.forceKN);
    const governingMember = gov.label + (gov.forceKN < 0 ? " (Compression)" : " (Tension)");
    // Axial Stress (MPa) = Force(N) / Area(mm^2); 1 kN / 1 cm^2 = 10 MPa
    const stressMPa = (maxMemberKN * 10) / mat.areaCm2;
    const fos = mat.yieldMPa / Math.max(0.01, stressMPa);
    const yielding = fos < 1.0;
    const questCleared = F >= 180 && fos >= 2.0 && !yielding;
    return {
      F, posFrac: x, angleDeg: Number(angleDeg), mat,
      rLeft, rRight, diagCompKN, chordTensKN, maxTopChordKN, maxBottomChordKN,
      maxMemberKN, governingMember, members, stressMPa, fos, yielding, questCleared
    };
  }

  // ENG 05: PID Feedback Control Loop (2nd-Order Plant with Disturbance, RK4/Substepped ODE)
  function solvePID(kp, ki, kd, windForce) {
    const Kp = Math.max(0, Number(kp));
    const Ki = Math.max(0, Number(ki));
    const Kd = Math.max(0, Number(kd));
    const wind = Number(windForce) || 0;
    const m = 1.0, c = 1.4, target = 1.0;
    const dt = 0.01, steps = 600; // 6.0s simulation
    let x = 0, v = 0, integ = 0, prevErr = target;
    let peak = 0, riseTime = null, settleTime = 6.0;
    const series = [];
    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      const err = target - x;
      integ = clamp(integ + err * dt, -25, 25);
      const deriv = (err - prevErr) / dt;
      prevErr = err;
      const u = clamp(Kp * err + Ki * integ + Kd * deriv, -35, 35);
      const dist = t >= 2.2 ? -wind : 0;
      const acc = (u + dist - c * v) / m;
      v += acc * dt;
      x += v * dt;
      if (x > peak) peak = x;
      if (riseTime === null && x >= 0.9 * target) riseTime = t;
      if (i % 3 === 0) series.push({ t, x, target });
    }
    // Settling time (last time outside ±3% band)
    for (let j = series.length - 1; j >= 0; j--) {
      if (Math.abs(series[j].x - target) > 0.03) {
        settleTime = series[Math.min(series.length - 1, j + 1)].t;
        break;
      }
      if (j === 0) settleTime = 0;
    }
    const overshootPct = Math.max(0, (peak - target) / target) * 100;
    const ssError = Math.abs(target - series[series.length - 1].x);
    const unstable = peak > 2.5 || ssError > 0.6;
    const questCleared = Math.abs(wind) >= 1.5 && ssError < 0.025 && overshootPct < 10.0 && !unstable;
    return { Kp, Ki, Kd, wind, overshootPct, riseTime: riseTime === null ? 6.0 : riseTime, settleTime, ssError, unstable, series, questCleared };
  }

  // ENG 06: Li-Ion Cell Internal Resistance, Voltage Sag & Thermal Runaway ODE
  function solveBatteryThermal(cRate, ambC, rIntMohm, coolingWPerK) {
    const C = Math.max(0.2, Number(cRate));
    const capAh = 5.0; // 21700 high-drain cell (5 Ah nominal)
    const currentA = C * capAh;
    const rOhm = Math.max(0.005, Number(rIntMohm) / 1000);
    const vOcv = 3.85;
    const vTerm = Math.max(0.2, vOcv - currentA * rOhm);
    const pLoadW = vTerm * currentA;
    const pHeatW = currentA * currentA * rOhm;
    const hA = Math.max(0.04, Number(coolingWPerK));
    const cTh = 68.0; // J/K cell thermal mass
    let temp = Number(ambC);
    const curve = [];
    let runaway = false;
    const dt = 4.0; // seconds per step -> 180 steps = 12 min
    for (let i = 0; i <= 180; i++) {
      const tMin = (i * dt) / 60;
      // Simplified Arrhenius exothermic SEI self-heating above 85°C
      const qExo = temp > 85 ? 0.35 * Math.exp((temp - 85) / 14) : 0;
      const dT = ((pHeatW + qExo - hA * (temp - ambC)) / cTh) * dt;
      temp = clamp(temp + dT, -20, 260);
      if (temp >= 130) runaway = true;
      if (i % 2 === 0) curve.push({ tMin, temp });
    }
    const maxTemp = curve.reduce((m, pt) => Math.max(m, pt.temp), ambC);
    const effPct = (vTerm / vOcv) * 100;
    const questCleared = C >= 3.0 && maxTemp < 55.0 && !runaway;
    return { cRate: C, currentA, rIntMohm: Number(rIntMohm), vOcv, vTerm, pLoadW, pHeatW, effPct, maxTemp, runaway, curve, questCleared };
  }

  // Deterministic PRNG for Classroom Boss Battle
  function mulberry32(seed) {
    let a = (Number(seed) || 777888) >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const BATTLE_BANK = [
    {
      id: "BQ1",
      topic: "KIRCHHOFF & POWER",
      prompt: "A 12V supply drives R1 = 4 Ω in series with two equal parallel branches (R2 = 4 Ω || R3 = 4 Ω). What is the total current drawn from the supply?",
      choices: ["2.0 A", "1.0 A", "3.0 A", "6.0 A"],
      answerIdx: 0,
      explain: "R2 || R3 = (4×4)/(4+4) = 2 Ω. Total R_eq = 4 + 2 = 6 Ω. By Ohm's Law, I_total = 12V / 6 Ω = 2.0 A."
    },
    {
      id: "BQ2",
      topic: "RC FILTER CUTOFF",
      prompt: "At the exact cutoff frequency f_c = 1 / (2πRC) of a first-order RC low-pass filter, what happens to the output amplitude and phase?",
      choices: [
        "Gain drops by −3.01 dB (0.707×) and phase shifts −45°",
        "Gain drops to exactly 0 V and phase shifts −180°",
        "Gain stays at 0 dB (1.0×) and phase shifts 0°",
        "Gain doubles (+6 dB) and phase leads +90°"
      ],
      answerIdx: 0,
      explain: "At f = f_c, |H(jω)| = 1/√2 ≈ 0.7071 (−3.01 dB, half power) and φ = −arctan(1) = −45°."
    },
    {
      id: "BQ3",
      topic: "OP-AMP GAIN & CLIPPING",
      prompt: "An Inverting Op-Amp has R_in = 2 kΩ, R_f = 10 kΩ, and ±9V power rails. If a 3V-peak sine wave enters, what appears at the output?",
      choices: [
        "An inverted wave clipped flat at ±9V rails (ideal peak would be −15V)",
        "A clean ±15V non-inverted sine wave",
        "A clean ±6V inverted sine wave",
        "Zero output because R_f > R_in"
      ],
      answerIdx: 0,
      explain: "Inverting gain A_v = −R_f/R_in = −5. Ideal peak is 5 × 3V = 15V, which exceeds ±9V rails and clips flat at ±9V."
    },
    {
      id: "BQ4",
      topic: "TRUSS STATICS",
      prompt: "In a symmetric bridge truss carrying a central downward load F, lowering the truss angle θ toward flat (making the bridge shallower) causes member axial forces to:",
      choices: [
        "Spike sharply upward (F / 2 sin θ grows as sin θ shrinks)",
        "Drop toward zero because members are shorter",
        "Stay identical regardless of geometry",
        "Switch completely from stress to pure buoyancy"
      ],
      answerIdx: 0,
      explain: "Vertical equilibrium requires F_diag · sin θ = R_support, so F_diag = R / sin θ blows up as θ gets shallow!"
    },
    {
      id: "BQ5",
      topic: "PID FEEDBACK CONTROL",
      prompt: "A drone holding altitude under steady downward wind settles 15% below its target height using only Proportional (P) control. Which term eliminates that permanent steady-state offset?",
      choices: [
        "Integral (I) — accumulates persistent error until offset reaches zero",
        "Derivative (D) — adds permanent force even when velocity is zero",
        "Reducing P to zero",
        "Disconnecting the feedback sensor"
      ],
      answerIdx: 0,
      explain: "At constant offset, Derivative is zero and Proportional alone balances wind only when error ≠ 0. Integral accumulates error over time until e_ss → 0."
    },
    {
      id: "BQ6",
      topic: "BATTERY JOULE HEATING",
      prompt: "When an aging EV battery's discharge current doubles (2× C-rate) through the same internal resistance R_int, internal Joule waste heat P = I²R_int multiplies by:",
      choices: ["4× (quadratic in current)", "2× (linear in current)", "1.41× (square-root)", "0.5× (cuts in half)"],
      answerIdx: 0,
      explain: "Because P_heat = I² · R_int, doubling current quadruples internal heating — why ultra-fast charging demands active liquid cooling."
    }
  ];

  function buildBattle(seed) {
    const rng = mulberry32(seed);
    const items = BATTLE_BANK.map(function (q) {
      const tagged = q.choices.map(function (txt, idx) {
        return { txt: txt, correct: idx === q.answerIdx };
      });
      for (let i = tagged.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = tagged[i];
        tagged[i] = tagged[j];
        tagged[j] = tmp;
      }
      return {
        id: q.id,
        topic: q.topic,
        prompt: q.prompt,
        explain: q.explain,
        choices: tagged.map(function (x) { return x.txt; }),
        answerIdx: tagged.findIndex(function (x) { return x.correct; })
      };
    });
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    return items;
  }

  return {
    solveKirchhoff,
    solveRCFilter,
    solveOpAmp,
    solveTruss,
    solvePID,
    solveBatteryThermal,
    buildBattle,
  };
});
