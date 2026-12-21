/* PRISM Wing VIII · Astronomy, Relativity & Orbital Astrophysics UI + Canvas Renderers
 * Strict safe textContent / createElement DOM construction only.
 */
(function () {
  "use strict";
  const Core = window.NspAstroCore;
  if (!Core) return;

  const STORAGE_KEY = "nsp_wing8_astro_quests_v1";
  const state = {
    lab: 0,
    cleared: {},
    params: {
      // ASTRO 01 (starts at Earth -> Venus/Jupiter so student actively tunes Mars 1.0 -> 1.52 AU!)
      r1: 1.0, r2: 2.8,
      // ASTRO 02 (starts at beta = 0.12 so student tunes to z = 0.50!)
      dopBeta: 0.12,
      // ASTRO 03 (starts at safe wide impact b = 6.0 R_s so student skims 2.6-3.3 R_s!)
      bhMass: 15, bhImpact: 6.0,
      // ASTRO 04 (starts at v = 0.50c, D = 8.0 ly so student dials Proxima 4.24 ly < 1.5 yr!)
      relBeta: 0.50, relDist: 8.0,
      // ASTRO 05 (starts at young Main Sequence 0.25 age so student evolves Sun to Red Giant!)
      starM: 1.0, starAge: 0.25,
      // ASTRO 06 (starts at Hot Jupiter so student hunts Earth-size HZ planet!)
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

  const LABS = [
    {
      code: "ASTRO 01", short: "Hohmann Orbits",
      title: "ASTRO 01 · Heliocentric Hohmann Transfer Orbit Planner",
      eq: "Δv_tot = |v_t1−v_1| + |v_2−v_t2| | T = π√(a³/μ)",
      quest: "Plan a fuel-optimal Earth (1.0 AU) → Mars (1.52 AU) transfer ellipse keeping total Δv strictly under 6.0 km/s.",
      intuition: "Rockets never fly straight lines between planets. A Hohmann ellipse kisses Earth's orbit at perihelion and Mars's orbit at aphelion, trading speed for minimum propellant."
    },
    {
      code: "ASTRO 02", short: "Doppler & Redshift",
      title: "ASTRO 02 · Relativistic Doppler Shift & Balmer Spectrum",
      eq: "1 + z = √((1 + β) / (1 − β)) | λ_obs = (1 + z)λ_rest",
      quest: "Dial radial velocity β = v/c to match a distant quasar's redshift z = 0.50 ± 0.04 (shifting Hα into the infrared).",
      intuition: "Space stretches or compresses starlight waves. Receding galaxies shift Hydrogen's crimson Hα fingerprint (656 nm) deep into infrared — exactly why JWST observes in IR."
    },
    {
      code: "ASTRO 03", short: "Black Hole Lensing",
      title: "ASTRO 03 · Schwarzschild Black Hole & Photon Deflection",
      eq: "R_s = 2GM/c² | r_ph = 1.5 R_s | b_crit = 2.598 R_s",
      quest: "Aim a photon ray just outside the critical capture radius (b = 2.6–3.3 R_s) to bend starlight > 45° without falling in!",
      intuition: "Gravity curves spacetime itself. Any photon crossing inside impact parameter b_crit = 2.598 R_s spirals irreversibly into the event horizon; skimming outside creates glowing Einstein rings."
    },
    {
      code: "ASTRO 04", short: "Twin Paradox",
      title: "ASTRO 04 · Special Relativity Time Dilation & Contraction",
      eq: "γ = 1/√(1 − β²) | Δτ = Δt / γ | L' = D / γ",
      quest: "Fly to Proxima Centauri (4.24 ± 0.3 ly) in strictly under 1.5 years of onboard starship proper time!",
      intuition: "Near light speed, Earth clocks watch your trip take over 4.4 years — yet from your cockpit, interstellar distance Lorentz-contracts by γ so your wristwatch ticks far less time."
    },
    {
      code: "ASTRO 05", short: "H-R Star Lifecycle",
      title: "ASTRO 05 · Hertzsprung-Russell Stellar Evolution Diagram",
      eq: "L ∝ M^3.5 | τ ∝ M^(−2.5) | R = √(L/L_☉)·(T_☉/T)²",
      quest: "Evolve a 1.0 M_☉ Sun-like star onto the Red Giant Branch (R > 25 R_☉ and surface T < 4,200 K).",
      intuition: "Massive blue stars burn fuel thousands of times faster and die as supernovae in millions of years; our Sun calmly fuses hydrogen for 10 billion years before swelling into a Red Giant and fading to a White Dwarf."
    },
    {
      code: "ASTRO 06", short: "Exoplanet Transits",
      title: "ASTRO 06 · Exoplanet Transit Light Curve & Habitable Zone",
      eq: "δ = (R_p / R_*)² | T_eq = T_*√(R_*/2a)(1−A)^0.25",
      quest: "Discover an Earth-sized Habitable-Zone transit: dip depth 50–250 ppm AND equilibrium temp 245–305 K!",
      intuition: "Space telescopes like Kepler and TESS spot distant worlds by catching tiny periodic dips in starlight. An Earth crossing a Sun-like star dims it by just 84 parts per million!"
    }
  ];

  const SWITCHBOARD = [
    {
      device: "NASA Mars Launch Windows (Every 26 Months)",
      tag: "ASTRO 01 · HOHMANN TRANSFERS",
      lab: 0,
      preset: { r1: 1.0, r2: 1.52 },
      formula: "Δv_Earth→Mars ≈ 5.59 km/s   |   Cruise ≈ 259 days",
      body: "Perseverance, Curiosity, and future crewed ships all ride Hohmann-like transfer ellipses timed when Mars leads Earth by ~44°, slashing fuel mass by more than half."
    },
    {
      device: "James Webb Space Telescope (JWST) Infrared Eyes",
      tag: "ASTRO 02 · COSMOLOGICAL REDSHIFT",
      lab: 1,
      preset: { dopBeta: 0.385 },
      formula: "λ_obs = (1 + z) · λ_rest   |   1 + z = √((1+β)/(1−β))",
      body: "Early galaxies formed just 300 million years after the Big Bang are so strongly redshifted (z > 10) that visible blue starlight arrives at Earth stretched completely into mid-infrared."
    },
    {
      device: "Event Horizon Telescope (M87* & Sgr A* Shadow)",
      tag: "ASTRO 03 · GRAVITATIONAL LENSING",
      lab: 2,
      preset: { bhMass: 30, bhImpact: 2.85 },
      formula: "R_shadow = (3√3 / 2) R_s ≈ 2.598 R_s",
      body: "By linking radio dishes across Earth into a planet-sized interferometer, astronomers imaged the bright golden ring of photons skimming right outside M87*'s 2.598 R_s capture boundary."
    },
    {
      device: "GPS Satellites & Relativistic Clock Drift",
      tag: "ASTRO 04 · SPECIAL & GENERAL RELATIVITY",
      lab: 3,
      preset: { relBeta: 0.95, relDist: 4.24 },
      formula: "γ = 1 / √(1 − v²/c²)   |   GPS net drift = +38.6 µs/day",
      body: "Without Einstein's special + general relativity clock corrections built right into GPS receivers, satellite time would drift by 38 microseconds every day — breaking Google Maps by ~11 km daily!"
    },
    {
      device: "Our Sun's 10-Billion-Year Future",
      tag: "ASTRO 05 · H-R STELLAR EVOLUTION",
      lab: 4,
      preset: { starM: 1.0, starAge: 0.85 },
      formula: "τ_MS ≈ 10 Gyr · (M / M_☉)^(-2.5)",
      body: "At 4.6 billion years old, our Sun is nearly halfway through its calm Main-Sequence hydrogen phase. In ~5 billion years, core hydrogen exhaustion will puff its outer layers past Mercury and Venus."
    },
    {
      device: "NASA TESS & Kepler Exoplanet Hunting",
      tag: "ASTRO 06 · TRANSIT PHOTOMETRY",
      lab: 5,
      preset: { exoRp: 1.1, exoRs: 1.0, exoAU: 1.0, exoTs: 5778 },
      formula: "δ = (R_p / R_*)²   (Earth across Sun ≈ 84 ppm)",
      body: "Finding an Earth twin from light-years away is like measuring a fruit fly crossing a distant stadium floodlight — detecting an 0.0084% brightness dip repeated once every 365 days."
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
    dialNum.textContent = cnt + " / 6";
    clear(pipRow);
    LABS.forEach(function (l, i) {
      pipRow.appendChild(el("span", "pip" + (state.cleared[i] ? " is-cleared" : ""), l.code + (state.cleared[i] ? " ✓" : "")));
    });
    const done = !!state.cleared[idx];
    questCard.className = "quest-card" + (done ? " is-cleared" : "");
    questTag.textContent = done ? (LABS[idx].code + " BOSS QUEST · VERIFIED ✓") : (LABS[idx].code + " BOSS QUEST · LIVE TARGET");
    questDesc.textContent = LABS[idx].quest;
  }

  function addSlider(container, label, min, max, step, val, fmt, onChange) {
    const row = el("div", "ctrl-row");
    const lab = el("label");
    lab.appendChild(el("span", "", label));
    const spV = el("span", "ctrl-val", fmt(val));
    lab.appendChild(spV);
    const inp = document.createElement("input");
    inp.type = "range"; inp.min = String(min); inp.max = String(max); inp.step = String(step); inp.value = String(val);
    inp.addEventListener("input", function () {
      const nv = parseFloat(inp.value);
      spV.textContent = fmt(nv);
      onChange(nv);
      renderLab();
    });
    row.appendChild(lab); row.appendChild(inp); container.appendChild(row);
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
      const box = el("div", "tel-cell");
      box.appendChild(el("span", "tel-k", c.k));
      box.appendChild(el("span", "tel-v" + (c.tone ? " " + c.tone : ""), c.v));
      telStrip.appendChild(box);
    });
  }

  function buildControls() {
    const p = state.params, i = state.lab;
    scopeTitle.textContent = LABS[i].title;
    scopeEq.textContent = LABS[i].eq;
    intuitionBox.textContent = LABS[i].intuition;
    clear(ctrlList); clear(presetBar);

    if (i === 0) {
      addSlider(ctrlList, "Departure Orbit r₁ (AU)", 0.5, 2.0, 0.02, p.r1, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.r1 = v; });
      addSlider(ctrlList, "Target Orbit r₂ (AU)", 0.7, 5.2, 0.02, p.r2, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.r2 = v; });
      setPresets([
        { label: "Earth → Mars (1.52 AU)", apply: function () { p.r1 = 1.0; p.r2 = 1.52; } },
        { label: "Earth → Jupiter (5.2 AU)", apply: function () { p.r1 = 1.0; p.r2 = 5.2; } },
        { label: "Earth → Venus (0.72 AU)", apply: function () { p.r1 = 1.0; p.r2 = 0.72; } }
      ]);
    } else if (i === 1) {
      addSlider(ctrlList, "Radial Velocity β = v/c", -0.80, 0.85, 0.005, p.dopBeta, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(3) + " c"; }, function (v) { p.dopBeta = v; });
      setPresets([
        { label: "Approaching (−0.35c)", apply: function () { p.dopBeta = -0.35; } },
        { label: "Quasar z = 0.50 (+0.385c)", apply: function () { p.dopBeta = 0.385; } },
        { label: "Deep IR (+0.75c)", apply: function () { p.dopBeta = 0.75; } }
      ]);
    } else if (i === 2) {
      addSlider(ctrlList, "Black Hole Mass (M_☉)", 3, 100, 1, p.bhMass, function (v) { return v.toFixed(0) + " M_☉"; }, function (v) { p.bhMass = v; });
      addSlider(ctrlList, "Photon Impact b (R_s)", 1.5, 8.0, 0.05, p.bhImpact, function (v) { return v.toFixed(2) + " R_s"; }, function (v) { p.bhImpact = v; });
      setPresets([
        { label: "Captured (< 2.60 R_s)", apply: function () { p.bhImpact = 2.1; } },
        { label: "Einstein Ring Skim (2.85 R_s)", apply: function () { p.bhImpact = 2.85; } },
        { label: "Weak Lensing (6.5 R_s)", apply: function () { p.bhImpact = 6.5; } }
      ]);
    } else if (i === 3) {
      addSlider(ctrlList, "Starship Speed β = v/c", 0.10, 0.99, 0.005, p.relBeta, function (v) { return v.toFixed(3) + " c"; }, function (v) { p.relBeta = v; });
      addSlider(ctrlList, "Star Distance D (ly)", 1.0, 25.0, 0.04, p.relDist, function (v) { return v.toFixed(2) + " ly"; }, function (v) { p.relDist = v; });
      setPresets([
        { label: "Proxima Centauri (4.24 ly @ 0.96c)", apply: function () { p.relDist = 4.24; p.relBeta = 0.96; } },
        { label: "Sirius (8.6 ly @ 0.985c)", apply: function () { p.relDist = 8.6; p.relBeta = 0.985; } }
      ]);
    } else if (i === 4) {
      addSlider(ctrlList, "Stellar Mass (M_☉)", 0.3, 30.0, 0.1, p.starM, function (v) { return v.toFixed(1) + " M_☉"; }, function (v) { p.starM = v; });
      addSlider(ctrlList, "Lifecycle Stage (0 → 1)", 0.05, 0.98, 0.01, p.starAge, function (v) { return Math.round(v * 100) + "%"; }, function (v) { p.starAge = v; });
      setPresets([
        { label: "Sun Today (1.0 M_☉, 46%)", apply: function () { p.starM = 1.0; p.starAge = 0.46; } },
        { label: "Sun Red Giant (86%)", apply: function () { p.starM = 1.0; p.starAge = 0.86; } },
        { label: "Blue Giant → Black Hole", apply: function () { p.starM = 25.0; p.starAge = 0.95; } }
      ]);
    } else {
      addSlider(ctrlList, "Planet Radius (R_⊕)", 0.5, 13.0, 0.1, p.exoRp, function (v) { return v.toFixed(1) + " R_⊕"; }, function (v) { p.exoRp = v; });
      addSlider(ctrlList, "Star Radius (R_☉)", 0.3, 1.8, 0.05, p.exoRs, function (v) { return v.toFixed(2) + " R_☉"; }, function (v) { p.exoRs = v; });
      addSlider(ctrlList, "Orbit Semi-Major a (AU)", 0.05, 2.2, 0.05, p.exoAU, function (v) { return v.toFixed(2) + " AU"; }, function (v) { p.exoAU = v; });
      addSlider(ctrlList, "Star Temp T_* (K)", 3200, 7200, 100, p.exoTs, function (v) { return v.toFixed(0) + " K"; }, function (v) { p.exoTs = v; });
      setPresets([
        { label: "Earth-Sun Twin (84 ppm)", apply: function () { p.exoRp = 1.0; p.exoRs = 1.0; p.exoAU = 1.0; p.exoTs = 5778; } },
        { label: "Hot Jupiter (10,000 ppm)", apply: function () { p.exoRp = 11.2; p.exoRs = 1.0; p.exoAU = 0.05; p.exoTs = 5800; } }
      ]);
    }
  }

  function drawStarfield(w, h) {
    ctx.fillStyle = "#020510";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 246, 207, 0.55)";
    for (let s = 0; s < 55; s++) {
      const sx = ((s * 137) % (w - 20)) + 10;
      const sy = ((s * 97 + 31) % (h - 20)) + 10;
      ctx.fillRect(sx, sy, (s % 3 === 0 ? 2 : 1.3), (s % 3 === 0 ? 2 : 1.3));
    }
  }

  function nmToColor(nm) {
    if (nm < 380) return "#9d4edd";
    if (nm < 450) return "#4cc9f0";
    if (nm < 495) return "#00f5ff";
    if (nm < 570) return "#00e676";
    if (nm < 595) return "#f5c542";
    if (nm < 625) return "#ff8800";
    if (nm <= 740) return "#ff2e7e";
    return "#b8144c";
  }

  function renderLab() {
    const w = canvas.width, h = canvas.height, p = state.params;
    drawStarfield(w, h);

    if (state.lab === 0) {
      const r = Core.solveHohmann(p.r1, p.r2);
      const cx = w / 2, cy = h / 2 + 12;
      const maxAU = Math.max(r.r1AU, r.r2AU, 2.0);
      const sc = 175 / maxAU;
      const rad1 = r.r1AU * sc, rad2 = r.r2AU * sc;

      // Sun glow
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 26);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.4, "#f5c542"); g.addColorStop(1, "rgba(245,197,66,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();

      // Departure & target circular orbits
      ctx.strokeStyle = "#00f5ff"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, cy, rad1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, cy, rad2, 0, Math.PI * 2); ctx.stroke();

      // Hohmann Transfer Half-Ellipse (from perihelion left to aphelion right)
      const aPx = 0.5 * (rad1 + rad2);
      const cPx = 0.5 * Math.abs(rad2 - rad1);
      const bPx = Math.sqrt(Math.max(10, aPx * aPx - cPx * cPx));
      const eCx = r.r2AU >= r.r1AU ? (cx + cPx) : (cx - cPx);
      ctx.strokeStyle = "#00e676"; ctx.lineWidth = 3.5; ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.ellipse(eCx, cy, aPx, bPx, 0, Math.PI, 0, false);
      ctx.stroke(); ctx.setLineDash([]);

      // Burn 1 & Burn 2 dots
      ctx.fillStyle = "#00f5ff"; ctx.beginPath(); ctx.arc(cx - rad1, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff2e7e"; ctx.beginPath(); ctx.arc(cx + rad2, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffe699"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("BURN 1 (Δv₁=" + r.dv1.toFixed(2) + " km/s)", 26, 30);
      ctx.fillText("BURN 2 (Δv₂=" + r.dv2.toFixed(2) + " km/s)", w - 235, 30);

      setTel([
        { k: "TOTAL Δv", v: r.dvTotal.toFixed(2) + " km/s", tone: r.dvTotal < 6.0 ? "is-ok" : "" },
        { k: "CRUISE TIME", v: r.transferDays.toFixed(0) + " days" },
        { k: "BURN 1 / BURN 2", v: r.dv1.toFixed(2) + " / " + r.dv2.toFixed(2) },
        { k: "PHASE ANGLE", v: r.phaseAngleDeg.toFixed(1) + "°" }
      ]);
      markQuest(0, r.questCleared);
    } else if (state.lab === 1) {
      const r = Core.solveDoppler(p.dopBeta);
      const barL = 50, barR = w - 50, barW = barR - barL;
      const mapNm = function (nm) { return barL + Math.max(0, Math.min(1, (nm - 200) / 1200)) * barW; };

      // Rest Balmer spectrum strip
      ctx.fillStyle = "#09142e"; ctx.fillRect(barL, 86, barW, 84);
      ctx.strokeStyle = "#f5c542"; ctx.strokeRect(barL, 86, barW, 84);
      ctx.fillStyle = "#ffe699"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("REST LABORATORY HYDROGEN BALMER LINES (200 nm UV → 1400 nm IR)", barL, 74);

      // Observed shifted spectrum strip
      ctx.fillStyle = "#09142e"; ctx.fillRect(barL, 250, barW, 84);
      ctx.strokeStyle = "#00f5ff"; ctx.strokeRect(barL, 250, barW, 84);
      ctx.fillStyle = "#00f5ff";
      ctx.fillText("OBSERVED GALAXY SPECTRUM (" + r.regime + " · z = " + (r.z >= 0 ? "+" : "") + r.z.toFixed(3) + ")", barL, 238);

      // Visible 380-740nm band marker
      const vx1 = mapNm(380), vx2 = mapNm(740);
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.fillRect(vx1, 86, vx2 - vx1, 84); ctx.fillRect(vx1, 250, vx2 - vx1, 84);
      ctx.fillStyle = "#00e676"; ctx.font = "bold 11px Consolas, monospace";
      ctx.fillText("VISIBLE (380–740 nm)", vx1 + 6, 354);
      ctx.fillStyle = "#ff2e7e"; ctx.fillText("INFRARED (JWST > 740 nm) →", vx2 + 12, 354);

      r.lines.forEach(function (ln) {
        const x1 = mapNm(ln.restNm), x2 = mapNm(ln.obsNm);
        ctx.strokeStyle = nmToColor(ln.restNm); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, 86); ctx.lineTo(x1, 170); ctx.stroke();
        ctx.strokeStyle = nmToColor(ln.obsNm); ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(x2, 250); ctx.lineTo(x2, 334); ctx.stroke();
        // Shift arrow connector
        ctx.strokeStyle = "rgba(245, 197, 66, 0.5)"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(x1, 170); ctx.lineTo(x2, 250); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px Consolas, monospace";
        ctx.fillText(ln.name, x1 - 8, 186);
        ctx.fillText(Math.round(ln.obsNm) + "nm", x2 - 18, 245);
      });

      setTel([
        { k: "REDSHIFT z", v: (r.z >= 0 ? "+" : "") + r.z.toFixed(3), tone: Math.abs(r.z - 0.5) <= 0.04 ? "is-ok" : "" },
        { k: "Hα OBSERVED", v: r.lines[0].obsNm.toFixed(1) + " nm" },
        { k: "VELOCITY v/c", v: (r.beta >= 0 ? "+" : "") + r.beta.toFixed(3) + " c" },
        { k: "BAND SHIFT", v: r.lines[0].obsNm > 740 ? "INFRARED" : (r.lines[0].obsNm < 380 ? "UV" : "VISIBLE") }
      ]);
      markQuest(1, r.questCleared);
    } else if (state.lab === 2) {
      const r = Core.solveBlackHole(p.bhMass, p.bhImpact);
      const cx = w * 0.56, cy = h * 0.54, pxPerRs = 28;
      // Glowing golden accretion halo
      const g = ctx.createRadialGradient(cx, cy, pxPerRs * 1.0, cx, cy, pxPerRs * 3.8);
      g.addColorStop(0, "#000000"); g.addColorStop(0.32, "#f5c542"); g.addColorStop(0.6, "rgba(255,46,126,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * 3.8, 0, Math.PI * 2); ctx.fill();

      // Photon sphere 1.5 R_s & critical capture 2.598 R_s
      ctx.strokeStyle = "#f5c542"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * 1.5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#ff2e7e";
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs * r.bCrit, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Event horizon black circle
      ctx.fillStyle = "#000000"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, pxPerRs, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Photon ray from left at y = cy - b * pxPerRs
      const y0 = cy - r.bRs * pxPerRs;
      ctx.strokeStyle = r.captured ? "#ff2e7e" : "#00f5ff"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(30, y0);
      if (r.captured) {
        ctx.quadraticCurveTo(cx - pxPerRs * 1.8, y0, cx, cy);
      } else {
        const ang = Math.min(2.6, (r.deflectDeg * Math.PI) / 180);
        const endX = cx + Math.cos(ang) * 320;
        const endY = y0 + Math.sin(ang) * 320;
        ctx.quadraticCurveTo(cx, y0, endX, endY);
      }
      ctx.stroke();

      ctx.fillStyle = r.captured ? "#ff2e7e" : "#00e676"; ctx.font = "bold 14px Consolas, monospace";
      ctx.fillText(r.captured ? "PHOTON CAPTURED INSIDE HORIZON (b ≤ 2.598 R_s)" : ("GRAVITATIONAL LENSING DEFLECTION α = " + r.deflectDeg.toFixed(1) + "°"), 26, 30);

      setTel([
        { k: "SCHWARZSCHILD R_s", v: r.rsKm.toFixed(1) + " km" },
        { k: "PHOTON SPHERE", v: r.photonSphereKm.toFixed(1) + " km" },
        { k: "DEFLECTION α", v: r.captured ? "CAPTURED" : r.deflectDeg.toFixed(1) + "°", tone: r.captured ? "is-warn" : (r.deflectDeg > 45 ? "is-ok" : "") },
        { k: "ISCO (3 R_s)", v: r.iscoKm.toFixed(1) + " km" }
      ]);
      markQuest(2, r.questCleared);
    } else if (state.lab === 3) {
      const r = Core.solveRelativity(p.relBeta, p.relDist);
      // Dual relativistic clocks + Lorentz length contraction ruler
      const drawClock = function (cx, cy, label, yrs, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 74, 0, Math.PI * 2); ctx.stroke();
        const ang = -Math.PI / 2 + (yrs * 0.8);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 56, cy + Math.sin(ang) * 56); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 15px Consolas, monospace";
        ctx.fillText(label, cx - 56, cy - 90);
        ctx.fillStyle = col; ctx.font = "bold 18px Consolas, monospace";
        ctx.fillText(yrs.toFixed(2) + " yr", cx - 40, cy + 104);
      };
      drawClock(205, 190, "EARTH CLOCK Δt", r.earthYears, "#f5c542");
      drawClock(545, 190, "SHIP CLOCK Δτ", r.shipYears, "#00f5ff");

      // Contracted distance bar
      const fullW = 580, conW = Math.max(18, fullW / r.gamma);
      ctx.fillStyle = "rgba(245,197,66,0.22)"; ctx.fillRect(90, 356, fullW, 24);
      ctx.fillStyle = "#00e676"; ctx.fillRect(90, 396, conW, 24);
      ctx.fillStyle = "#ffe699"; ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText("Earth Rest Distance D = " + r.distLy.toFixed(2) + " ly", 96, 372);
      ctx.fillStyle = "#040610";
      ctx.fillText("Ship Contracted L' = " + r.contractedLy.toFixed(2) + " ly", 96, 412);

      setTel([
        { k: "LORENTZ γ", v: r.gamma.toFixed(2) + "×" },
        { k: "EARTH TIME Δt", v: r.earthYears.toFixed(2) + " yr" },
        { k: "SHIP TIME Δτ", v: r.shipYears.toFixed(2) + " yr", tone: r.shipYears < 1.5 ? "is-ok" : "" },
        { k: "CONTRACTED L'", v: r.contractedLy.toFixed(2) + " ly" }
      ]);
      markQuest(3, r.questCleared);
    } else if (state.lab === 4) {
      const r = Core.solveStarHR(p.starM, p.starAge);
      const padL = 62, padR = w - 34, padT = 46, padB = h - 46;
      ctx.strokeStyle = "#f5c542"; ctx.strokeRect(padL, padT, padR - padL, padB - padT);
      // H-R axis: Temperature HOT left (40,000K) -> COOL right (2,500K) log scale; Luminosity log10(L) -4 to +6
      const mapX = function (tK) {
        const u = (Math.log10(40000) - Math.log10(Math.max(2500, Math.min(40000, tK)))) / (Math.log10(40000) - Math.log10(2500));
        return padL + u * (padR - padL);
      };
      const mapY = function (lum) {
        const v = (Math.log10(Math.max(1e-4, Math.min(1e6, lum))) + 4) / 10;
        return padB - v * (padB - padT);
      };

      // Main sequence diagonal band
      ctx.strokeStyle = "rgba(0, 245, 255, 0.32)"; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.moveTo(mapX(32000), mapY(1e5)); ctx.lineTo(mapX(3200), mapY(0.01)); ctx.stroke();

      // Plot evolutionary track for current mass
      ctx.strokeStyle = "#ff2e7e"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let k = 0; k <= 40; k++) {
        const pt = Core.solveStarHR(p.starM, k / 40);
        const px = mapX(pt.tempK), py = mapY(pt.lum);
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current star glowing dot
      const sx = mapX(r.tempK), sy = mapY(r.lum);
      const col = r.tempK > 10000 ? "#00f5ff" : (r.tempK > 5000 ? "#f5c542" : "#ff2e7e");
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx, sy, Math.max(7, Math.min(22, 6 + Math.log10(r.radiusSolar + 1) * 7)), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("H-R DIAGRAM (HOT BLUE LEFT → COOL RED RIGHT) · STAGE: " + r.stage, padL, 28);

      setTel([
        { k: "STAGE", v: r.stage.split(" ")[0] + " " + (r.stage.split(" ")[1] || "") },
        { k: "RADIUS", v: r.radiusSolar.toFixed(1) + " R_☉", tone: r.radiusSolar > 25 ? "is-ok" : "" },
        { k: "TEMP T_eff", v: Math.round(r.tempK) + " K" },
        { k: "LIFETIME τ", v: r.lifeGyr < 0.1 ? (r.lifeGyr * 1000).toFixed(1) + " Myr" : r.lifeGyr.toFixed(2) + " Gyr" }
      ]);
      markQuest(4, r.questCleared);
    } else {
      const r = Core.solveExoplanet(p.exoRp, p.exoRs, p.exoAU, p.exoTs);
      // Top: Star disk + transiting planet silhouette
      const sx = w / 2, sy = 130, sRad = Math.min(82, 34 + r.rStarSolar * 34);
      const g = ctx.createRadialGradient(sx, sy, 8, sx, sy, sRad);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.65, r.starTempK > 6000 ? "#00f5ff" : "#f5c542"); g.addColorStop(1, "#ff6600");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sRad, 0, Math.PI * 2); ctx.fill();
      const pRad = Math.max(4, sRad * Math.min(0.45, r.rPlanetEarth / (r.rStarSolar * 22)));
      ctx.fillStyle = "#040610"; ctx.beginPath(); ctx.arc(sx + 14, sy + 6, pRad, 0, Math.PI * 2); ctx.fill();

      // Bottom: Transit Photometry Light Curve
      const gx = 55, gy = 250, gw = w - 110, gh = 175;
      ctx.strokeStyle = "#f5c542"; ctx.strokeRect(gx, gy, gw, gh);
      ctx.strokeStyle = "#00f5ff"; ctx.lineWidth = 3.2; ctx.beginPath();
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
      ctx.fillStyle = r.inHZ ? "#00e676" : "#ff2e7e"; ctx.font = "bold 13px Consolas, monospace";
      ctx.fillText("TRANSIT DEPTH δ = " + r.depthPpm.toFixed(0) + " ppm  |  T_eq = " + r.tEqK.toFixed(0) + " K (" + (r.inHZ ? "HABITABLE ZONE ✓" : "OUTSIDE HZ") + ")", gx, gy - 10);

      setTel([
        { k: "TRANSIT DEPTH", v: r.depthPpm.toFixed(0) + " ppm", tone: (r.depthPpm >= 50 && r.depthPpm <= 250) ? "is-ok" : "" },
        { k: "EQUILIBRIUM T", v: r.tEqK.toFixed(0) + " K", tone: r.inHZ ? "is-ok" : "is-warn" },
        { k: "HABITABLE ZONE", v: r.inHZ ? "LIQUID H₂O" : "EXTREME", tone: r.inHZ ? "is-ok" : "is-warn" },
        { k: "RADIUS RATIO", v: (Math.sqrt(r.depthFrac) * 100).toFixed(2) + "%" }
      ]);
      markQuest(5, r.questCleared);
    }
  }

  function renderTabs() {
    clear(labRail);
    LABS.forEach(function (l, idx) {
      const b = el("button", "lab-tab" + (idx === state.lab ? " is-active" : ""));
      b.type = "button"; b.setAttribute("data-lab", String(idx));
      b.appendChild(el("strong", "", l.code)); b.appendChild(el("span", "", l.short));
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
    switchDetail.appendChild(el("p", "eyebrow", cur.tag));
    switchDetail.appendChild(el("h3", "", cur.device));
    switchDetail.appendChild(el("p", "", cur.body));
    switchDetail.appendChild(el("div", "switch-formula", cur.formula));
    const btn = el("button", "btn-gold", "Load \"" + cur.device + "\" in Dome ↑");
    btn.type = "button";
    btn.addEventListener("click", function () {
      state.lab = cur.lab; Object.assign(state.params, cur.preset);
      renderTabs(); buildControls(); renderLab();
      document.getElementById("observatory-dome").scrollIntoView({ behavior: "smooth" });
    });
    switchDetail.appendChild(btn);
  }

  // Classroom Boss Battle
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
      const rep = el("button", "btn-cyan", "Replay This Seed"); rep.type = "button";
      rep.addEventListener("click", function () { loadBattle(state.seed); });
      battleBox.appendChild(rep);
      return;
    }
    const q = state.battleQs[state.battlePos];
    battleBox.appendChild(el("p", "eyebrow", "QUESTION " + (state.battlePos + 1) + " · " + q.topic));
    battleBox.appendChild(el("h3", "", q.prompt));
    const opts = el("div", "battle-opts");
    const fb = el("div", "battle-fb"); fb.hidden = true;
    q.choices.forEach(function (ch, idx) {
      const b = el("button", "battle-opt", String.fromCharCode(65 + idx) + ". " + ch); b.type = "button";
      b.addEventListener("click", function () {
        if (state.battleAnswered) return;
        state.battleAnswered = true;
        opts.querySelectorAll("button")[q.answerIdx].classList.add("is-right");
        if (idx === q.answerIdx) { state.battleScore += 1; state.battleStreak += 1; fb.textContent = "CORRECT — " + q.explain; }
        else { b.classList.add("is-wrong"); state.battleStreak = 0; fb.textContent = "EXPLANATION — " + q.explain; }
        bScoreStat.textContent = state.battleScore + " / " + state.battleQs.length;
        bStreakStat.textContent = state.battleStreak + "×";
        fb.hidden = false;
        const nxt = el("button", "btn-gold", state.battlePos + 1 < state.battleQs.length ? "Next Question →" : "Finish Round →");
        nxt.type = "button"; nxt.style.marginTop = "10px";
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
    this.textContent = "Copied ?battle=" + state.seed + " ✓";
    const btn = this; setTimeout(function () { btn.textContent = "Copy Class Link"; }, 1800);
  });

  renderTabs(); buildControls(); renderLab(); renderSwitchboard();
  loadBattle(new URLSearchParams(window.location.search).get("battle") || 314159);
})();
