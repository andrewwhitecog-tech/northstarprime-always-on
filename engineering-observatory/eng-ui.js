/* Everyday Engineering & Live Circuits UI + Heirloom Emerald-Glass CRT Renderers
 * Strict safe textContent/createElement DOM construction only; zero raw HTML injection, zero oscillator audio.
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
      vs: 12, r1: 60, r2: 180, r3: 180, fault: "normal",
      rcR: 2800, rcC: 0.20, rcFreq: 600, rcMode: "lowpass",
      oaRin: 2, oaRf: 10, oaVin: 1.5, oaVcc: 12, oaTopo: "inverting",
      trLoad: 120, trPos: 0.5, trAngle: 45, trMat: "steel",
      pidKp: 14, pidKi: 4.5, pidKd: 4.0, pidWind: 2.0,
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
      code: "Bench I", short: "Kirchhoff & Thevenin",
      title: "Kirchhoff Series-Parallel & Thevenin Workbench",
      eq: "V = IR  \u00b7  R_eq = R1 + (R2 || R3)  \u00b7  P = I\u00b2R",
      quest: "Build a USB-safe 5.0 V \u00b1 0.15 V divider node (Normal mode) while keeping total circuit power under 1.0 W.",
      intuition: "Current leaves the battery through R1, then splits inversely across R2 and R3 \u2014 the lower-resistance branch pulls more amps. Toggle Short Fault to watch total current spike and glow hot."
    },
    {
      code: "Bench II", short: "RC Filter & Bode",
      title: "RC Filter Dual-Trace Oscilloscope & Bode Plot",
      eq: "f_c = 1 / (2\u03c0RC)  \u00b7  \u03c6 = \u2212atan(f / f_c)",
      quest: "In Low-Pass mode, tune R and C to place the \u22123 dB cutoff at 1,000 Hz \u00b1 60 Hz and verify \u221245\u00b0 \u00b1 3\u00b0 phase lag at f = f_c.",
      intuition: "A capacitor resists sudden voltage changes, passing slow bass cleanly while shunting ultra-fast treble noise to ground. At f = f_c, output power drops in half (\u22123.01 dB)."
    },
    {
      code: "Bench III", short: "Op-Amp Overdrive",
      title: "Op-Amp Signal Amplifier & Supply-Rail Clipping",
      eq: "A_inv = \u2212Rf / Rin  \u00b7  V_out \u2208 [\u2212Vcc, +Vcc]",
      quest: "First verify clean |Gain| \u2248 5\u00d7 (4.7\u20135.3\u00d7) with zero clipping, then raise Input or lower Rails to trigger > 20% waveform clipping.",
      intuition: "Negative feedback holds the amplifier inputs equal so resistor ratios set exact gain. Push the amplified peak past the \u00b1Vcc rails and the crests flatten \u2014 the exact physics of guitar overdrive pedals."
    },
    {
      code: "Bench IV", short: "Bridge Truss Statics",
      title: "Bridge Truss Method-of-Joints & Safety Factor",
      eq: "\u03a3F_y = 0  \u00b7  F_diag = R / sin \u03b8  \u00b7  FoS = \u03c3_yield / \u03c3_max",
      quest: "Carry a heavy truck load (\u2265 180 kN) across the span while maintaining Factor of Safety FoS \u2265 2.0 with zero buckling.",
      intuition: "Triangles cannot deform without stretching or crushing a member. Shallow trusses force diagonal steel struts to carry huge horizontal thrust \u2014 steepening \u03b8 slashes internal stress."
    },
    {
      code: "Bench V", short: "PID Quadcopter",
      title: "PID Feedback Controller (Step & Wind Disturbance)",
      eq: "u(t) = Kp\u00b7e + Ki\u00b7\u222be dt + Kd\u00b7(de/dt)",
      quest: "Under active wind disturbance (\u2265 1.5 N), eliminate steady-state error (< 0.025 m) while holding peak overshoot strictly under 10%.",
      intuition: "Proportional drives toward target altitude, Derivative brakes before overshooting like a shock absorber, and Integral cancels sustained crosswind drift."
    },
    {
      code: "Bench VI", short: "Lithium Thermal Cell",
      title: "Battery Internal Resistance, Sag & Thermal Runaway",
      eq: "V_term = V_ocv \u2212 I\u00b7R_int  \u00b7  P_heat = I\u00b2\u00b7R_int",
      quest: "Deliver \u2265 3.0C high-power discharge while holding peak cell temperature safely under 55\u00b0C with zero runaway.",
      intuition: "Because internal Joule heat scales with current squared (I\u00b2R), doubling discharge speed quadruples heat. Above ~85\u2013130\u00b0C, exothermic breakdown accelerates unless cooling removes heat faster."
    }
  ];

  const SWITCHBOARD = [
    {
      device: "USB-C Fast Chargers & Power Rails",
      tag: "Bench I \u00b7 Kirchhoff & Thevenin",
      lab: 0,
      preset: { vs: 12, r1: 140, r2: 200, r3: 200, fault: "normal" },
      formula: "V_node = V_s \u00b7 (R2 || R3) / (R1 + R2 || R3)   |   P_loss = I\u00b2 \u00b7 R",
      body: "Every phone charger steps wall power down to exact 5 V, 9 V, or 20 V rails while monitoring branch current. A stray short circuit collapses parallel resistance toward zero, causing current to surge until a fuse or MOSFET trips."
    },
    {
      device: "Speakers & Audio Crossovers",
      tag: "Bench II \u00b7 RC Filters & Bode Curves",
      lab: 1,
      preset: { rcR: 1590, rcC: 0.1, rcFreq: 1000, rcMode: "lowpass" },
      formula: "f_c = 1 / (2\u03c0RC)   |   Gain(dB) = 20\u00b7log\u2081\u2080(1 / \u221a(1 + (f / f_c)\u00b2))",
      body: "Speakers divide music into warm bass for the woofer (low-pass) and crisp treble for the tweeter (high-pass) using exact cutoff frequencies so each driver moves only the band it was engineered for."
    },
    {
      device: "Guitar Overdrive Pedals & Mic Preamps",
      tag: "Bench III \u00b7 Op-Amp Gain & Clipping",
      lab: 2,
      preset: { oaRin: 2, oaRf: 12, oaVin: 2.6, oaVcc: 9, oaTopo: "inverting" },
      formula: "V_out = clamp(\u2212(R_f / R_in) \u00b7 V_in, \u2212V_cc, +V_cc)",
      body: "A studio mic preamp keeps output strictly inside its \u00b115 V rails for transparent vocals. A classic overdrive pedal intentionally drives gain past its 9 V battery rail to clip sine peaks into rich harmonics."
    },
    {
      device: "Steel Highway & Rail Truss Bridges",
      tag: "Bench IV \u00b7 Statics & Safety Factor",
      lab: 3,
      preset: { trLoad: 200, trPos: 0.5, trAngle: 52, trMat: "steel" },
      formula: "F_diag = R_support / sin(\u03b8)   |   FoS = \u03c3_yield / \u03c3_max \u2265 2.0",
      body: "Civil engineers resolve every passing semi-truck into pure axial compression along top and diagonal struts and tension along the bottom deck, sizing structural steel with generous safety margins against buckling."
    },
    {
      device: "Quadcopters, Rockets & Cruise Control",
      tag: "Bench V \u00b7 PID Feedback Loops",
      lab: 4,
      preset: { pidKp: 32, pidKi: 5.0, pidKd: 15.0, pidWind: 2.5 },
      formula: "u(t) = K_p e(t) + K_i \u222b e(\u03c4)d\u03c4 + K_d (de/dt)",
      body: "When a gust of crosswind hits a hovering drone or a highway climbs a steep grade, the onboard controller runs a PID loop hundreds of times per second \u2014 braking oscillation with D and erasing steady drift with I."
    },
    {
      device: "EV Battery Packs & Fast Charging",
      tag: "Bench VI \u00b7 Internal Resistance & Thermal ODE",
      lab: 5,
      preset: { batC: 4.5, batAmb: 30, batR: 22, batCool: 0.65 },
      formula: "V_term = V_ocv \u2212 I\u00b7R_int   |   C_th (dT/dt) = I\u00b2R_int + Q_exo \u2212 hA(T \u2212 T_amb)",
      body: "Fast-charging an EV pushes hundreds of amps through tiny milliohms of cell resistance. Liquid cooling plates must carry away I\u00b2R waste heat fast enough to hold cells far below the thermal runaway knee."
    }
  ];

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

  const CANVAS_FONT = "600 13px Georgia, serif";
  const CANVAS_FONT_LG = "700 14px Georgia, serif";

  function markQuest(idx, ok) {
    if (ok && !state.cleared[idx]) {
      state.cleared[idx] = true;
      saveCleared();
    }
    const count = Object.keys(state.cleared).filter(function (k) { return state.cleared[k]; }).length;
    questDialNum.textContent = count + " / 6";
    clearNode(questBadgeRow);
    LABS.forEach(function (l, i) {
      const pip = el("span", "q-pip" + (state.cleared[i] ? " is-cleared" : ""), l.code + (state.cleared[i] ? " \u2713" : ""));
      questBadgeRow.appendChild(pip);
    });
    const isDone = !!state.cleared[idx];
    questCard.className = "challenge-plaque" + (isDone ? " is-cleared" : "");
    questTag.textContent = isDone ? (LABS[idx].code + " Calibration \u00b7 Verified \u2713") : (LABS[idx].code + " Calibration Target");
    questDesc.textContent = LABS[idx].quest;
  }

  function knobAngle(val, min, max) {
    const frac = max > min ? (val - min) / (max - min) : 0.5;
    return (-135 + frac * 270).toFixed(1) + "deg";
  }

  function addSlider(container, label, min, max, step, val, fmt, onChange) {
    const row = el("div", "ctrl-row");

    const ring = el("div", "ti-knob-ring");
    ring.setAttribute("aria-hidden", "true");
    const cap = el("div", "ti-knob-cap");
    cap.style.transform = "rotate(" + knobAngle(val, min, max) + ")";
    cap.appendChild(el("span", "ti-knob-mark"));
    ring.appendChild(cap);

    const meta = el("div", "ctrl-meta");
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
    inp.setAttribute("aria-label", label);
    inp.addEventListener("input", function () {
      const nv = parseFloat(inp.value);
      spV.textContent = fmt(nv);
      cap.style.transform = "rotate(" + knobAngle(nv, min, max) + ")";
      onChange(nv);
      renderActiveLab();
    });

    meta.appendChild(lab);
    meta.appendChild(inp);
    row.appendChild(ring);
    row.appendChild(meta);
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
      addSlider(ctrlList, "Series Resistor R1", 20, 400, 5, p.r1, function (v) { return v.toFixed(0) + " \u03a9"; }, function (v) { p.r1 = v; });
      addSlider(ctrlList, "Parallel Branch R2", 20, 400, 5, p.r2, function (v) { return v.toFixed(0) + " \u03a9"; }, function (v) { p.r2 = v; });
      addSlider(ctrlList, "Parallel Load R3", 20, 400, 5, p.r3, function (v) { return v.toFixed(0) + " \u03a9"; }, function (v) { p.r3 = v; });
      addPresetButtons([
        { k: "normal", label: "Normal Circuit" },
        { k: "open_r3", label: "Open Fault (R3)" },
        { k: "short_r3", label: "Short Fault (R3)" }
      ], p.fault, function (k) { p.fault = k; });
    } else if (i === 1) {
      addSlider(ctrlList, "Resistance R", 200, 10000, 10, p.rcR, function (v) { return v.toFixed(0) + " \u03a9"; }, function (v) { p.rcR = v; });
      addSlider(ctrlList, "Capacitance C", 0.02, 2.0, 0.01, p.rcC, function (v) { return v.toFixed(2) + " \u00b5F"; }, function (v) { p.rcC = v; });
      addSlider(ctrlList, "Signal Frequency f", 50, 10000, 10, p.rcFreq, function (v) { return v.toFixed(0) + " Hz"; }, function (v) { p.rcFreq = v; });
      addPresetButtons([
        { k: "lowpass", label: "Low-Pass (Woofer)" },
        { k: "highpass", label: "High-Pass (Tweeter)" }
      ], p.rcMode, function (k) { p.rcMode = k; });
    } else if (i === 2) {
      addSlider(ctrlList, "Input Resistor R_in", 1, 10, 0.5, p.oaRin, function (v) { return v.toFixed(1) + " k\u03a9"; }, function (v) { p.oaRin = v; });
      addSlider(ctrlList, "Feedback Resistor R_f", 1, 25, 0.5, p.oaRf, function (v) { return v.toFixed(1) + " k\u03a9"; }, function (v) { p.oaRf = v; });
      addSlider(ctrlList, "Input Sine Peak V_in", 0.2, 5.0, 0.1, p.oaVin, function (v) { return v.toFixed(1) + " V"; }, function (v) { p.oaVin = v; });
      addSlider(ctrlList, "Supply Rails \u00b1V_cc", 5, 18, 1, p.oaVcc, function (v) { return "\u00b1" + v.toFixed(0) + " V"; }, function (v) { p.oaVcc = v; });
      addPresetButtons([
        { k: "inverting", label: "Inverting (\u2212Rf/Rin)" },
        { k: "noninverting", label: "Non-Inverting (1+Rf/Rin)" }
      ], p.oaTopo, function (k) { p.oaTopo = k; });
    } else if (i === 3) {
      addSlider(ctrlList, "Truck Deck Load F", 20, 260, 5, p.trLoad, function (v) { return v.toFixed(0) + " kN"; }, function (v) { p.trLoad = v; });
      addSlider(ctrlList, "Load Span Position", 0.2, 0.8, 0.02, p.trPos, function (v) { return Math.round(v * 100) + "% span"; }, function (v) { p.trPos = v; });
      addSlider(ctrlList, "Truss Strut Angle \u03b8", 20, 65, 1, p.trAngle, function (v) { return v.toFixed(0) + "\u00b0"; }, function (v) { p.trAngle = v; });
      addPresetButtons([
        { k: "steel", label: "A36 Steel (250 MPa)" },
        { k: "aluminum", label: "6061 Aluminum (110)" },
        { k: "titanium", label: "Ti-6Al-4V (880 MPa)" }
      ], p.trMat, function (k) { p.trMat = k; });
    } else if (i === 4) {
      addSlider(ctrlList, "Proportional Gain K_p", 1, 35, 0.5, p.pidKp, function (v) { return v.toFixed(1); }, function (v) { p.pidKp = v; });
      addSlider(ctrlList, "Integral Gain K_i", 0, 20, 0.5, p.pidKi, function (v) { return v.toFixed(1); }, function (v) { p.pidKi = v; });
      addSlider(ctrlList, "Derivative Gain K_d", 0, 16, 0.5, p.pidKd, function (v) { return v.toFixed(1); }, function (v) { p.pidKd = v; });
      addSlider(ctrlList, "Wind Gust (t = 2.2 s)", 0, 5, 0.25, p.pidWind, function (v) { return v.toFixed(2) + " N"; }, function (v) { p.pidWind = v; });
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
      addSlider(ctrlList, "Ambient Temp T_amb", -5, 50, 1, p.batAmb, function (v) { return v.toFixed(0) + " \u00b0C"; }, function (v) { p.batAmb = v; });
      addSlider(ctrlList, "Internal Resistance R_int", 10, 90, 2, p.batR, function (v) { return v.toFixed(0) + " m\u03a9"; }, function (v) { p.batR = v; });
      addSlider(ctrlList, "Cooling Conductance hA", 0.08, 1.2, 0.04, p.batCool, function (v) { return v.toFixed(2) + " W/K"; }, function (v) { p.batCool = v; });
      addPresetButtons([
        { k: "safe", label: "Active EV Cooling" },
        { k: "aged", label: "Aged Cell Runaway" }
      ], "", function (k) {
        if (k === "safe") { p.batC = 3.5; p.batAmb = 25; p.batR = 16; p.batCool = 0.85; }
        else { p.batC = 6.5; p.batAmb = 42; p.batR = 72; p.batCool = 0.12; }
      });
    }
  }

  /* Heirloom antique emerald phosphor CRT glass screen */
  function drawGrid(w, h) {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, "#153829");
    grad.addColorStop(0.65, "#0d251b");
    grad.addColorStop(1, "#06130d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(216, 178, 76, 0.14)";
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
    ctx.lineWidth = 3.2;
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
    ctx.fillStyle = "#faf3e3";
    ctx.font = CANVAS_FONT;
    if (Math.abs(uy) > 0.5) {
      ctx.textAlign = "right";
      ctx.fillText(label, (x1 + x2) / 2 - 20, (y1 + y2) / 2 + 5);
      ctx.textAlign = "left";
    } else {
      ctx.textAlign = "center";
      ctx.fillText(label, (x1 + x2) / 2, (y1 + y2) / 2 + 28);
      ctx.textAlign = "left";
    }
  }

  function renderActiveLab() {
    const w = canvas.width, h = canvas.height;
    const p = state.params;
    drawGrid(w, h);

    if (state.lab === 0) {
      const r = Core.solveKirchhoff(p.vs, p.r1, p.r2, p.r3, p.fault);
      const hot = r.pTotal > 1.5;
      const wireCol = hot ? "#fb7185" : "#f2d16b";
      ctx.strokeStyle = wireCol;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(95, 110); ctx.lineTo(95, 195);
      ctx.moveTo(95, 255); ctx.lineTo(95, 360); ctx.lineTo(660, 360);
      ctx.stroke();

      ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(68, 205); ctx.lineTo(122, 205); ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(82, 232); ctx.lineTo(108, 232); ctx.stroke();
      ctx.fillStyle = "#f2d16b"; ctx.font = CANVAS_FONT_LG;
      ctx.fillText(r.V.toFixed(1) + " V", 30, 224);

      ctx.strokeStyle = wireCol; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(95, 110); ctx.lineTo(175, 110); ctx.stroke();
      drawResistor(175, 110, 370, 110, "R1 = " + r.R1 + " \u03a9", r.pR1 > 0.8 ? "#fb7185" : "#f5a623");
      ctx.strokeStyle = wireCol; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(370, 110); ctx.lineTo(660, 110); ctx.stroke();

      ctx.fillStyle = Math.abs(r.vNode - 5.0) <= 0.15 ? "#4ade80" : "#f2d16b";
      ctx.beginPath(); ctx.arc(460, 110, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = CANVAS_FONT_LG;
      ctx.fillText("V_node = " + r.vNode.toFixed(2) + " V", 408, 86);

      drawResistor(460, 110, 460, 360, "R2 = " + r.R2 + " \u03a9", "#f2d16b");
      if (r.faultMode === "open_r3") {
        ctx.strokeStyle = "#fb7185"; ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(660, 110); ctx.lineTo(660, 360); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#fb7185"; ctx.fillText("Open Fault", 596, 235);
      } else if (r.faultMode === "short_r3") {
        ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(660, 110); ctx.lineTo(660, 360); ctx.stroke();
        ctx.fillStyle = "#fb7185"; ctx.fillText("Dead Short!", 592, 235);
      } else {
        drawResistor(660, 110, 660, 360, "R3 = " + r.R3 + " \u03a9", "#4ade80");
      }

      ctx.fillStyle = "rgba(25, 13, 8, 0.88)";
      ctx.strokeStyle = "#d8b24c"; ctx.lineWidth = 2;
      ctx.fillRect(92, 392, 588, 44); ctx.strokeRect(92, 392, 588, 44);
      ctx.fillStyle = "#f2d16b"; ctx.font = CANVAS_FONT;
      ctx.fillText("Thevenin seen by R3:  V_th = " + r.vTh.toFixed(2) + " V  \u00b7  R_th = " + r.rTh.toFixed(1) + " \u03a9  \u00b7  I_2 = " + (r.i2 * 1000).toFixed(0) + " mA, I_3 = " + (r.i3 * 1000).toFixed(0) + " mA", 108, 419);

      setTelemetry([
        { k: "Node Voltage", v: r.vNode.toFixed(2) + " V", tone: Math.abs(r.vNode - 5.0) <= 0.15 ? "is-ok" : "" },
        { k: "Total Current", v: (r.iTotal * 1000).toFixed(1) + " mA", tone: r.iTotal > 0.25 ? "is-warn" : "" },
        { k: "Equivalent R", v: r.rEq.toFixed(1) + " \u03a9" },
        { k: "Total Power", v: r.pTotal.toFixed(2) + " W", tone: r.pTotal >= 1.0 ? "is-warn" : "is-ok" }
      ]);
      markQuest(0, r.questCleared);
    } else if (state.lab === 1) {
      const r = Core.solveRCFilter(p.rcR, p.rcC, p.rcFreq, p.rcMode);
      const midY = 128, amp = 78;
      ctx.strokeStyle = "rgba(242, 209, 107, 0.28)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(30, midY); ctx.lineTo(w - 30, midY); ctx.stroke();
      ctx.fillStyle = "#f2d16b"; ctx.font = CANVAS_FONT;
      ctx.fillText("Trace A: Reference V_in (Copper)  \u00b7  Trace B: Filtered V_out (Gold, " + r.gainDb.toFixed(1) + " dB, \u03c6 = " + r.phaseDeg.toFixed(1) + "\u00b0)", 34, 28);

      ctx.strokeStyle = "#f5a623"; ctx.lineWidth = 2.4; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI;
        const y = midY - Math.sin(th) * amp;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      const phiRad = (r.phaseDeg * Math.PI) / 180;
      ctx.strokeStyle = "#fff2a8"; ctx.lineWidth = 3.4; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI + phiRad;
        const y = midY - Math.sin(th) * amp * r.gainLin;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      const bTop = 250, bBot = 425, bL = 55, bR = w - 35;
      ctx.strokeStyle = "#d8b24c"; ctx.lineWidth = 1.8;
      ctx.strokeRect(bL, bTop, bR - bL, bBot - bTop);
      ctx.fillStyle = "#faf3e3"; ctx.font = CANVAS_FONT;
      ctx.fillText("Bode Magnitude (dB) \u00b7 10 Hz to 100 kHz (Logarithmic)", bL + 8, bTop - 8);

      const y3db = bTop + ((-3.01 / -40) * (bBot - bTop));
      ctx.strokeStyle = "rgba(251, 113, 133, 0.7)"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(bL, y3db); ctx.lineTo(bR, y3db); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fb7185"; ctx.fillText("\u22123 dB", 12, y3db + 4);

      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.beginPath();
      for (let px = bL; px <= bR; px += 4) {
        const frac = (px - bL) / (bR - bL);
        const fLog = Math.pow(10, 1 + frac * 4);
        const pt = Core.solveRCFilter(p.rcR, p.rcC, fLog, p.rcMode);
        const dbClamped = Math.max(-40, Math.min(0, pt.gainDb));
        const py = bTop + (dbClamped / -40) * (bBot - bTop);
        if (px === bL) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const fFrac = Math.max(0, Math.min(1, (Math.log10(r.freqHz) - 1) / 4));
      const cx = bL + fFrac * (bR - bL);
      const cy = bTop + (Math.max(-40, Math.min(0, r.gainDb)) / -40) * (bBot - bTop);
      ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

      setTelemetry([
        { k: "Cutoff f_c", v: r.fc.toFixed(0) + " Hz", tone: Math.abs(r.fc - 1000) <= 60 ? "is-ok" : "" },
        { k: "Gain", v: r.gainDb.toFixed(2) + " dB" },
        { k: "Phase Shift", v: r.phaseDeg.toFixed(1) + "\u00b0", tone: Math.abs(Math.abs(r.phaseDeg) - 45) <= 3 ? "is-ok" : "" },
        { k: "Time Const \u03c4", v: r.tauMs.toFixed(2) + " ms" }
      ]);
      markQuest(1, r.questCleared);
    } else if (state.lab === 2) {
      const r = Core.solveOpAmp(p.oaRin, p.oaRf, p.oaVin, p.oaVcc, p.oaTopo);
      if (Math.abs(Math.abs(r.gain) - 5.0) <= 0.3 && !r.clipped) state.opAmpCleanSeen = true;
      if (r.clipPct >= 20) state.opAmpClipSeen = true;
      const midY = h / 2 + 12, scaleY = (h * 0.38) / 20;
      const yTop = midY - r.vcc * scaleY, yBot = midY + r.vcc * scaleY;
      ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(35, yTop); ctx.lineTo(w - 35, yTop);
      ctx.moveTo(35, yBot); ctx.lineTo(w - 35, yBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fb7185"; ctx.font = CANVAS_FONT;
      ctx.fillText("+V_cc Rail (+" + r.vcc + " V)", 40, yTop - 6);
      ctx.fillText("\u2212V_cc Rail (\u2212" + r.vcc + " V)", 40, yBot + 16);

      ctx.strokeStyle = "rgba(245, 166, 35, 0.35)"; ctx.lineWidth = 2; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = Math.max(20, Math.min(h - 20, midY - s.voRaw * scaleY));
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = "#f5a623"; ctx.lineWidth = 2.2; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = midY - s.vi * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = r.clipped ? "#fb7185" : "#fff2a8"; ctx.lineWidth = 3.6; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70);
        const py = midY - s.vo * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#faf3e3"; ctx.font = CANVAS_FONT;
      ctx.fillText("Copper: V_in  \u00b7  " + (r.clipped ? "Crimson: Clipped V_out" : "Gold: Clean V_out") + "  \u00b7  Clean 5\u00d7: " + (state.opAmpCleanSeen ? "\u2713" : "\u2026") + "  Clip > 20%: " + (state.opAmpClipSeen ? "\u2713" : "\u2026"), 36, 26);

      setTelemetry([
        { k: "Closed Gain", v: r.gain.toFixed(2) + "\u00d7" },
        { k: "Actual Peak", v: r.actualPeak.toFixed(2) + " V", tone: r.clipped ? "is-warn" : "is-ok" },
        { k: "Clipped Cycle", v: r.clipPct.toFixed(1) + "%", tone: r.clipped ? "is-warn" : "is-ok" },
        { k: "Topology", v: r.topology === "inverting" ? "Inverting" : "Non-Inv" }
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

      ctx.strokeStyle = r.buckled ? "#fb7185" : "#4ade80"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(spanL, yDeck); ctx.lineTo(spanR, yDeck); ctx.stroke();

      ctx.strokeStyle = r.buckled ? "#fb7185" : "#f2d16b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(nodesT[0], yTop); ctx.lineTo(nodesT[2], yTop); ctx.stroke();

      ctx.strokeStyle = r.fos < 1.5 ? "#fb7185" : "#d4a84f"; ctx.lineWidth = 4.5;
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.moveTo(nodesB[b], yDeck); ctx.lineTo(nodesT[b], yTop); ctx.lineTo(nodesB[b + 1], yDeck);
        ctx.stroke();
      }
      nodesB.forEach(function (nx) { ctx.fillStyle = "#fff2b8"; ctx.beginPath(); ctx.arc(nx, yDeck, 7, 0, Math.PI * 2); ctx.fill(); });
      nodesT.forEach(function (nx) { ctx.fillStyle = "#fff2b8"; ctx.beginPath(); ctx.arc(nx, yTop, 7, 0, Math.PI * 2); ctx.fill(); });

      const lx = spanL + r.posFrac * spanW;
      const arrowTop = Math.min(yDeck - 85, yTop - 22);
      ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lx, arrowTop); ctx.lineTo(lx, yDeck - 8); ctx.stroke();
      ctx.fillStyle = "#fb7185"; ctx.beginPath();
      ctx.moveTo(lx, yDeck - 4); ctx.lineTo(lx - 10, yDeck - 22); ctx.lineTo(lx + 10, yDeck - 22); ctx.closePath(); ctx.fill();
      ctx.font = CANVAS_FONT_LG;
      ctx.fillText("Load F = " + r.F.toFixed(0) + " kN", lx - 56, arrowTop - 10);

      ctx.fillStyle = "#4ade80"; ctx.font = CANVAS_FONT;
      ctx.fillText("R_A = " + r.rLeft.toFixed(1) + " kN \u2191", spanL - 25, yDeck + 38);
      ctx.fillText("R_B = " + r.rRight.toFixed(1) + " kN \u2191", spanR - 95, yDeck + 38);
      ctx.fillStyle = r.buckled ? "#fb7185" : "#f2d16b"; ctx.font = CANVAS_FONT_LG;
      ctx.fillText(r.buckled ? "Structural Buckle! FoS < 1.0" : (r.mat.name + " \u00b7 Safety Factor FoS = " + r.fos.toFixed(2) + "\u00d7"), 36, 36);

      setTelemetry([
        { k: "Safety Factor", v: r.fos.toFixed(2) + "\u00d7", tone: r.fos >= 2.0 ? "is-ok" : "is-warn" },
        { k: "Diagonal Comp.", v: r.diagCompKN.toFixed(1) + " kN" },
        { k: "Chord Tension", v: r.chordTensKN.toFixed(1) + " kN" },
        { k: "Max Stress", v: r.stressMPa.toFixed(0) + " MPa", tone: r.buckled ? "is-warn" : "" }
      ]);
      markQuest(3, r.questCleared);
    } else if (state.lab === 4) {
      const r = Core.solvePID(p.pidKp, p.pidKi, p.pidKd, p.pidWind);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (t) { return padL + (t / 6.0) * (padR - padL); };
      const mapY = function (v) { return padB - (Math.max(-0.1, Math.min(1.8, v)) + 0.1) / 1.9 * (padB - padT); };

      const ySet = mapY(1.0);
      ctx.fillStyle = "rgba(74, 222, 128, 0.14)";
      ctx.fillRect(padL, mapY(1.03), padR - padL, mapY(0.97) - mapY(1.03));
      ctx.strokeStyle = "#4ade80"; ctx.setLineDash([7, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(padL, ySet); ctx.lineTo(padR, ySet); ctx.stroke();
      ctx.setLineDash([]);

      const wx = mapX(2.2);
      ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(wx, padT); ctx.lineTo(wx, padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fb7185"; ctx.font = CANVAS_FONT;
      ctx.fillText("Wind Gust (" + r.wind.toFixed(1) + " N)", wx + 6, padT + 16);

      ctx.strokeStyle = r.unstable ? "#fb7185" : "#fff2a8"; ctx.lineWidth = 3.5; ctx.beginPath();
      r.series.forEach(function (pt, idx) {
        const px = mapX(pt.t), py = mapY(pt.x);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#f2d16b"; ctx.font = CANVAS_FONT;
      ctx.fillText("Quadcopter Altitude Step Response (Target = 1.00 m, 0 to 6.0 s)", padL, 28);

      setTelemetry([
        { k: "Overshoot", v: r.overshootPct.toFixed(1) + "%", tone: r.overshootPct < 10 ? "is-ok" : "is-warn" },
        { k: "Steady Error", v: r.ssError.toFixed(3) + " m", tone: r.ssError < 0.025 ? "is-ok" : "is-warn" },
        { k: "Rise Time", v: r.riseTime.toFixed(2) + " s" },
        { k: "Settling Time", v: r.settleTime.toFixed(2) + " s" }
      ]);
      markQuest(4, r.questCleared);
    } else {
      const r = Core.solveBatteryThermal(p.batC, p.batAmb, p.batR, p.batCool);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (tMin) { return padL + (tMin / 12.0) * (padR - padL); };
      const mapY = function (temp) { return padB - (Math.max(0, Math.min(200, temp)) / 200) * (padB - padT); };

      ctx.fillStyle = "rgba(251, 113, 133, 0.16)";
      ctx.fillRect(padL, padT, padR - padL, mapY(130) - padT);
      ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(padL, mapY(130)); ctx.lineTo(padR, mapY(130)); ctx.stroke();
      ctx.strokeStyle = "#4ade80";
      ctx.beginPath(); ctx.moveTo(padL, mapY(55)); ctx.lineTo(padR, mapY(55)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fb7185"; ctx.font = CANVAS_FONT;
      ctx.fillText("Thermal Runaway Knee (130 \u00b0C)", padL + 8, mapY(130) - 6);
      ctx.fillStyle = "#4ade80";
      ctx.fillText("Safe Target (< 55 \u00b0C)", padL + 8, mapY(55) - 6);

      ctx.strokeStyle = r.runaway ? "#fb7185" : (r.maxTemp < 55 ? "#4ade80" : "#f2d16b");
      ctx.lineWidth = 3.8; ctx.beginPath();
      r.curve.forEach(function (pt, idx) {
        const px = mapX(pt.tMin), py = mapY(pt.temp);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = "#f2d16b"; ctx.font = CANVAS_FONT;
      ctx.fillText("21700 Li-Ion Cell Temperature (0 to 12 min) \u00b7 I = " + r.currentA.toFixed(1) + " A \u00b7 V_term = " + r.vTerm.toFixed(2) + " V", padL, 28);

      setTelemetry([
        { k: "Peak Temp", v: r.maxTemp.toFixed(1) + " \u00b0C", tone: r.maxTemp < 55 ? "is-ok" : "is-warn" },
        { k: "Voltage Sag", v: r.vTerm.toFixed(2) + " / 3.85 V" },
        { k: "Joule Heat", v: r.pHeatW.toFixed(1) + " W", tone: r.pHeatW > 12 ? "is-warn" : "" },
        { k: "Status", v: r.runaway ? "Runaway!" : "Stable", tone: r.runaway ? "is-warn" : "is-ok" }
      ]);
      markQuest(5, r.questCleared);
    }
  }

  function selectLab(idx, shouldScroll) {
    state.lab = idx;
    renderLabTabs();
    buildControlsForLab();
    renderActiveLab();
    if (shouldScroll) {
      document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderLabTabs() {
    clearNode(labRail);
    LABS.forEach(function (l, idx) {
      const btn = el("button", "lab-tab" + (idx === state.lab ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === state.lab ? "true" : "false");
      btn.setAttribute("data-lab", String(idx));
      btn.appendChild(el("strong", "", l.code));
      btn.appendChild(el("span", "", l.short));
      btn.addEventListener("click", function () { selectLab(idx, false); });
      labRail.appendChild(btn);
    });
  }

  /* Wire Direction C Cinematic Workshop object hotspots directly to the Collector's Cabinet */
  document.querySelectorAll("[data-workshop-lab]").forEach(function (pin) {
    pin.addEventListener("click", function () {
      const idx = parseInt(pin.getAttribute("data-workshop-lab"), 10);
      if (!isNaN(idx)) selectLab(idx, true);
    });
  });

  const switchList = document.getElementById("switchList");
  const switchDetail = document.getElementById("switchDetail");
  function renderSwitchboard() {
    clearNode(switchList);
    SWITCHBOARD.forEach(function (item, idx) {
      const b = el("button", "switch-btn" + (idx === state.switchIdx ? " is-active" : ""));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", idx === state.switchIdx ? "true" : "false");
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
    switchDetail.appendChild(el("p", "journal-kicker", cur.tag));
    switchDetail.appendChild(el("h3", "", cur.device));
    switchDetail.appendChild(el("p", "", cur.body));
    switchDetail.appendChild(el("div", "switch-formula", cur.formula));
    const loadBtn = el("button", "btn-copper", "Load \"" + cur.device + "\" into Cabinet \u2191");
    loadBtn.type = "button";
    loadBtn.addEventListener("click", function () {
      Object.assign(state.params, cur.preset);
      selectLab(cur.lab, true);
    });
    switchDetail.appendChild(loadBtn);
  }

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
    teacherKeyBox.appendChild(el("strong", "", "Teacher Answer Key \u2014 Seed " + state.battleSeed));
    const ol = document.createElement("ol");
    state.battleQs.forEach(function (q) {
      const li = el("li", "", q.topic + ": " + q.choices[q.answerIdx] + " \u2014 " + q.explain);
      ol.appendChild(li);
    });
    teacherKeyBox.appendChild(ol);
  }

  function renderBattle() {
    battleSeedStat.textContent = String(state.battleSeed);
    battleQStat.textContent = Math.min(state.battlePos + 1, state.battleQs.length) + " / " + state.battleQs.length;
    battleScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
    battleStreakStat.textContent = state.battleStreak + "\u00d7";
    clearNode(battleQuestionBox);

    if (state.battlePos >= state.battleQs.length) {
      battleQuestionBox.appendChild(el("h3", "", "Round Complete \u2014 Score " + state.battleScore + " / " + state.battleQs.length));
      const again = el("button", "btn-copper", "Replay This Seed");
      again.type = "button";
      again.addEventListener("click", function () { loadBattle(state.battleSeed); });
      battleQuestionBox.appendChild(again);
      return;
    }

    const q = state.battleQs[state.battlePos];
    battleQuestionBox.appendChild(el("p", "journal-kicker", "Question " + (state.battlePos + 1) + " \u00b7 " + q.topic));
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
          fb.textContent = "Correct \u2014 " + q.explain;
        } else {
          b.classList.add("is-wrong");
          state.battleStreak = 0;
          fb.textContent = "Explanation \u2014 " + q.explain;
        }
        battleScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
        battleStreakStat.textContent = state.battleStreak + "\u00d7";
        fb.hidden = false;
        const nextBtn = el("button", "btn-copper", state.battlePos + 1 < state.battleQs.length ? "Next Question \u2192" : "Finish Round \u2192");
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
    this.textContent = "Copied ?battle=" + state.battleSeed + " \u2713";
    const btn = this;
    setTimeout(function () { btn.textContent = "Copy Link"; }, 1800);
  });

  const urlSeed = new URLSearchParams(window.location.search).get("battle");
  renderLabTabs();
  buildControlsForLab();
  renderActiveLab();
  renderSwitchboard();
  loadBattle(urlSeed || 777888);
})();
