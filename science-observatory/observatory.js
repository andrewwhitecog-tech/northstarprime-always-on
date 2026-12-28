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
  const captionEl = document.getElementById("plateCaption");
  const dialEl = document.getElementById("dialConsole");
  const toolbarEl = document.getElementById("chamberToolbar");
  const challengeEl = document.getElementById("challengeNote");
  const challengeTagEl = document.getElementById("challengeTag");
  const challengeTextEl = document.getElementById("challengeText");
  const challengeStatusEl = document.getElementById("challengeStatus");
  const questBadgeEl = document.getElementById("questCounterBadge");
  const techIndexEl = document.getElementById("techIndex");
  const techNoteEl = document.getElementById("techNote");
  const tabBtns = Array.from(document.querySelectorAll(".plate-tab[data-lab]"));

  /* Rule 67 / 72 warm illuminated vellum, walnut, brass, peacock, crimson & cobalt enamel palette */
  const COLORS = {
    ground: "#FBF5E8",
    well: "#EFE2C8",
    ink: "#1B0E0A",
    inkSoft: "#593524",
    walnut: "#3A2116",
    copper: "#B45309",
    gold: "#C88A16",
    peacock: "#115E59",
    cobalt: "#163E7A",
    emerald: "#116149",
    crimson: "#8F1D24",
    plum: "#6B21A8",
    ivory: "#FFFDF8",
  };
  const FONT_SERIF = 'Georgia, "Times New Roman", serif';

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
      questBadgeEl.textContent = `Field challenges cleared in this session: ${clearedQuests.size} of 6.`;
      if (window.NspStemPassport && typeof window.NspStemPassport.recordCleared === "function") {
        window.NspStemPassport.recordCleared("science", labKey);
      }
    }
  }

  /* ==========================================================================
   * PLATE DEFINITIONS (6 Interactive AP/College Physics & Chemistry Engines)
   * ========================================================================*/
  const LABS = {
    orbit: {
      title: "I. Orbital Mechanics & Gravity Slingshot",
      subtitle:
        "Tune launch velocity and planetary mass to sculpt circular orbits, Halley-style ellipses, or NASA hyperbolic escape assists.",
      formula: "a = −GM r̂ / r²  |  v_esc = √(2GM/r)",
      hint: "Click anywhere in space to launch the probe from that altitude",
      questDesc:
        "Achieve a stable near-circular bound orbit (eccentricity e < 0.08) OR trigger a clean hyperbolic escape (v > v_esc) without crashing.",
      sliders: [
        { key: "speedPct", label: "Launch Speed (% of v_circ)", min: 55, max: 165, step: 1, val: 100, unit: "%" },
        { key: "massMult", label: "Central Star Mass (M)", min: 0.5, max: 2.2, step: 0.1, val: 1.0, unit: " M₀" },
        { key: "radius", label: "Initial Altitude (r₀)", min: 85, max: 175, step: 5, val: 135, unit: " px" },
      ],
      init() {
        state.orbit = {
          speedPct: 100,
          massMult: 1.0,
          radius: 135,
          probe: { x: 135, y: 0, vx: 0, vy: 0 },
          trail: [],
          crashed: false,
          sweptFrames: 0,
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
        this.launch();
      },
      onClick(mx, my, w, h) {
        this.launch(mx - w / 2, my - h / 2);
      },
      buttons: [
        { label: "Circular Orbit (100%)", run() { state.orbit.speedPct = 100; syncSliders(); LABS.orbit.launch(); } },
        { label: "Comet Ellipse (126%)", run() { state.orbit.speedPct = 126; syncSliders(); LABS.orbit.launch(); } },
        { label: "Hyperbolic Escape (148%)", run() { state.orbit.speedPct = 148; syncSliders(); LABS.orbit.launch(); } },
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

        // Illuminated parchment astrolabe chart
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(180, 83, 9, 0.22)";
        ctx.lineWidth = 1.2;
        for (let rr = 55; rr <= 220; rr += 55) {
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(w, cy);
        ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
        ctx.strokeStyle = "rgba(17, 94, 89, 0.20)";
        ctx.stroke();

        // Kepler area sector (last 18 points)
        if (s.trail.length > 18) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          const seg = s.trail.slice(-18);
          for (const pt of seg) ctx.lineTo(cx + pt.x, cy + pt.y);
          ctx.closePath();
          ctx.fillStyle = "rgba(17, 97, 73, 0.20)";
          ctx.fill();
        }

        // Orbit trail in deep peacock ink
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(cx + s.trail[0].x, cy + s.trail[0].y);
          for (let i = 1; i < s.trail.length; i++) {
            ctx.lineTo(cx + s.trail[i].x, cy + s.trail[i].y);
          }
          ctx.strokeStyle = COLORS.cobalt;
          ctx.lineWidth = 2.8;
          ctx.stroke();
        }

        // Central Star (burnished gold sun with brass rim)
        const starGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 30);
        starGrad.addColorStop(0, "#FFF9EE");
        starGrad.addColorStop(0.45, "#E5A92B");
        starGrad.addColorStop(0.82, COLORS.copper);
        starGrad.addColorStop(1, "rgba(180, 83, 9, 0)");
        ctx.fillStyle = starGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.stroke();

        // Probe + velocity vector
        const px = cx + s.probe.x;
        const py = cy + s.probe.y;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + s.probe.vx * 1.9, py + s.probe.vy * 1.9);
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = s.crashed ? COLORS.walnut : COLORS.crimson;
        ctx.fill();
        ctx.strokeStyle = COLORS.ivory;
        ctx.lineWidth = 2;
        ctx.stroke();

        const m = Core.orbitalMetrics(s.probe, mu);
        const questOK = !s.crashed && s.sweptFrames > 40 && (m.eccentricity < 0.08 || m.specificEnergy > 0);
        return {
          caption: `${s.crashed ? "Probe impacted the star — click the chart to relaunch" : m.regime}: speed ${m.v.toFixed(1)} vs escape velocity ${m.vEsc.toFixed(1)}, eccentricity e = ${m.eccentricity.toFixed(3)}, specific energy ${m.specificEnergy.toFixed(1)} J/kg.`,
          questCleared: questOK,
        };
      },
    },

    emfield: {
      title: "II. Electromagnetic Field Sculptor",
      subtitle:
        "Drag positive (+q) and negative (−q) charges to bend electric field streamlines, equipotential halos, and test-charge trajectories.",
      formula: "E = Σ k·q·r̂ / r²  |  V = Σ k·q / r",
      hint: "Drag any charge medallion across the plate to sculpt the field",
      questDesc:
        "Create a strong dipole gradient by placing a +q and −q charge within 180px of each other and measuring |E| > 1.20 at the probe center.",
      sliders: [
        { key: "qMag", label: "Charge Magnitude |q|", min: 1, max: 4, step: 0.5, val: 2.0, unit: " μC" },
        { key: "density", label: "Vector Grid Resolution", min: 10, max: 20, step: 2, val: 14, unit: " cols" },
      ],
      init() {
        state.emfield = {
          qMag: 2.0,
          density: 14,
          charges: [
            { x: 0.34, y: 0.5, sign: 1 },
            { x: 0.66, y: 0.5, sign: -1 },
          ],
          dragging: -1,
          probePos: { x: 0.5, y: 0.5 },
        };
      },
      onSlider() {},
      onPointerDown(mx, my, w, h) {
        const s = state.emfield;
        for (let i = 0; i < s.charges.length; i++) {
          const cx = s.charges[i].x * w;
          const cy = s.charges[i].y * h;
          if (Math.hypot(mx - cx, my - cy) < 28) {
            s.dragging = i;
            return;
          }
        }
        s.probePos = { x: mx / w, y: my / h };
      },
      onPointerMove(mx, my, w, h) {
        const s = state.emfield;
        if (s.dragging >= 0) {
          s.charges[s.dragging].x = Math.max(0.06, Math.min(0.94, mx / w));
          s.charges[s.dragging].y = Math.max(0.1, Math.min(0.9, my / h));
        }
      },
      onPointerUp() {
        state.emfield.dragging = -1;
      },
      buttons: [
        { label: "Dipole (+ / −)", run() { state.emfield.charges = [{ x: 0.35, y: 0.5, sign: 1 }, { x: 0.65, y: 0.5, sign: -1 }]; } },
        { label: "Quadrupole", run() { state.emfield.charges = [{ x: 0.34, y: 0.34, sign: 1 }, { x: 0.66, y: 0.34, sign: -1 }, { x: 0.34, y: 0.66, sign: -1 }, { x: 0.66, y: 0.66, sign: 1 }]; } },
        { label: "Repel (+ / +)", run() { state.emfield.charges = [{ x: 0.36, y: 0.5, sign: 1 }, { x: 0.64, y: 0.5, sign: 1 }]; } },
      ],
      step() {},
      render(w, h) {
        const s = state.emfield;
        const chargesPx = s.charges.map((c) => ({ x: c.x * w, y: c.y * h, q: c.sign * s.qMag }));
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);

        // Soft watercolor potential washes (crimson +q, cobalt -q)
        for (const c of chargesPx) {
          const g = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, 130);
          g.addColorStop(0, c.q > 0 ? "rgba(143, 29, 36, 0.24)" : "rgba(22, 62, 122, 0.24)");
          g.addColorStop(1, "rgba(251, 245, 232, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(c.x, c.y, 130, 0, Math.PI * 2);
          ctx.fill();
        }

        // Vector field compass needles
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
            ctx.strokeStyle = intensity > 0.6 ? COLORS.crimson : COLORS.peacock;
            ctx.lineWidth = 1.8;
            const x2 = px + Math.cos(angle) * len;
            const y2 = py + Math.sin(angle) * len;
            ctx.beginPath();
            ctx.moveTo(px - Math.cos(angle) * (len * 0.4), py - Math.sin(angle) * (len * 0.4));
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x2, y2, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = COLORS.walnut;
            ctx.fill();
          }
        }

        // Enamel charge medallions
        for (const c of chargesPx) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, 18, 0, Math.PI * 2);
          ctx.fillStyle = c.q > 0 ? COLORS.crimson : COLORS.cobalt;
          ctx.fill();
          ctx.strokeStyle = COLORS.gold;
          ctx.lineWidth = 2.6;
          ctx.stroke();
          ctx.fillStyle = COLORS.ivory;
          ctx.font = `bold 19px ${FONT_SERIF}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(c.q > 0 ? "+" : "−", c.x, c.y + 1);
        }

        // Center sensor brass ring
        const sx = s.probePos.x * w;
        const sy = s.probePos.y * h;
        const sensor = Core.electricFieldAt(sx, sy, chargesPx);
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 2.2;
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
        const questOK = hasOpp && minOppDist <= 185 && sensor.mag > 1.2;
        return {
          caption: `Field sensor reads |E| = ${sensor.mag.toFixed(2)} N/C and potential V = ${sensor.potential.toFixed(1)} V across ${chargesPx.length} charges (±${s.qMag} μC${hasOpp ? `, closest +/− span ${Math.round(minOppDist)} px` : ", same sign"}).`,
          questCleared: questOK,
        };
      },
    },

    optics: {
      title: "III. Snell's Law & Optical Prism Ray Tracer",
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
        { label: "Air → Glass Prism", run() { state.optics.n1 = 1.0; state.optics.n2 = 1.52; state.optics.angle = 52; syncSliders(); } },
        { label: "Fiber-Optic TIR (Glass → Air)", run() { state.optics.n1 = 1.52; state.optics.n2 = 1.0; state.optics.angle = 50; syncSliders(); } },
        { label: "Diamond Sparkle (n=2.42)", run() { state.optics.n1 = 2.42; state.optics.n2 = 1.0; state.optics.angle = 32; syncSliders(); } },
      ],
      step() {},
      render(w, h) {
        const s = state.optics;
        const cx = w / 2;
        const cy = h / 2;

        // Top & bottom optical media rendered as warm parchment & glass tint washes
        const alpha1 = Math.min(0.28, (s.n1 - 1.0) * 0.22);
        const alpha2 = Math.min(0.28, (s.n2 - 1.0) * 0.22);
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = `rgba(17, 94, 89, ${alpha1.toFixed(2)})`;
        ctx.fillRect(0, 0, w, cy);
        ctx.fillStyle = `rgba(22, 62, 122, ${alpha2.toFixed(2)})`;
        ctx.fillRect(0, cy, w, cy);

        // Interface & normal line
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, cy); ctx.lineTo(w, cy);
        ctx.stroke();

        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = "rgba(58, 33, 22, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, 16); ctx.lineTo(cx, h - 16);
        ctx.stroke();
        ctx.setLineDash([]);

        // Labels in crisp serif ink
        ctx.font = `bold 13px ${FONT_SERIF}`;
        ctx.fillStyle = COLORS.walnut;
        ctx.textAlign = "left";
        ctx.fillText(`Medium 1 · n₁ = ${s.n1.toFixed(2)}`, 16, 26);
        ctx.fillText(`Medium 2 · n₂ = ${s.n2.toFixed(2)}`, 16, cy + 26);

        // Incident beam
        const rad1 = (s.angle * Math.PI) / 180;
        const len = Math.min(w, h) * 0.48;
        const ix = cx - Math.sin(rad1) * len;
        const iy = cy - Math.cos(rad1) * len;

        ctx.strokeStyle = COLORS.walnut;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ix, iy); ctx.lineTo(cx, cy);
        ctx.stroke();

        // Reflected beam
        const mainRes = Core.snellRefract(s.angle, s.n1, s.n2);
        const rx = cx + Math.sin(rad1) * len;
        const ry = cy - Math.cos(rad1) * len;
        ctx.strokeStyle = mainRes.totalInternalReflection ? COLORS.emerald : "rgba(200, 138, 22, 0.72)";
        ctx.lineWidth = mainRes.totalInternalReflection ? 4.5 : 1.8 + mainRes.reflectance * 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(rx, ry);
        ctx.stroke();

        // Spectral dispersed refracted rays in jewel enamel tones
        const spectrum = [
          { nm: 650, col: "#B91C1C" },
          { nm: 590, col: "#C2410C" },
          { nm: 540, col: "#116149" },
          { nm: 475, col: "#163E7A" },
          { nm: 420, col: "#6B21A8" },
        ];
        if (!mainRes.totalInternalReflection) {
          for (const band of spectrum) {
            const n1Lam = s.n1 > 1.02 ? Core.cauchyIndex(s.n1, band.nm, 0.025) : s.n1;
            const n2Lam = s.n2 > 1.02 ? Core.cauchyIndex(s.n2, band.nm, 0.025) : s.n2;
            const res = Core.snellRefract(s.angle, n1Lam, n2Lam);
            if (res.totalInternalReflection) continue;
            const rad2 = (res.thetaRefDeg * Math.PI) / 180;
            ctx.strokeStyle = band.col;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.sin(rad2) * len, cy + Math.cos(rad2) * len);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = COLORS.emerald;
          ctx.font = `bold 15px ${FONT_SERIF}`;
          ctx.textAlign = "center";
          ctx.fillText("100% Total Internal Reflection Locked", cx, cy + 54);
        }

        return {
          caption: `Incidence θ₁ = ${s.angle.toFixed(1)}° (${mainRes.totalInternalReflection ? "100% Total Internal Reflection trapped in Medium 1" : `refracted at θ₂ = ${mainRes.thetaRefDeg.toFixed(1)}°`}) — critical angle ${mainRes.criticalAngleDeg != null ? `${mainRes.criticalAngleDeg.toFixed(1)}°` : "none (n₁ ≤ n₂)"}, reflectance ${(mainRes.reflectance * 100).toFixed(1)}%.`,
          questCleared: mainRes.totalInternalReflection,
        };
      },
    },

    gas: {
      title: "IV. Ideal Gas & Maxwell–Boltzmann Kinetic Chamber",
      subtitle:
        "Compress the brass piston and raise the burner temperature to watch elastic collisions obey PV = nRT and widen the Maxwell–Boltzmann speed curve.",
      formula: "PV = nRT  |  v_rms = √(3RT / M)",
      hint: "Faster molecules glow crimson and gold as temperature rises.",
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
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);

        const chamberW = w * 0.56;
        const pad = 18;
        const boxW = chamberW - pad * 2;
        const boxH = h - pad * 2;
        const pistonFrac = 0.25 + ((s.volumeL - 8) / 22) * 0.72;
        const pistonX = pad + boxW * pistonFrac;

        // Chamber vessel on warm ivory
        ctx.fillStyle = COLORS.ivory;
        ctx.fillRect(pad, pad, boxW, boxH);
        ctx.strokeStyle = COLORS.walnut;
        ctx.lineWidth = 3;
        ctx.strokeRect(pad, pad, boxW, boxH);

        // Moving brass piston plate
        ctx.fillStyle = "rgba(200, 138, 22, 0.26)";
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
          ctx.fillStyle = v > 1.7 ? COLORS.crimson : v > 1.1 ? COLORS.copper : COLORS.cobalt;
          ctx.fill();
        }

        // Right half: Live Maxwell-Boltzmann speed curve
        const gx = chamberW + 18;
        const gw = w - gx - 20;
        const gy = 34;
        const gh = h - 72;
        ctx.fillStyle = COLORS.ivory;
        ctx.fillRect(gx, gy, gw, gh);
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(gx, gy, gw, gh);
        ctx.fillStyle = COLORS.crimson;
        ctx.font = `bold 12.5px ${FONT_SERIF}`;
        ctx.textAlign = "left";
        ctx.fillText("Maxwell–Boltzmann Speed Distribution", gx, 23);

        const maxV = 1800;
        let peak = 0;
        for (let v = 0; v <= maxV; v += 20) peak = Math.max(peak, Core.maxwellBoltzmannPdf(v, s.tempK, 28.013));
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const v = (i / 90) * maxV;
          const yVal = Core.maxwellBoltzmannPdf(v, s.tempK, 28.013) / Math.max(1e-9, peak);
          const xPlot = gx + (i / 90) * gw;
          const yPlot = gy + gh - yVal * (gh - 14);
          if (i === 0) ctx.moveTo(xPlot, yPlot);
          else ctx.lineTo(xPlot, yPlot);
        }
        ctx.strokeStyle = COLORS.emerald;
        ctx.lineWidth = 3;
        ctx.stroke();

        const m = Core.idealGasMetrics(s.moles, s.tempK, s.volumeL, 28.013);
        const rmsX = gx + Math.min(1, m.vRms / maxV) * gw;
        ctx.strokeStyle = COLORS.crimson;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(rmsX, gy); ctx.lineTo(rmsX, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = COLORS.crimson;
        ctx.fillText(`v_rms = ${Math.round(m.vRms)} m/s`, Math.min(gx + gw - 122, rmsX + 4), gy + 18);

        return {
          caption: `At ${s.tempK} K and ${s.volumeL} L (${s.moles.toFixed(1)} mol N₂): pressure P = ${m.pressureAtm.toFixed(2)} atm, root-mean-square speed ${Math.round(m.vRms)} m/s, internal energy ${(m.internalEnergyJ / 1000).toFixed(2)} kJ.`,
          questCleared: m.pressureAtm >= 3.5 && m.vRms >= 620,
        };
      },
    },

    chem: {
      title: "V. Chemical Equilibrium & Le Chatelier Reactor",
      subtitle:
        "Stress an exothermic reversible reaction (A + B ⇌ C + D + Heat). Inject reactants, turn up the furnace, or add a platinum catalyst to see Q chase Keq(T).",
      formula: "Q = [C][D] / [A][B]  |  ln(K₂/K₁) = −(ΔH/R)(1/T₂ − 1/T₁)",
      hint: "Use Inject +[A] or Catalyst toggle below to watch live concentration curves shift",
      questDesc:
        "Drive Product yield [C] above 2.10 M by genuinely forming at least +0.85 M of [C] via forward reaction shift (cool the exothermic reactor and/or inject reactant A — injecting [C] directly does not count!).",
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
          history: [],
          lastStep: null,
        };
      },
      onSlider() {},
      buttons: [
        { label: "Inject +1.0M [A]", run() { state.chem.conc.A = Math.min(4.5, state.chem.conc.A + 1.0); } },
        { label: "Inject +1.0M [C]", run() { state.chem.conc.C = Math.min(4.5, state.chem.conc.C + 1.0); } },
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
        if (res.conc.C > prevC) {
          s.netFormedC += res.conc.C - prevC;
        }
        s.conc = res.conc;
        s.lastStep = res;
        s.history.push({ A: res.conc.A, C: res.conc.C, Q: res.Q, keq: res.keq });
        if (s.history.length > 220) s.history.shift();
      },
      render(w, h) {
        const s = state.chem;
        const stepInfo = s.lastStep || Core.stepEquilibrium(s.conc, { kRef: s.kRef, deltaHkJ: s.deltaH, tempK: s.tempK, catalyst: s.catalyst }, 0.01);
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);

        // Left: Live Molarity Vessels
        const barAreaW = w * 0.36;
        const bars = [
          { key: "[A]", val: s.conc.A, col: COLORS.cobalt },
          { key: "[B]", val: s.conc.B, col: COLORS.peacock },
          { key: "[C]", val: s.conc.C, col: COLORS.emerald },
          { key: "[D]", val: s.conc.D, col: COLORS.gold },
        ];
        const bw = Math.max(24, (barAreaW - 70) / 4);
        const maxM = 4.2;
        const baseH = h - 55;
        bars.forEach((b, idx) => {
          const x = 22 + idx * (bw + 12);
          const bh = Math.min(1, b.val / maxM) * (h - 105);
          ctx.fillStyle = COLORS.well;
          ctx.fillRect(x, 45, bw, baseH - 45);
          ctx.fillStyle = b.col;
          ctx.fillRect(x, baseH - bh, bw, bh);
          ctx.fillStyle = COLORS.ink;
          ctx.font = `bold 12.5px ${FONT_SERIF}`;
          ctx.textAlign = "center";
          ctx.fillText(b.key, x + bw / 2, baseH + 18);
          ctx.fillText(b.val.toFixed(2), x + bw / 2, baseH - bh - 8);
        });

        // Right: Time-Series Concentration Plot
        const px = barAreaW + 24;
        const pw = w - px - 22;
        const py = 45;
        const ph = h - 100;
        ctx.fillStyle = COLORS.ivory;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(px, py, pw, ph);
        ctx.fillStyle = COLORS.crimson;
        ctx.font = `bold 12.5px ${FONT_SERIF}`;
        ctx.textAlign = "left";
        ctx.fillText("Live Kinetics: [A] Cobalt vs [C] Emerald", px, 28);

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
            ctx.lineWidth = 3;
            ctx.stroke();
          };
          plotSeries("A", COLORS.cobalt);
          plotSeries("C", COLORS.emerald);
        }

        ctx.fillStyle = s.catalyst ? COLORS.emerald : COLORS.inkSoft;
        ctx.fillText(s.catalyst ? "Platinum catalyst: active (2.6× rate, same Keq)" : "Platinum catalyst: off", px, h - 22);

        return {
          caption: `Reaction quotient Q = ${stepInfo.Q.toFixed(2)} chasing Keq(T) = ${stepInfo.keq.toFixed(2)} (${stepInfo.direction.split("(")[0].trim()}): product [C] = ${s.conc.C.toFixed(2)} M (+${s.netFormedC.toFixed(2)} M formed).`,
          questCleared: s.conc.C >= 2.1 && s.netFormedC >= 0.85,
        };
      },
    },

    decay: {
      title: "VI. Half-Life Radioactive Decay & Carbon-14 Vault",
      subtitle:
        "Watch 400 radioactive Carbon-14 nuclei decay stochastically into Nitrogen-14 and compare real-time isotope counts against the exact exponential curve.",
      formula: "N(t) = N₀ · e^(−λt)  |  t = −ln(N/N₀) / λ",
      hint: "Advance time or tune the half-life dial to date an ancient 11,460-year relic",
      questDesc:
        "Advance the Carbon-14 vault until exactly ~2 half-lives have elapsed (remaining fraction between 22% and 28%, dating the relic near 11,460 years).",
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
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(0, 0, w, h);

        // Left: 20x20 Isotope Lattice (400 nuclei)
        const gridSide = Math.min(w * 0.45, h - 56);
        const gx = 24;
        const gy = (h - gridSide) / 2;
        const cell = gridSide / 20;
        let alive = 0;
        for (let i = 0; i < 400; i++) {
          const isAlive = s.thresholds[i] > s.elapsedHalfLives;
          if (isAlive) alive++;
          const r = Math.floor(i / 20);
          const c = i % 20;
          ctx.fillStyle = isAlive ? COLORS.emerald : COLORS.well;
          ctx.fillRect(gx + c * cell + 1.5, gy + r * cell + 1.5, cell - 3, cell - 3);
        }
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(gx - 2, gy - 2, gridSide + 4, gridSide + 4);

        // Right: Exact Exponential Curve N(t) = N0 * 0.5^(t/t1/2)
        const px = gx + gridSide + 34;
        const pw = w - px - 22;
        const py = 46;
        const ph = h - 94;
        ctx.fillStyle = COLORS.ivory;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(px, py, pw, ph);
        ctx.fillStyle = COLORS.crimson;
        ctx.font = `bold 12.5px ${FONT_SERIF}`;
        ctx.textAlign = "left";
        ctx.fillText("Exponential Decay Curve N(t) = N₀·(½)^(t/t½)", px, 28);

        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const hl = (i / 100) * 5.0;
          const frac = Core.decayFraction(hl, 1);
          const x = px + (hl / 5.0) * pw;
          const y = py + ph - frac * (ph - 10);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COLORS.cobalt;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Live marker dot
        const mx = px + (s.elapsedHalfLives / 5.0) * pw;
        const empiricalFrac = alive / 400;
        const my = py + ph - empiricalFrac * (ph - 10);
        ctx.beginPath();
        ctx.arc(mx, my, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.crimson;
        ctx.fill();
        ctx.strokeStyle = COLORS.ivory;
        ctx.lineWidth = 2;
        ctx.stroke();

        const exactFrac = Core.decayFraction(s.elapsedHalfLives, 1);
        const estAge = Core.carbon14AgeYears(Math.max(0.0025, empiricalFrac), s.halfLifeYrs);
        const questOK = empiricalFrac >= 0.22 && empiricalFrac <= 0.28 && Math.abs(s.halfLifeYrs - 5730) < 120;
        return {
          caption: `${alive} of 400 Carbon-14 nuclei remain (${(empiricalFrac * 100).toFixed(1)}% empirical vs ${(exactFrac * 100).toFixed(1)}% exact), dating the sample to ${Math.round(estAge).toLocaleString()} years (t½ = ${s.halfLifeYrs.toLocaleString()} yrs).`,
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
      tag: "Plate I — Orbital Mechanics",
      lab: "orbit",
      plain:
        "Every time your phone maps a ride or delivery, 24+ GPS satellites are falling around Earth in calibrated near-circular orbits at 14,000 km/h — never hitting the ground because their sideways speed matches Earth's curve.",
      formulaExplain: "v_circ = √(GM/r) sets exact orbital altitude; boost above √2·v_circ and NASA escapes Earth toward Mars.",
      everydayHook: "Load the circular orbit preset to lock a stable satellite, then crank to 148% speed to break free on a deep-space slingshot.",
      apply() {
        selectLab("orbit");
        state.orbit.speedPct = 100;
        state.orbit.massMult = 1.0;
        syncSliders();
        LABS.orbit.launch();
      },
    },
    {
      id: "touchscreen",
      name: "Phone Touchscreens & Wireless Chargers",
      tag: "Plate II — Electromagnetism",
      lab: "emfield",
      plain:
        "Your glass phone screen hides a microscopic electric field grid. Your finger carries enough charge to distort that invisible E-field right at the tap point — instantly telling the chip your exact X/Y pixel.",
      formulaExplain: "Every nearby charge adds vector arrows E = Σ k·q·r̂/r²; moving one charge reshapes the entire field instantaneously.",
      everydayHook: "Switch to the Quadrupole preset and drag any charge medallion to watch how field sensors track fingertip motion.",
      apply() {
        selectLab("emfield");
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
      tag: "Plate III — Geometric Optics",
      lab: "optics",
      plain:
        "Undersea fiber-optic cables carry gaming packets and 4K streams across oceans as pulses of laser light trapped inside hair-thin glass. Light bounces endlessly off the inner glass wall without leaking out.",
      formulaExplain: "When glass (n₁ = 1.52) meets lower-index cladding (n₂ = 1.00) past θ_c = 41.8°, Snell's Law locks 100% Total Internal Reflection.",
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
      tag: "Plate IV — Gas Kinetics",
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
      tag: "Plate V — Chemical Equilibrium",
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
      },
    },
    {
      id: "carbon14",
      name: "Carbon-14 Fossil Dating & PET Scans",
      tag: "Plate VI — Nuclear Decay",
      lab: "decay",
      plain:
        "Every living thing absorbs tiny traces of radioactive Carbon-14. Once a tree or bone stops breathing, that C-14 ticks downward like an atomic hourglass — cutting cleanly in half every 5,730 years.",
      formulaExplain: "N(t) = N₀·(½)^(t/5730) yields an uncalibrated radiocarbon age; real archaeology then applies IntCal atmospheric calibration curves to convert radiocarbon years into calendar dates.",
      everydayHook: "Load the 2-Half-Life Relic preset to watch 25% remaining Carbon-14 correspond to 11,460 uncalibrated radiocarbon years.",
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
    techNoteEl.innerHTML = `
      <div>
        <p class="vault-kicker">${cur.tag} — Plain-English Guide</p>
        <h3>${cur.name}</h3>
        <div class="tech-plain-box"><p>${cur.plain}</p></div>
        <div class="tech-breakdown">
          <div class="tech-note"><h4>The Science Behind It</h4><p>${cur.formulaExplain}</p></div>
          <div class="tech-note"><h4>Try It Live</h4><p>${cur.everydayHook}</p></div>
        </div>
      </div>
      <div>
        <button type="button" class="btn-crimson" id="loadTechPresetBtn">Load "${cur.name}" in Live Bench</button>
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
    challengeTextEl.textContent = lab.questDesc;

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
  function canvasPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top, w: rect.width, h: rect.height };
  }
  canvas.addEventListener("pointerdown", (ev) => {
    pointerDown = true;
    const pt = canvasPoint(ev);
    const lab = LABS[activeLab];
    if (lab.onPointerDown) lab.onPointerDown(pt.x, pt.y, pt.w, pt.h);
    if (lab.onClick) lab.onClick(pt.x, pt.y, pt.w, pt.h);
  });
  canvas.addEventListener("pointermove", (ev) => {
    const pt = canvasPoint(ev);
    const lab = LABS[activeLab];
    if (lab.onPointerMove) lab.onPointerMove(pt.x, pt.y, pt.w, pt.h, pointerDown);
  });
  window.addEventListener("pointerup", () => {
    pointerDown = false;
    const lab = LABS[activeLab];
    if (lab.onPointerUp) lab.onPointerUp();
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectLab(btn.dataset.lab));
  });

  let lastTs = performance.now();
  let lastCaption = "";

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
    lastTs = now;
    const { w, h } = resizeCanvas();
    const lab = LABS[activeLab];
    if (!paused && lab.step) lab.step(dt);
    const out = lab.render(w, h);

    if (out && out.caption && out.caption !== lastCaption) {
      captionEl.textContent = out.caption;
      lastCaption = out.caption;
    }
    if (out && out.questCleared) {
      markQuestCleared(activeLab);
    }
    const isCleared = clearedQuests.has(activeLab);
    challengeEl.classList.toggle("cleared", isCleared);
    challengeTagEl.textContent = isCleared ? "Field Challenge Cleared" : "Field Challenge";
    challengeStatusEl.textContent = isCleared ? "Verified" : "In progress";

    window.requestAnimationFrame(tick);
  }

  // Boot Observatory
  Object.keys(LABS).forEach((k) => LABS[k].init());
  selectLab("orbit");
  renderTechSwitchboard();
  window.requestAnimationFrame(tick);
})();
