/* PRISM Wing VIII · Astronomy, Relativity & Orbital Astrophysics Atlas UI (Rule 72 Mock C)
 * Royal Lapis Cobalt Gouache canvas plates + tactile brass/porcelain rotary dials (zero native range inputs).
 * Strict safe textContent / createElement DOM construction only.
 */
(function () {
  "use strict";
  const Core = window.NspAstroCore;
  if (!Core) return;

  const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
  const STORAGE_KEY = "nsp_wing8_astro_quests_v1";
  const state = {
    lab: 0,
    cleared: {},
    params: {
      r1: 1.0, r2: 2.8,
      dopBeta: 0.12,
      bhMass: 15, bhImpact: 6.0,
      relBeta: 0.50, relDist: 8.0,
      starM: 1.0, starAge: 0.25,
      exoRp: 9.0, exoRs: 1.0, exoAU: 0.15, exoTs: 5778,
    },
    switchIdx: 0,
    seed: 314159,
    battleQs: [],
    battlePos: 0,
    battleScore: 0,
    battleStreak: 0,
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

  function mVar(sym, sub, sup) {
    const sp = document.createElement("span");
    const v = document.createElement("var");
    v.textContent = sym;
    sp.appendChild(v);
    if (sub) { const s = document.createElement("sub"); s.textContent = sub; sp.appendChild(s); }
    if (sup) { const p = document.createElement("sup"); p.textContent = sup; sp.appendChild(p); }
    return sp;
  }
  function mTxt(t) { return document.createTextNode(t); }
  function mFrac(numNodes, denNodes) {
    const f = el("span", "math-frac");
    const n = el("span", "num"), d = el("span", "den");
    numNodes.forEach(function (c) { n.appendChild(c); });
    denNodes.forEach(function (c) { d.appendChild(c); });
    f.appendChild(n); f.appendChild(d);
    return f;
  }
  function appendNodes(parent, nodes) {
    clear(parent);
    nodes.forEach(function (c) { parent.appendChild(c); });
  }
  function buildLabEq(i) {
    if (i === 0) return [mTxt("Δ"), mVar("v", "tot"), mTxt(" = |"), mVar("v", "t1"), mTxt(" − "), mVar("v", "1"), mTxt("| + |"), mVar("v", "2"), mTxt(" − "), mVar("v", "t2"), mTxt("|  ·  "), mVar("T"), mTxt(" = π√("), mVar("a", "", "3"), mTxt("/μ)")];
    if (i === 1) return [mTxt("1 + "), mVar("z"), mTxt(" = √("), mFrac([mTxt("1 + β")], [mTxt("1 − β")]), mTxt(")  ·  λ"), el("sub", "", "obs"), mTxt(" = (1 + "), mVar("z"), mTxt(")λ"), el("sub", "", "rest")];
    if (i === 2) return [mVar("R", "s"), mTxt(" = "), mFrac([mTxt("2"), mVar("G"), mVar("M")], [mVar("c", "", "2")]), mTxt("  ·  "), mVar("r", "ph"), mTxt(" = 1.5"), mVar("R", "s"), mTxt("  ·  "), mVar("b", "crit"), mTxt(" = 2.598"), mVar("R", "s")];
    if (i === 3) return [mTxt("γ = "), mFrac([mTxt("1")], [mTxt("√(1 − β"), el("sup", "", "2"), mTxt(")")]), mTxt("  ·  Δτ = Δt / γ  ·  "), mVar("L'"), mTxt(" = "), mVar("D"), mTxt(" / γ")];
    if (i === 4) return [mVar("L"), mTxt(" ∝ "), mVar("M", "", "3.5"), mTxt("  ·  τ ∝ "), mVar("M", "", "−2.5"), mTxt("  ·  "), mVar("L"), mTxt(" = 4π"), mVar("R", "", "2"), mTxt("σ"), mVar("T", "", "4")];
    return [mTxt("δ = ("), mFrac([mVar("R", "p")], [mVar("R", "*")]), mTxt(")"), el("sup", "", "2"), mTxt("  ·  "), mVar("T", "eq"), mTxt(" = "), mVar("T", "*"), mTxt("√("), mVar("R", "*"), mTxt("/2"), mVar("a"), mTxt(")(1 − "), mVar("A"), mTxt(")"), el("sup", "", "0.25")];
  }
  function buildSwitchEq(idx) {
    if (idx === 0) return [mTxt("Δ"), mVar("v", "Earth→Mars"), mTxt(" ≈ 5.59 km/s  ·  Cruise ≈ 259 days")];
    if (idx === 1) return [mTxt("λ"), el("sub", "", "obs"), mTxt(" = (1 + "), mVar("z"), mTxt(")λ"), el("sub", "", "rest"), mTxt("  ·  1 + "), mVar("z"), mTxt(" = √((1 + β)/(1 − β))")];
    if (idx === 2) return [mVar("R", "shadow"), mTxt(" = (3√3 / 2)"), mVar("R", "s"), mTxt(" ≈ 2.598 "), mVar("R", "s")];
    if (idx === 3) return [mTxt("γ = 1 / √(1 − "), mVar("v", "", "2"), mTxt("/"), mVar("c", "", "2"), mTxt(")  ·  GPS net drift = +38.6 µs/day")];
    if (idx === 4) return [mTxt("τ"), el("sub", "", "MS"), mTxt(" ≈ 10 Gyr · ("), mVar("M"), mTxt(" / "), mVar("M", "☉"), mTxt(")"), el("sup", "", "−2.5")];
    return [mTxt("δ = ("), mVar("R", "p"), mTxt(" / "), mVar("R", "*"), mTxt(")"), el("sup", "", "2"), mTxt("  (Earth across Sun ≈ 84 ppm)")];
  }

  const LABS = [
    {
      code: "Plate I", short: "Hohmann Orbits",
      title: "Plate I · Heliocentric Hohmann Transfer Orbit Planner",
      eq: "Δv_tot = |v_t1 − v_1| + |v_2 − v_t2|  ·  T = π√(a³/μ)",
      quest: "Plan a fuel-optimal Earth (1.0 AU) to Mars (1.52 AU) transfer ellipse keeping total Δv strictly under 6.0 km/s.",
      intuition: "Rockets never fly straight lines between planets. A Hohmann ellipse kisses Earth's orbit at perihelion and Mars's orbit at aphelion, trading speed for minimum propellant."
    },
    {
      code: "Plate II", short: "Doppler & Redshift",
      title: "Plate II · Relativistic Doppler Shift & Balmer Spectrum",
      eq: "1 + z = √((1 + β) / (1 − β))  ·  λ_obs = (1 + z)λ_rest",
      quest: "Dial radial velocity β = v/c to match a distant quasar's redshift z = 0.50 ± 0.04, shifting Hα into the infrared.",
      intuition: "Space stretches or compresses starlight waves. Receding galaxies shift Hydrogen's crimson Hα fingerprint (656 nm) deep into infrared — exactly why JWST observes in IR."
    },
    {
      code: "Plate III", short: "Black Hole Lensing",
      title: "Plate III · Schwarzschild Black Hole & Photon Deflection",
      eq: "R_s = 2GM/c²  ·  r_ph = 1.5 R_s  ·  b_crit = 2.598 R_s",
      quest: "Aim a photon ray just outside the critical capture radius (b = 2.6–3.3 R_s) to bend starlight past 45° without falling in.",
      intuition: "Gravity curves spacetime itself. Any photon crossing inside impact parameter b_crit = 2.598 R_s spirals irreversibly into the event horizon; skimming outside creates glowing Einstein rings."
    },
    {
      code: "Plate IV", short: "Twin Paradox",
      title: "Plate IV · Special Relativity Time Dilation & Contraction",
      eq: "γ = 1/√(1 − β²)  ·  Δτ = Δt / γ  ·  L' = D / γ",
      quest: "Fly to Proxima Centauri (4.24 ± 0.3 ly) in strictly under 1.5 years of onboard starship proper time.",
      intuition: "Near light speed, Earth clocks watch your trip take over 4.4 years — yet from your cockpit, interstellar distance Lorentz-contracts by γ so your wristwatch ticks far less time."
    },
    {
      code: "Plate V", short: "H-R Star Lifecycle",
      title: "Plate V · Hertzsprung-Russell Stellar Evolution Diagram",
      eq: "L ∝ M^3.5  ·  τ ∝ M^(−2.5)  ·  R = √(L/L_☉)·(T_☉/T)²",
      quest: "Evolve a 1.0 M_☉ Sun-like star onto the Red Giant Branch (R > 25 R_☉ and surface T < 4,200 K).",
      intuition: "Massive blue stars burn fuel thousands of times faster and die as supernovae in millions of years; our Sun calmly fuses hydrogen for 10 billion years before swelling into a Red Giant and fading to a White Dwarf."
    },
    {
      code: "Plate VI", short: "Exoplanet Transits",
      title: "Plate VI · Exoplanet Transit Light Curve & Habitable Zone",
      eq: "δ = (R_p / R_*)²  ·  T_eq = T_*√(R_*/2a)(1 − A)^0.25",
      quest: "Discover an Earth-sized Habitable-Zone transit: dip depth 50–250 ppm and equilibrium temperature 245–305 K.",
      intuition: "Space telescopes like Kepler and TESS spot distant worlds by catching tiny periodic dips in starlight. An Earth crossing a Sun-like star dims it by just 84 parts per million."
    }
  ];

  const SWITCHBOARD = [
    {
      device: "NASA Mars Launch Windows (Every 26 Months)",
      tag: "Plate I · Hohmann Transfers",
      lab: 0,
      preset: { r1: 1.0, r2: 1.52 },
      formula: "Δv_Earth→Mars ≈ 5.59 km/s   ·   Cruise ≈ 259 days",
      body: "Perseverance, Curiosity, and future crewed ships all ride Hohmann-like transfer ellipses timed when Mars leads Earth by ~44°, slashing fuel mass by more than half."
    },
    {
      device: "James Webb Space Telescope (JWST) Infrared Eyes",
      tag: "Plate II · Cosmological Redshift",
      lab: 1,
      preset: { dopBeta: 0.385 },
      formula: "λ_obs = (1 + z) · λ_rest   ·   1 + z = √((1 + β) / (1 − β))",
      body: "Early galaxies formed just 300 million years after the Big Bang are so strongly redshifted (z > 10) that visible blue starlight arrives at Earth stretched completely into mid-infrared."
    },
    {
      device: "Event Horizon Telescope (M87* & Sgr A* Shadow)",
      tag: "Plate III · Gravitational Lensing",
      lab: 2,
      preset: { bhMass: 30, bhImpact: 2.85 },
      formula: "R_shadow = (3√3 / 2) R_s ≈ 2.598 R_s",
      body: "By linking radio dishes across Earth into a planet-sized interferometer, astronomers imaged the bright golden ring of photons skimming right outside M87*'s 2.598 R_s capture boundary."
    },
    {
      device: "GPS Satellites & Relativistic Clock Drift",
      tag: "Plate IV · Special & General Relativity",
      lab: 3,
      preset: { relBeta: 0.95, relDist: 4.24 },
      formula: "γ = 1 / √(1 − v²/c²)   ·   GPS net drift = +38.6 µs/day",
      body: "Without Einstein's special + general relativity clock corrections built right into GPS receivers, satellite time would drift by 38 microseconds every day — breaking maps by ~11 km daily."
    },
    {
      device: "Our Sun's 10-Billion-Year Future",
      tag: "Plate V · H-R Stellar Evolution",
      lab: 4,
      preset: { starM: 1.0, starAge: 0.85 },
      formula: "τ_MS ≈ 10 Gyr · (M / M_☉)^(-2.5)",
      body: "At 4.6 billion years old, our Sun is nearly halfway through its calm Main-Sequence hydrogen phase. In ~5 billion years, core hydrogen exhaustion will puff its outer layers past Mercury and Venus."
    },
    {
      device: "NASA TESS & Kepler Exoplanet Hunting",
      tag: "Plate VI · Transit Photometry",
      lab: 5,
      preset: { exoRp: 1.1, exoRs: 1.0, exoAU: 1.0, exoTs: 5778 },
      formula: "δ = (R_p / R_*)²   (Earth across Sun ≈ 84 ppm)",
      body: "Finding an Earth twin from light-years away is like measuring a fruit fly crossing a distant stadium floodlight — detecting a 0.0084% brightness dip repeated once every 365 days."
    }
  ];

  const labRail = document.getElementById("labRail");
  const canvas = document.getElementById("astroCanvas");
  const ctx = canvas.getContext("2d");
  const scopeTitle = document.getElementById("scopeTitle");
  const scopeEq = document.getElementById("scopeEq");
  const telStrip = document.getElementById("telStrip");
  const questCard = document.getElementById("questCard");
  const questTag = document.getElementById("questTag");
  const questDesc = document.getElementById("questDesc");
  const ctrlList = document.getElementById("ctrlList");
  const presetBar = document.getElementById("presetBar");
  const intuitionBox = document.getElementById("intuitionBox");
  const dialNum = document.getElementById("dialNum");
  const pipRow = document.getElementById("pipRow");

  function markQuest(idx, ok) {
    if (ok && !state.cleared[idx]) {
      state.cleared[idx] = true;
      saveCleared();
    }
    const cnt = Object.keys(state.cleared).filter(function (k) { return state.cleared[k]; }).length;
    dialNum.textContent = cnt + " of 6";
    if (pipRow) {
      clear(pipRow);
      LABS.forEach(function (_, i) {
        pipRow.appendChild(el("span", "atlas-dot" + (state.cleared[i] ? " is-cleared" : "")));
      });
    }
    const done = !!state.cleared[idx];
    questCard.className = "challenge-plaque" + (done ? " is-cleared" : "");
    questTag.textContent = done ? (LABS[idx].code + " · Target Verified ✓") : (LABS[idx].code + " · Observatory Challenge");
    questDesc.textContent = LABS[idx].quest;
  }

  // Tactile Engraved Brass & Porcelain Rotary Dial (pointer drag + wheel + keyboard + detent buttons)
  function addDial(container, label, min, max, step, initVal, fmt, onChange) {
    let cur = initVal;
    const unit = el("div", "brass-dial-unit");
    unit.appendChild(el("div", "dial-label", label));

    const knob = el("div", "porcelain-knob");
    knob.tabIndex = 0;
    knob.setAttribute("role", "slider");
    knob.setAttribute("aria-label", label);
    knob.setAttribute("aria-valuemin", String(min));
    knob.setAttribute("aria-valuemax", String(max));

    const needle = el("div", "knob-needle");
    knob.appendChild(needle);
    knob.appendChild(el("div", "knob-center"));

    const valRow = el("div", "dial-val-row");
    const minus = el("button", "detent-btn", "−"); minus.type = "button"; minus.title = "Decrease " + label;
    const readout = el("span", "dial-readout", fmt(cur));
    const plus = el("button", "detent-btn", "+"); plus.type = "button"; plus.title = "Increase " + label;

    function clampStep(v) {
      const snapped = Math.round((v - min) / step) * step + min;
      return Math.max(min, Math.min(max, Number(snapped.toFixed(6))));
    }

    function apply(v, emit) {
      cur = clampStep(v);
      const frac = (cur - min) / (max - min || 1);
      const deg = -135 + frac * 270;
      needle.style.transform = "rotate(" + deg.toFixed(1) + "deg)";
      knob.setAttribute("aria-valuenow", String(cur));
      readout.textContent = fmt(cur);
      if (emit) {
        onChange(cur);
        renderLab();
      }
    }

    let dragging = false, startY = 0, startVal = cur;
    knob.addEventListener("pointerdown", function (e) {
      dragging = true; startY = e.clientY; startVal = cur;
      if (knob.setPointerCapture) knob.setPointerCapture(e.pointerId);
    });
    knob.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const dy = startY - e.clientY;
      apply(startVal + (dy / 130) * (max - min), true);
    });
    knob.addEventListener("pointerup", function () { dragging = false; });
    knob.addEventListener("pointercancel", function () { dragging = false; });
    knob.addEventListener("wheel", function (e) {
      e.preventDefault();
      apply(cur + (e.deltaY < 0 ? step : -step), true);
    }, { passive: false });
    knob.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); apply(cur + step, true); }
      else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); apply(cur - step, true); }
    });
    minus.addEventListener("click", function () { apply(cur - step, true); });
    plus.addEventListener("click", function () { apply(cur + step, true); });

    valRow.appendChild(minus);
    valRow.appendChild(readout);
    valRow.appendChild(plus);
    unit.appendChild(knob);
    unit.appendChild(valRow);
    container.appendChild(unit);
    apply(cur, false);
  }

  function setPresets(items) {
    clear(presetBar);
    items.forEach(function (it) {
      const b = el("button", "preset-btn", it.label);
      b.type = "button";
      b.addEventListener("click", function () { it.apply(); buildControls(); renderLab(); });
      presetBar.appendChild(b);
    });
  }

  function setTel(cells) {
    clear(telStrip);
    cells.forEach(function (c) {
      const sp = el("span", "prose-item");
      sp.appendChild(document.createTextNode(c.k + ": "));
      sp.appendChild(el("strong", c.tone || "", c.v));
      telStrip.appendChild(sp);
    });
  }

  function buildControls() {
    const p = state.params, i = state.lab;
    scopeTitle.textContent = LABS[i].title;
    appendNodes(scopeEq, buildLabEq(i));
    intuitionBox.textContent = LABS[i].intuition;
    clear(ctrlList); clear(presetBar);
    ctrlList.className = i === 1 ? "dial-tray single-dial" : "dial-tray";

    if (i === 0) {
      addDial(ctrlList, "Departure Orbit r₁", 0.5, 2.0, 0.02, p.r1, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.r1 = v; });
      addDial(ctrlList, "Target Orbit r₂", 0.7, 5.2, 0.02, p.r2, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.r2 = v; });
      setPresets([
        { label: "Earth → Mars (1.52 AU)", apply: function () { p.r1 = 1.0; p.r2 = 1.52; } },
        { label: "Earth → Jupiter (5.2 AU)", apply: function () { p.r1 = 1.0; p.r2 = 5.2; } },
        { label: "Earth → Venus (0.72 AU)", apply: function () { p.r1 = 1.0; p.r2 = 0.72; } }
      ]);
    } else if (i === 1) {
      addDial(ctrlList, "Radial Velocity β = v/c", -0.80, 0.85, 0.005, p.dopBeta, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(3) + " c"; }, function (v) { p.dopBeta = v; });
      setPresets([
        { label: "Approaching (−0.35c)", apply: function () { p.dopBeta = -0.35; } },
        { label: "Quasar z = 0.50 (+0.385c)", apply: function () { p.dopBeta = 0.385; } },
        { label: "Deep IR (+0.75c)", apply: function () { p.dopBeta = 0.75; } }
      ]);
    } else if (i === 2) {
      addDial(ctrlList, "Black Hole Mass", 3, 100, 1, p.bhMass, function (v) { return v.toFixed(0) + " M_☉"; }, function (v) { p.bhMass = v; });
      addDial(ctrlList, "Photon Impact b", 1.5, 8.0, 0.05, p.bhImpact, function (v) { return v.toFixed(2) + " R_s"; }, function (v) { p.bhImpact = v; });
      setPresets([
        { label: "Captured (< 2.60 R_s)", apply: function () { p.bhImpact = 2.1; } },
        { label: "Einstein Ring Skim (2.85 R_s)", apply: function () { p.bhImpact = 2.85; } },
        { label: "Weak Lensing (6.5 R_s)", apply: function () { p.bhImpact = 6.5; } }
      ]);
    } else if (i === 3) {
      addDial(ctrlList, "Starship Speed β", 0.10, 0.99, 0.005, p.relBeta, function (v) { return v.toFixed(3) + " c"; }, function (v) { p.relBeta = v; });
      addDial(ctrlList, "Star Distance D", 1.0, 25.0, 0.04, p.relDist, function (v) { return v.toFixed(2) + " ly"; }, function (v) { p.relDist = v; });
      setPresets([
        { label: "Proxima (4.24 ly @ 0.96c)", apply: function () { p.relDist = 4.24; p.relBeta = 0.96; } },
        { label: "Sirius (8.6 ly @ 0.985c)", apply: function () { p.relDist = 8.6; p.relBeta = 0.985; } }
      ]);
    } else if (i === 4) {
      addDial(ctrlList, "Stellar Mass", 0.3, 30.0, 0.1, p.starM, function (v) { return v.toFixed(1) + " M_☉"; }, function (v) { p.starM = v; });
      addDial(ctrlList, "Lifecycle Stage", 0.05, 0.98, 0.01, p.starAge, function (v) { return Math.round(v * 100) + "%"; }, function (v) { p.starAge = v; });
      setPresets([
        { label: "Sun Today (46%)", apply: function () { p.starM = 1.0; p.starAge = 0.46; } },
        { label: "Sun Red Giant (86%)", apply: function () { p.starM = 1.0; p.starAge = 0.86; } },
        { label: "Blue Giant → Black Hole", apply: function () { p.starM = 25.0; p.starAge = 0.95; } }
      ]);
    } else {
      addDial(ctrlList, "Planet Radius", 0.5, 13.0, 0.1, p.exoRp, function (v) { return v.toFixed(1) + " R_⊕"; }, function (v) { p.exoRp = v; });
      addDial(ctrlList, "Star Radius", 0.3, 1.8, 0.05, p.exoRs, function (v) { return v.toFixed(2) + " R_☉"; }, function (v) { p.exoRs = v; });
      addDial(ctrlList, "Orbit Semi-Major", 0.05, 2.2, 0.05, p.exoAU, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.exoAU = v; });
      addDial(ctrlList, "Star Temp T_*", 3200, 7200, 100, p.exoTs, function (v) { return v.toFixed(0) + " K"; }, function (v) { p.exoTs = v; });
      setPresets([
        { label: "Earth-Sun Twin (84 ppm)", apply: function () { p.exoRp = 1.0; p.exoRs = 1.0; p.exoAU = 1.0; p.exoTs = 5778; } },
        { label: "Hot Jupiter (10,000 ppm)", apply: function () { p.exoRp = 11.2; p.exoRs = 1.0; p.exoAU = 0.05; p.exoTs = 5800; } }
      ]);
    }
  }

  // Royal Lapis Cobalt Gouache celestial backdrop (NO dark black/navy void!)
  function drawLapisPlate(w, h) {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 30, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, "#1f4fd1");
    bg.addColorStop(0.65, "#1438a6");
    bg.addColorStop(1, "#0f2c85");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle 24K gold celestial meridian circles
    ctx.strokeStyle = "rgba(243, 196, 66, 0.18)";
    ctx.lineWidth = 1.4;
    for (let r = 80; r <= 340; r += 85) {
      ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();

    // Warm ivory & gold leaf starlight flecks
    for (let s = 0; s < 58; s++) {
      const sx = ((s * 137) % (w - 24)) + 12;
      const sy = ((s * 97 + 31) % (h - 24)) + 12;
      ctx.fillStyle = s % 4 === 0 ? "rgba(255, 224, 130, 0.85)" : "rgba(255, 253, 247, 0.65)";
      ctx.beginPath();
      ctx.arc(sx, sy, s % 5 === 0 ? 2.1 : 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function nmToColor(nm) {
    if (nm < 380) return "#c792ea";
    if (nm < 450) return "#82b1ff";
    if (nm < 495) return "#7ee0c6";
    if (nm < 570) return "#5ce089";
    if (nm < 595) return "#f7c948";
    if (nm < 625) return "#ff8c42";
    if (nm <= 740) return "#ff4d5a";
    return "#d92b3a";
  }

  function renderLab() {
    const w = canvas.width, h = canvas.height, p = state.params;
    drawLapisPlate(w, h);

    if (state.lab === 0) {
      const r = Core.solveHohmann(p.r1, p.r2);
      const cx = w / 2, cy = h / 2 + 12;
      const maxAU = Math.max(r.r1AU, r.r2AU, 2.0);
      const sc = 175 / maxAU;
      const rad1 = r.r1AU * sc, rad2 = r.r2AU * sc;

      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 28);
      g.addColorStop(0, "#fffdf7"); g.addColorStop(0.45, "#f7c948"); g.addColorStop(1, "rgba(247,201,72,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "#fff3c4"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(cx, cy, rad1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#ff6b6b"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(cx, cy, rad2, 0, Math.PI * 2); ctx.stroke();

      const aPx = 0.5 * (rad1 + rad2);
      const cPx = 0.5 * Math.abs(rad2 - rad1);
      const bPx = Math.sqrt(Math.max(10, aPx * aPx - cPx * cPx));
      const eCx = r.r2AU >= r.r1AU ? (cx + cPx) : (cx - cPx);
      ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 4; ctx.setLineDash([9, 6]);
      ctx.beginPath(); ctx.ellipse(eCx, cy, aPx, bPx, 0, Math.PI, 0, false); ctx.stroke(); ctx.setLineDash([]);

      ctx.fillStyle = "#fffdf7"; ctx.beginPath(); ctx.arc(cx - rad1, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff5c6a"; ctx.beginPath(); ctx.arc(cx + rad2, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff3c4"; ctx.font = "bold 14px Georgia, serif";
      ctx.fillText("Burn 1 (Δv₁ = " + r.dv1.toFixed(2) + " km/s)", 24, 30);
      ctx.fillText("Burn 2 (Δv₂ = " + r.dv2.toFixed(2) + " km/s)", w - 230, 30);

      setTel([
        { k: "Total Δv", v: r.dvTotal.toFixed(2) + " km/s", tone: r.dvTotal < 6.0 ? "is-ok" : "" },
        { k: "Cruise Time", v: r.transferDays.toFixed(0) + " days" },
        { k: "Burn 1 / Burn 2", v: r.dv1.toFixed(2) + " / " + r.dv2.toFixed(2) + " km/s" },
        { k: "Phase Angle", v: r.phaseAngleDeg.toFixed(1) + "°" }
      ]);
      markQuest(0, r.questCleared);
    } else if (state.lab === 1) {
      const r = Core.solveDoppler(p.dopBeta);
      const barL = 48, barR = w - 48, barW = barR - barL;
      const mapNm = function (nm) { return barL + Math.max(0, Math.min(1, (nm - 200) / 1200)) * barW; };

      ctx.fillStyle = "rgba(15, 44, 133, 0.72)"; ctx.fillRect(barL, 86, barW, 84);
      ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 2.5; ctx.strokeRect(barL, 86, barW, 84);
      ctx.fillStyle = "#fff3c4"; ctx.font = "bold 14px Georgia, serif";
      ctx.fillText("Rest Laboratory Hydrogen Balmer Lines (200 nm UV → 1400 nm IR)", barL, 74);

      ctx.fillStyle = "rgba(15, 44, 133, 0.72)"; ctx.fillRect(barL, 250, barW, 84);
      ctx.strokeStyle = "#fffdf7"; ctx.strokeRect(barL, 250, barW, 84);
      ctx.fillStyle = "#fffdf7";
      ctx.fillText("Observed Galaxy Spectrum (" + r.regime + " · z = " + (r.z >= 0 ? "+" : "") + r.z.toFixed(3) + ")", barL, 238);

      const vx1 = mapNm(380), vx2 = mapNm(740);
      ctx.fillStyle = "rgba(255,253,247,0.12)";
      ctx.fillRect(vx1, 86, vx2 - vx1, 84); ctx.fillRect(vx1, 250, vx2 - vx1, 84);
      ctx.fillStyle = "#a3f7c4"; ctx.font = "italic bold 13px Georgia, serif";
      ctx.fillText("Visible (380–740 nm)", vx1 + 8, 356);
      ctx.fillStyle = "#ff9ea6"; ctx.fillText("Infrared (JWST > 740 nm) →", vx2 + 12, 356);

      r.lines.forEach(function (ln) {
        const x1 = mapNm(ln.restNm), x2 = mapNm(ln.obsNm);
        ctx.strokeStyle = nmToColor(ln.restNm); ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(x1, 86); ctx.lineTo(x1, 170); ctx.stroke();
        ctx.strokeStyle = nmToColor(ln.obsNm); ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x2, 250); ctx.lineTo(x2, 334); ctx.stroke();
        ctx.strokeStyle = "rgba(247, 201, 72, 0.7)"; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(x1, 170); ctx.lineTo(x2, 250); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#fffdf7"; ctx.font = "bold 12px Georgia, serif";
        ctx.fillText(ln.name, x1 - 8, 188);
        ctx.fillText(Math.round(ln.obsNm) + " nm", x2 - 20, 244);
      });

      setTel([
        { k: "Redshift z", v: (r.z >= 0 ? "+" : "") + r.z.toFixed(3), tone: Math.abs(r.z - 0.5) <= 0.04 ? "is-ok" : "" },
        { k: "Hα Observed", v: r.lines[0].obsNm.toFixed(1) + " nm" },
        { k: "Velocity v/c", v: (r.beta >= 0 ? "+" : "") + r.beta.toFixed(3) + " c" },
        { k: "Band", v: r.lines[0].obsNm > 740 ? "Infrared" : (r.lines[0].obsNm < 380 ? "Ultraviolet" : "Visible") }
      ]);
      markQuest(1, r.questCleared);
    } else if (state.lab === 2) {
      const r = Core.solveBlackHole(p.bhMass, p.bhImpact);
      const cx = w * 0.56, cy = h * 0.54, pxPerRs = 28;
      const g = ctx.createRadialGradient(cx, cy, pxPerRs * 1.0, cx, cy, pxPerRs * 3.8);
      g.addColorStop(0, "#120c08"); g.addColorStop(0.32, "#f7c948"); g.addColorStop(0.62, "rgba(217,43,58,0.45)"); g.addColorStop(1, "rgba(20,56,166,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * 3.8, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "#ffe58f"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * 1.5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#ff707d";
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * r.bCrit, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#120c08"; ctx.strokeStyle = "#fffdf7"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const y0 = cy - r.bRs * pxPerRs;
      ctx.strokeStyle = r.captured ? "#ff6b78" : "#fffdf7"; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(30, y0);
      if (r.captured) {
        ctx.quadraticCurveTo(cx - pxPerRs * 1.8, y0, cx, cy);
      } else {
        const ang = Math.min(2.6, (r.deflectDeg * Math.PI) / 180);
        ctx.quadraticCurveTo(cx, y0, cx + Math.cos(ang) * 320, y0 + Math.sin(ang) * 320);
      }
      ctx.stroke();

      ctx.fillStyle = r.captured ? "#ffb3ba" : "#ffe58f"; ctx.font = "bold 15px Georgia, serif";
      ctx.fillText(r.captured ? "Photon Captured Inside Horizon (b ≤ 2.598 R_s)" : ("Gravitational Lensing Deflection α = " + r.deflectDeg.toFixed(1) + "°"), 24, 32);

      setTel([
        { k: "Schwarzschild R_s", v: r.rsKm.toFixed(1) + " km" },
        { k: "Photon Sphere", v: r.photonSphereKm.toFixed(1) + " km" },
        { k: "Deflection α", v: r.captured ? "Captured" : r.deflectDeg.toFixed(1) + "°", tone: r.captured ? "is-warn" : (r.deflectDeg > 45 ? "is-ok" : "") },
        { k: "ISCO (3 R_s)", v: r.iscoKm.toFixed(1) + " km" }
      ]);
      markQuest(2, r.questCleared);
    } else if (state.lab === 3) {
      const r = Core.solveRelativity(p.relBeta, p.relDist);
      const drawClock = function (cx, cy, label, yrs, col) {
        ctx.fillStyle = "rgba(255, 253, 247, 0.12)";
        ctx.beginPath(); ctx.arc(cx, cy, 76, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(cx, cy, 76, 0, Math.PI * 2); ctx.stroke();
        const ang = -Math.PI / 2 + (yrs * 0.8);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 56, cy + Math.sin(ang) * 56); ctx.stroke();
        ctx.fillStyle = "#fffdf7"; ctx.font = "bold 15px Georgia, serif";
        ctx.fillText(label, cx - 58, cy - 92);
        ctx.fillStyle = col; ctx.font = "bold 19px Georgia, serif";
        ctx.fillText(yrs.toFixed(2) + " yr", cx - 38, cy + 106);
      };
      drawClock(205, 190, "Earth Clock Δt", r.earthYears, "#f7c948");
      drawClock(545, 190, "Ship Clock Δτ", r.shipYears, "#fffdf7");

      const fullW = 580, conW = Math.max(24, fullW / r.gamma);
      ctx.fillStyle = "rgba(247, 201, 72, 0.28)"; ctx.fillRect(90, 356, fullW, 26);
      ctx.fillStyle = "#5ce089"; ctx.fillRect(90, 396, conW, 26);
      ctx.fillStyle = "#fffdf7"; ctx.font = "bold 13px Georgia, serif";
      ctx.fillText("Earth Rest Distance D = " + r.distLy.toFixed(2) + " ly", 98, 374);
      ctx.fillStyle = "#0e2876";
      ctx.fillText("Ship Contracted L' = " + r.contractedLy.toFixed(2) + " ly", 98, 414);

      setTel([
        { k: "Lorentz γ", v: r.gamma.toFixed(2) + "×" },
        { k: "Earth Time Δt", v: r.earthYears.toFixed(2) + " yr" },
        { k: "Ship Time Δτ", v: r.shipYears.toFixed(2) + " yr", tone: r.shipYears < 1.5 ? "is-ok" : "" },
        { k: "Contracted L'", v: r.contractedLy.toFixed(2) + " ly" }
      ]);
      markQuest(3, r.questCleared);
    } else if (state.lab === 4) {
      const r = Core.solveStarHR(p.starM, p.starAge);
      const padL = 62, padR = w - 34, padT = 46, padB = h - 46;
      ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 2.5; ctx.strokeRect(padL, padT, padR - padL, padB - padT);
      const mapX = function (tK) {
        const u = (Math.log10(40000) - Math.log10(Math.max(2500, Math.min(40000, tK)))) / (Math.log10(40000) - Math.log10(2500));
        return padL + u * (padR - padL);
      };
      const mapY = function (lum) {
        const v = (Math.log10(Math.max(1e-4, Math.min(1e6, lum))) + 4) / 10;
        return padB - v * (padB - padT);
      };

      ctx.strokeStyle = "rgba(255, 253, 247, 0.25)"; ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(mapX(32000), mapY(1e5)); ctx.lineTo(mapX(3200), mapY(0.01)); ctx.stroke();

      ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 3; ctx.beginPath();
      for (let k = 0; k <= 40; k++) {
        const pt = Core.solveStarHR(p.starM, k / 40);
        const px = mapX(pt.tempK), py = mapY(pt.lum);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const sx = mapX(r.tempK), sy = mapY(r.lum);
      const col = r.tempK > 10000 ? "#d7ecff" : (r.tempK > 5000 ? "#f7c948" : "#ff5c6a");
      ctx.fillStyle = col; ctx.strokeStyle = "#fffdf7"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx, sy, Math.max(8, Math.min(22, 6 + Math.log10(r.radiusSolar + 1) * 7)), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fffdf7"; ctx.font = "bold 14px Georgia, serif";
      ctx.fillText("H-R Diagram (Hot Left → Cool Right) · Stage: " + r.stage, padL, 30);

      setTel([
        { k: "Stage", v: r.stage.split(" ")[0] + " " + (r.stage.split(" ")[1] || "") },
        { k: "Radius", v: r.radiusSolar.toFixed(1) + " R_☉", tone: r.radiusSolar > 25 ? "is-ok" : "" },
        { k: "Surface Temp", v: Math.round(r.tempK) + " K" },
        { k: "Lifetime τ", v: r.lifeGyr < 0.1 ? (r.lifeGyr * 1000).toFixed(1) + " Myr" : r.lifeGyr.toFixed(2) + " Gyr" }
      ]);
      markQuest(4, r.questCleared);
    } else {
      const r = Core.solveExoplanet(p.exoRp, p.exoRs, p.exoAU, p.exoTs);
      const sx = w / 2, sy = 130, sRad = Math.min(82, 34 + r.rStarSolar * 34);
      const g = ctx.createRadialGradient(sx, sy, 8, sx, sy, sRad);
      g.addColorStop(0, "#fffdf7"); g.addColorStop(0.65, r.starTempK > 6000 ? "#cde4ff" : "#f7c948"); g.addColorStop(1, "#e67e22");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sRad, 0, Math.PI * 2); ctx.fill();
      const pRad = Math.max(5, sRad * Math.min(0.45, r.rPlanetEarth / (r.rStarSolar * 22)));
      ctx.fillStyle = "#16110e"; ctx.beginPath(); ctx.arc(sx + 14, sy + 6, pRad, 0, Math.PI * 2); ctx.fill();

      const gx = 55, gy = 250, gw = w - 110, gh = 175;
      ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 2.5; ctx.strokeRect(gx, gy, gw, gh);
      ctx.strokeStyle = "#fffdf7"; ctx.lineWidth = 3.5; ctx.beginPath();
      const dipPx = Math.min(gh * 0.72, Math.max(12, Math.log10(r.depthPpm + 1) * 30));
      for (let k = 0; k <= 100; k++) {
        const u = k / 100, px = gx + u * gw;
        let drop = 0;
        if (u > 0.30 && u < 0.70) {
          const edge = Math.min((u - 0.30) / 0.06, (0.70 - u) / 0.06, 1.0);
          drop = dipPx * edge;
        }
        const py = gy + 28 + drop;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = r.inHZ ? "#a3f7c4" : "#ffb3ba"; ctx.font = "bold 14px Georgia, serif";
      ctx.fillText("Transit Depth δ = " + r.depthPpm.toFixed(0) + " ppm  ·  T_eq = " + r.tEqK.toFixed(0) + " K (" + (r.inHZ ? "Habitable Zone ✓" : "Outside HZ") + ")", gx, gy - 12);

      setTel([
        { k: "Transit Depth", v: r.depthPpm.toFixed(0) + " ppm", tone: (r.depthPpm >= 50 && r.depthPpm <= 250) ? "is-ok" : "" },
        { k: "Equilibrium T", v: r.tEqK.toFixed(0) + " K", tone: r.inHZ ? "is-ok" : "is-warn" },
        { k: "Habitable Zone", v: r.inHZ ? "Liquid Water" : "Extreme", tone: r.inHZ ? "is-ok" : "is-warn" },
        { k: "Radius Ratio", v: (Math.sqrt(r.depthFrac) * 100).toFixed(2) + "%" }
      ]);
      markQuest(5, r.questCleared);
    }
  }

  function renderTabs() {
    clear(labRail);
    LABS.forEach(function (l, idx) {
      const b = el("button", "paper-tab" + (idx === state.lab ? " is-active" : ""));
      b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", idx === state.lab ? "true" : "false");
      b.setAttribute("data-lab", String(idx));
      b.appendChild(el("span", "tab-num", l.code));
      b.appendChild(el("span", "tab-title", l.short));
      b.addEventListener("click", function () { state.lab = idx; renderTabs(); buildControls(); renderLab(); });
      labRail.appendChild(b);
    });
  }

  const switchList = document.getElementById("switchList");
  const switchDetail = document.getElementById("switchDetail");
  function renderSwitchboard() {
    clear(switchList);
    SWITCHBOARD.forEach(function (it, idx) {
      const b = el("button", "switch-btn" + (idx === state.switchIdx ? " is-active" : ""));
      b.type = "button"; b.appendChild(el("strong", "", it.device)); b.appendChild(el("span", "", it.tag));
      b.addEventListener("click", function () { state.switchIdx = idx; renderSwitchboard(); });
      switchList.appendChild(b);
    });
    const cur = SWITCHBOARD[state.switchIdx];
    clear(switchDetail);
    switchDetail.appendChild(el("p", "switch-tag", cur.tag));
    switchDetail.appendChild(el("h3", "", cur.device));
    switchDetail.appendChild(el("p", "", cur.body));
    const eqBox = el("div", "editorial-eq");
    appendNodes(eqBox, buildSwitchEq(state.switchIdx));
    switchDetail.appendChild(eqBox);
    const btn = el("button", "btn-lapis", "Load \"" + cur.device + "\" in Atlas ↑");
    btn.type = "button";
    btn.addEventListener("click", function () {
      state.lab = cur.lab; Object.assign(state.params, cur.preset);
      renderTabs(); buildControls(); renderLab();
      document.getElementById("observatory-dome").scrollIntoView({ behavior: "smooth" });
    });
    switchDetail.appendChild(btn);
  }

  const seedInp = document.getElementById("seedInp");
  const battleBox = document.getElementById("battleBox");
  const battleKey = document.getElementById("battleKey");
  const bSeedStat = document.getElementById("bSeedStat");
  const bQStat = document.getElementById("bQStat");
  const bScoreStat = document.getElementById("bScoreStat");
  const bStreakStat = document.getElementById("bStreakStat");

  function loadBattle(sVal) {
    const s = Math.max(1000, Math.min(9999999, parseInt(sVal, 10) || 314159));
    state.seed = s; state.battleQs = Core.buildBattle(s);
    state.battlePos = 0; state.battleScore = 0; state.battleStreak = 0; state.battleAnswered = false;
    seedInp.value = String(s);
    renderBattle();
    clear(battleKey);
    battleKey.appendChild(el("strong", "", "Teacher Answer Key — Seed " + s));
    const ol = document.createElement("ol");
    state.battleQs.forEach(function (q) { ol.appendChild(el("li", "", q.topic + ": " + q.choices[q.answerIdx] + " — " + q.explain)); });
    battleKey.appendChild(ol);
  }

  function renderBattle() {
    bSeedStat.textContent = String(state.seed);
    bQStat.textContent = Math.min(state.battlePos + 1, state.battleQs.length) + " / " + state.battleQs.length;
    bScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
    bStreakStat.textContent = state.battleStreak + "×";
    clear(battleBox);
    if (state.battlePos >= state.battleQs.length) {
      battleBox.appendChild(el("h3", "", "Astrophysics Round Complete — Score " + state.battleScore + " / " + state.battleQs.length));
      const rep = el("button", "btn-lapis", "Replay This Seed"); rep.type = "button";
      rep.addEventListener("click", function () { loadBattle(state.seed); });
      battleBox.appendChild(rep);
      return;
    }
    const q = state.battleQs[state.battlePos];
    battleBox.appendChild(el("p", "switch-tag", "Question " + (state.battlePos + 1) + " · " + q.topic));
    battleBox.appendChild(el("h3", "", q.prompt));
    const opts = el("div", "battle-opts");
    const fb = el("div", "battle-fb"); fb.hidden = true;
    q.choices.forEach(function (ch, idx) {
      const b = el("button", "battle-opt", String.fromCharCode(65 + idx) + ". " + ch); b.type = "button";
      b.addEventListener("click", function () {
        if (state.battleAnswered) return;
        state.battleAnswered = true;
        opts.querySelectorAll("button")[q.answerIdx].classList.add("is-right");
        if (idx === q.answerIdx) { state.battleScore += 1; state.battleStreak += 1; fb.textContent = "Correct — " + q.explain; }
        else { b.classList.add("is-wrong"); state.battleStreak = 0; fb.textContent = "Explanation — " + q.explain; }
        bScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
        bStreakStat.textContent = state.battleStreak + "×";
        fb.hidden = false;
        const nxt = el("button", "btn-saffron", state.battlePos + 1 < state.battleQs.length ? "Next Question →" : "Finish Round →");
        nxt.type = "button"; nxt.style.marginTop = "12px";
        nxt.addEventListener("click", function () { state.battlePos += 1; state.battleAnswered = false; renderBattle(); });
        battleBox.appendChild(nxt);
      });
      opts.appendChild(b);
    });
    battleBox.appendChild(opts); battleBox.appendChild(fb);
  }

  document.getElementById("loadSeedBtn").addEventListener("click", function () { loadBattle(seedInp.value); });
  document.getElementById("rollSeedBtn").addEventListener("click", function () { loadBattle(Math.floor(100000 + Math.random() * 899999)); });
  document.getElementById("toggleKeyBtn").addEventListener("click", function () { battleKey.hidden = !battleKey.hidden; });
  document.getElementById("copyUrlBtn").addEventListener("click", function () {
    const u = window.location.origin + window.location.pathname + "?battle=" + state.seed;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).catch(function () {});
    this.textContent = "Copied ?battle=" + state.seed;
    const btn = this; setTimeout(function () { btn.textContent = "Copy Class Link"; }, 1800);
  });

  renderTabs(); buildControls(); renderLab(); renderSwitchboard();
  loadBattle(new URLSearchParams(window.location.search).get("battle") || 314159);
})();
