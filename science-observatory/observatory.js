/**
 * PRISM Physics & Chemistry Observatory — Interactive Canvas Engine & Switchboard (observatory.js)
 * Zero audio oscillator blips (strict repo guard). High-DPI crisp canvas rendering + keyboard/pointer access.
 */
(function () {
  "use strict";

  const Core = window.PrismScienceCore;
  if (!Core) return;

  const canvas = document.getElementById("scienceCanvas");
  const ctx = canvas.getContext("2d");
  const titleEl = document.getElementById("chamberTitle");
  const subtitleEl = document.getElementById("chamberSubtitle");
  const formulaEl = document.getElementById("chamberFormula");
  const hintEl = document.getElementById("canvasHint");
  const ledgerEl = document.getElementById("telemetryLedger");
  const dialEl = document.getElementById("dialConsole");
  const toolbarEl = document.getElementById("chamberToolbar");
  const questBarEl = document.getElementById("bossQuestBar");
  const questTagEl = document.getElementById("bossQuestTag");
  const questTextEl = document.getElementById("bossQuestText");
  const questStatusEl = document.getElementById("bossQuestStatus");
  const questBadgeEl = document.getElementById("questCounterBadge");
  const techIndexEl = document.getElementById("techIndex");
  const techDossierEl = document.getElementById("techDossier");
  const tabBtns = Array.from(document.querySelectorAll(".specimen-btn[data-lab]"));

  const COLORS = {
    void: "#04040a",
    copper: "#ff9f43",
    gold: "#ffd166",
    cyan: "#00f0ff",
    cobalt: "#2b6bff",
    emerald: "#00ff9d",
    magenta: "#ff2e88",
    violet: "#9d4edd",
    crimson: "#ff3355",
    white: "#ffffff",
  };

  let activeLab = "orbit";
  let paused = false;
  const clearedQuests = new Set();
  const state = {};

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(280, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function markQuestCleared(labKey) {
    if (!clearedQuests.has(labKey)) {
      clearedQuests.add(labKey);
      const btn = tabBtns.find((b) => b.dataset.lab === labKey);
      if (btn) btn.classList.add("solved");
      questBadgeEl.textContent = `BOSS QUESTS CLEARED: ${clearedQuests.size} / 6`;
    }
  }

  /* ==========================================================================
   * LAB DEFINITIONS (6 Interactive AP/College Physics & Chemistry Engines)
   * ========================================================================*/
  const LABS = {
    orbit: {
      title: "EXP 01 · Orbital Mechanics & Gravity Slingshot",
      subtitle:
        "Tune launch velocity and planetary mass to sculpt circular orbits, Halley-style ellipses, or NASA hyperbolic escape assists.",
      formula: "a = −GM r̂ / r²  |  v_esc = √(2GM/r)",
      hint: "Click anywhere in space to launch the probe from that altitude",
      questDesc:
        "Achieve a stable near-circular bound orbit (eccentricity e < 0.08) OR trigger a clean hyperbolic escape (v > v_esc) without crashing.",
      sliders: [
        { key: "speedPct", label: "Launch Speed (% of v_circ)", min: 55, max: 165, step: 1, val: 82, unit: "%" },
        { key: "massMult", label: "Central Star Mass (M)", min: 0.5, max: 2.2, step: 0.1, val: 1.0, unit: " M₀" },
        { key: "radius", label: "Initial Altitude (r₀)", min: 85, max: 175, step: 5, val: 135, unit: " px" },
      ],
      init() {
        state.orbit = {
          speedPct: 82,
          massMult: 1.0,
          radius: 135,
          probe: { x: 135, y: 0, vx: 0, vy: 0 },
          trail: [],
          crashed: false,
          sweptFrames: 0,
          userActed: false,
        };
        this.launch();
      },
      launch(customX, customY) {
        const s = state.orbit;
        const mu = Core.G_SIM * s.massMult;
        const x = customX != null ? customX : s.radius;
        const y = customY != null ? customY : 0;
        const r = Math.max(40, Math.hypot(x, y));
        const vCirc = Math.sqrt(mu / r);
        const speed = vCirc * (s.speedPct / 100);
        // Perpendicular counter-clockwise tangent
        const tx = -y / r;
        const ty = x / r;
        s.probe = { x, y, vx: tx * speed, vy: ty * speed };
        s.trail = [{ x, y }];
        s.crashed = false;
        s.sweptFrames = 0;
      },
      onSlider() {
        state.orbit.userActed = true;
        this.launch();
      },
      onClick(mx, my, w, h) {
        state.orbit.userActed = true;
        this.launch(mx - w / 2, my - h / 2);
      },
      buttons: [
        { label: "Circular Orbit (100%)", run() { state.orbit.speedPct = 100; state.orbit.userActed = true; syncSliders(); LABS.orbit.launch(); } },
        { label: "Comet Ellipse (126%)", run() { state.orbit.speedPct = 126; state.orbit.userActed = true; syncSliders(); LABS.orbit.launch(); } },
        { label: "Hyperbolic Escape (148%)", run() { state.orbit.speedPct = 148; state.orbit.userActed = true; syncSliders(); LABS.orbit.launch(); } },
      ],
      step(dt) {
        const s = state.orbit;
        if (s.crashed) return;
        const mu = Core.G_SIM * s.massMult;
        for (let i = 0; i < 3; i++) {
          s.probe = Core.stepOrbitRK4(s.probe, dt * 0.6, mu);
          const r = Math.hypot(s.probe.x, s.probe.y);
          if (r < 24) {
            s.crashed = true;
            break;
          }
          if (r > 650) {
            // Re-launch cleanly after demonstrating escape
            s.sweptFrames += 6;
            break;
          }
        }
        s.sweptFrames += 1;
        s.trail.push({ x: s.probe.x, y: s.probe.y });
        if (s.trail.length > 260) s.trail.shift();
      },
      render(w, h) {
        const s = state.orbit;
        const cx = w / 2;
        const cy = h / 2;
        const mu = Core.G_SIM * s.massMult;

        // Starfield + concentric astrolabe rings
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(255, 159, 67, 0.16)";
        ctx.lineWidth = 1;
        for (let rr = 55; rr <= 220; rr += 55) {
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(w, cy);
        ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
        ctx.strokeStyle = "rgba(0, 240, 255, 0.12)";
        ctx.stroke();

        // Kepler area sector (last 18 points)
        if (s.trail.length > 18) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          const seg = s.trail.slice(-18);
          for (const pt of seg) ctx.lineTo(cx + pt.x, cy + pt.y);
          ctx.closePath();
          ctx.fillStyle = "rgba(0, 255, 157, 0.16)";
          ctx.fill();
        }

        // Orbit trail
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(cx + s.trail[0].x, cy + s.trail[0].y);
          for (let i = 1; i < s.trail.length; i++) {
            ctx.lineTo(cx + s.trail[i].x, cy + s.trail[i].y);
          }
          ctx.strokeStyle = COLORS.cyan;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }

        // Central Star
        const starGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
        starGrad.addColorStop(0, "#ffffff");
        starGrad.addColorStop(0.35, COLORS.gold);
        starGrad.addColorStop(0.7, COLORS.copper);
        starGrad.addColorStop(1, "rgba(255, 159, 67, 0)");
        ctx.fillStyle = starGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();

        // Probe + velocity vector
        const px = cx + s.probe.x;
        const py = cy + s.probe.y;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + s.probe.vx * 1.9, py + s.probe.vy * 1.9);
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fillStyle = s.crashed ? COLORS.crimson : COLORS.magenta;
        ctx.fill();
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 2;
        ctx.stroke();

        const m = Core.orbitalMetrics(s.probe, mu);
        const questOK = s.userActed && !s.crashed && s.sweptFrames > 40 && (m.eccentricity < 0.08 || m.specificEnergy > 0);
        return {
          ledger: [
            { label: "Regime", val: s.crashed ? "IMPACT — Relaunch!" : m.regime },
            { label: "Speed / v_esc (sim)", val: `${m.v.toFixed(1)} / ${m.vEsc.toFixed(1)}` },
            { label: "Eccentricity (e)", val: m.eccentricity.toFixed(3) },
            { label: "Specific Energy (sim)", val: `${m.specificEnergy.toFixed(1)} sim u` },
          ],
          questCleared: questOK,
        };
      },
    },

    emfield: {
      title: "EXP 02 · Electromagnetic Field Sculptor",
      subtitle:
        "Drag positive (+q) and negative (−q) charges to bend electric field streamlines, equipotential halos, and test-charge trajectories.",
      formula: "E = Σ k·q·r̂ / r²  |  V = Σ k·q / r",
      hint: "Drag any glowing charge orb across the chamber to sculpt the field",
      questDesc:
        "Bring a +q and −q charge within 36% of chamber width and measure |E| > 1.20 (sim units) at the probe sensor.",
      sliders: [
        { key: "qMag", label: "Charge Magnitude |q|", min: 1, max: 4, step: 0.5, val: 2.0, unit: " μC" },
        { key: "density", label: "Vector Grid Resolution", min: 10, max: 20, step: 2, val: 14, unit: " cols" },
      ],
      init() {
        state.emfield = {
          qMag: 2.0,
          density: 14,
          charges: [
            { x: 0.16, y: 0.5, sign: 1 },
            { x: 0.84, y: 0.5, sign: -1 },
          ],
          dragging: -1,
          probePos: { x: 0.5, y: 0.5 },
          userActed: false,
        };
      },
      onSlider() { state.emfield.userActed = true; },
      onPointerDown(mx, my, w, h) {
        const s = state.emfield;
        s.userActed = true;
        for (let i = 0; i < s.charges.length; i++) {
          const cx = s.charges[i].x * w;
          const cy = s.charges[i].y * h;
          if (Math.hypot(mx - cx, my - cy) < 38) {
            s.dragging = i;
            return;
          }
        }
        s.probePos = { x: mx / w, y: my / h };
      },
      onPointerMove(mx, my, w, h) {
        const s = state.emfield;
        if (s.dragging >= 0) {
          s.userActed = true;
          s.charges[s.dragging].x = Math.max(0.06, Math.min(0.94, mx / w));
          s.charges[s.dragging].y = Math.max(0.1, Math.min(0.9, my / h));
        }
      },
      onPointerUp() {
        state.emfield.dragging = -1;
      },
      buttons: [
        { label: "Dipole (+ / −)", run() { state.emfield.userActed = true; state.emfield.charges = [{ x: 0.35, y: 0.5, sign: 1 }, { x: 0.65, y: 0.5, sign: -1 }]; } },
        { label: "Quadrupole", run() { state.emfield.userActed = true; state.emfield.charges = [{ x: 0.34, y: 0.34, sign: 1 }, { x: 0.66, y: 0.34, sign: -1 }, { x: 0.34, y: 0.66, sign: -1 }, { x: 0.66, y: 0.66, sign: 1 }]; } },
        { label: "Repel (+ / +)", run() { state.emfield.userActed = true; state.emfield.charges = [{ x: 0.36, y: 0.5, sign: 1 }, { x: 0.64, y: 0.5, sign: 1 }]; } },
      ],
      step() {},
      render(w, h) {
        const s = state.emfield;
        const chargesPx = s.charges.map((c) => ({ x: c.x * w, y: c.y * h, q: c.sign * s.qMag }));
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);

        // Potential aura backdrop
        for (const c of chargesPx) {
          const g = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, 130);
          g.addColorStop(0, c.q > 0 ? "rgba(255, 46, 136, 0.36)" : "rgba(0, 240, 255, 0.36)");
          g.addColorStop(1, "rgba(5, 5, 8, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(c.x, c.y, 130, 0, Math.PI * 2);
          ctx.fill();
        }

        // Vector field arrows
        const cols = Math.round(s.density);
        const rows = Math.max(6, Math.round((cols * h) / w));
        const dx = w / (cols + 1);
        const dy = h / (rows + 1);
        for (let r = 1; r <= rows; r++) {
          for (let c = 1; c <= cols; c++) {
            const px = c * dx;
            const py = r * dy;
            const f = Core.electricFieldAt(px, py, chargesPx);
            if (f.mag < 0.01) continue;
            const angle = Math.atan2(f.ey, f.ex);
            const len = Math.min(20, 6 + Math.log1p(f.mag * 4) * 5.2);
            const intensity = Math.min(1, f.mag / 2.2);
            ctx.strokeStyle = intensity > 0.6 ? COLORS.gold : COLORS.cyan;
            ctx.lineWidth = 1.6;
            const x2 = px + Math.cos(angle) * len;
            const y2 = py + Math.sin(angle) * len;
            ctx.beginPath();
            ctx.moveTo(px - Math.cos(angle) * (len * 0.4), py - Math.sin(angle) * (len * 0.4));
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x2, y2, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = COLORS.emerald;
            ctx.fill();
          }
        }

        // Charge orbs
        for (const c of chargesPx) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, 18, 0, Math.PI * 2);
          ctx.fillStyle = c.q > 0 ? COLORS.magenta : COLORS.cobalt;
          ctx.fill();
          ctx.strokeStyle = COLORS.gold;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.fillStyle = COLORS.white;
          ctx.font = "bold 18px monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(c.q > 0 ? "+" : "−", c.x, c.y + 1);
        }

        // Center sensor crosshair
        const sx = s.probePos.x * w;
        const sy = s.probePos.y * h;
        const sensor = Core.electricFieldAt(sx, sy, chargesPx);
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.stroke();

        const hasOpp = chargesPx.some((a) => a.q > 0) && chargesPx.some((b) => b.q < 0);
        let minOppDist = 9999;
        for (const a of chargesPx) {
          for (const b of chargesPx) {
            if (a.q * b.q < 0) minOppDist = Math.min(minOppDist, Math.hypot(a.x - b.x, a.y - b.y));
          }
        }
        const spanFrac = minOppDist / Math.max(1, w);
        const questOK = s.userActed && hasOpp && spanFrac <= 0.36 && sensor.mag > 1.2;
        return {
          ledger: [
            { label: "Sensor |E| (sim)", val: `${sensor.mag.toFixed(2)} sim u` },
            { label: "Potential V (sim)", val: `${sensor.potential.toFixed(1)} sim u` },
            { label: "Active Charges", val: `${chargesPx.length} (±${s.qMag} μC)` },
            { label: "Min +/− Span", val: hasOpp ? `${Math.round(spanFrac * 100)}% width` : "Same Sign" },
          ],
          questCleared: questOK,
        };
      },
    },

    optics: {
      title: "EXP 03 · Snell's Law & Optical Prism Ray Tracer",
      subtitle:
        "Sweep laser incidence angles across air, water, crown glass, and diamond — watch violet bend harder than red and lock into Total Internal Reflection.",
      formula: "n₁ sin θ₁ = n₂ sin θ₂  |  θ_c = arcsin(n₂/n₁)",
      hint: "Drag vertically on the left side to aim the laser beam angle",
      questDesc:
        "Flip the beam from dense glass/diamond into air (n₁ > n₂) and exceed the critical angle θ_c to trigger 100% Total Internal Reflection (fiber-optic trapping).",
      sliders: [
        { key: "angle", label: "Incidence Angle (θ₁)", min: 5, max: 82, step: 1, val: 46, unit: "°" },
        { key: "n1", label: "Top Medium Index (n₁)", min: 1.0, max: 2.42, step: 0.02, val: 1.52, unit: "" },
        { key: "n2", label: "Bottom Medium Index (n₂)", min: 1.0, max: 2.42, step: 0.02, val: 1.0, unit: "" },
      ],
      init() {
        state.optics = { angle: 34, n1: 1.0, n2: 1.52, dispersion: true };
      },
      onSlider() {},
      onPointerDown(mx, my, w, h) {
        this.aim(mx, my, w, h);
      },
      onPointerMove(mx, my, w, h, isDown) {
        if (isDown) this.aim(mx, my, w, h);
      },
      aim(mx, my, w, h) {
        const cx = w / 2;
        const cy = h / 2;
        if (mx < cx && my < cy) {
          const deg = (Math.atan2(cx - mx, cy - my) * 180) / Math.PI;
          state.optics.angle = Math.max(5, Math.min(82, Math.round(deg)));
          syncSliders();
        }
      },
      buttons: [
        { label: "Air -> Glass Prism", run() { state.optics.n1 = 1.0; state.optics.n2 = 1.52; state.optics.angle = 52; syncSliders(); } },
        { label: "Fiber-Optic TIR (Glass -> Air)", run() { state.optics.n1 = 1.52; state.optics.n2 = 1.0; state.optics.angle = 50; syncSliders(); } },
        { label: "Diamond Sparkle (n=2.42)", run() { state.optics.n1 = 2.42; state.optics.n2 = 1.0; state.optics.angle = 32; syncSliders(); } },
      ],
      step() {},
      render(w, h) {
        const s = state.optics;
        const cx = w / 2;
        const cy = h / 2;

        // Top & bottom optical media
        const alpha1 = Math.min(0.45, (s.n1 - 1.0) * 0.32);
        const alpha2 = Math.min(0.45, (s.n2 - 1.0) * 0.32);
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha1.toFixed(2)})`;
        ctx.fillRect(0, 0, w, cy);
        ctx.fillStyle = `rgba(157, 78, 221, ${alpha2.toFixed(2)})`;
        ctx.fillRect(0, cy, w, cy);

        // Interface & normal line
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(w, cy);
        ctx.stroke();

        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, 16); ctx.lineTo(cx, h - 16);
        ctx.stroke();
        ctx.setLineDash([]);

        // Labels
        ctx.font = "bold 12px monospace";
        ctx.fillStyle = COLORS.gold;
        ctx.textAlign = "left";
        ctx.fillText(`MEDIUM 1  n₁ = ${s.n1.toFixed(2)}`, 16, 26);
        ctx.fillText(`MEDIUM 2  n₂ = ${s.n2.toFixed(2)}`, 16, cy + 26);

        // Incident white/gold ray
        const rad1 = (s.angle * Math.PI) / 180;
        const len = Math.min(w, h) * 0.48;
        const ix = cx - Math.sin(rad1) * len;
        const iy = cy - Math.cos(rad1) * len;

        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ix, iy); ctx.lineTo(cx, cy);
        ctx.stroke();

        // Reflected ray
        const mainRes = Core.snellRefract(s.angle, s.n1, s.n2);
        const rx = cx + Math.sin(rad1) * len;
        const ry = cy - Math.cos(rad1) * len;
        ctx.strokeStyle = mainRes.totalInternalReflection ? COLORS.emerald : "rgba(255, 209, 102, 0.55)";
        ctx.lineWidth = mainRes.totalInternalReflection ? 4.5 : 1.5 + mainRes.reflectance * 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(rx, ry);
        ctx.stroke();

        // Spectral dispersed refracted rays (Red -> Violet)
        const spectrum = [
          { nm: 650, col: "#ff3355" },
          { nm: 590, col: "#ff9f43" },
          { nm: 540, col: "#00ff9d" },
          { nm: 475, col: "#00f0ff" },
          { nm: 420, col: "#9d4edd" },
        ];
        if (!mainRes.totalInternalReflection) {
          for (const band of spectrum) {
            const n1Lam = s.n1 > 1.02 ? Core.cauchyIndex(s.n1, band.nm, 0.025) : s.n1;
            const n2Lam = s.n2 > 1.02 ? Core.cauchyIndex(s.n2, band.nm, 0.025) : s.n2;
            const res = Core.snellRefract(s.angle, n1Lam, n2Lam);
            if (res.totalInternalReflection) continue;
            const rad2 = (res.thetaRefDeg * Math.PI) / 180;
            ctx.strokeStyle = band.col;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.sin(rad2) * len, cy + Math.cos(rad2) * len);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = COLORS.emerald;
          ctx.font = "bold 15px monospace";
          ctx.textAlign = "center";
          ctx.fillText("100% TOTAL INTERNAL REFLECTION LOCKED", cx, cy + 54);
        }

        return {
          ledger: [
            { label: "Incidence θ₁", val: `${s.angle.toFixed(1)}°` },
            { label: "Refraction θ₂", val: mainRes.totalInternalReflection ? "TIR (Trapped!)" : `${mainRes.thetaRefDeg.toFixed(1)}°` },
            { label: "Critical θ_c", val: mainRes.criticalAngleDeg != null ? `${mainRes.criticalAngleDeg.toFixed(1)}°` : "None (n₁ ≤ n₂)" },
            { label: "Reflectance R", val: `${(mainRes.reflectance * 100).toFixed(1)}%` },
          ],
          questCleared: mainRes.totalInternalReflection,
        };
      },
    },

    gas: {
      title: "EXP 04 · Ideal Gas & Maxwell–Boltzmann Kinetic Chamber",
      subtitle:
        "Compress the bronze piston and fire the burner to watch elastic molecular collisions obey PV = nRT and broaden the Maxwell–Boltzmann speed curve.",
      formula: "PV = nRT  |  v_rms = √(3RT / M)",
      hint: "Watch fast particles flash magenta/gold as temperature climbs",
      questDesc:
        "Compress and heat the gas chamber until pressure crosses P ≥ 3.50 atm AND root-mean-square speed v_rms ≥ 620 m/s.",
      sliders: [
        { key: "tempK", label: "Temperature (T)", min: 150, max: 900, step: 10, val: 300, unit: " K" },
        { key: "volumeL", label: "Piston Volume (V)", min: 8, max: 30, step: 1, val: 22, unit: " L" },
        { key: "moles", label: "Amount of Gas (n)", min: 0.5, max: 3.0, step: 0.1, val: 1.0, unit: " mol" },
      ],
      init() {
        const rand = Core.seededRandom(4242);
        const particles = [];
        for (let i = 0; i < 65; i++) {
          const ang = rand() * Math.PI * 2;
          const spd = 0.5 + rand() * 1.4;
          particles.push({
            x: 0.1 + rand() * 0.75,
            y: 0.12 + rand() * 0.76,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
          });
        }
        state.gas = { tempK: 300, volumeL: 22, moles: 1.0, particles };
      },
      onSlider() {},
      buttons: [
        { label: "STP Baseline (273K, 22L)", run() { state.gas.tempK = 273; state.gas.volumeL = 22; state.gas.moles = 1.0; syncSliders(); } },
        { label: "Turbo Compression (650K, 10L)", run() { state.gas.tempK = 650; state.gas.volumeL = 10; state.gas.moles = 1.8; syncSliders(); } },
        { label: "Cryo Freeze (160K, 28L)", run() { state.gas.tempK = 160; state.gas.volumeL = 28; state.gas.moles = 1.0; syncSliders(); } },
      ],
      step(dt) {
        const s = state.gas;
        const speedScale = Math.sqrt(s.tempK / 300) * 0.34;
        const maxX = 0.25 + ((s.volumeL - 8) / 22) * 0.72;
        const activeCount = Math.min(s.particles.length, Math.round(18 + s.moles * 16));
        for (let i = 0; i < activeCount; i++) {
          const p = s.particles[i];
          p.x += p.vx * speedScale * dt;
          p.y += p.vy * speedScale * dt;
          if (p.x < 0.03) { p.x = 0.03; p.vx = Math.abs(p.vx); }
          if (p.x > maxX - 0.02) { p.x = maxX - 0.02; p.vx = -Math.abs(p.vx); }
          if (p.y < 0.05) { p.y = 0.05; p.vy = Math.abs(p.vy); }
          if (p.y > 0.95) { p.y = 0.95; p.vy = -Math.abs(p.vy); }
        }
      },
      render(w, h) {
        const s = state.gas;
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);

        const chamberW = w * 0.56;
        const pad = 18;
        const boxW = chamberW - pad * 2;
        const boxH = h - pad * 2;
        const pistonFrac = 0.25 + ((s.volumeL - 8) / 22) * 0.72;
        const pistonX = pad + boxW * pistonFrac;

        // Chamber walls
        ctx.strokeStyle = COLORS.copper;
        ctx.lineWidth = 3;
        ctx.strokeRect(pad, pad, boxW, boxH);

        // Moving piston plate
        ctx.fillStyle = "rgba(255, 159, 67, 0.25)";
        ctx.fillRect(pistonX, pad, pad + boxW - pistonX, boxH);
        ctx.fillStyle = COLORS.gold;
        ctx.fillRect(pistonX - 5, pad, 10, boxH);

        // Particles
        const activeCount = Math.min(s.particles.length, Math.round(18 + s.moles * 16));
        const speedMult = Math.sqrt(s.tempK / 300);
        for (let i = 0; i < activeCount; i++) {
          const p = s.particles[i];
          const px = pad + Math.min(p.x, pistonFrac - 0.02) * boxW;
          const py = pad + p.y * boxH;
          const v = Math.hypot(p.vx, p.vy) * speedMult;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = v > 1.7 ? COLORS.magenta : v > 1.1 ? COLORS.gold : COLORS.cyan;
          ctx.fill();
        }

        // Right half: Live Maxwell-Boltzmann speed curve
        const narrow = w < 460;
        const gx = chamberW + (narrow ? 12 : 18);
        const gw = Math.max(80, w - gx - (narrow ? 10 : 20));
        const gy = 34;
        const gh = h - 72;
        ctx.strokeStyle = "rgba(0, 240, 255, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(gx, gy, gw, gh);
        ctx.fillStyle = COLORS.gold;
        ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
        ctx.textAlign = "left";
        ctx.fillText(narrow ? "SPEED PDF (N₂)" : "MAXWELL–BOLTZMANN SPEED PDF", gx, 22, gw);

        const maxV = 1800;
        let peak = 0;
        for (let v = 0; v <= maxV; v += 20) peak = Math.max(peak, Core.maxwellBoltzmannPdf(v, s.tempK, 28.013));
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const v = (i / 90) * maxV;
          const yVal = Core.maxwellBoltzmannPdf(v, s.tempK, 28.013) / Math.max(1e-9, peak);
          const xPlot = gx + (i / 90) * gw;
          const yPlot = gy + gh - yVal * (gh - 28);
          if (i === 0) ctx.moveTo(xPlot, yPlot);
          else ctx.lineTo(xPlot, yPlot);
        }
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 3;
        ctx.stroke();

        const m = Core.idealGasMetrics(s.moles, s.tempK, s.volumeL, 28.013);
        const rmsX = gx + Math.min(1, m.vRms / maxV) * gw;
        ctx.strokeStyle = COLORS.magenta;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(rmsX, gy); ctx.lineTo(rmsX, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        const rmsTxt = `v_rms=${Math.round(m.vRms)} m/s`;
        ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
        const tw = ctx.measureText(rmsTxt).width;
        const rx = gx + gw - tw - 8;
        ctx.fillStyle = "rgba(4, 4, 10, 0.88)";
        ctx.fillRect(rx - 4, gy + 4, tw + 8, 17);
        ctx.fillStyle = COLORS.magenta;
        ctx.textAlign = "left";
        ctx.fillText(rmsTxt, rx, gy + 16);

        return {
          ledger: [
            { label: "Pressure (P)", val: `${m.pressureAtm.toFixed(2)} atm` },
            { label: "v_rms (N₂)", val: `${Math.round(m.vRms)} m/s` },
            { label: "Translational KE (3/2 nRT)", val: `${(m.internalEnergyJ / 1000).toFixed(2)} kJ` },
            { label: "Gas State", val: `${s.tempK} K · ${s.volumeL} L` },
          ],
          questCleared: m.pressureAtm >= 3.5 && m.vRms >= 620,
        };
      },
    },

    chem: {
      title: "EXP 05 · Chemical Equilibrium & Le Chatelier Reactor",
      subtitle:
        "Stress an exothermic reversible reaction (A + B ⇌ C + D + Heat). Inject reactants, turn up the furnace, or add a platinum catalyst to see Q chase Keq(T).",
      formula: "Q = [C][D] / [A][B]  |  ln(K₂/K₁) = −(ΔH/R)(1/T₂ − 1/T₁)",
      hint: "Use Inject +[A] or Catalyst toggle below to watch live concentration curves shift",
      questDesc:
        "Drive genuine forward Product [C] yield to at least 1.90 M (≥ +0.90 M net formed, with zero direct [C] injection) by cooling this exothermic reactor AND injecting reactant [A] (toggle Platinum Catalyst to speed equilibrium; press Reset Vessel if [C] was injected).",
      sliders: [
        { key: "tempK", label: "Reactor Temperature (T)", min: 240, max: 460, step: 5, val: 298, unit: " K" },
        { key: "deltaH", label: "Enthalpy ΔH (Exothermic < 0)", min: -60, max: 45, step: 5, val: -35, unit: " kJ/mol" },
      ],
      init() {
        state.chem = {
          tempK: 298,
          deltaH: -35,
          kRef: 3.2,
          catalyst: false,
          conc: { A: 1.8, B: 1.8, C: 0.4, D: 0.4 },
          netFormedC: 0,
          injectedC: 0,
          history: [],
          lastStep: null,
        };
      },
      onSlider() {},
      buttons: [
        { label: "Inject +1.0M [A]", run() { state.chem.conc.A = Math.min(4.5, state.chem.conc.A + 1.0); } },
        { label: "Inject +1.0M [C]", run() { const add = Math.min(1.0, Math.max(0, 4.5 - state.chem.conc.C)); state.chem.conc.C += add; state.chem.injectedC += add; } },
        {
          label: "Toggle Catalyst",
          run(btn) {
            state.chem.catalyst = !state.chem.catalyst;
            if (btn) btn.classList.toggle("active", state.chem.catalyst);
          },
        },
        {
          label: "Reset Vessel",
          run() {
            LABS.chem.init();
            syncSliders();
            toolbarEl.querySelectorAll(".ctrl-btn").forEach((b) => {
              if (b.textContent && b.textContent.includes("Catalyst")) b.classList.remove("active");
            });
          },
        },
      ],
      step(dt) {
        const s = state.chem;
        const prevC = s.conc.C;
        const res = Core.stepEquilibrium(
          s.conc,
          { kRef: s.kRef, deltaHkJ: s.deltaH, tempK: s.tempK, catalyst: s.catalyst },
          dt * 1.4
        );
        // Net formed counter tracks both forward formation (+) and reverse consumption (-)
        s.netFormedC += res.conc.C - prevC;
        s.conc = res.conc;
        s.lastStep = res;
        s.history.push({ A: res.conc.A, C: res.conc.C, Q: res.Q, keq: res.keq });
        if (s.history.length > 220) s.history.shift();
      },
      render(w, h) {
        const s = state.chem;
        // Always compute live Keq, Q & shift direction from current dials & concentrations (even while paused!)
        const liveKeq = Core.vanthoffKeq(s.kRef, s.deltaH, s.tempK, 298.15);
        const liveQ = Core.reactionQuotient(s.conc.A, s.conc.B, s.conc.C, s.conc.D);
        let liveDirection = "At Dynamic Equilibrium";
        if (liveQ < liveKeq * 0.92) liveDirection = "Shifting Right -> Forming Products";
        else if (liveQ > liveKeq * 1.08) liveDirection = "Shifting Left <- Reforming Reactants";
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);

        // Left: Live Molarity Bar Vessels
        const narrow = w < 460;
        const barAreaW = w * (narrow ? 0.44 : 0.36);
        const barLeft = narrow ? 10 : 22;
        const barGap = narrow ? 6 : 12;
        const bars = [
          { key: "[A]", val: s.conc.A, col: COLORS.cyan },
          { key: "[B]", val: s.conc.B, col: COLORS.cobalt },
          { key: "[C]", val: s.conc.C, col: COLORS.emerald },
          { key: "[D]", val: s.conc.D, col: COLORS.gold },
        ];
        const bw = Math.max(18, Math.floor((barAreaW - barLeft - barGap * 3 - 8) / 4));
        const maxM = 4.2;
        const baseH = h - 55;
        bars.forEach((b, idx) => {
          const x = barLeft + idx * (bw + barGap);
          const bh = Math.min(1, b.val / maxM) * (h - 105);
          ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
          ctx.fillRect(x, 45, bw, baseH - 45);
          ctx.fillStyle = b.col;
          ctx.fillRect(x, baseH - bh, bw, bh);
          ctx.fillStyle = COLORS.white;
          ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
          ctx.textAlign = "center";
          ctx.fillText(b.key, x + bw / 2, baseH + 18);
          ctx.fillText(b.val.toFixed(narrow ? 1 : 2), x + bw / 2, baseH - bh - 8);
        });

        // Right: Time-Series Concentration Plot (strictly after the 4th bar)
        const barsRightEdge = barLeft + 4 * bw + 3 * barGap;
        const px = Math.max(barAreaW + (narrow ? 10 : 24), barsRightEdge + 12);
        const pw = Math.max(70, w - px - (narrow ? 10 : 22));
        const py = 45;
        const ph = h - 100;
        ctx.strokeStyle = "rgba(255, 159, 67, 0.5)";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(px, py, pw, ph);
        ctx.fillStyle = COLORS.gold;
        ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
        ctx.textAlign = "left";
        ctx.fillText(narrow ? "KINETICS [A]/[C]" : "LIVE KINETICS: [A] CYAN vs [C] EMERALD", px, 28, pw);

        if (s.history.length > 1) {
          const plotSeries = (key, color) => {
            ctx.beginPath();
            s.history.forEach((pt, idx) => {
              const x = px + (idx / Math.max(1, s.history.length - 1)) * pw;
              const y = py + ph - Math.min(1, pt[key] / maxM) * ph;
              if (idx === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.8;
            ctx.stroke();
          };
          plotSeries("A", COLORS.cyan);
          plotSeries("C", COLORS.emerald);
        }

        ctx.fillStyle = s.catalyst ? COLORS.emerald : COLORS.copper;
        ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
        const catText = narrow
          ? (s.catalyst ? "CATALYST: ON (2.6×)" : "CATALYST: OFF")
          : (s.catalyst ? "PLATINUM CATALYST: ACTIVE (2.6× SPEED, SAME Keq)" : "CATALYST: OFF");
        ctx.fillText(catText, px, h - 22, pw);

        const earnedC = Math.max(0, s.conc.C - s.injectedC);
        const signedNet = `${s.netFormedC >= 0 ? "+" : ""}${s.netFormedC.toFixed(2)}`;
        return {
          ledger: [
            { label: "Reaction Q", val: liveQ.toFixed(2) },
            { label: "Equilibrium Keq(T)", val: liveKeq.toFixed(2) },
            { label: "Product [C] (Net Formed)", val: `${s.conc.C.toFixed(2)} M (${signedNet})` },
            { label: "Shift Status", val: s.injectedC > 0 ? "Injected [C] — Reset Vessel to earn quest" : liveDirection },
          ],
          questCleared: s.injectedC === 0 && earnedC >= 1.9 && s.netFormedC >= 0.9,
        };
      },
    },

    decay: {
      title: "EXP 06 · Half-Life Radioactive Decay & Carbon-14 Vault",
      subtitle:
        "Watch 400 radioactive Carbon-14 nuclei decay stochastically into Nitrogen-14 and compare real-time isotope counts against the exact exponential curve.",
      formula: "N(t) = N₀ · e^(−λt)  |  t = −ln(N/N₀) / λ",
      hint: "Advance time or tune the half-life dial to estimate an uncalibrated radiocarbon age",
      questDesc:
        "Advance the Carbon-14 vault until ~2 half-lives have elapsed (remaining fraction between 22% and 28%, theoretical uncalibrated age ~11,460 radiocarbon years).",
      sliders: [
        { key: "elapsedHalfLives", label: "Elapsed Half-Lives (t / t½)", min: 0, max: 5.0, step: 0.05, val: 0.65, unit: " t½" },
        { key: "halfLifeYrs", label: "Isotope Half-Life (t½)", min: 1000, max: 10000, step: 10, val: 5730, unit: " yr" },
      ],
      init() {
        const rand = Core.seededRandom(1414);
        const thresholds = [];
        for (let i = 0; i < 400; i++) {
          // Inverse-CDF exponential decay time in units of half-lives
          const u = Math.max(1e-5, rand());
          thresholds.push(-Math.log(u) / Math.LN2);
        }
        state.decay = { elapsedHalfLives: 0.65, halfLifeYrs: 5730, autoPlay: false, thresholds };
      },
      onSlider() {},
      buttons: [
        { label: "Auto-Decay Play / Pause", run(btn) { state.decay.autoPlay = !state.decay.autoPlay; if (btn) btn.classList.toggle("active", state.decay.autoPlay); } },
        { label: "Jump to 2 Half-Lives", run() { state.decay.elapsedHalfLives = 2.0; state.decay.autoPlay = false; syncSliders(); } },
        { label: "Fresh Sample (t=0)", run() { state.decay.elapsedHalfLives = 0; state.decay.autoPlay = false; syncSliders(); } },
      ],
      step(dt) {
        const s = state.decay;
        if (s.autoPlay) {
          s.elapsedHalfLives = Math.min(5.0, s.elapsedHalfLives + dt * 0.35);
          if (s.elapsedHalfLives >= 5.0) s.autoPlay = false;
          syncSliders();
        }
      },
      render(w, h) {
        const s = state.decay;
        ctx.fillStyle = COLORS.void;
        ctx.fillRect(0, 0, w, h);

        // Left: 20x20 Isotope Lattice (400 nuclei)
        const narrow = w < 460;
        const gridSide = Math.min(w * (narrow ? 0.42 : 0.45), h - 56);
        const gx = narrow ? 10 : 24;
        const gy = (h - gridSide) / 2;
        const cell = gridSide / 20;
        let alive = 0;
        for (let i = 0; i < 400; i++) {
          const isAlive = s.thresholds[i] > s.elapsedHalfLives;
          if (isAlive) alive++;
          const r = Math.floor(i / 20);
          const c = i % 20;
          ctx.fillStyle = isAlive ? COLORS.emerald : "rgba(157, 78, 221, 0.32)";
          ctx.fillRect(gx + c * cell + 1.5, gy + r * cell + 1.5, cell - 3, cell - 3);
        }
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2;
        ctx.strokeRect(gx - 2, gy - 2, gridSide + 4, gridSide + 4);

        // Right: Exact Exponential Curve N(t) = N0 * 0.5^(t/t1/2)
        const px = gx + gridSide + (narrow ? 14 : 34);
        const pw = Math.max(70, w - px - (narrow ? 10 : 22));
        const py = 46;
        const ph = h - 94;
        ctx.strokeStyle = "rgba(0, 240, 255, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px, py, pw, ph);
        ctx.fillStyle = COLORS.gold;
        ctx.font = narrow ? "bold 10px monospace" : "bold 12px monospace";
        ctx.textAlign = "left";
        ctx.fillText(narrow ? "DECAY N(t)" : "EXPONENTIAL DECAY CURVE  N(t) = N₀·(½)^(t/t½)", px, 28, pw);

        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const hl = (i / 100) * 5.0;
          const frac = Core.decayFraction(hl, 1);
          const x = px + (hl / 5.0) * pw;
          const y = py + ph - frac * (ph - 10);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Live marker dot
        const mx = px + (s.elapsedHalfLives / 5.0) * pw;
        const empiricalFrac = alive / 400;
        const my = py + ph - empiricalFrac * (ph - 10);
        ctx.beginPath();
        ctx.arc(mx, my, 7, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.magenta;
        ctx.fill();
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 2;
        ctx.stroke();

        const exactFrac = Core.decayFraction(s.elapsedHalfLives, 1);
        const estAge = Core.carbon14AgeYears(Math.max(0.0025, empiricalFrac), s.halfLifeYrs);
        const questOK = empiricalFrac >= 0.22 && empiricalFrac <= 0.28 && Math.abs(s.halfLifeYrs - 5730) < 120;
        return {
          ledger: [
            { label: "Nuclei Remaining", val: `${alive} / 400 (${(empiricalFrac * 100).toFixed(1)}%)` },
            { label: "Theory Exact", val: `${(exactFrac * 100).toFixed(1)}%` },
            { label: "Uncalibrated Age (Sample)", val: `${Math.round(estAge).toLocaleString()} yrs` },
            { label: "Half-Life (t½)", val: `${s.halfLifeYrs.toLocaleString()} yrs` },
          ],
          questCleared: questOK,
        };
      },
    },
  };

  /* ==========================================================================
   * EVERYDAY SCIENCE TECH SWITCHBOARD (Plain English for Teens & Young Adults)
   * ========================================================================*/
  const TECH_ITEMS = [
    {
      id: "gps",
      name: "GPS Satellites & NASA Slingshots",
      tag: "EXP 01 · ORBITAL",
      lab: "orbit",
      plain:
        "Every time your phone maps a ride or delivery, 24+ GPS satellites are falling around Earth in calibrated near-circular orbits at 14,000 km/h — never hitting the ground because their sideways speed matches Earth's curve.",
      formulaExplain: "v_circ = √(GM/r) sets exact orbital altitude; boost above √2·v_circ and NASA escapes Earth toward Mars.",
      everydayHook: "Load the circular orbit preset to lock a stable satellite, then crank to 148% speed to break free on a deep-space slingshot.",
      apply() {
        selectLab("orbit");
        state.orbit.speedPct = 100;
        state.orbit.massMult = 1.0;
        state.orbit.userActed = true;
        syncSliders();
        LABS.orbit.launch();
      },
    },
    {
      id: "touchscreen",
      name: "Phone Touchscreens & Wireless Chargers",
      tag: "EXP 02 · E&M FIELDS",
      lab: "emfield",
      plain:
        "Your glass phone screen hides a microscopic electric field grid. Your finger carries enough charge to distort that invisible E-field right at the tap point — instantly telling the chip your exact X/Y pixel.",
      formulaExplain: "Every nearby charge adds vector arrows E = Σ k·q·r̂/r²; changes to a charge's position propagate outward across the electromagnetic field at the speed of light.",
      everydayHook: "Switch to the Quadrupole preset and drag any glowing orb to watch how field sensors track fingertip motion.",
      apply() {
        selectLab("emfield");
        state.emfield.userActed = true;
        state.emfield.charges = [
          { x: 0.34, y: 0.34, sign: 1 },
          { x: 0.66, y: 0.34, sign: -1 },
          { x: 0.34, y: 0.66, sign: -1 },
          { x: 0.66, y: 0.66, sign: 1 },
        ];
      },
    },
    {
      id: "fiber",
      name: "Fiber-Optic Internet & Diamonds",
      tag: "EXP 03 · OPTICS",
      lab: "optics",
      plain:
        "Undersea fiber-optic cables carry gaming packets and 4K streams across oceans as pulses of laser light trapped inside hair-thin glass. Light bounces endlessly off the inner glass wall without leaking out.",
      formulaExplain: "When crown glass (n₁ = 1.52) meets air (n₂ = 1.00) past θ_c = arcsin(1/1.52) = 41.1°, Snell's Law locks 100% Total Internal Reflection.",
      everydayHook: "Load the Fiber-Optic TIR preset to trap 100% of the laser inside the core with zero escape loss.",
      apply() {
        selectLab("optics");
        state.optics.n1 = 1.52;
        state.optics.n2 = 1.0;
        state.optics.angle = 50;
        syncSliders();
      },
    },
    {
      id: "engines",
      name: "Car Engines, Airbags & Tire Pressure",
      tag: "EXP 04 · GAS LAWS",
      lab: "gas",
      plain:
        "Why does your car's tire pressure warning light pop on during the first cold morning of winter? Lower temperature slows air molecules down, so they smack the tire walls softer and pressure P drops.",
      formulaExplain: "PV = nRT links pressure, volume, and temperature directly; molecular root-mean-square speed scales with √T.",
      everydayHook: "Load the Turbo Compression preset to see how pistons spike both pressure and high-speed molecular collisions.",
      apply() {
        selectLab("gas");
        state.gas.tempK = 650;
        state.gas.volumeL = 10;
        state.gas.moles = 1.8;
        syncSliders();
      },
    },
    {
      id: "batteries",
      name: "Rechargeable Batteries & Fertilizer",
      tag: "EXP 05 · EQUILIBRIUM",
      lab: "chem",
      plain:
        "Every lithium-ion battery and industrial ammonia plant runs on reversible chemistry. Push energy in one way to charge; let it flow back to power your phone — while catalysts speed the reaction without getting used up.",
      formulaExplain: "Le Chatelier's Principle predicts which way a reversible reaction shifts whenever you change concentration or temperature.",
      everydayHook: "Load the Reactor preset and toggle the Platinum Catalyst to watch reaction speed jump 2.6× while Keq stays locked.",
      apply() {
        selectLab("chem");
        state.chem.tempK = 265;
        state.chem.catalyst = true;
        state.chem.conc.A = 2.8;
        syncSliders();
        toolbarEl.querySelectorAll(".ctrl-btn").forEach((b) => {
          if (b.textContent && b.textContent.includes("Catalyst")) b.classList.add("active");
        });
      },
    },
    {
      id: "carbon14",
      name: "Carbon-14 Radiocarbon Dating",
      tag: "EXP 06 · NUCLEAR",
      lab: "decay",
      plain:
        "Every living organism absorbs tiny traces of radioactive Carbon-14. Once wood or bone dies, that C-14 decays like an atomic hourglass — halving every 5,730 years (effective up to ~50,000 years).",
      formulaExplain: "N(t) = N₀·(½)^(t/5730) yields an uncalibrated radiocarbon age; real archaeology then applies IntCal atmospheric calibration curves to convert radiocarbon years into calendar dates.",
      everydayHook: "Load the 2-Half-Life preset to see a 400-atom stochastic sample scatter near 25% remaining (theoretical 2 half-lives = 11,460 uncalibrated radiocarbon years).",
      apply() {
        selectLab("decay");
        state.decay.halfLifeYrs = 5730;
        state.decay.elapsedHalfLives = 2.0;
        syncSliders();
      },
    },
  ];

  let activeTechId = TECH_ITEMS[0].id;

  function renderTechSwitchboard() {
    techIndexEl.innerHTML = "";
    TECH_ITEMS.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tech-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(item.id === activeTechId));
      btn.innerHTML = `<div><strong>${item.name}</strong><span>${item.tag}</span></div><span aria-hidden="true">→</span>`;
      btn.addEventListener("click", () => {
        activeTechId = item.id;
        renderTechSwitchboard();
      });
      techIndexEl.appendChild(btn);
    });

    const cur = TECH_ITEMS.find((t) => t.id === activeTechId) || TECH_ITEMS[0];
    techDossierEl.innerHTML = `
      <div>
        <div class="tech-dossier-kicker">${cur.tag} · REAL-WORLD TRANSLATION</div>
        <h3>${cur.name}</h3>
        <div class="tech-plain-box"><p>${cur.plain}</p></div>
        <div class="tech-breakdown">
          <div class="tech-note"><h4>The Science Engine</h4><p>${cur.formulaExplain}</p></div>
          <div class="tech-note"><h4>Try It Live</h4><p>${cur.everydayHook}</p></div>
        </div>
      </div>
      <div>
        <button type="button" class="btn-gilded" id="loadTechPresetBtn">Load "${cur.name}" in Live Lab ↑</button>
      </div>
    `;
    document.getElementById("loadTechPresetBtn").addEventListener("click", () => {
      cur.apply();
      document.getElementById("lab-workbench").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ==========================================================================
   * UI WIRING & RENDER LOOP
   * ========================================================================*/
  function syncSliders() {
    const lab = LABS[activeLab];
    const s = state[activeLab];
    lab.sliders.forEach((sl) => {
      const input = document.getElementById(`slider-${sl.key}`);
      const readout = document.getElementById(`val-${sl.key}`);
      if (input && s[sl.key] != null) input.value = String(s[sl.key]);
      if (readout && s[sl.key] != null) readout.textContent = `${Number(s[sl.key]).toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}`;
    });
  }

  function selectLab(labKey) {
    if (!LABS[labKey]) return;
    activeLab = labKey;
    const lab = LABS[labKey];
    if (!state[labKey]) lab.init();

    tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lab === labKey)));
    titleEl.textContent = lab.title;
    subtitleEl.textContent = lab.subtitle;
    formulaEl.textContent = lab.formula;
    hintEl.textContent = lab.hint;
    questTextEl.textContent = lab.questDesc;

    // Build custom copper-gold sliders
    dialEl.innerHTML = "";
    const s = state[labKey];
    lab.sliders.forEach((sl) => {
      const group = document.createElement("div");
      group.className = "dial-group";
      const valNum = Number(s[sl.key] != null ? s[sl.key] : sl.val);
      group.innerHTML = `
        <div class="dial-top">
          <label for="slider-${sl.key}">${sl.label}</label>
          <span class="dial-val" id="val-${sl.key}">${valNum.toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}</span>
        </div>
        <input class="brass-slider" type="range" id="slider-${sl.key}" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${valNum}">
      `;
      const input = group.querySelector("input");
      input.addEventListener("input", () => {
        const cur = state[labKey];
        cur[sl.key] = Number(input.value);
        document.getElementById(`val-${sl.key}`).textContent = `${cur[sl.key].toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}`;
        if (lab.onSlider) lab.onSlider(sl.key);
      });
      dialEl.appendChild(group);
    });

    // Build toolbar preset buttons + pause toggle
    toolbarEl.innerHTML = "";
    (lab.buttons || []).forEach((bDef) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ctrl-btn";
      btn.textContent = bDef.label;
      btn.addEventListener("click", () => bDef.run(btn));
      toolbarEl.appendChild(btn);
    });
    const pauseBtn = document.createElement("button");
    pauseBtn.type = "button";
    pauseBtn.className = "ctrl-btn" + (paused ? " active" : "");
    pauseBtn.textContent = paused ? "Resume Motion" : "Pause Motion";
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.classList.toggle("active", paused);
      pauseBtn.textContent = paused ? "Resume Motion" : "Pause Motion";
    });
    toolbarEl.appendChild(pauseBtn);
  }

  let pointerDown = false;
  let activeDragPointerId = null;
  let pendingTouchTap = null;
  function canvasPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top, w: rect.width, h: rect.height };
  }
  function isTouchDragZone(mx, my, w, h) {
    if (activeLab === "emfield") {
      const s = state.emfield;
      return !!(s && s.charges && s.charges.some((c) => Math.hypot(mx - c.x * w, my - c.y * h) < 38));
    }
    if (activeLab === "optics") {
      return mx < w / 2 && my < h / 2;
    }
    return false;
  }
  canvas.addEventListener("touchstart", (ev) => {
    if (!ev.touches.length) return;
    const t = ev.touches[0];
    const rect = canvas.getBoundingClientRect();
    const mx = t.clientX - rect.left, my = t.clientY - rect.top;
    if (isTouchDragZone(mx, my, rect.width, rect.height)) {
      ev.preventDefault();
      canvas.classList.add("drag-active");
    }
  }, { passive: false });
  canvas.addEventListener("pointerdown", (ev) => {
    const pt = canvasPoint(ev);
    const lab = LABS[activeLab];
    if (ev.pointerType === "touch") {
      if (isTouchDragZone(pt.x, pt.y, pt.w, pt.h)) {
        pointerDown = true;
        activeDragPointerId = ev.pointerId;
        pendingTouchTap = null;
        canvas.classList.add("drag-active");
        if (lab.onPointerDown) lab.onPointerDown(pt.x, pt.y, pt.w, pt.h);
      } else {
        pointerDown = false;
        activeDragPointerId = null;
        pendingTouchTap = {
          pointerId: ev.pointerId,
          clientX: ev.clientX,
          clientY: ev.clientY,
          x: pt.x,
          y: pt.y,
          w: pt.w,
          h: pt.h,
          lab: activeLab,
          moved: false,
        };
      }
      return;
    }
    pointerDown = true;
    activeDragPointerId = ev.pointerId;
    pendingTouchTap = null;
    if (lab.onPointerDown) lab.onPointerDown(pt.x, pt.y, pt.w, pt.h);
    if (activeLab === "emfield" && state.emfield && state.emfield.dragging >= 0) {
      canvas.classList.add("drag-active");
    }
    if (lab.onClick) lab.onClick(pt.x, pt.y, pt.w, pt.h);
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (pendingTouchTap && ev.pointerId === pendingTouchTap.pointerId) {
      if (Math.hypot(ev.clientX - pendingTouchTap.clientX, ev.clientY - pendingTouchTap.clientY) >= 10) {
        pendingTouchTap.moved = true;
      }
      return;
    }
    if (!pointerDown || (activeDragPointerId !== null && ev.pointerId !== activeDragPointerId)) return;
    const pt = canvasPoint(ev);
    const lab = LABS[activeLab];
    if (lab.onPointerMove) lab.onPointerMove(pt.x, pt.y, pt.w, pt.h, pointerDown);
  });
  const endPointer = (ev) => {
    if (ev && ev.type === "pointerup" && pendingTouchTap && ev.pointerId === pendingTouchTap.pointerId) {
      const tap = pendingTouchTap;
      pendingTouchTap = null;
      if (!tap.moved && tap.lab === activeLab) {
        const lab = LABS[activeLab];
        if (activeLab === "emfield") {
          state.emfield.userActed = true;
          state.emfield.probePos = { x: tap.x / tap.w, y: tap.y / tap.h };
        } else if (lab.onClick) {
          lab.onClick(tap.x, tap.y, tap.w, tap.h);
        }
      }
    } else if (!ev || ev.type === "pointercancel" || ev.type === "touchcancel" || (pendingTouchTap && ev.pointerId === pendingTouchTap.pointerId)) {
      pendingTouchTap = null;
    }
    pointerDown = false;
    activeDragPointerId = null;
    canvas.classList.remove("drag-active");
    const lab = LABS[activeLab];
    if (lab.onPointerUp) lab.onPointerUp();
  };
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);
  window.addEventListener("touchcancel", endPointer);
  window.addEventListener("touchend", () => {
    if (!pointerDown) canvas.classList.remove("drag-active");
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectLab(btn.dataset.lab));
  });

  let lastTs = performance.now();
  let lastLedgerHtml = "";

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
    lastTs = now;
    const { w, h } = resizeCanvas();
    const lab = LABS[activeLab];
    if (!paused && lab.step) lab.step(dt);
    const out = lab.render(w, h);

    if (out && out.ledger) {
      const html = out.ledger
        .map((c) => `<div class="ledger-cell"><span class="ledger-label">${c.label}</span><span class="ledger-val">${c.val}</span></div>`)
        .join("");
      if (html !== lastLedgerHtml) {
        ledgerEl.innerHTML = html;
        lastLedgerHtml = html;
      }
    }
    if (out && out.questCleared) {
      markQuestCleared(activeLab);
    }
    const isCleared = clearedQuests.has(activeLab);
    questBarEl.classList.toggle("cleared", isCleared);
    questTagEl.textContent = isCleared ? "★ BOSS QUEST CLEARED" : "LIVE BOSS QUEST";
    questStatusEl.textContent = isCleared ? "VERIFIED ★" : "IN PROGRESS";

    window.requestAnimationFrame(tick);
  }

  // Boot Observatory
  Object.keys(LABS).forEach((k) => LABS[k].init());
  selectLab("orbit");
  renderTechSwitchboard();
  window.requestAnimationFrame(tick);
})();
