/* PRISM Wing VII · Everyday Engineering & Live Circuits UI + Canvas Renderers
 * Strict safe textContent/createElement DOM construction only; silent canvas visualizers.
 */
(function () {
  "use strict";
  const Core = window.NspEngCore;
  if (!Core) return;

  const STORAGE_KEY = "nsp_wing7_engineering_quests_v1";
  const state = {
    lab: 0,
    cleared: {},
    opAmpCleanSeen: false,
    opAmpClipSeen: false,
    params: {
      // ENG 01 (starts at V_node=7.20V so student actively tunes to 5.0V USB rail!)
      vs: 12, r1: 60, r2: 180, r3: 180, fault: "normal",
      // ENG 02 (starts at fc~284 Hz so student actively tunes R/C/f to 1000 Hz & -45 deg!)
      rcR: 2800, rcC: 0.20, rcFreq: 600, rcMode: "lowpass",
      // ENG 03
      oaRin: 2, oaRf: 10, oaVin: 1.5, oaVcc: 12, oaTopo: "inverting",
      // ENG 04
      trLoad: 120, trPos: 0.5, trAngle: 45, trMat: "steel",
      // ENG 05
      pidKp: 14, pidKi: 4.5, pidKd: 4.0, pidWind: 2.0,
      // ENG 06
      batC: 2.0, batAmb: 25, batR: 28, batCool: 0.35,
    },
    switchIdx: 0,
    battleSeed: 777888,
    battleQs: [],
    battlePos: 0,
    battleScore: 0,
    battleStreak: 0,
    battleAnswered: false,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") state.cleared = saved;
  } catch (_) {}

  function saveCleared() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cleared)); } catch (_) {}
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  const LABS = [
    {
      code: "ENG 01", short: "Kirchhoff & Thevenin",
      title: "ENG 01 · Kirchhoff Series-Parallel & Thevenin Workbench",
      eq: "V = IR | R_eq = R1 + (R2||R3) | P = I²R",
      quest: "Build a USB-safe 5.0V ± 0.15V divider node (Normal mode) while keeping total circuit power under 1.0 W.",
      intuition: "Current leaves the battery through R1, then splits inversely across R2 and R3 — the lower-resistance branch pulls more amps. Toggle Short Fault to watch total current spike and glow hot!"
    },
    {
      code: "ENG 02", short: "RC Filter & Bode",
      title: "ENG 02 · RC Filter Dual-Trace Oscilloscope & Bode Plot",
      eq: "f_c = 1/(2πRC) | |H| = 1/√(1+(f/f_c)²) | φ = −atan(f/f_c)",
      quest: "In Low-Pass mode, tune R and C to place the −3 dB cutoff at 1,000 Hz ± 60 Hz AND verify −45° ± 3° phase lag at f = f_c.",
      intuition: "A capacitor resists sudden voltage changes, passing slow bass frequencies cleanly while shorting ultra-fast treble noise to ground. At f = f_c, output power drops in half (−3.01 dB)."
    },
    {
      code: "ENG 03", short: "Op-Amp & Clipping",
      title: "ENG 03 · Op-Amp Signal Amplifier & Supply-Rail Clipping",
      eq: "A_inv = −Rf/Rin | A_non = 1 + Rf/Rin | V_out ∈ [−Vcc, +Vcc]",
      quest: "First verify clean |Gain| ≈ 5× (4.7–5.3×) with ZERO clipping, then crank Input or lower Rails to trigger > 20% waveform clipping!",
      intuition: "Negative feedback holds the op-amp's inputs equal so resistor ratios set precision gain. Push the amplified peak past the ±Vcc battery rails and the peaks flatten — the exact physics of guitar overdrive pedals."
    },
    {
      code: "ENG 04", short: "Bridge Truss Statics",
      title: "ENG 04 · Bridge Truss Method-of-Joints & Safety Factor",
      eq: "ΣF_y = 0 | F_diag = R / sin θ | FoS = σ_yield / σ_max",
      quest: "Carry a heavy truck load (≥ 180 kN) across the span while maintaining Factor of Safety FoS ≥ 2.0 (zero buckling).",
      intuition: "Triangles cannot deform without stretching or crushing a beam. Shallow trusses force diagonal steel struts to carry huge horizontal thrust — steepening θ slashes internal stress."
    },
    {
      code: "ENG 05", short: "PID Drone Control",
      title: "ENG 05 · PID Feedback Controller (Step & Wind Disturbance)",
      eq: "u(t) = Kp·e + Ki·∫e dt + Kd·(de/dt)",
      quest: "Under active wind disturbance (≥ 1.5), eliminate steady-state error (< 0.025) while keeping peak overshoot strictly under 10%.",
      intuition: "Proportional pushes toward the target, Derivative brakes before overshooting like a shock absorber, and Integral slowly cancels persistent wind drift so the drone locks exact altitude."
    },
    {
      code: "ENG 06", short: "Li-Ion Thermal ODE",
      title: "ENG 06 · Battery Internal Resistance, Sag & Thermal Runaway",
      eq: "V_term = V_ocv − I·R_int | P_heat = I²·R_int",
      quest: "Deliver ≥ 3.0C high-power discharge while holding peak cell temperature safely under 55°C (zero runaway).",
      intuition: "Because internal Joule heat scales with current SQUARED (I²R), doubling discharge speed quadruples heat. Above ~85–130°C, exothermic SEI breakdown accelerates into thermal runaway unless active cooling removes heat faster."
    }
  ];

  const SWITCHBOARD = [
    {
      device: "USB-C Fast Chargers & Power Rails",
      tag: "ENG 01 · KIRCHHOFF & THEVENIN",
      lab: 0,
      preset: { vs: 12, r1: 140, r2: 200, r3: 200, fault: "normal" },
      formula: "V_node = V_s · (R2||R3) / (R1 + R2||R3)   |   P_loss = I² · R",
      body: "Every phone charger steps wall power down to exact 5V/9V/20V rails while monitoring branch current. A stray short circuit collapses parallel resistance toward zero, causing current to skyrocket until a polyfuse or MOSFET trips."
    },
    {
      device: "Bluetooth Speakers & Audio Crossovers",
      tag: "ENG 02 · RC FILTERS & BODE PLOTS",
      lab: 1,
      preset: { rcR: 1590, rcC: 0.1, rcFreq: 1000, rcMode: "lowpass" },
      formula: "f_c = 1 / (2πRC)   |   Gain(dB) = 20·log₁₀(1 / √(1 + (f/f_c)²))",
      body: "Speakers split music into bass for the woofer (low-pass filter) and crisp treble for the tweeter (high-pass filter) using exact RC/LC cutoff frequencies so each driver plays only what it was physically built to move."
    },
    {
      device: "Guitar Distortion Pedals & Mic Preamps",
      tag: "ENG 03 · OP-AMP GAIN & RAIL CLIPPING",
      lab: 2,
      preset: { oaRin: 2, oaRf: 12, oaVin: 2.6, oaVcc: 9, oaTopo: "inverting" },
      formula: "V_out = clamp(−(R_f / R_in) · V_in, −V_cc, +V_cc)",
      body: "A studio mic preamp keeps output strictly inside its ±15V rails for crystal-clear vocals. A classic rock overdrive pedal does the opposite on purpose — cranking op-amp gain past its 9V battery rail to clip sine peaks into rich odd harmonics."
    },
    {
      device: "Steel Highway & Rail Truss Bridges",
      tag: "ENG 04 · STATICS & SAFETY FACTOR",
      lab: 3,
      preset: { trLoad: 200, trPos: 0.5, trAngle: 52, trMat: "steel" },
      formula: "F_diag = R_support / sin(θ)   |   FoS = σ_yield / σ_max ≥ 2.0",
      body: "Civil engineers resolve every passing semi-truck into pure axial compression (top & diagonal struts) and tension (bottom deck) at each pin joint, sizing structural steel with a 2×–3× Factor of Safety against buckling."
    },
    {
      device: "Quadcopters, Rockets & Car Cruise Control",
      tag: "ENG 05 · PID FEEDBACK LOOPS",
      lab: 4,
      preset: { pidKp: 32, pidKi: 5.0, pidKd: 15.0, pidWind: 2.5 },
      formula: "u(t) = K_p e(t) + K_i ∫ e(τ)dτ + K_d (de/dt)",
      body: "When a gust of crosswind hits a delivery drone or a highway climbs a steep hill, the onboard microcontroller runs a PID loop hundreds of times per second — braking oscillation with D and canceling sustained wind drift with I."
    },
    {
      device: "EV Battery Packs & Phone Fast-Charging",
      tag: "ENG 06 · INTERNAL RESISTANCE & THERMAL ODE",
      lab: 5,
      preset: { batC: 4.5, batAmb: 30, batR: 22, batCool: 0.65 },
      formula: "V_term = V_ocv − I·R_int   |   C_th (dT/dt) = I²R_int + Q_exo − hA(T − T_amb)",
      body: "Fast-charging an EV pushes hundreds of amps through tiny milliohms of cell resistance. Liquid cooling plates must extract I²R waste heat fast enough to keep lithium cells well below the ~85–130°C thermal runaway knee."
    }
  ];

  // DOM refs
  const labRail = document.getElementById("labRail");
  const canvas = document.getElementById("engCanvas");
  const ctx = canvas.getContext("2d");
  const scopeTitle = document.getElementById("scopeTitle");
  const scopeEq = document.getElementById("scopeEq");
  const telemetryStrip = document.getElementById("telemetryStrip");
  const questCard = document.getElementById("questCard");
  const questTag = document.getElementById("questTag");
  const questDesc = document.getElementById("questDesc");
  const ctrlList = document.getElementById("ctrlList");
  const presetBar = document.getElementById("presetBar");
  const intuitionBox = document.getElementById("intuitionBox");
  const questDialNum = document.getElementById("questDialNum");
  const questBadgeRow = document.getElementById("questBadgeRow");

  function markQuest(idx, ok) {
    if (ok && !state.cleared[idx]) {
      state.cleared[idx] = true;
      saveCleared();
    }
    const count = Object.keys(state.cleared).filter(function (k) { return state.cleared[k]; }).length;
    questDialNum.textContent = count + " / 6";
    clearNode(questBadgeRow);
    LABS.forEach(function (l, i) {
      const pip = el("span", "q-pip" + (state.cleared[i] ? " is-cleared" : ""), l.code + (state.cleared[i] ? " ✓" : ""));
      questBadgeRow.appendChild(pip);
    });
    const isDone = !!state.cleared[idx];
    questCard.className = "quest-card" + (isDone ? " is-cleared" : "");
    questTag.textContent = isDone ? (LABS[idx].code + " BOSS QUEST · VERIFIED ✓") : (LABS[idx].code + " BOSS QUEST · LIVE TARGET");
    questDesc.textContent = LABS[idx].quest;
  }

  function addSlider(container, label, min, max, step, val, fmt, onChange) {
    const row = el("div", "ctrl-row");
    const lab = el("label");
    const spL = el("span", "", label);
    const spV = el("span", "ctrl-val", fmt(val));
    lab.appendChild(spL);
    lab.appendChild(spV);
    const inp = document.createElement("input");
    inp.type = "range";
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(val);
    inp.addEventListener("input", function () {
      const nv = parseFloat(inp.value);
      spV.textContent = fmt(nv);
      onChange(nv);
      renderActiveLab();
    });
    row.appendChild(lab);
    row.appendChild(inp);
    container.appendChild(row);
  }

  function addPresetButtons(items, activeKey, onPick) {
    clearNode(presetBar);
    items.forEach(function (it) {
      const b = el("button", "preset-btn" + (it.k === activeKey ? " is-active" : ""), it.label);
      b.type = "button";
      b.addEventListener("click", function () {
        onPick(it.k);
        buildControlsForLab();
        renderActiveLab();
      });
      presetBar.appendChild(b);
    });
  }

  function setTelemetry(cells) {
    clearNode(telemetryStrip);
    cells.forEach(function (c) {
      const box = el("div", "tel-cell");
      box.appendChild(el("span", "tel-k", c.k));
      box.appendChild(el("span", "tel-v" + (c.tone ? " " + c.tone : ""), c.v));
      telemetryStrip.appendChild(box);
    });
  }

  function buildControlsForLab() {
    const p = state.params;
    const i = state.lab;
    scopeTitle.textContent = LABS[i].title;
    scopeEq.textContent = LABS[i].eq;
    intuitionBox.textContent = LABS[i].intuition;
    clearNode(ctrlList);
    clearNode(presetBar);

    if (i === 0) {
      addSlider(ctrlList, "Source Voltage V_s", 3, 24, 0.5, p.vs, function (v) { return v.toFixed(1) + " V"; }, function (v) { p.vs = v; });
      addSlider(ctrlList, "Series Resistor R1", 20, 400, 5, p.r1, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r1 = v; });
      addSlider(ctrlList, "Parallel Branch R2", 20, 400, 5, p.r2, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r2 = v; });
      addSlider(ctrlList, "Parallel Load R3", 20, 400, 5, p.r3, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r3 = v; });
      addPresetButtons([
        { k: "normal", label: "Normal Circuit" },
        { k: "open_r3", label: "Open Fault (R3)" },
        { k: "short_r3", label: "Short Fault (R3!)" }
      ], p.fault, function (k) { p.fault = k; });
    } else if (i === 1) {
      addSlider(ctrlList, "Resistance R", 200, 10000, 10, p.rcR, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.rcR = v; });
      addSlider(ctrlList, "Capacitance C", 0.02, 2.0, 0.01, p.rcC, function (v) { return v.toFixed(2) + " µF"; }, function (v) { p.rcC = v; });
      addSlider(ctrlList, "Signal Frequency f", 50, 10000, 10, p.rcFreq, function (v) { return v.toFixed(0) + " Hz"; }, function (v) { p.rcFreq = v; });
      addPresetButtons([
        { k: "lowpass", label: "Low-Pass (Woofer)" },
        { k: "highpass", label: "High-Pass (Tweeter)" }
      ], p.rcMode, function (k) { p.rcMode = k; });
    } else if (i === 2) {
      addSlider(ctrlList, "Input Resistor R_in", 1, 10, 0.5, p.oaRin, function (v) { return v.toFixed(1) + " kΩ"; }, function (v) { p.oaRin = v; });
      addSlider(ctrlList, "Feedback Resistor R_f", 1, 25, 0.5, p.oaRf, function (v) { return v.toFixed(1) + " kΩ"; }, function (v) { p.oaRf = v; });
      addSlider(ctrlList, "Input Sine Peak V_in", 0.2, 5.0, 0.1, p.oaVin, function (v) { return v.toFixed(1) + " V"; }, function (v) { p.oaVin = v; });
      addSlider(ctrlList, "Supply Rails ±V_cc", 5, 18, 1, p.oaVcc, function (v) { return "±" + v.toFixed(0) + " V"; }, function (v) { p.oaVcc = v; });
      addPresetButtons([
        { k: "inverting", label: "Inverting (−Rf/Rin)" },
        { k: "noninverting", label: "Non-Inverting (1+Rf/Rin)" }
      ], p.oaTopo, function (k) { p.oaTopo = k; });
    } else if (i === 3) {
      addSlider(ctrlList, "Truck Deck Load F", 20, 260, 5, p.trLoad, function (v) { return v.toFixed(0) + " kN"; }, function (v) { p.trLoad = v; });
      addSlider(ctrlList, "Load Span Position", 0.2, 0.8, 0.02, p.trPos, function (v) { return Math.round(v * 100) + "% span"; }, function (v) { p.trPos = v; });
      addSlider(ctrlList, "Truss Strut Angle θ", 20, 65, 1, p.trAngle, function (v) { return v.toFixed(0) + "°"; }, function (v) { p.trAngle = v; });
      addPresetButtons([
        { k: "steel", label: "A36 Steel (250 MPa)" },
        { k: "aluminum", label: "6061 Aluminum (110)" },
        { k: "titanium", label: "Ti-6Al-4V (880 MPa)" }
      ], p.trMat, function (k) { p.trMat = k; });
    } else if (i === 4) {
      addSlider(ctrlList, "Proportional Gain K_p", 1, 35, 0.5, p.pidKp, function (v) { return v.toFixed(1); }, function (v) { p.pidKp = v; });
      addSlider(ctrlList, "Integral Gain K_i", 0, 20, 0.5, p.pidKi, function (v) { return v.toFixed(1); }, function (v) { p.pidKi = v; });
      addSlider(ctrlList, "Derivative Gain K_d", 0, 16, 0.5, p.pidKd, function (v) { return v.toFixed(1); }, function (v) { p.pidKd = v; });
      addSlider(ctrlList, "Wind Disturbance (t=2.2s)", 0, 5, 0.25, p.pidWind, function (v) { return v.toFixed(2) + " N"; }, function (v) { p.pidWind = v; });
      addPresetButtons([
        { k: "p_only", label: "P-Only (Offset)" },
        { k: "ringing", label: "Underdamped Ring" },
        { k: "tuned", label: "Critically Tuned PID" }
      ], "", function (k) {
        if (k === "p_only") { p.pidKp = 10; p.pidKi = 0; p.pidKd = 1.5; p.pidWind = 2.5; }
        else if (k === "ringing") { p.pidKp = 30; p.pidKi = 14; p.pidKd = 0.5; p.pidWind = 2.0; }
        else { p.pidKp = 32; p.pidKi = 5.0; p.pidKd = 15.0; p.pidWind = 2.5; }
      });
    } else {
      addSlider(ctrlList, "Discharge C-Rate", 0.5, 8.0, 0.25, p.batC, function (v) { return v.toFixed(2) + "C"; }, function (v) { p.batC = v; });
      addSlider(ctrlList, "Ambient Temp T_amb", -5, 50, 1, p.batAmb, function (v) { return v.toFixed(0) + " °C"; }, function (v) { p.batAmb = v; });
      addSlider(ctrlList, "Internal Resistance R_int", 10, 90, 2, p.batR, function (v) { return v.toFixed(0) + " mΩ"; }, function (v) { p.batR = v; });
      addSlider(ctrlList, "Cooling Conductance hA", 0.08, 1.2, 0.04, p.batCool, function (v) { return v.toFixed(2) + " W/K"; }, function (v) { p.batCool = v; });
      addPresetButtons([
        { k: "safe", label: "Active EV Cooling" },
        { k: "aged", label: "Aged Cell Runaway!" }
      ], "", function (k) {
        if (k === "safe") { p.batC = 3.5; p.batAmb = 25; p.batR = 16; p.batCool = 0.85; }
        else { p.batC = 6.5; p.batAmb = 42; p.batR = 72; p.batCool = 0.12; }
      });
    }
  }

  function drawGrid(w, h) {
    ctx.fillStyle = "#030914";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(0, 245, 255, 0.10)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  }

  function drawResistor(x1, y1, x2, y2, label, color) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const lead = len * 0.22;
    ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
    const zigs = 6;
    const body = len - 2 * lead;
    for (let k = 1; k <= zigs; k++) {
      const f = lead + (k - 0.5) * (body / zigs);
      const s = k % 2 === 0 ? 11 : -11;
      ctx.lineTo(x1 + ux * f + px * s, y1 + uy * f + py * s);
    }
    ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Consolas, monospace";
    ctx.fillText(label, (x1 + x2) / 2 - 26 + px * 24, (y1 + y2) / 2 + 4 + py * 24);
  }

  function renderActiveLab() {
    const w = canvas.width, h = canvas.height;
    const p = state.params;
    drawGrid(w, h);

    if (state.lab === 0) {
      const r = Core.solveKirchhoff(p.vs, p.r1, p.r2, p.r3, p.fault);
      // Circuit schematic
      const hot = r.pTotal > 1.5;
      const wireCol = hot ? "#ff2e7e" : "#00f5ff";
      ctx.strokeStyle = wireCol;
      ctx.lineWidth = 3;
      // Left battery vertical rail
      ctx.beginPath();
      ctx.moveTo(95, 110); ctx.lineTo(95, 195);
      ctx.moveTo(95, 255); ctx.lineTo(95, 360); ctx.lineTo(660, 360);
      ctx.stroke();
      // Battery symbol
      ctx.strokeStyle = "#ffd36e"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(68, 205); ctx.lineTo(122, 205); ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(82, 232); ctx.lineTo(108, 232); ctx.stroke();
      ctx.fillStyle = "#ffd36e"; ctx.font = "bold 15px Consolas, monospace";
      ctx.fillText(r.V.toFixed(1) + "V", 36, 224);

      // Top rail + R1
      ctx.strokeStyle = wireCol; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(95, 110); ctx.lineTo(175, 110); ctx.stroke();
      drawResistor(175, 110, 370, 110, "R1=" + r.R1 + "Ω", r.pR1 > 0.8 ? "#ff2e7e" : "#ffaa2b");
      ctx.strokeStyle = wireCol; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(370, 110); ctx.lineTo(660, 110); ctx.stroke();

      // Node dot V_node
      ctx.fillStyle = Math.abs(r.vNode - 5.0) <= 0.15 ? "#00e676" : "#00f5ff";
      ctx.beginPath(); ctx.arc(460, 110, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = "bold 14px Consolas, monospace";
      ctx.fillText("V_node = " + r.vNode.toFixed(2) + " V", 412, 86);

      // Parallel Branch R2 & R3
      drawResistor(460, 110, 460, 360, "R2=" + r.R2 + "Ω", "#00f5ff");
      if (r.faultMode === "open_r3") {
        ctx.strokeStyle = "#ff2e7e"; ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(660, 110); ctx.lineTo(660, 360); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#ff2e7e"; ctx.fillText("OPEN FAULT", 605, 235);
      } else if (r.faultMode === "short_r3") {
        ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(660, 110); ctx.lineTo(660, 360); ctx.stroke();
        ctx.fillStyle = "#ff2e7e"; ctx.fillText("DEAD SHORT!", 595, 235);
      } else {
        drawResistor(660, 110, 660, 360, "R3=" + r.R3 + "Ω", "#00e676");
      }

      // Thevenin callout badge inside canvas
      ctx.fillStyle = "rgba(8, 22, 46, 0.92)";
      ctx.strokeStyle = "#ffaa2b"; ctx.lineWidth = 1.5;
      ctx.fillRect(110, 392, 560, 44); ctx.strokeRect(110, 392, 560, 44);
      ctx.fillStyle = "#ffd36e"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("THEVENIN SEEN BY R3:  V_th = " + r.vTh.toFixed(2) + " V   |   R_th = " + r.rTh.toFixed(1) + " Ω   |   I_2=" + (r.i2 * 1000).toFixed(0) + "mA, I_3=" + (r.i3 * 1000).toFixed(0) + "mA", 124, 419);

      setTelemetry([
        { k: "NODE VOLTAGE", v: r.vNode.toFixed(2) + " V", tone: Math.abs(r.vNode - 5.0) <= 0.15 ? "is-ok" : "" },
        { k: "TOTAL CURRENT", v: (r.iTotal * 1000).toFixed(1) + " mA", tone: r.iTotal > 0.25 ? "is-warn" : "" },
        { k: "EQUIV R_EQ", v: r.rEq.toFixed(1) + " Ω" },
        { k: "TOTAL POWER", v: r.pTotal.toFixed(2) + " W", tone: r.pTotal >= 1.0 ? "is-warn" : "is-ok" }
      ]);
      markQuest(0, r.questCleared);
    } else if (state.lab === 1) {
      const r = Core.solveRCFilter(p.rcR, p.rcC, p.rcFreq, p.rcMode);
      // Top half: Dual-trace Oscilloscope (V_in gold vs V_out cyan)
      const midY = 128, amp = 78;
      ctx.strokeStyle = "rgba(255,211,110,0.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(30, midY); ctx.lineTo(w - 30, midY); ctx.stroke();
      ctx.fillStyle = "#ffd36e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("CH1: V_in (Ref)   |   CH2: V_out (Filtered, " + r.gainDb.toFixed(1) + " dB, φ=" + r.phaseDeg.toFixed(1) + "°)", 34, 28);

      // V_in wave
      ctx.strokeStyle = "#ffaa2b"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI;
        const y = midY - Math.sin(th) * amp;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      // V_out wave
      const phiRad = (r.phaseDeg * Math.PI) / 180;
      ctx.strokeStyle = "#00f5ff"; ctx.lineWidth = 3.2; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI + phiRad;
        const y = midY - Math.sin(th) * amp * r.gainLin;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      // Bottom half: Log-Frequency Bode Magnitude Plot (10 Hz to 100 kHz)
      const bTop = 250, bBot = 425, bL = 55, bR = w - 35;
      ctx.strokeStyle = "#ffaa2b"; ctx.lineWidth = 1.5;
      ctx.strokeRect(bL, bTop, bR - bL, bBot - bTop);
      ctx.fillStyle = "#00f5ff"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("BODE MAGNITUDE (dB) · 10 Hz → 100 kHz (Log Scale)", bL + 8, bTop - 8);

      // -3 dB line
      const y3db = bTop + ((-3.01 / -40) * (bBot - bTop));
      ctx.strokeStyle = "rgba(255,46,126,0.55)"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(bL, y3db); ctx.lineTo(bR, y3db); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ff2e7e"; ctx.fillText("−3 dB", 14, y3db + 4);

      ctx.strokeStyle = "#00e676"; ctx.lineWidth = 3; ctx.beginPath();
      for (let px = bL; px <= bR; px += 4) {
        const frac = (px - bL) / (bR - bL);
        const fLog = Math.pow(10, 1 + frac * 4);
        const pt = Core.solveRCFilter(p.rcR, p.rcC, fLog, p.rcMode);
        const dbClamped = Math.max(-40, Math.min(0, pt.gainDb));
        const py = bTop + (dbClamped / -40) * (bBot - bTop);
        if (px === bL) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Active frequency cursor dot
      const fFrac = Math.max(0, Math.min(1, (Math.log10(r.freqHz) - 1) / 4));
      const cx = bL + fFrac * (bR - bL);
      const cy = bTop + (Math.max(-40, Math.min(0, r.gainDb)) / -40) * (bBot - bTop);
      ctx.fillStyle = "#ff2e7e"; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

      setTelemetry([
        { k: "CUTOFF f_c", v: r.fc.toFixed(0) + " Hz", tone: Math.abs(r.fc - 1000) <= 60 ? "is-ok" : "" },
        { k: "GAIN (dB)", v: r.gainDb.toFixed(2) + " dB" },
        { k: "PHASE SHIFT", v: r.phaseDeg.toFixed(1) + "°", tone: Math.abs(Math.abs(r.phaseDeg) - 45) <= 3 ? "is-ok" : "" },
        { k: "TIME CONST τ", v: r.tauMs.toFixed(2) + " ms" }
      ]);
      markQuest(1, r.questCleared);
    } else if (state.lab === 2) {
      const r = Core.solveOpAmp(p.oaRin, p.oaRf, p.oaVin, p.oaVcc, p.oaTopo);
      if (Math.abs(Math.abs(r.gain) - 5.0) <= 0.3 && !r.clipped) state.opAmpCleanSeen = true;
      if (r.clipPct >= 20) state.opAmpClipSeen = true;
      const midY = h / 2 + 12, scaleY = (h * 0.38) / 20;
      // Supply rail horizontal lines
      const yTop = midY - r.vcc * scaleY, yBot = midY + r.vcc * scaleY;
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(35, yTop); ctx.lineTo(w - 35, yTop);
      ctx.moveTo(35, yBot); ctx.lineTo(w - 35, yBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ff2e7e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("+V_cc RAIL (+" + r.vcc + "V)", 40, yTop - 6);
      ctx.fillText("−V_cc RAIL (−" + r.vcc + "V)", 40, yBot + 15);

      // Ideal unclipped ghost
      ctx.strokeStyle = "rgba(255, 170, 43, 0.35)"; ctx.lineWidth = 2; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = Math.max(20, Math.min(h - 20, midY - s.voRaw * scaleY));
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Input wave
      ctx.strokeStyle = "#ffaa2b"; ctx.lineWidth = 2.2; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = midY - s.vi * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Actual Op-Amp Output wave (cyan clean / magenta clipped)
      ctx.strokeStyle = r.clipped ? "#ff2e7e" : "#00f5ff"; ctx.lineWidth = 3.6; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = midY - s.vo * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#dff8ff"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("GOLD: V_in  |  " + (r.clipped ? "MAGENTA: CLIPPED V_out" : "CYAN: CLEAN V_out") + "  |  Quest: Clean 5x=" + (state.opAmpCleanSeen ? "✓" : "…") + ", Clip>20%=" + (state.opAmpClipSeen ? "✓" : "…"), 36, 26);

      setTelemetry([
        { k: "CLOSED GAIN A_v", v: r.gain.toFixed(2) + "×" },
        { k: "ACTUAL PEAK", v: r.actualPeak.toFixed(2) + " V", tone: r.clipped ? "is-warn" : "is-ok" },
        { k: "CLIPPED CYCLE", v: r.clipPct.toFixed(1) + "%", tone: r.clipped ? "is-warn" : "is-ok" },
        { k: "TOPOLOGY", v: r.topology === "inverting" ? "INVERTING" : "NON-INV" }
      ]);
      markQuest(2, state.opAmpCleanSeen && state.opAmpClipSeen);
    } else if (state.lab === 3) {
      const r = Core.solveTruss(p.trLoad, p.trPos, p.trAngle, p.trMat);
      const yDeck = 340, spanL = 90, spanR = w - 90, spanW = spanR - spanL;
      const bayW = spanW / 3;
      const trussH = Math.min(220, Math.max(55, (bayW / 2) * Math.tan((r.angleDeg * Math.PI) / 180)));
      const yTop = yDeck - trussH;
      const nodesB = [spanL, spanL + bayW, spanL + 2 * bayW, spanR];
      const nodesT = [spanL + bayW * 0.5, spanL + bayW * 1.5, spanL + bayW * 2.5];

      // Draw Tension bottom chord (cyan)
      ctx.strokeStyle = r.buckled ? "#ff2e7e" : "#00f5ff"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(spanL, yDeck); ctx.lineTo(spanR, yDeck); ctx.stroke();

      // Top compression chord (magenta/gold)
      ctx.strokeStyle = r.buckled ? "#ff2e7e" : "#ffaa2b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(nodesT[0], yTop); ctx.lineTo(nodesT[2], yTop); ctx.stroke();

      // Diagonal struts
      ctx.strokeStyle = r.fos < 1.5 ? "#ff2e7e" : "#b366ff"; ctx.lineWidth = 4.5;
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.moveTo(nodesB[b], yDeck); ctx.lineTo(nodesT[b], yTop); ctx.lineTo(nodesB[b + 1], yDeck);
        ctx.stroke();
      }
      // Pin joints
      nodesB.forEach(function (nx) { ctx.fillStyle = "#ffd36e"; ctx.beginPath(); ctx.arc(nx, yDeck, 7, 0, Math.PI * 2); ctx.fill(); });
      nodesT.forEach(function (nx) { ctx.fillStyle = "#ffd36e"; ctx.beginPath(); ctx.arc(nx, yTop, 7, 0, Math.PI * 2); ctx.fill(); });

      // Load arrow on deck (always positioned cleanly above top chord so text never overlaps truss!)
      const lx = spanL + r.posFrac * spanW;
      const arrowTop = Math.min(yDeck - 85, yTop - 22);
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lx, arrowTop); ctx.lineTo(lx, yDeck - 8); ctx.stroke();
      ctx.fillStyle = "#ff2e7e"; ctx.beginPath();
      ctx.moveTo(lx, yDeck - 4); ctx.lineTo(lx - 10, yDeck - 22); ctx.lineTo(lx + 10, yDeck - 22); ctx.closePath(); ctx.fill();
      ctx.font = "bold 14px Consolas, monospace";
      ctx.fillText("LOAD F = " + r.F.toFixed(0) + " kN", lx - 56, arrowTop - 10);

      // Support reaction arrows
      ctx.fillStyle = "#00e676"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("R_A = " + r.rLeft.toFixed(1) + " kN ↑", spanL - 25, yDeck + 38);
      ctx.fillText("R_B = " + r.rRight.toFixed(1) + " kN ↑", spanR - 95, yDeck + 38);
      ctx.fillStyle = r.buckled ? "#ff2e7e" : "#00e676"; ctx.font = "bold 15px Consolas, monospace";
      ctx.fillText(r.buckled ? "STRUCTURAL BUCKLE! FoS < 1.0" : (r.mat.name + " · SAFETY FACTOR FoS = " + r.fos.toFixed(2) + "×"), 36, 36);

      setTelemetry([
        { k: "SAFETY FACTOR", v: r.fos.toFixed(2) + "×", tone: r.fos >= 2.0 ? "is-ok" : "is-warn" },
        { k: "DIAG COMP.", v: r.diagCompKN.toFixed(1) + " kN" },
        { k: "CHORD TENSION", v: r.chordTensKN.toFixed(1) + " kN" },
        { k: "MAX STRESS", v: r.stressMPa.toFixed(0) + " MPa", tone: r.buckled ? "is-warn" : "" }
      ]);
      markQuest(3, r.questCleared);
    } else if (state.lab === 4) {
      const r = Core.solvePID(p.pidKp, p.pidKi, p.pidKd, p.pidWind);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (t) { return padL + (t / 6.0) * (padR - padL); };
      const mapY = function (v) { return padB - (Math.max(-0.1, Math.min(1.8, v)) + 0.1) / 1.9 * (padB - padT); };

      // Setpoint line (1.0) + ±3% band
      const ySet = mapY(1.0);
      ctx.fillStyle = "rgba(0, 230, 118, 0.12)";
      ctx.fillRect(padL, mapY(1.03), padR - padL, mapY(0.97) - mapY(1.03));
      ctx.strokeStyle = "#00e676"; ctx.setLineDash([7, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(padL, ySet); ctx.lineTo(padR, ySet); ctx.stroke();
      ctx.setLineDash([]);

      // Wind disturbance vertical marker at t=2.2s
      const wx = mapX(2.2);
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(wx, padT); ctx.lineTo(wx, padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ff2e7e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("WIND GUST (" + r.wind.toFixed(1) + " N)", wx + 6, padT + 16);

      // PID response curve
      ctx.strokeStyle = r.unstable ? "#ff2e7e" : "#00f5ff"; ctx.lineWidth = 3.5; ctx.beginPath();
      r.series.forEach(function (pt, idx) {
        const px = mapX(pt.t), py = mapY(pt.x);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#ffd36e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("DRONE ALTITUDE STEP RESPONSE (TARGET = 1.00 m, 0 → 6.0 s)", padL, 28);

      setTelemetry([
        { k: "OVERSHOOT", v: r.overshootPct.toFixed(1) + "%", tone: r.overshootPct < 10 ? "is-ok" : "is-warn" },
        { k: "STEADY ERROR", v: r.ssError.toFixed(3) + " m", tone: r.ssError < 0.025 ? "is-ok" : "is-warn" },
        { k: "RISE TIME", v: r.riseTime.toFixed(2) + " s" },
        { k: "SETTLING TIME", v: r.settleTime.toFixed(2) + " s" }
      ]);
      markQuest(4, r.questCleared);
    } else {
      const r = Core.solveBatteryThermal(p.batC, p.batAmb, p.batR, p.batCool);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (tMin) { return padL + (tMin / 12.0) * (padR - padL); };
      const mapY = function (temp) { return padB - (Math.max(0, Math.min(200, temp)) / 200) * (padB - padT); };

      // Safe <55C zone & Runaway >=130C danger band
      ctx.fillStyle = "rgba(255, 46, 126, 0.16)";
      ctx.fillRect(padL, padT, padR - padL, mapY(130) - padT);
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(padL, mapY(130)); ctx.lineTo(padR, mapY(130)); ctx.stroke();
      ctx.strokeStyle = "#00e676";
      ctx.beginPath(); ctx.moveTo(padL, mapY(55)); ctx.lineTo(padR, mapY(55)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ff2e7e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("THERMAL RUNAWAY KNEE (130°C)", padL + 8, mapY(130) - 6);
      ctx.fillStyle = "#00e676";
      ctx.fillText("SAFE TARGET (< 55°C)", padL + 8, mapY(55) - 6);

      // Temperature curve
      ctx.strokeStyle = r.runaway ? "#ff2e7e" : (r.maxTemp < 55 ? "#00e676" : "#ffaa2b");
      ctx.lineWidth = 3.8; ctx.beginPath();
      r.curve.forEach(function (pt, idx) {
        const px = mapX(pt.tMin), py = mapY(pt.temp);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#ffd36e"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("21700 LI-ION CELL TEMPERATURE (0 → 12 MIN) · I = " + r.currentA.toFixed(1) + " A · V_term = " + r.vTerm.toFixed(2) + " V", padL, 28);

      setTelemetry([
        { k: "PEAK TEMP", v: r.maxTemp.toFixed(1) + " °C", tone: r.maxTemp < 55 ? "is-ok" : "is-warn" },
        { k: "VOLTAGE SAG", v: r.vTerm.toFixed(2) + " / 3.85V" },
        { k: "JOULE HEAT I²R", v: r.pHeatW.toFixed(1) + " W", tone: r.pHeatW > 12 ? "is-warn" : "" },
        { k: "STATUS", v: r.runaway ? "RUNAWAY!" : "STABLE", tone: r.runaway ? "is-warn" : "is-ok" }
      ]);
      markQuest(5, r.questCleared);
    }
  }

  function renderLabTabs() {
    clearNode(labRail);
    LABS.forEach(function (l, idx) {
      const btn = el("button", "lab-tab" + (idx === state.lab ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("data-lab", String(idx));
      btn.appendChild(el("strong", "", l.code));
      btn.appendChild(el("span", "", l.short));
      btn.addEventListener("click", function () {
        state.lab = idx;
        renderLabTabs();
        buildControlsForLab();
        renderActiveLab();
      });
      labRail.appendChild(btn);
    });
  }

  // Switchboard
  const switchList = document.getElementById("switchList");
  const switchDetail = document.getElementById("switchDetail");
  function renderSwitchboard() {
    clearNode(switchList);
    SWITCHBOARD.forEach(function (item, idx) {
      const b = el("button", "switch-btn" + (idx === state.switchIdx ? " is-active" : ""));
      b.type = "button";
      b.appendChild(el("strong", "", item.device));
      b.appendChild(el("span", "", item.tag));
      b.addEventListener("click", function () {
        state.switchIdx = idx;
        renderSwitchboard();
      });
      switchList.appendChild(b);
    });
    const cur = SWITCHBOARD[state.switchIdx];
    clearNode(switchDetail);
    switchDetail.appendChild(el("p", "eng-eyebrow", cur.tag));
    switchDetail.appendChild(el("h3", "", cur.device));
    switchDetail.appendChild(el("p", "", cur.body));
    switchDetail.appendChild(el("div", "switch-formula", cur.formula));
    const loadBtn = el("button", "btn-copper", "Load \"" + cur.device + "\" in Live Bench ↑");
    loadBtn.type = "button";
    loadBtn.addEventListener("click", function () {
      state.lab = cur.lab;
      Object.assign(state.params, cur.preset);
      renderLabTabs();
      buildControlsForLab();
      renderActiveLab();
      document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    });
    switchDetail.appendChild(loadBtn);
  }

  // Classroom Boss Battle (?battle=SEED)
  const seedInput = document.getElementById("battleSeedInput");
  const battleQuestionBox = document.getElementById("battleQuestionBox");
  const battleSeedStat = document.getElementById("battleSeedStat");
  const battleQStat = document.getElementById("battleQStat");
  const battleScoreStat = document.getElementById("battleScoreStat");
  const battleStreakStat = document.getElementById("battleStreakStat");
  const teacherKeyBox = document.getElementById("teacherKeyBox");

  function loadBattle(seedVal) {
    const s = Math.max(1000, Math.min(9999999, parseInt(seedVal, 10) || 777888));
    state.battleSeed = s;
    state.battleQs = Core.buildBattle(s);
    state.battlePos = 0;
    state.battleScore = 0;
    state.battleStreak = 0;
    state.battleAnswered = false;
    seedInput.value = String(s);
    renderBattle();
    renderTeacherKey();
  }

  function renderTeacherKey() {
    clearNode(teacherKeyBox);
    teacherKeyBox.appendChild(el("strong", "", "Teacher Answer Key — Seed " + state.battleSeed));
    const ol = document.createElement("ol");
    state.battleQs.forEach(function (q) {
      const li = el("li", "", q.topic + ": " + q.choices[q.answerIdx] + " — " + q.explain);
      ol.appendChild(li);
    });
    teacherKeyBox.appendChild(ol);
  }

  function renderBattle() {
    battleSeedStat.textContent = String(state.battleSeed);
    battleQStat.textContent = Math.min(state.battlePos + 1, state.battleQs.length) + " / " + state.battleQs.length;
    battleScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
    battleStreakStat.textContent = state.battleStreak + "×";
    clearNode(battleQuestionBox);

    if (state.battlePos >= state.battleQs.length) {
      battleQuestionBox.appendChild(el("h3", "", "Tournament Complete — Score " + state.battleScore + " / " + state.battleQs.length));
      const again = el("button", "btn-cyan", "Replay This Seed");
      again.type = "button";
      again.addEventListener("click", function () { loadBattle(state.battleSeed); });
      battleQuestionBox.appendChild(again);
      return;
    }

    const q = state.battleQs[state.battlePos];
    battleQuestionBox.appendChild(el("p", "eng-eyebrow", "QUESTION " + (state.battlePos + 1) + " · " + q.topic));
    battleQuestionBox.appendChild(el("h3", "", q.prompt));
    const opts = el("div", "battle-opts");
    const fb = el("div", "battle-fb");
    fb.hidden = true;

    q.choices.forEach(function (ch, idx) {
      const b = el("button", "battle-opt", String.fromCharCode(65 + idx) + ". " + ch);
      b.type = "button";
      b.addEventListener("click", function () {
        if (state.battleAnswered) return;
        state.battleAnswered = true;
        const allBtns = opts.querySelectorAll("button");
        allBtns[q.answerIdx].classList.add("is-right");
        if (idx === q.answerIdx) {
          state.battleScore += 1;
          state.battleStreak += 1;
          fb.textContent = "CORRECT — " + q.explain;
        } else {
          b.classList.add("is-wrong");
          state.battleStreak = 0;
          fb.textContent = "EXPLANATION — " + q.explain;
        }
        battleScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
        battleStreakStat.textContent = state.battleStreak + "×";
        fb.hidden = false;
        const nextBtn = el("button", "btn-copper", state.battlePos + 1 < state.battleQs.length ? "Next Question →" : "Finish Round →");
        nextBtn.type = "button";
        nextBtn.style.marginTop = "10px";
        nextBtn.addEventListener("click", function () {
          state.battlePos += 1;
          state.battleAnswered = false;
          renderBattle();
        });
        battleQuestionBox.appendChild(nextBtn);
      });
      opts.appendChild(b);
    });
    battleQuestionBox.appendChild(opts);
    battleQuestionBox.appendChild(fb);
  }

  document.getElementById("loadSeedBtn").addEventListener("click", function () { loadBattle(seedInput.value); });
  document.getElementById("rollSeedBtn").addEventListener("click", function () {
    loadBattle(Math.floor(100000 + Math.random() * 899999));
  });
  document.getElementById("toggleKeyBtn").addEventListener("click", function () {
    teacherKeyBox.hidden = !teacherKeyBox.hidden;
  });
  document.getElementById("copyClassUrlBtn").addEventListener("click", function () {
    const u = window.location.origin + window.location.pathname + "?battle=" + state.battleSeed;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(u).catch(function () {});
    }
    this.textContent = "Copied ?battle=" + state.battleSeed + " ✓";
    const btn = this;
    setTimeout(function () { btn.textContent = "Copy Class Link"; }, 1800);
  });

  // Init
  const urlSeed = new URLSearchParams(window.location.search).get("battle");
  renderLabTabs();
  buildControlsForLab();
  renderActiveLab();
  renderSwitchboard();
  loadBattle(urlSeed || 777888);
})();
