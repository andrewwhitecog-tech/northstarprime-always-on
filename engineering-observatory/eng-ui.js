/* Engineering Atelier UI — Carved Porcelain Rotary Dials, Brass Porthole Warm-Phosphor Canvas,
 * Cloisonne Enamel Switches & Walnut Bookplate Prose Telemetry.
 * Strict safe DOM construction (no unsafe HTML injection, no audio oscillators, no <input type="range">).
 */
(function () {
  "use strict";
  const Core = window.NspEngCore;
  if (!Core) return;

  const STORAGE_KEY = "nsp_wing7_atelier_seals_v2";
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
      batC: 2.0, batAmb: 25, batR: 28, batCool: 0.35
    },
    switchIdx: 0,
    battleSeed: 777888,
    battleQs: [],
    battlePos: 0,
    battleScore: 0,
    battleAnswered: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") state.cleared = saved;
  } catch (_) {}
  function saveCleared() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cleared)); } catch (_) {} }

  function el(tag, cls, txt) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = String(txt);
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  // Safe DOM math helpers (zero unsafe string parsing)
  function mVar(sym, sub, sup) {
    const span = document.createElement("span");
    const v = document.createElement("var");
    v.textContent = sym;
    span.appendChild(v);
    if (sub) { const s = document.createElement("sub"); s.textContent = sub; span.appendChild(s); }
    if (sup) { const p = document.createElement("sup"); p.textContent = sup; span.appendChild(p); }
    return span;
  }
  function mTxt(t) { return document.createTextNode(t); }
  function mFrac(numNodes, denNodes) {
    const f = el("span", "math-frac");
    const n = el("span", "num");
    const d = el("span", "den");
    numNodes.forEach(function (c) { n.appendChild(c); });
    denNodes.forEach(function (c) { d.appendChild(c); });
    f.appendChild(n); f.appendChild(d);
    return f;
  }
  function appendNodes(parent, nodes) {
    clear(parent);
    nodes.forEach(function (c) { parent.appendChild(c); });
  }
  function buildLabRelation(i) {
    if (i === 0) {
      return [
        mVar("V"), mTxt(" = "), mVar("I"), mTxt(" · "), mVar("R"), mTxt("   ·   "),
        mVar("R", "eq"), mTxt(" = "), mVar("R", "1"), mTxt(" + ("), mVar("R", "2"), mTxt(" ‖ "), mVar("R", "3"), mTxt(")   ·   "),
        mVar("P"), mTxt(" = "), mVar("I", "", "2"), mVar("R")
      ];
    }
    if (i === 1) {
      return [
        mVar("f", "c"), mTxt(" = "), mFrac([mTxt("1")], [mTxt("2π"), mVar("R"), mVar("C")]),
        mTxt("   ·   |"), mVar("H"), mTxt("| = "), mFrac([mTxt("1")], [mTxt("√(1 + ("), mVar("f"), mTxt("/"), mVar("f", "c"), mTxt(")"), el("sup", "", "2"), mTxt(")")]),
        mTxt("   ·   φ = −arctan("), mVar("f"), mTxt("/"), mVar("f", "c"), mTxt(")")
      ];
    }
    if (i === 2) {
      return [
        mTxt("Inverting "), mVar("A", "v"), mTxt(" = −"), mFrac([mVar("R", "f")], [mVar("R", "in")]),
        mTxt("   ·   Non-Inverting "), mVar("A", "v"), mTxt(" = 1 + "), mFrac([mVar("R", "f")], [mVar("R", "in")])
      ];
    }
    if (i === 3) {
      return [
        mTxt("Σ"), mVar("F", "x"), mTxt(" = 0  ·  Σ"), mVar("F", "y"), mTxt(" = 0  ·  "),
        mTxt("All 11 Members  ·  FoS = "), mFrac([mTxt("σ"), el("sub", "", "yield")], [mTxt("σ"), el("sub", "", "max")])
      ];
    }
    if (i === 4) {
      return [
        mVar("u"), mTxt("(t) = "), mVar("K", "p"), mVar("e"), mTxt("(t) + "),
        mVar("K", "i"), mTxt(" ∫"), mVar("e"), mTxt(" dτ + "),
        mVar("K", "d"), mTxt(" "), mFrac([mTxt("d"), mVar("e")], [mTxt("dt")])
      ];
    }
    return [
      mVar("V", "term"), mTxt(" = "), mVar("V", "ocv"), mTxt(" − "), mVar("I"), mVar("R", "int"),
      mTxt("   ·   "), mVar("P", "heat"), mTxt(" = "), mVar("I", "", "2"), mVar("R", "int")
    ];
  }
  function buildSwitchFormula(idx) {
    if (idx === 0) {
      return [
        mVar("V", "node"), mTxt(" = "), mVar("V", "s"), mTxt(" · "),
        mFrac([mVar("R", "2"), mTxt(" ‖ "), mVar("R", "3")], [mVar("R", "1"), mTxt(" + "), mVar("R", "2"), mTxt(" ‖ "), mVar("R", "3")])
      ];
    }
    if (idx === 1) {
      return [mVar("f", "c"), mTxt(" = "), mFrac([mTxt("1")], [mTxt("2π"), mVar("R"), mVar("C")]), mTxt("   ·   Half power at −3.01 dB")];
    }
    if (idx === 2) {
      return [mVar("V", "out"), mTxt(" = clamp(−"), mFrac([mVar("R", "f")], [mVar("R", "in")]), mVar("V", "in"), mTxt(", −"), mVar("V", "cc"), mTxt(", +"), mVar("V", "cc"), mTxt(")")];
    }
    if (idx === 3) {
      return [mVar("F", "diag"), mTxt(" = "), mFrac([mVar("R", "support")], [mTxt("sin θ")]), mTxt("   ·   Target FoS ≥ 2.0×")];
    }
    if (idx === 4) {
      return [mVar("u"), mTxt("(t) = "), mVar("K", "p"), mVar("e"), mTxt(" + "), mVar("K", "i"), mTxt(" ∫"), mVar("e"), mTxt(" dt + "), mVar("K", "d"), mTxt(" "), mFrac([mTxt("d"), mVar("e")], [mTxt("dt")])];
    }
    return [mVar("C", "th"), mTxt(" "), mFrac([mTxt("dT")], [mTxt("dt")]), mTxt(" = "), mVar("I", "", "2"), mVar("R", "int"), mTxt(" + "), mVar("Q", "exo"), mTxt(" − hA(T − "), mVar("T", "amb"), mTxt(")")];
  }

  const LABS = [
    {
      num: "Plate I", short: "Kirchhoff & Thevenin",
      title: "Kirchhoff Dividers & Thevenin Resistance",
      relation: "V = I · R   ·   R_eq = R₁ + (R₂ ‖ R₃)   ·   P = I² · R",
      quest: "Dial a USB-safe 5.0 V (± 0.15 V) node voltage in Normal mode while keeping total circuit heat below 1.0 W.",
      intuition: "Current leaves the cell through R₁ and splits inversely across R₂ and R₃. Flip a Short Fault to watch current surge and heat up the copper trace."
    },
    {
      num: "Plate II", short: "RC Bode Scope",
      title: "Harmonic RC Filter & Bode Oscilloscope",
      relation: "f_c = 1 / (2π R C)   ·   |H| = 1 / √(1 + (f/f_c)²)   ·   φ = −arctan(f/f_c)",
      quest: "In Low-Pass mode, set R and C so the −3 dB cutoff lands at 1,000 Hz (± 60 Hz) and phase lag reads −45° (± 3°).",
      intuition: "A capacitor resists sudden voltage swings, guiding slow bass cleanly forward while shunting treble noise to ground. At f = f_c, output power drops precisely in half."
    },
    {
      num: "Plate III", short: "Op-Amp Clipping",
      title: "Operational Amplifier Gain & Rail Clipping",
      relation: "Inverting A = −R_f / R_in   ·   Non-Inverting A = 1 + R_f / R_in",
      quest: "First verify clean 5× gain (4.7–5.3×) with zero clipping, then drive the wave past ±V_cc rails for > 20% guitar overdrive clipping.",
      intuition: "Negative feedback holds the op-amp inputs equal so two precision resistors set exact amplification. Push peaks past battery rails and the sine crest flattens into warm overdrive."
    },
    {
      num: "Plate IV", short: "Bridge Truss",
      title: "Warren Truss Statics & Safety Factor",
      relation: "ΣF_y = 0   ·   F_diag = R / sin(θ)   ·   FoS = σ_yield / σ_max",
      quest: "Carry a 180+ kN heavy truck across the span while keeping every truss member's axial safety factor at 2.0× or higher.",
      intuition: "Joint-by-joint equilibrium checks all 11 members — top chords, middle deck chords, and diagonals — because mid-span bending often makes central chords carry far more force than end struts."
    },
    {
      num: "Plate V", short: "PID Feedback",
      title: "PID Feedback Loop & Crosswind Damping",
      relation: "u(t) = K_p · e(t) + K_i ∫ e dτ + K_d (de/dt)",
      quest: "Under an active wind gust (≥ 1.5 N), hold steady-state offset under 0.025 m while keeping peak overshoot below 10%.",
      intuition: "Proportional drives toward target, Derivative brakes like a brass escapement shock absorber, and Integral quietly removes persistent wind drift."
    },
    {
      num: "Plate VI", short: "Battery Thermal",
      title: "Lithium-Ion Sag & Thermal Runaway ODE",
      relation: "V_term = V_ocv − I · R_int   ·   P_heat = I² · R_int",
      quest: "Sustain at least 3.0 C discharge power while keeping peak cell temperature safely below 55 °C.",
      intuition: "Internal waste heat rises with current squared (I²R). Without active cooling, high C-rates and aged resistance push a cell past its 130 °C self-heating threshold."
    }
  ];

  const SWITCHBOARD = [
    {
      device: "USB-C Chargers & Power Rails", tag: "Plate I · Kirchhoff & Thevenin", lab: 0,
      preset: { vs: 12, r1: 140, r2: 200, r3: 200, fault: "normal" },
      formula: "V_node = V_s · (R₂ ‖ R₃) / (R₁ + R₂ ‖ R₃)",
      body: "Modern USB-C bricks step wall current down to exact 5 V, 9 V, or 20 V rails while watching branch amperage. A dead short collapses parallel resistance toward zero, spiking current until a fuse trips."
    },
    {
      device: "Loudspeaker Audio Crossovers", tag: "Plate II · RC Bode Filters", lab: 1,
      preset: { rcR: 1590, rcC: 0.10, rcFreq: 1000, rcMode: "lowpass" },
      formula: "f_c = 1 / (2π R C)   ·   Half power at −3.01 dB",
      body: "Hi-fi cabinets split music into deep bass for the woofer and crisp treble for the tweeter using exact cutoff frequencies so each cone moves only within its clean acoustic range."
    },
    {
      device: "Guitar Overdrive & Studio Preamps", tag: "Plate III · Op-Amp Clipping", lab: 2,
      preset: { oaRin: 2, oaRf: 12, oaVin: 2.6, oaVcc: 9, oaTopo: "inverting" },
      formula: "V_out = clamp(−(R_f / R_in) · V_in, −V_cc, +V_cc)",
      body: "A vocal mic preamp keeps peaks well inside ±15 V rails for pure clarity. A classic rock pedal deliberately drives gain past a 9 V battery rail to flatten crests into crunchy harmonic sustain."
    },
    {
      device: "Steel Highway & Rail Bridges", tag: "Plate IV · Truss Statics", lab: 3,
      preset: { trLoad: 180, trPos: 0.5, trAngle: 58, trMat: "titanium" },
      formula: "ΣF_x = 0 · ΣF_y = 0 · Target FoS ≥ 2.0× across all 11 members",
      body: "Civil engineers solve every chord and diagonal joint by joint under passing freight loads, sizing beams with generous safety margins against axial yielding."
    },
    {
      device: "Quadcopters & Highway Cruise Control", tag: "Plate V · PID Feedback", lab: 4,
      preset: { pidKp: 32, pidKi: 5.0, pidKd: 15.0, pidWind: 2.5 },
      formula: "u(t) = K_p e + K_i ∫ e dt + K_d (de/dt)",
      body: "When a sudden gust hits a delivery drone or a highway climbs a steep grade, an embedded PID controller computes fresh corrections hundreds of times a second to hold steady without wobbling."
    },
    {
      device: "EV Battery Packs & Fast Charging", tag: "Plate VI · Thermal ODE", lab: 5,
      preset: { batC: 3.5, batAmb: 25, batR: 16, batCool: 0.85 },
      formula: "C_th (dT/dt) = I² R_int + Q_exo − hA (T − T_amb)",
      body: "Fast-charging sends hundreds of amps through milliohms of internal cell resistance. Liquid cold plates must pull away quadratic I²R heat before cells approach thermal runaway."
    }
  ];

  const labRail = document.getElementById("labRail");
  const canvas = document.getElementById("engCanvas");
  const ctx = canvas.getContext("2d");
  const dialBank = document.getElementById("dialBank");
  const plateTitle = document.getElementById("plateTitle");
  const plateRelation = document.getElementById("plateRelation");
  const liveProse = document.getElementById("liveProse");
  const presetBar = document.getElementById("presetBar");
  const intuitionProse = document.getElementById("intuitionProse");
  const collectorNote = document.getElementById("collectorNote");
  const noteHeading = document.getElementById("noteHeading");
  const noteBody = document.getElementById("noteBody");
  const sealCount = document.getElementById("sealCount");
  const sealCaption = document.getElementById("sealCaption");
  const sealDots = document.getElementById("sealDots");

  function updateSeals(idx, ok) {
    if (ok && !state.cleared[idx]) {
      state.cleared[idx] = true;
      saveCleared();
      renderTabs();
    }
    const cnt = Object.keys(state.cleared).filter(function (k) { return state.cleared[k]; }).length;
    if (sealDots) {
      clear(sealDots);
      LABS.forEach(function (_, k) {
        sealDots.appendChild(el("span", "seal-dot" + (state.cleared[k] ? " is-stamped" : "")));
      });
    }
    sealCount.textContent = cnt + " of 6";
    sealCaption.textContent = cnt === 6
      ? "instruments calibrated — Master of the Engineering Workshop"
      : "instruments calibrated on this bench";
    const done = !!state.cleared[idx];
    collectorNote.className = "collector-note" + (done ? " is-sealed" : "");
    noteHeading.textContent = done ? (LABS[idx].num + " · Calibrated ✦") : (LABS[idx].num + " · Workshop Exercise");
    noteBody.textContent = LABS[idx].quest;
  }

  // Tactile Carved Porcelain Rotary Dial (pointer-drag + wheel + keyboard + brass detents, ZERO <input type="range">!)
  function addPorcelainDial(container, label, min, max, step, getVal, fmt, setVal) {
    const unit = el("div", "porcelain-dial-unit");
    unit.appendChild(el("div", "dial-title", label));
    const reading = el("div", "dial-reading", fmt(getVal()));
    const shell = el("div", "knob-shell");
    shell.setAttribute("role", "slider");
    shell.setAttribute("tabindex", "0");
    shell.setAttribute("aria-label", label);
    shell.setAttribute("aria-valuemin", String(min));
    shell.setAttribute("aria-valuemax", String(max));

    const porc = el("div", "knob-porcelain");
    const ptr = el("div", "knob-pointer");
    porc.appendChild(ptr);
    shell.appendChild(porc);

    function syncVisual() {
      const v = getVal();
      const frac = Math.max(0, Math.min(1, (v - min) / (max - min)));
      const deg = -135 + frac * 270;
      ptr.style.transform = "rotate(" + deg.toFixed(1) + "deg)";
      reading.textContent = fmt(v);
      shell.setAttribute("aria-valuenow", String(v));
    }

    function applyVal(raw) {
      const snapped = Math.round((Math.max(min, Math.min(max, raw)) - min) / step) * step + min;
      const clean = Number(snapped.toFixed(4));
      setVal(clean);
      syncVisual();
      renderActiveLab();
    }

    let dragStartY = 0, dragStartVal = 0, dragging = false;
    shell.addEventListener("pointerdown", function (ev) {
      dragging = true;
      dragStartY = ev.clientY;
      dragStartVal = getVal();
      if (shell.setPointerCapture) shell.setPointerCapture(ev.pointerId);
    });
    shell.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      const dy = dragStartY - ev.clientY;
      applyVal(dragStartVal + (dy / 130) * (max - min));
    });
    shell.addEventListener("pointerup", function () { dragging = false; });
    shell.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      applyVal(getVal() + (ev.deltaY < 0 ? step : -step));
    }, { passive: false });
    shell.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowUp" || ev.key === "ArrowRight") { ev.preventDefault(); applyVal(getVal() + step); }
      else if (ev.key === "ArrowDown" || ev.key === "ArrowLeft") { ev.preventDefault(); applyVal(getVal() - step); }
    });

    const steppers = el("div", "dial-steppers");
    const minus = el("button", "brass-tick-btn", "−");
    minus.type = "button"; minus.title = "Decrease " + label;
    minus.addEventListener("click", function () { applyVal(getVal() - step); });
    const plus = el("button", "brass-tick-btn", "+");
    plus.type = "button"; plus.title = "Increase " + label;
    plus.addEventListener("click", function () { applyVal(getVal() + step); });
    steppers.appendChild(minus);
    steppers.appendChild(plus);

    unit.appendChild(shell);
    unit.appendChild(reading);
    unit.appendChild(steppers);
    container.appendChild(unit);
    syncVisual();
  }

  function setModes(items, activeKey, onPick) {
    clear(presetBar);
    items.forEach(function (it) {
      const b = el("button", "mode-btn" + (it.k === activeKey ? " is-active" : ""), it.label);
      b.type = "button";
      b.addEventListener("click", function () {
        onPick(it.k);
        buildControls();
        renderActiveLab();
      });
      presetBar.appendChild(b);
    });
  }

  function setLiveProse(parts) {
    clear(liveProse);
    parts.forEach(function (pt) {
      if (typeof pt === "string") liveProse.appendChild(document.createTextNode(pt));
      else if (pt.strong) liveProse.appendChild(el("strong", "", pt.strong));
      else if (pt.alert) liveProse.appendChild(el("em", "is-alert", pt.alert));
      else if (pt.safe) liveProse.appendChild(el("em", "is-safe", pt.safe));
    });
  }

  function buildControls() {
    const p = state.params, i = state.lab;
    plateTitle.textContent = LABS[i].title;
    appendNodes(plateRelation, buildLabRelation(i));
    intuitionProse.textContent = LABS[i].intuition;
    clear(dialBank); clear(presetBar);

    if (i === 0) {
      addPorcelainDial(dialBank, "Supply Voltage", 3, 24, 0.5, function () { return p.vs; }, function (v) { return v.toFixed(1) + " V"; }, function (v) { p.vs = v; });
      addPorcelainDial(dialBank, "Series R₁", 20, 400, 5, function () { return p.r1; }, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r1 = v; });
      addPorcelainDial(dialBank, "Parallel R₂", 20, 400, 5, function () { return p.r2; }, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r2 = v; });
      addPorcelainDial(dialBank, "Load R₃", 20, 400, 5, function () { return p.r3; }, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.r3 = v; });
      setModes([
        { k: "normal", label: "Normal Circuit" },
        { k: "open_r3", label: "Open Fault (R₃)" },
        { k: "short_r3", label: "Short Fault (R₃)" }
      ], p.fault, function (k) { p.fault = k; });
    } else if (i === 1) {
      addPorcelainDial(dialBank, "Resistance R", 200, 10000, 20, function () { return p.rcR; }, function (v) { return v.toFixed(0) + " Ω"; }, function (v) { p.rcR = v; });
      addPorcelainDial(dialBank, "Capacitance C", 0.02, 2.0, 0.02, function () { return p.rcC; }, function (v) { return v.toFixed(2) + " µF"; }, function (v) { p.rcC = v; });
      addPorcelainDial(dialBank, "Frequency f", 50, 10000, 25, function () { return p.rcFreq; }, function (v) { return v.toFixed(0) + " Hz"; }, function (v) { p.rcFreq = v; });
      setModes([
        { k: "lowpass", label: "Low-Pass (Woofer)" },
        { k: "highpass", label: "High-Pass (Tweeter)" }
      ], p.rcMode, function (k) { p.rcMode = k; });
    } else if (i === 2) {
      addPorcelainDial(dialBank, "Input Resistance", 1, 10, 0.5, function () { return p.oaRin; }, function (v) { return v.toFixed(1) + " kΩ"; }, function (v) { p.oaRin = v; });
      addPorcelainDial(dialBank, "Feedback Resistance", 1, 25, 0.5, function () { return p.oaRf; }, function (v) { return v.toFixed(1) + " kΩ"; }, function (v) { p.oaRf = v; });
      addPorcelainDial(dialBank, "Input Peak", 0.2, 5.0, 0.1, function () { return p.oaVin; }, function (v) { return v.toFixed(1) + " V"; }, function (v) { p.oaVin = v; });
      addPorcelainDial(dialBank, "Supply Rails", 5, 18, 1, function () { return p.oaVcc; }, function (v) { return "±" + v.toFixed(0) + " V"; }, function (v) { p.oaVcc = v; });
      setModes([
        { k: "inverting", label: "Inverting Topology" },
        { k: "noninverting", label: "Non-Inverting Topology" }
      ], p.oaTopo, function (k) { p.oaTopo = k; });
    } else if (i === 3) {
      addPorcelainDial(dialBank, "Deck Load F", 20, 260, 5, function () { return p.trLoad; }, function (v) { return v.toFixed(0) + " kN"; }, function (v) { p.trLoad = v; });
      addPorcelainDial(dialBank, "Span Position", 0.2, 0.8, 0.02, function () { return p.trPos; }, function (v) { return Math.round(v * 100) + "%"; }, function (v) { p.trPos = v; });
      addPorcelainDial(dialBank, "Strut Angle θ", 20, 65, 1, function () { return p.trAngle; }, function (v) { return v.toFixed(0) + "°"; }, function (v) { p.trAngle = v; });
      setModes([
        { k: "steel", label: "A36 Steel" },
        { k: "aluminum", label: "6061 Aluminum" },
        { k: "titanium", label: "Ti-6Al-4V Titanium" }
      ], p.trMat, function (k) { p.trMat = k; });
    } else if (i === 4) {
      addPorcelainDial(dialBank, "Proportional Gain", 1, 35, 1, function () { return p.pidKp; }, function (v) { return v.toFixed(1); }, function (v) { p.pidKp = v; });
      addPorcelainDial(dialBank, "Integral Gain", 0, 20, 0.5, function () { return p.pidKi; }, function (v) { return v.toFixed(1); }, function (v) { p.pidKi = v; });
      addPorcelainDial(dialBank, "Derivative Gain", 0, 16, 0.5, function () { return p.pidKd; }, function (v) { return v.toFixed(1); }, function (v) { p.pidKd = v; });
      addPorcelainDial(dialBank, "Wind Gust", 0, 5, 0.25, function () { return p.pidWind; }, function (v) { return v.toFixed(2) + " N"; }, function (v) { p.pidWind = v; });
      setModes([
        { k: "p_only", label: "P-Only Drift" },
        { k: "ringing", label: "Underdamped Ring" },
        { k: "tuned", label: "Critically Tuned" }
      ], "", function (k) {
        if (k === "p_only") { p.pidKp = 10; p.pidKi = 0; p.pidKd = 1.5; p.pidWind = 2.5; }
        else if (k === "ringing") { p.pidKp = 30; p.pidKi = 14; p.pidKd = 0.5; p.pidWind = 2.0; }
        else { p.pidKp = 32; p.pidKi = 5.0; p.pidKd = 15.0; p.pidWind = 2.5; }
      });
    } else {
      addPorcelainDial(dialBank, "Discharge C-Rate", 0.5, 8.0, 0.25, function () { return p.batC; }, function (v) { return v.toFixed(2) + " C"; }, function (v) { p.batC = v; });
      addPorcelainDial(dialBank, "Ambient Temp", -5, 50, 1, function () { return p.batAmb; }, function (v) { return v.toFixed(0) + " °C"; }, function (v) { p.batAmb = v; });
      addPorcelainDial(dialBank, "Internal Resistance", 10, 90, 2, function () { return p.batR; }, function (v) { return v.toFixed(0) + " mΩ"; }, function (v) { p.batR = v; });
      addPorcelainDial(dialBank, "Cooling hA", 0.08, 1.2, 0.04, function () { return p.batCool; }, function (v) { return v.toFixed(2) + " W/K"; }, function (v) { p.batCool = v; });
      setModes([
        { k: "safe", label: "Active EV Cooling" },
        { k: "aged", label: "Aged Runaway Stress" }
      ], "", function (k) {
        if (k === "safe") { p.batC = 3.5; p.batAmb = 25; p.batR = 16; p.batCool = 0.85; }
        else { p.batC = 6.5; p.batAmb = 42; p.batR = 72; p.batCool = 0.12; }
      });
    }
  }

  // Carry the painted Atelier workshop artwork into the brass porthole glass (zero thin-line dark grid)
  const benchBackdrop = new Image();
  benchBackdrop.src = "/engineering-observatory/assets/engineering_workbench_hero.webp";
  benchBackdrop.addEventListener("load", function () { renderActiveLab(); });

  function drawAmberGlass(w, h) {
    ctx.fillStyle = "#1b110b";
    ctx.fillRect(0, 0, w, h);
    if (benchBackdrop.complete && benchBackdrop.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.drawImage(benchBackdrop, 0, 0, w, h);
      ctx.restore();
    }
    const g = ctx.createRadialGradient(w * 0.48, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.72);
    g.addColorStop(0, "rgba(44, 28, 17, 0.54)");
    g.addColorStop(1, "rgba(18, 10, 6, 0.88)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(230, 192, 104, 0.34)";
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]].forEach(function (pt) {
      ctx.fillStyle = "#d8ad52";
      ctx.beginPath(); ctx.arc(pt[0], pt[1], 3.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawCopperResistor(x1, y1, x2, y2, label, color, bigFont) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len, px = -uy, py = ux;
    ctx.strokeStyle = color; ctx.lineWidth = bigFont ? 5 : 4; ctx.beginPath();
    ctx.moveTo(x1, y1);
    const lead = len * 0.22, body = len - 2 * lead;
    ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
    for (let k = 1; k <= 6; k++) {
      const f = lead + (k - 0.5) * (body / 6), s = k % 2 === 0 ? 13 : -13;
      ctx.lineTo(x1 + ux * f + px * s, y1 + uy * f + py * s);
    }
    ctx.lineTo(x2 - ux * lead, y2 - uy * lead); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = "#f8f1e2"; ctx.font = bigFont ? "bold 22px Georgia, serif" : "italic bold 16px Georgia, serif";
    if (Math.abs(dx) < Math.abs(dy)) {
      ctx.fillText(label, (x1 + x2) / 2 - (bigFont ? 138 : 112), (y1 + y2) / 2 + 6);
    } else {
      ctx.fillText(label, (x1 + x2) / 2 - (bigFont ? 54 : 42), (y1 + y2) / 2 + (bigFont ? 42 : 36));
    }
  }

  function renderActiveLab() {
    const rect = canvas.getBoundingClientRect();
    const isPhone = (rect.width > 0 && rect.width < 460) || window.innerWidth < 520;
    const w = canvas.width, h = canvas.height, p = state.params;
    const fLg = isPhone ? "bold 24px Georgia, serif" : "bold 17px Georgia, serif";
    const fMd = isPhone ? "bold 21px Georgia, serif" : "italic bold 15px Georgia, serif";
    drawAmberGlass(w, h);

    if (state.lab === 0) {
      const r = Core.solveKirchhoff(p.vs, p.r1, p.r2, p.r3, p.fault);
      const wireCol = r.pTotal > 1.5 ? "#e85d52" : "#d9985a";
      ctx.strokeStyle = wireCol; ctx.lineWidth = isPhone ? 5 : 4;
      ctx.beginPath(); ctx.moveTo(132, 110); ctx.lineTo(132, 195); ctx.moveTo(132, 255); ctx.lineTo(132, 360); ctx.lineTo(665, 360); ctx.stroke();
      ctx.strokeStyle = "#f7dfa0"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(106, 205); ctx.lineTo(158, 205); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(118, 234); ctx.lineTo(146, 234); ctx.stroke();
      ctx.fillStyle = "#f7dfa0"; ctx.font = isPhone ? "bold 20px Georgia, serif" : fLg;
      ctx.fillText(r.V.toFixed(1) + " V", 14, 226);

      ctx.strokeStyle = wireCol; ctx.lineWidth = isPhone ? 5 : 4;
      ctx.beginPath(); ctx.moveTo(132, 110); ctx.lineTo(195, 110); ctx.stroke();
      drawCopperResistor(195, 110, 380, 110, "R₁ = " + r.R1 + " Ω", r.pR1 > 0.8 ? "#e85d52" : "#e6c068", isPhone);
      ctx.strokeStyle = wireCol; ctx.lineWidth = isPhone ? 5 : 4;
      ctx.beginPath(); ctx.moveTo(380, 110); ctx.lineTo(665, 110); ctx.stroke();

      ctx.fillStyle = Math.abs(r.vNode - 5.0) <= 0.15 ? "#7ce8a8" : "#f7dfa0";
      ctx.beginPath(); ctx.arc(465, 110, 10, 0, Math.PI * 2); ctx.fill();
      ctx.font = fLg;
      ctx.fillText("Node = " + r.vNode.toFixed(2) + " V", 385, 76);

      drawCopperResistor(465, 110, 465, 360, "R₂ = " + r.R2 + " Ω", "#e6c068", isPhone);
      if (r.faultMode === "open_r3") {
        ctx.strokeStyle = "#e85d52"; ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(665, 110); ctx.lineTo(665, 360); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#ff9b92"; ctx.font = fMd; ctx.fillText("Open", 585, 235);
      } else if (r.faultMode === "short_r3") {
        ctx.strokeStyle = "#e85d52"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(665, 110); ctx.lineTo(665, 360); ctx.stroke();
        ctx.fillStyle = "#ff9b92"; ctx.font = fMd; ctx.fillText("Short!", 585, 235);
      } else {
        drawCopperResistor(665, 110, 665, 360, "R₃ = " + r.R3 + " Ω", "#7ce8a8", isPhone);
      }

      ctx.fillStyle = "#f3d999"; ctx.font = fMd;
      ctx.fillText("Thevenin: Vth = " + r.vTh.toFixed(2) + " V,  Rth = " + r.rTh.toFixed(1) + " Ω", 105, 424);

      setLiveProse([
        "The parallel divider currently holds ", { strong: r.vNode.toFixed(2) + " V" },
        " across R₂ ‖ R₃ (equivalent ", { strong: r.rEq.toFixed(1) + " Ω" }, "), drawing ",
        { strong: (r.iTotal * 1000).toFixed(1) + " mA" }, " total and dissipating ",
        r.pTotal >= 1.0 ? { alert: r.pTotal.toFixed(2) + " W (warm)" } : { safe: r.pTotal.toFixed(2) + " W (cool)" }, "."
      ]);
      updateSeals(0, r.questCleared);
    } else if (state.lab === 1) {
      const r = Core.solveRCFilter(p.rcR, p.rcC, p.rcFreq, p.rcMode);
      const midY = 128, amp = 76;
      ctx.strokeStyle = "rgba(247, 223, 160, 0.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(30, midY); ctx.lineTo(w - 30, midY); ctx.stroke();
      ctx.fillStyle = "#f7dfa0"; ctx.font = fMd;
      ctx.fillText(isPhone ? ("Output: " + r.gainDb.toFixed(1) + " dB,  φ = " + r.phaseDeg.toFixed(1) + "°") : ("Input (Copper) vs Output (Gold · " + r.gainDb.toFixed(1) + " dB, φ = " + r.phaseDeg.toFixed(1) + "°)"), 30, 32);

      ctx.strokeStyle = "#c97b4b"; ctx.lineWidth = 2.8; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI;
        const y = midY - Math.sin(th) * amp;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      const phiRad = (r.phaseDeg * Math.PI) / 180;
      ctx.strokeStyle = "#f7dfa0"; ctx.lineWidth = 4; ctx.beginPath();
      for (let px = 30; px <= w - 30; px += 3) {
        const th = ((px - 30) / (w - 60)) * 4 * Math.PI + phiRad;
        const y = midY - Math.sin(th) * amp * r.gainLin;
        if (px === 30) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();

      const bTop = 252, bBot = 428, bL = 78, bR = w - 30;
      ctx.strokeStyle = "#c97b4b"; ctx.lineWidth = 2; ctx.strokeRect(bL, bTop, bR - bL, bBot - bTop);
      ctx.fillStyle = "#f3d999"; ctx.font = fMd;
      ctx.fillText("Bode Plot (10 Hz to 100 kHz)", bL + 8, bTop - 10);
      const y3db = bTop + ((-3.01 / -40) * (bBot - bTop));
      ctx.strokeStyle = "rgba(232, 93, 82, 0.7)"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(bL, y3db); ctx.lineTo(bR, y3db); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ff9b92"; ctx.fillText("−3 dB", 8, y3db + 6);

      ctx.strokeStyle = "#7ce8a8"; ctx.lineWidth = 3.6; ctx.beginPath();
      for (let px = bL; px <= bR; px += 4) {
        const frac = (px - bL) / (bR - bL), fLog = Math.pow(10, 1 + frac * 4);
        const pt = Core.solveRCFilter(p.rcR, p.rcC, fLog, p.rcMode);
        const py = bTop + (Math.max(-40, Math.min(0, pt.gainDb)) / -40) * (bBot - bTop);
        if (px === bL) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const fFrac = Math.max(0, Math.min(1, (Math.log10(r.freqHz) - 1) / 4));
      const cx = bL + fFrac * (bR - bL), cy = bTop + (Math.max(-40, Math.min(0, r.gainDb)) / -40) * (bBot - bTop);
      ctx.fillStyle = "#e85d52"; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();

      setLiveProse([
        "This ", { strong: r.mode === "lowpass" ? "Low-Pass" : "High-Pass" },
        " stage sets its −3 dB cutoff at ", { strong: r.fc.toFixed(0) + " Hz" },
        " (τ = ", { strong: r.tauMs.toFixed(2) + " ms" }, "). At ", { strong: r.freqHz.toFixed(0) + " Hz" },
        ", output measures ", { strong: r.gainDb.toFixed(2) + " dB" }, " with a phase shift of ", { strong: r.phaseDeg.toFixed(1) + "°" }, "."
      ]);
      updateSeals(1, r.questCleared);
    } else if (state.lab === 2) {
      const r = Core.solveOpAmp(p.oaRin, p.oaRf, p.oaVin, p.oaVcc, p.oaTopo);
      if (Math.abs(Math.abs(r.gain) - 5.0) <= 0.3 && !r.clipped) state.opAmpCleanSeen = true;
      if (r.clipPct >= 20) state.opAmpClipSeen = true;
      const midY = h / 2 + 12, scaleY = (h * 0.38) / 20;
      const yTop = midY - r.vcc * scaleY, yBot = midY + r.vcc * scaleY;
      ctx.strokeStyle = "#e85d52"; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(35, yTop); ctx.lineTo(w - 35, yTop); ctx.moveTo(35, yBot); ctx.lineTo(w - 35, yBot); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ff9b92"; ctx.font = fMd;
      ctx.fillText("+Vcc Rail (+" + r.vcc + " V)", 40, yTop - 8);
      ctx.fillText("−Vcc Rail (−" + r.vcc + " V)", 40, yBot + 22);

      ctx.strokeStyle = "rgba(201, 123, 75, 0.38)"; ctx.lineWidth = 2; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70), py = Math.max(20, Math.min(h - 20, midY - s.voRaw * scaleY));
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = "#c97b4b"; ctx.lineWidth = 2.6; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70), py = midY - s.vi * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = r.clipped ? "#e85d52" : "#f7dfa0"; ctx.lineWidth = 4.4; ctx.beginPath();
      r.samples.forEach(function (s, idx) {
        const px = 35 + (idx / (r.samples.length - 1)) * (w - 70), py = midY - s.vo * scaleY;
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      setLiveProse([
        "Closed-loop gain stands at ", { strong: r.gain.toFixed(2) + "×" },
        " with output peak ", { strong: r.actualPeak.toFixed(2) + " V" }, " — ",
        r.clipped ? { alert: r.clipPct.toFixed(1) + "% of each cycle clipped flat at the rails" } : { safe: "clean headroom with 0% clipping" },
        " (Clean 5× seen: " + (state.opAmpCleanSeen ? "Yes" : "Not yet") + "; Overdrive >20% seen: " + (state.opAmpClipSeen ? "Yes" : "Not yet") + ")."
      ]);
      updateSeals(2, state.opAmpCleanSeen && state.opAmpClipSeen);
    } else if (state.lab === 3) {
      const r = Core.solveTruss(p.trLoad, p.trPos, p.trAngle, p.trMat);
      const yDeck = 344, spanL = 90, spanR = w - 90, spanW = spanR - spanL, bayW = spanW / 3;
      const trussH = Math.min(205, Math.max(55, (bayW / 2) * Math.tan((r.angleDeg * Math.PI) / 180)));
      const yTop = yDeck - trussH;
      const nodesB = [spanL, spanL + bayW, spanL + 2 * bayW, spanR];
      const nodesT = [spanL + bayW * 0.5, spanL + bayW * 1.5, spanL + bayW * 2.5];
      const yieldKN = (r.mat.yieldMPa * r.mat.areaCm2) / 10;

      ctx.fillStyle = "#3f2b1d";
      ctx.fillRect(spanL - 34, yDeck + 6, 54, 42);
      ctx.fillRect(spanR - 20, yDeck + 6, 54, 42);
      ctx.strokeStyle = "#b8872d"; ctx.lineWidth = 2;
      ctx.strokeRect(spanL - 34, yDeck + 6, 54, 42);
      ctx.strokeRect(spanR - 20, yDeck + 6, 54, 42);

      function memberColor(forceKN) {
        const util = Math.abs(forceKN) / Math.max(1, yieldKN);
        if (util >= 1.0) return "#ff5b52";
        if (util > 0.5) return "#f0a246";
        return forceKN < 0 ? "#f7dfa0" : "#7ce8a8";
      }
      function drawMember(x1, y1, x2, y2, mem) {
        const isGov = Math.abs(Math.abs(mem.forceKN) - r.maxMemberKN) < 0.05;
        ctx.strokeStyle = memberColor(mem.forceKN);
        ctx.lineWidth = isGov ? 8 : 5;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      const byId = {};
      r.members.forEach(function (m) { byId[m.id] = m; });

      drawMember(nodesB[0], yDeck, nodesB[1], yDeck, byId.BC0);
      drawMember(nodesB[1], yDeck, nodesB[2], yDeck, byId.BC1);
      drawMember(nodesB[2], yDeck, nodesB[3], yDeck, byId.BC2);
      drawMember(nodesT[0], yTop, nodesT[1], yTop, byId.TC0);
      drawMember(nodesT[1], yTop, nodesT[2], yTop, byId.TC1);
      drawMember(nodesB[0], yDeck, nodesT[0], yTop, byId.D0);
      drawMember(nodesT[0], yTop, nodesB[1], yDeck, byId.D1);
      drawMember(nodesB[1], yDeck, nodesT[1], yTop, byId.D2);
      drawMember(nodesT[1], yTop, nodesB[2], yDeck, byId.D3);
      drawMember(nodesB[2], yDeck, nodesT[2], yTop, byId.D4);
      drawMember(nodesT[2], yTop, nodesB[3], yDeck, byId.D5);

      nodesB.forEach(function (nx) { ctx.fillStyle = "#f7dfa0"; ctx.beginPath(); ctx.arc(nx, yDeck, 8, 0, Math.PI * 2); ctx.fill(); });
      nodesT.forEach(function (nx) { ctx.fillStyle = "#f7dfa0"; ctx.beginPath(); ctx.arc(nx, yTop, 8, 0, Math.PI * 2); ctx.fill(); });

      const lx = spanL + r.posFrac * spanW, arrowTop = Math.min(yDeck - 85, yTop - 24);
      ctx.strokeStyle = "#e85d52"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lx, arrowTop); ctx.lineTo(lx, yDeck - 8); ctx.stroke();
      ctx.fillStyle = "#e85d52"; ctx.beginPath();
      ctx.moveTo(lx, yDeck - 4); ctx.lineTo(lx - 10, yDeck - 22); ctx.lineTo(lx + 10, yDeck - 22); ctx.closePath(); ctx.fill();
      ctx.font = fLg;
      ctx.fillText("Load = " + r.F.toFixed(0) + " kN", lx - 66, arrowTop - 10);
      ctx.fillStyle = "#f7dfa0"; ctx.font = fMd;
      ctx.fillText("RA = " + r.rLeft.toFixed(1) + " kN ↑", spanL - 30, yDeck + 68);
      ctx.fillText("RB = " + r.rRight.toFixed(1) + " kN ↑", spanR - 140, yDeck + 68);
      ctx.fillStyle = r.fos < 2.0 ? "#ff9b92" : "#7ce8a8";
      ctx.fillText("Governing: " + r.governingMember + " · " + r.maxMemberKN.toFixed(1) + " kN", 28, 36);

      setLiveProse([
        "Solving all 11 members in ", { strong: r.mat.name + " (σ_y = " + r.mat.yieldMPa + " MPa)" },
        ", the governing member is ", { strong: r.governingMember }, " at ", { strong: r.maxMemberKN.toFixed(1) + " kN" },
        " (top chord max ", { strong: r.maxTopChordKN.toFixed(1) + " kN" }, ", bottom chord max ", { strong: r.maxBottomChordKN.toFixed(1) + " kN" },
        ", diagonal max ", { strong: r.diagCompKN.toFixed(1) + " kN" }, " → ", { strong: r.stressMPa.toFixed(1) + " MPa" },
        "), giving axial Factor of Safety ",
        r.fos >= 2.0 ? { safe: r.fos.toFixed(2) + "× (safe)" } : { alert: r.fos.toFixed(2) + "× (" + (r.yielding ? "yielding!" : "below 2.0× limit") + ")" }, "."
      ]);
      updateSeals(3, r.questCleared);
    } else if (state.lab === 4) {
      const r = Core.solvePID(p.pidKp, p.pidKi, p.pidKd, p.pidWind);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (t) { return padL + (t / 6.0) * (padR - padL); };
      const mapY = function (v) { return padB - (Math.max(-0.1, Math.min(1.8, v)) + 0.1) / 1.9 * (padB - padT); };
      ctx.fillStyle = "rgba(124, 232, 168, 0.14)";
      ctx.fillRect(padL, mapY(1.03), padR - padL, mapY(0.97) - mapY(1.03));
      ctx.strokeStyle = "#7ce8a8"; ctx.setLineDash([7, 5]); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(padL, mapY(1.0)); ctx.lineTo(padR, mapY(1.0)); ctx.stroke();
      ctx.strokeStyle = "#e85d52"; ctx.beginPath(); ctx.moveTo(mapX(2.2), padT); ctx.lineTo(mapX(2.2), padB); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ff9b92"; ctx.font = fMd;
      ctx.fillText("Wind Gust (" + r.wind.toFixed(1) + " N)", mapX(2.2) + 8, padT + 22);

      ctx.strokeStyle = r.unstable ? "#e85d52" : "#f7dfa0"; ctx.lineWidth = 4.2; ctx.beginPath();
      r.series.forEach(function (pt, idx) {
        const px = mapX(pt.t), py = mapY(pt.x);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      setLiveProse([
        "Peak overshoot measures ", r.overshootPct < 10 ? { safe: r.overshootPct.toFixed(1) + "%" } : { alert: r.overshootPct.toFixed(1) + "%" },
        " with steady-state error ", r.ssError < 0.025 ? { safe: r.ssError.toFixed(3) + " m" } : { alert: r.ssError.toFixed(3) + " m" },
        " (rise time ", { strong: r.riseTime.toFixed(2) + " s" }, ", settling ", { strong: r.settleTime.toFixed(2) + " s" }, ")."
      ]);
      updateSeals(4, r.questCleared);
    } else {
      const r = Core.solveBatteryThermal(p.batC, p.batAmb, p.batR, p.batCool);
      const padL = 55, padR = w - 30, padT = 48, padB = h - 42;
      const mapX = function (tMin) { return padL + (tMin / 12.0) * (padR - padL); };
      const mapY = function (temp) { return padB - (Math.max(0, Math.min(200, temp)) / 200) * (padB - padT); };
      ctx.fillStyle = "rgba(232, 93, 82, 0.16)";
      ctx.fillRect(padL, padT, padR - padL, mapY(130) - padT);
      ctx.strokeStyle = "#e85d52"; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(padL, mapY(130)); ctx.lineTo(padR, mapY(130)); ctx.stroke();
      ctx.strokeStyle = "#7ce8a8";
      ctx.beginPath(); ctx.moveTo(padL, mapY(55)); ctx.lineTo(padR, mapY(55)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#ff9b92"; ctx.font = fMd;
      ctx.fillText("Thermal Runaway (130 °C)", padL + 8, mapY(130) - 8);
      ctx.fillStyle = "#7ce8a8";
      ctx.fillText("Safe Ceiling (55 °C)", padL + 8, mapY(55) - 8);

      ctx.strokeStyle = r.runaway ? "#e85d52" : (r.maxTemp < 55 ? "#7ce8a8" : "#f7dfa0");
      ctx.lineWidth = 4.4; ctx.beginPath();
      r.curve.forEach(function (pt, idx) {
        const px = mapX(pt.tMin), py = mapY(pt.temp);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();

      setLiveProse([
        "At ", { strong: r.currentA.toFixed(1) + " A" }, " discharge, terminal voltage sags to ", { strong: r.vTerm.toFixed(2) + " V" },
        " while Joule waste heat reaches ", { strong: r.pHeatW.toFixed(1) + " W" }, ", driving peak cell temperature to ",
        r.runaway ? { alert: r.maxTemp.toFixed(1) + " °C (Thermal Runaway!)" } : (r.maxTemp < 55 ? { safe: r.maxTemp.toFixed(1) + " °C (Stable)" } : { strong: r.maxTemp.toFixed(1) + " °C" }), "."
      ]);
      updateSeals(5, r.questCleared);
    }
  }

  function renderTabs() {
    clear(labRail);
    LABS.forEach(function (l, idx) {
      const cls = "bench-tab" + (idx === state.lab ? " is-active" : "") + (state.cleared[idx] ? " is-sealed" : "");
      const b = el("button", cls);
      b.type = "button"; b.setAttribute("data-lab", String(idx));
      b.appendChild(el("span", "sw-num", l.num + " ·"));
      b.appendChild(el("span", "sw-name", l.short));
      b.addEventListener("click", function () {
        state.lab = idx;
        renderTabs(); buildControls(); renderActiveLab();
      });
      labRail.appendChild(b);
    });
  }

  // Everyday Hardware Folio
  const switchList = document.getElementById("switchList");
  const switchDetail = document.getElementById("switchDetail");
  function renderSwitchboard() {
    clear(switchList);
    SWITCHBOARD.forEach(function (it, idx) {
      const b = el("button", "folio-tab" + (idx === state.switchIdx ? " is-active" : ""));
      b.type = "button";
      b.appendChild(document.createTextNode(it.device));
      b.appendChild(el("span", "", it.tag));
      b.addEventListener("click", function () { state.switchIdx = idx; renderSwitchboard(); });
      switchList.appendChild(b);
    });
    const cur = SWITCHBOARD[state.switchIdx];
    clear(switchDetail);
    switchDetail.appendChild(el("h3", "", cur.device));
    switchDetail.appendChild(el("p", "", cur.body));
    const eqP = el("p", "folio-eq");
    appendNodes(eqP, buildSwitchFormula(state.switchIdx));
    switchDetail.appendChild(eqP);
    const btn = el("button", "btn-brass", "Load This Preset on the Bench");
    btn.type = "button";
    btn.addEventListener("click", function () {
      state.lab = cur.lab; Object.assign(state.params, cur.preset);
      renderTabs(); buildControls(); renderActiveLab();
      document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    });
    switchDetail.appendChild(btn);
  }

  // Synchronized Classroom Seed Exam
  const seedInput = document.getElementById("battleSeedInput");
  const battleSummary = document.getElementById("battleSummary");
  const battleQuestionBox = document.getElementById("battleQuestionBox");
  const teacherKeyBox = document.getElementById("teacherKeyBox");

  function loadBattle(sVal) {
    const s = Math.max(1000, Math.min(9999999, parseInt(sVal, 10) || 777888));
    state.battleSeed = s; state.battleQs = Core.buildBattle(s);
    state.battlePos = 0; state.battleScore = 0; state.battleAnswered = false;
    seedInput.value = String(s);
    renderBattle();
    clear(teacherKeyBox);
    teacherKeyBox.appendChild(el("strong", "", "Teacher Answer Key — Seed " + s));
    const ol = document.createElement("ol");
    state.battleQs.forEach(function (q) { ol.appendChild(el("li", "", q.topic + ": " + q.choices[q.answerIdx] + " — " + q.explain)); });
    teacherKeyBox.appendChild(ol);
  }

  function renderBattle() {
    battleSummary.textContent = "Seed " + state.battleSeed + " · Question " + Math.min(state.battlePos + 1, state.battleQs.length) + " of " + state.battleQs.length + " · Score " + state.battleScore + " / " + state.battleQs.length;
    clear(battleQuestionBox);
    if (state.battlePos >= state.battleQs.length) {
      battleQuestionBox.appendChild(el("h3", "", "Examination Complete — Final Score " + state.battleScore + " / " + state.battleQs.length));
      const rep = el("button", "btn-brass", "Replay This Seed"); rep.type = "button";
      rep.addEventListener("click", function () { loadBattle(state.battleSeed); });
      battleQuestionBox.appendChild(rep);
      return;
    }
    const q = state.battleQs[state.battlePos];
    battleQuestionBox.appendChild(el("h3", "", (state.battlePos + 1) + ". " + q.prompt));
    const opts = el("div", "exam-choices");
    const fb = el("div", "exam-fb"); fb.hidden = true;
    q.choices.forEach(function (ch, idx) {
      const b = el("button", "exam-choice", String.fromCharCode(65 + idx) + ". " + ch);
      b.type = "button";
      b.addEventListener("click", function () {
        if (state.battleAnswered) return;
        state.battleAnswered = true;
        opts.querySelectorAll("button")[q.answerIdx].classList.add("is-right");
        if (idx === q.answerIdx) { state.battleScore += 1; fb.textContent = "Correct — " + q.explain; }
        else { b.classList.add("is-wrong"); fb.textContent = "Solution — " + q.explain; }
        battleSummary.textContent = "Seed " + state.battleSeed + " · Question " + (state.battlePos + 1) + " of " + state.battleQs.length + " · Score " + state.battleScore + " / " + state.battleQs.length;
        fb.hidden = false;
        const nxt = el("button", "btn-brass", state.battlePos + 1 < state.battleQs.length ? "Next Problem →" : "Finish Exam →");
        nxt.type = "button"; nxt.style.marginTop = "14px";
        nxt.addEventListener("click", function () { state.battlePos += 1; state.battleAnswered = false; renderBattle(); });
        battleQuestionBox.appendChild(nxt);
      });
      opts.appendChild(b);
    });
    battleQuestionBox.appendChild(opts);
    battleQuestionBox.appendChild(fb);
  }

  document.getElementById("loadSeedBtn").addEventListener("click", function () { loadBattle(seedInput.value); });
  document.getElementById("rollSeedBtn").addEventListener("click", function () { loadBattle(Math.floor(100000 + Math.random() * 899999)); });
  document.getElementById("toggleKeyBtn").addEventListener("click", function () { teacherKeyBox.hidden = !teacherKeyBox.hidden; });
  document.getElementById("copyClassUrlBtn").addEventListener("click", function () {
    const u = window.location.origin + window.location.pathname + "?battle=" + state.battleSeed;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).catch(function () {});
    this.textContent = "Copied ?battle=" + state.battleSeed;
    const btn = this; setTimeout(function () { btn.textContent = "Copy Class Link"; }, 1800);
  });

  window.addEventListener("resize", renderActiveLab);
  renderTabs(); buildControls(); renderActiveLab(); renderSwitchboard();
  loadBattle(new URLSearchParams(window.location.search).get("battle") || 777888);
})();
