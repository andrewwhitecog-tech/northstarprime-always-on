/* PRISM Wing VIII · Astronomy, Relativity & Orbital Astrophysics Core Solvers
 * Pure analytical & relativistic astrophysics calculations + deterministic Classroom Boss Battle.
 * Dual-exported for browser (window.NspAstroCore) and Node unit tests (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.NspAstroCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MU_SUN_KM3_S2 = 1.3271244e11; // Sun GM (km^3/s^2)
  const AU_KM = 1.495978707e8;

  // ASTRO 01: Heliocentric Hohmann Transfer Orbit (r1 AU -> r2 AU)
  function solveHohmann(r1AU, r2AU) {
    const r1 = Math.max(0.3, Number(r1AU)) * AU_KM;
    const r2 = Math.max(0.35, Number(r2AU)) * AU_KM;
    const a = 0.5 * (r1 + r2);
    const v1Circ = Math.sqrt(MU_SUN_KM3_S2 / r1);
    const v2Circ = Math.sqrt(MU_SUN_KM3_S2 / r2);
    const vTrans1 = Math.sqrt(MU_SUN_KM3_S2 * (2 / r1 - 1 / a));
    const vTrans2 = Math.sqrt(MU_SUN_KM3_S2 * (2 / r2 - 1 / a));
    const dv1 = Math.abs(vTrans1 - v1Circ);
    const dv2 = Math.abs(v2Circ - vTrans2);
    const dvTotal = dv1 + dv2;
    const transferSec = Math.PI * Math.sqrt((a * a * a) / MU_SUN_KM3_S2);
    const transferDays = transferSec / 86400;
    const t2Days = (2 * Math.PI * Math.sqrt((r2 * r2 * r2) / MU_SUN_KM3_S2)) / 86400;
    const phaseAngleDeg = 180 * (1 - transferDays / (t2Days / 2));
    const questCleared = Math.abs(Number(r1AU) - 1.0) <= 0.08 && Math.abs(Number(r2AU) - 1.52) <= 0.08 && dvTotal < 6.0;
    return { r1AU: Number(r1AU), r2AU: Number(r2AU), dv1, dv2, dvTotal, transferDays, phaseAngleDeg, questCleared };
  }

  // ASTRO 02: Relativistic Doppler Shift & Hydrogen Balmer Spectral Lines
  function solveDoppler(beta) {
    const b = Math.max(-0.88, Math.min(0.92, Number(beta)));
    const factor = Math.sqrt((1 + b) / (1 - b)); // 1 + z
    const z = factor - 1;
    const BALMER_REST = [
      { name: "Hα", nm: 656.3 },
      { name: "Hβ", nm: 486.1 },
      { name: "Hγ", nm: 434.0 },
      { name: "Hδ", nm: 410.2 }
    ];
    const lines = BALMER_REST.map(function (ln) {
      return { name: ln.name, restNm: ln.nm, obsNm: ln.nm * factor };
    });
    const questCleared = Math.abs(z - 0.50) <= 0.04;
    return { beta: b, z, factor, lines, regime: b >= 0 ? "REDSHIFT (Receding)" : "BLUESHIFT (Approaching)", questCleared };
  }

  // ASTRO 03: Schwarzschild Black Hole Event Horizon, Photon Sphere & Gravitational Lensing
  function solveBlackHole(massSolar, impactRs) {
    const M = Math.max(3, Number(massSolar));
    // Schwarzschild radius R_s = 2.95325 km * (M / M_sun)
    const rsKm = 2.95325 * M;
    const bRs = Math.max(1.2, Number(impactRs));
    const bCrit = (3 * Math.sqrt(3)) / 2; // 2.598 R_s exact photon capture impact parameter!
    const captured = bRs <= bCrit;
    // Weak-field + strong-field boosted deflection approximation (rad -> deg)
    // Exact Einstein weak limit: alpha = 2 R_s / b; near photon sphere diverges logarithmically
    const alphaRad = captured ? Math.PI * 2 : (2 / bRs + (1.4 / Math.pow(bRs - bCrit + 0.35, 0.85)) * 0.45);
    const deflectDeg = captured ? 360 : Math.min(340, (alphaRad * 180) / Math.PI);
    const questCleared = !captured && bRs >= 2.6 && bRs <= 3.3 && deflectDeg > 45;
    return { massSolar: M, rsKm, photonSphereKm: 1.5 * rsKm, iscoKm: 3.0 * rsKm, bRs, bCrit, captured, deflectDeg, questCleared };
  }

  // ASTRO 04: Special Relativity Time Dilation & Lorentz Length Contraction
  function solveRelativity(beta, distLy) {
    const b = Math.max(0.05, Math.min(0.995, Number(beta)));
    const D = Math.max(0.5, Number(distLy));
    const gamma = 1 / Math.sqrt(1 - b * b);
    const earthYears = D / b;
    const shipYears = earthYears / gamma;
    const contractedLy = D / gamma;
    const kePerRestMc2 = gamma - 1;
    const questCleared = Math.abs(D - 4.24) <= 0.3 && shipYears < 1.5;
    return { beta: b, distLy: D, gamma, earthYears, shipYears, contractedLy, kePerRestMc2, questCleared };
  }

  // ASTRO 05: Hertzsprung-Russell Stellar Evolution Track
  function solveStarHR(massSolar, ageFrac) {
    const M = Math.max(0.2, Math.min(40, Number(massSolar)));
    const age = Math.max(0, Math.min(1, Number(ageFrac)));
    const lumMS = Math.pow(M, 3.5);
    const tMS = 5778 * Math.pow(M, 0.55);
    const lifeGyr = 10.0 * Math.pow(M, -2.5);
    let stage = "Main Sequence";
    let lum = lumMS;
    let tempK = tMS;
    if (age > 0.72 && age <= 0.90) {
      const f = (age - 0.72) / 0.18;
      stage = M >= 8 ? "Red Supergiant" : "Red Giant Branch";
      lum = lumMS * (1 + f * (M >= 8 ? 35 : 420));
      tempK = tMS - f * (tMS - 3550);
    } else if (age > 0.90) {
      if (M < 8) {
        stage = "White Dwarf";
        lum = 0.008;
        tempK = 16500;
      } else if (M < 20) {
        stage = "Neutron Star (Supernova Remnant)";
        lum = 0.05;
        tempK = 35000;
      } else {
        stage = "Stellar Black Hole (Core Collapse)";
        lum = 0.0005;
        tempK = 28000;
      }
    }
    const radiusSolar = Math.sqrt(lum) * Math.pow(5778 / Math.max(1500, tempK), 2);
    const questCleared = Math.abs(M - 1.0) <= 0.25 && radiusSolar > 25 && tempK < 4200;
    return { massSolar: M, ageFrac: age, stage, lum, tempK, radiusSolar, lifeGyr, questCleared };
  }

  // ASTRO 06: Exoplanet Transit Photometry & Habitable Zone Equilibrium Temperature
  function solveExoplanet(rPlanetEarth, rStarSolar, orbitAU, starTempK) {
    const Rp = Math.max(0.4, Number(rPlanetEarth));
    const Rs = Math.max(0.2, Number(rStarSolar));
    const a = Math.max(0.03, Number(orbitAU));
    const Ts = Math.max(2800, Number(starTempK));
    const EARTH_PER_SUN = 109.1;
    const depthFrac = Math.pow(Rp / (Rs * EARTH_PER_SUN), 2);
    const depthPpm = depthFrac * 1e6;
    // Equilibrium temp (Bond albedo A = 0.30, fast rotator): T_eq = T_* * sqrt(R_* / (2a)) * (1 - A)^0.25
    const rStarAU = Rs * 0.00465047;
    const tEqK = Ts * Math.sqrt(rStarAU / (2 * a)) * Math.pow(0.7, 0.25);
    const inHZ = tEqK >= 240 && tEqK <= 315;
    const questCleared = depthPpm >= 50 && depthPpm <= 250 && tEqK >= 245 && tEqK <= 305;
    return { rPlanetEarth: Rp, rStarSolar: Rs, orbitAU: a, starTempK: Ts, depthFrac, depthPpm, tEqK, inHZ, questCleared };
  }

  function mulberry32(seed) {
    let a = (Number(seed) || 314159) >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const BATTLE_BANK = [
    {
      topic: "HOHMANN TRANSFER",
      prompt: "Why does a Hohmann transfer orbit from Earth (1 AU) to Mars (1.52 AU) require TWO rocket burns?",
      choices: [
        "Burn 1 enters the transfer ellipse at perihelion; Burn 2 circularizes into Mars's orbit at aphelion",
        "Burn 1 stops the Sun's gravity; Burn 2 turns it back on",
        "Because Mars orbits backward around the Sun",
        "Only one burn is ever needed for circular orbits"
      ],
      answerIdx: 0,
      explain: "Burn 1 raises aphelion to Mars's radius; when the craft arrives at aphelion moving slower than Mars, Burn 2 boosts speed to match Mars's circular orbit."
    },
    {
      topic: "RELATIVISTIC DOPPLER",
      prompt: "A distant galaxy recedes so fast that its Hydrogen-alpha line (rest 656 nm) is observed at 984 nm in the infrared. What is its redshift z?",
      choices: ["z = 0.50", "z = 1.50", "z = 0.33", "z = −0.50"],
      answerIdx: 0,
      explain: "1 + z = λ_obs / λ_rest = 984 / 656 = 1.50, so redshift z = 0.50."
    },
    {
      topic: "SCHWARZSCHILD BLACK HOLE",
      prompt: "For a non-rotating Schwarzschild black hole of radius R_s = 2GM/c², at what radius can photons orbit in an unstable circular ring (the Photon Sphere)?",
      choices: ["1.5 R_s", "1.0 R_s", "0.5 R_s", "10.0 R_s"],
      answerIdx: 0,
      explain: "General relativity places the unstable photon sphere at r_ph = 3GM/c² = 1.5 R_s (with critical capture impact parameter b_crit = 2.598 R_s)."
    },
    {
      topic: "SPECIAL RELATIVITY",
      prompt: "At v = 0.866c (Lorentz factor γ = 2.0), a starship flies to a star 8 light-years away in Earth's frame. Roughly how much time elapses on the ship's clock?",
      choices: ["~4.6 years (Earth sees ~9.2 years)", "~18.4 years", "~0.0 years", "~9.2 years (identical to Earth)"],
      answerIdx: 0,
      explain: "Earth measures Δt = 8 / 0.866 ≈ 9.24 yr; time dilation gives ship proper time Δτ = Δt / γ = 9.24 / 2 ≈ 4.62 yr."
    },
    {
      topic: "STELLAR LIFETIME",
      prompt: "Because Main-Sequence luminosity scales steeply as L ∝ M^3.5, how does a 10 M_☉ blue giant's lifetime compare to our 1 M_☉ Sun?",
      choices: [
        "Drastically shorter (~300× shorter — massive stars burn fuel furiously!)",
        "10× longer because it holds 10× more hydrogen fuel",
        "Exactly identical to the Sun",
        "1,000× longer"
      ],
      answerIdx: 0,
      explain: "Lifetime τ ∝ M / L ∝ M / M^3.5 = M^(−2.5). For M = 10, 10^(−2.5) ≈ 0.00316 (~316× shorter than the Sun's 10 Gyr!)."
    },
    {
      topic: "EXOPLANET TRANSITS",
      prompt: "In exoplanet transit photometry, if a planet's radius is 1/100th of its host star's radius, how deep is the fractional dip in starlight?",
      choices: ["100 ppm (0.01% = (1/100)²)", "1% (10,000 ppm)", "10% (100,000 ppm)", "0.0001 ppm"],
      answerIdx: 0,
      explain: "Transit depth scales with cross-sectional AREA ratio: δ = (R_p / R_*)² = (1/100)² = 10⁻⁴ = 100 parts per million."
    }
  ];

  function buildBattle(seed) {
    const rng = mulberry32(seed);
    const items = BATTLE_BANK.map(function (q) {
      const tagged = q.choices.map(function (txt, idx) { return { txt: txt, ok: idx === q.answerIdx }; });
      for (let i = tagged.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = tagged[i]; tagged[i] = tagged[j]; tagged[j] = tmp;
      }
      return {
        topic: q.topic, prompt: q.prompt, explain: q.explain,
        choices: tagged.map(function (x) { return x.txt; }),
        answerIdx: tagged.findIndex(function (x) { return x.ok; })
      };
    });
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = items[i]; items[i] = items[j]; items[j] = tmp;
    }
    return items;
  }

  return { solveHohmann, solveDoppler, solveBlackHole, solveRelativity, solveStarHR, solveExoplanet, buildBattle };
});
