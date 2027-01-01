/**
 * Seed & Ember: Forge of Twelve — Full-Featured Standalone Game Engine
 * 3 Asymmetric Forge Masters, 12 Forged Relics, 8 Escalating Forge Rings + Endless Mode,
 * Boss Storms (Rings 4 & 8), Mid-Run Gold Shop, Floating Heat Popups, Web Audio & localStorage Persistence.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "nsp_seed_ember_forge_v1";

  const AudioFX = (() => {
    let ctx = null, muted = false;
    function tone(freq, dur, type = "triangle", vol = 0.08) {
      if (muted) return;
      if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(50, freq * 0.55), ctx.currentTime + dur);
      g.gain.setValueAtTime(vol, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + dur);
    }
    return {
      isMuted: () => muted,
      toggle: () => { muted = !muted; return muted; },
      sow: () => tone(360, 0.06, "triangle", 0.08),
      relic: () => { tone(523, 0.11, "sine", 0.09); setTimeout(() => tone(698, 0.14, "triangle", 0.08), 65); },
      storm: () => tone(150, 0.14, "sawtooth", 0.07),
      win: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.2, "triangle", 0.09), i * 90)); }
    };
  })();

  const RELICS = [
    { id: "kiln", name: "Kiln of Ur", icon: "🔥", desc: "Landing here unleashes +16 Heat per Fire seed in this basin." },
    { id: "monsoon", name: "Monsoon Basin", icon: "🌊", desc: "Landing with Tide grants +1 Free Turn & +18 Heat!" },
    { id: "alchemist", name: "Alchemist's Mill", icon: "✨", desc: "Transmutes all Ash here into Amber (+24 Heat + Gold)." },
    { id: "crucible", name: "Phoenix Crucible", icon: "☀️", desc: "Landing to reach 3–5 seeds adds +0.5× Combo & +48 Heat!" },
    { id: "astrolabe", name: "Lapis Astrolabe", icon: "✦", desc: "Seeds opposite basin with +2 Fire & yields +22 Heat." },
    { id: "ward", name: "Storm Ward", icon: "🛡️", desc: "Blocks Storm char here & converts Storm hits into +32 Heat!" },
    { id: "bell", name: "Ember Bell", icon: "🔔", desc: "Every landing here adds +15 Heat and refills +1 Turn once per ring." },
    { id: "mirror", name: "Obsidian Mirror", icon: "🪞", desc: "Duplicates your final seed twice into the next basin (+20 Heat)." },
    { id: "crown", name: "Solar Crown", icon: "👑", desc: "Adds +0.3× Combo permanently when landed on." },
    { id: "siphon", name: "Copper Siphon", icon: "⚡", desc: "Purifies 1 Ash from ANY basin on the ring for +30 Heat." },
    { id: "bellows", name: "Dragon Bellows", icon: "🐉", desc: "Adds +8 Heat for every single seed in this basin." },
    { id: "twelve", name: "Crown of Twelve", icon: "❖", desc: "Adds +14 Heat multiplied by total Relics forged on the ring!" }
  ];

  const MASTERS = [
    {
      id: "kilnwright", name: "The Kilnwright", icon: "🔥",
      perk: "Fire seeds yield +7 Heat (instead of +5). Starts with Kiln of Ur & Phoenix Crucible.",
      startRelics: { 2: "kiln", 7: "crucible" }, startGold: 4
    },
    {
      id: "tidecaller", name: "The Tidecaller", icon: "🌊",
      perk: "Tide landings ripple +2 Heat per basin crossed. Starts with Monsoon Basin & Lapis Astrolabe.",
      startRelics: { 1: "monsoon", 6: "astrolabe" }, startGold: 4
    },
    {
      id: "alchemist", name: "The Alchemist", icon: "✨",
      perk: "Starts with 8 Gold, Alchemist's Mill & Storm Ward. Amber grants +2 Gold.",
      startRelics: { 3: "alchemist", 9: "ward" }, startGold: 8
    }
  ];

  const RING_TARGETS = [70, 155, 265, 410, 590, 810, 1080, 1420];
  const SEED_POOL = ["fire", "tide", "amber"];

  function loadCareer() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        bestHeat: raw.bestHeat || 0,
        bestRing: raw.bestRing || 1,
        runs: raw.runs || 0,
        wins: raw.wins || 0,
        unlockedRelics: Array.isArray(raw.unlockedRelics) ? raw.unlockedRelics : ["kiln", "crucible"]
      };
    } catch {
      return { bestHeat: 0, bestRing: 1, runs: 0, wins: 0, unlockedRelics: ["kiln", "crucible"] };
    }
  }

  function saveCareer(c) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch {}
  }

  let career = loadCareer();
  let state = null;
  let showCodex = false;
  const $ = (s) => document.querySelector(s);

  function startRun(masterId) {
    const master = MASTERS.find(m => m.id === masterId) || MASTERS[0];
    career.runs++;
    Object.values(master.startRelics).forEach(rid => {
      if (!career.unlockedRelics.includes(rid)) career.unlockedRelics.push(rid);
    });
    saveCareer(career);

    const pits = Array.from({ length: 12 }, (_, i) => ({
      idx: i,
      seeds: [SEED_POOL[i % 3], SEED_POOL[(i + 1) % 3], SEED_POOL[(i + 2) % 3]],
      relic: master.startRelics[i] ? RELICS.find(r => r.id === master.startRelics[i]) : null,
      bellUsed: false
    }));

    state = {
      master,
      ring: 1,
      endless: false,
      turnsLeft: 6,
      heat: 0,
      target: RING_TARGETS[0],
      gold: master.startGold,
      combo: 1.0,
      pits,
      stormPits: [],
      lastLandPit: null,
      phase: "play", // play | draft | master_select | won | lost
      draftChoices: [],
      status: `${master.icon} ${master.name} enters Ring 1! Click any basin to sow counter-clockwise.`
    };
    rollStorms();
    showCodex = false;
    renderAll();
  }

  function rollStorms() {
    const count = state.ring === 4 || state.ring >= 8 ? 3 : 2;
    const picks = new Set();
    while (picks.size < count) picks.add(Math.floor(Math.random() * 12));
    state.stormPits = [...picks].sort((a, b) => a - b);
  }

  function spawnPopup(pitIdx, text) {
    const stage = $("#forge-ring");
    const angle = (pitIdx / 12) * Math.PI * 2 - Math.PI / 2;
    const px = 50 + Math.cos(angle) * 39;
    const py = 50 + Math.sin(angle) * 39;
    const el = document.createElement("div");
    el.className = "float-pop";
    el.style.left = `${px}%`;
    el.style.top = `${py}%`;
    el.textContent = text;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  function sowBasin(idx) {
    if (!state || state.phase !== "play") return;
    const pit = state.pits[idx];
    if (!pit.seeds.length) return;

    const hand = [...pit.seeds];
    const seedCount = hand.length;
    pit.seeds = [];
    let cur = idx;
    let lastSeed = hand[hand.length - 1];
    let earned = 0;
    let bonusTurn = false;
    let note = "";

    const fireVal = state.master.id === "kilnwright" ? 7 : 5;
    const goldPerAmber = state.master.id === "alchemist" ? 2 : 1;

    while (hand.length > 0) {
      cur = (cur + 1) % 12;
      const s = hand.shift();
      state.pits[cur].seeds.push(s);
      if (s === "fire") earned += fireVal;
      else if (s === "tide") earned += 4;
      else if (s === "amber") { earned += 3; state.gold += goldPerAmber; }
    }

    if (state.master.id === "tidecaller" && lastSeed === "tide") {
      earned += seedCount * 2;
    }

    state.lastLandPit = cur;
    const land = state.pits[cur];

    if (land.relic) {
      const r = land.relic;
      if (r.id === "kiln") {
        const b = Math.max(20, land.seeds.filter(x => x === "fire").length * 16);
        earned += b; note = `🔥 Kiln of Ur (+${b})! `;
      } else if (r.id === "monsoon" && (lastSeed === "tide" || land.seeds.includes("tide"))) {
        bonusTurn = true; earned += 18; note = "🌊 Monsoon Free Turn (+18)! ";
      } else if (r.id === "alchemist") {
        let pCount = 0;
        land.seeds = land.seeds.map(x => { if (x === "ash") { pCount++; return "amber"; } return x; });
        earned += 24 + pCount * 15; state.gold += pCount;
        note = `✨ Alchemist's Mill (+${24 + pCount * 15})! `;
      } else if (r.id === "crucible" && land.seeds.length >= 3 && land.seeds.length <= 5) {
        earned += 48; state.combo = +(state.combo + 0.5).toFixed(1);
        note = `☀️ Phoenix Crucible ×${state.combo} (+48)! `;
      } else if (r.id === "astrolabe") {
        state.pits[(cur + 6) % 12].seeds.push("fire", "fire");
        earned += 22; note = "✦ Lapis Astrolabe seeded opposite (+22)! ";
      } else if (r.id === "bell") {
        earned += 15;
        if (!land.bellUsed) { land.bellUsed = true; bonusTurn = true; note = "🔔 Ember Bell (+1 Turn, +15)! "; }
        else note = "🔔 Ember Bell (+15)! ";
      } else if (r.id === "mirror") {
        state.pits[(cur + 1) % 12].seeds.push(lastSeed, lastSeed);
        earned += 20; note = "🪞 Obsidian Mirror duplicated seeds (+20)! ";
      } else if (r.id === "crown") {
        state.combo = +(state.combo + 0.3).toFixed(1); earned += 16;
        note = `👑 Solar Crown boosted Combo to ×${state.combo}! `;
      } else if (r.id === "siphon") {
        const ashPit = state.pits.find(p => p.seeds.includes("ash"));
        if (ashPit) {
          ashPit.seeds.splice(ashPit.seeds.indexOf("ash"), 1);
          earned += 30; note = "⚡ Copper Siphon purified Ash (+30)! ";
        } else { earned += 14; note = "⚡ Copper Siphon (+14)! "; }
      } else if (r.id === "bellows") {
        const b = land.seeds.length * 8;
        earned += b; note = `🐉 Dragon Bellows (+${b})! `;
      } else if (r.id === "twelve") {
        const totalRelics = state.pits.filter(p => p.relic).length;
        const b = totalRelics * 14;
        earned += b; note = `❖ Crown of Twelve (+${b})! `;
      }
      AudioFX.relic();
    } else {
      AudioFX.sow();
    }

    const gain = Math.round(earned * state.combo);
    state.heat += gain;
    spawnPopup(cur, `+${gain} 🔥`);

    // Storm Resolution (Ring 8 Boss chars 2 seeds!)
    let stormNote = "";
    const charCount = state.ring >= 8 ? 2 : 1;
    state.stormPits.forEach(sp => {
      const target = state.pits[sp];
      if (target.relic && target.relic.id === "ward") {
        state.heat += 32;
        stormNote += `🛡️ Ward absorbed Pit ${sp + 1} (+32)! `;
      } else {
        for (let k = 0; k < charCount; k++) {
          const nonAsh = target.seeds.findIndex(x => x !== "ash");
          if (nonAsh !== -1) target.seeds[nonAsh] = "ash";
        }
      }
    });

    if (!bonusTurn) state.turnsLeft--;
    rollStorms();

    career.bestHeat = Math.max(career.bestHeat, state.heat);
    career.bestRing = Math.max(career.bestRing, state.ring);
    saveCareer(career);

    if (state.heat >= state.target) {
      if (state.ring === 8 && !state.endless) {
        career.wins++;
        saveCareer(career);
        state.phase = "won";
        AudioFX.win();
        state.status = `FORGE MASTER VICTORY! Ignited all 8 Rings with ${state.heat} Heat! Continue into Endless Ascent?`;
        renderAll();
        return;
      }
      state.phase = "draft";
      AudioFX.win();
      const pool = [...RELICS].sort(() => Math.random() - 0.5);
      state.draftChoices = pool.slice(0, 3);
      state.status = `Ring ${state.ring} Ignited (${state.heat}/${state.target})! Forge 1 new Relic for Ring ${state.ring + 1}.`;
      renderAll();
      return;
    }

    if (state.turnsLeft <= 0) {
      state.phase = "lost";
      AudioFX.storm();
      state.status = `Forge cooled on Ring ${state.ring} (${state.heat}/${state.target}). Pick a Master to ignite a new run!`;
      renderAll();
      return;
    }

    state.status = `+${gain} Heat (×${state.combo}). ${note}${stormNote}`;
    renderAll();
  }

  function draftRelic(relicId) {
    const relic = RELICS.find(r => r.id === relicId);
    if (!career.unlockedRelics.includes(relic.id)) {
      career.unlockedRelics.push(relic.id);
      saveCareer(career);
    }
    const open = state.pits.find(p => !p.relic) || state.pits[Math.floor(Math.random() * 12)];
    open.relic = relic;
    open.seeds.push("fire", "tide");
    state.pits.forEach(p => { p.bellUsed = false; });
    state.ring++;
    state.target = state.ring <= RING_TARGETS.length ? RING_TARGETS[state.ring - 1] : Math.round(state.target * 1.32);
    state.turnsLeft = 6;
    state.phase = "play";
    state.draftChoices = [];
    AudioFX.relic();
    const bossTag = state.ring === 4 ? " ⚠️ BOSS STORM: ASHEN GALE (3 Storm Pits)!" : (state.ring === 8 ? " ⚠️ FINAL BOSS: ECLIPSE TEMPEST!" : "");
    state.status = `Forged ${relic.icon} ${relic.name} into Basin ${open.idx + 1}! Ring ${state.ring} Target: ${state.target}.${bossTag}`;
    renderAll();
  }

  function openMasterSelect() {
    state.phase = "master_select";
    renderAll();
  }

  function renderAll() {
    $("#codex-count").textContent = career.unlockedRelics.length;
    $("#hud-ring").textContent = state.endless ? `${state.ring} (∞)` : `${state.ring}/8`;
    $("#hud-heat").textContent = state.heat;
    $("#hud-target").textContent = state.target;
    $("#hud-bar").style.width = `${Math.min(100, Math.round((state.heat / state.target) * 100))}%`;
    $("#hud-turns").textContent = state.turnsLeft;
    $("#hud-master-tag").textContent = `${state.master.icon} ${state.master.name}`;
    $("#hud-gold").textContent = state.gold;
    $("#hud-best").textContent = career.bestHeat;
    $("#hud-storms").textContent = `⚡ Storms: Pits ${state.stormPits.map(x => x + 1).join(", ")}`;
    $("#status-banner").textContent = state.status;
    $("#heart-ring-lbl").textContent = `Ring ${state.ring}`;
    $("#heart-combo").textContent = `×${state.combo.toFixed(1)}`;
    $("#heart-boss").textContent = state.ring === 4 ? "ASHEN GALE" : (state.ring >= 8 ? "ECLIPSE" : "");

    // Overlay (Master select / Relic draft / Victory / Codex)
    const ov = $("#overlay-panel");
    if (showCodex) {
      ov.classList.remove("hidden");
      ov.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="color:var(--walnut-deep);">Relic Ledger (${career.unlockedRelics.length}/12 Discovered)</h3>
          <button class="btn-enamel" id="close-codex">Close</button>
        </div>
        <div class="card-grid">
          ${RELICS.map(r => {
            const seen = career.unlockedRelics.includes(r.id);
            return `<div class="choice-card" style="opacity:${seen ? 1 : 0.48};">
              <div><strong style="color:var(--walnut-deep);">${r.icon} ${seen ? r.name : "Locked Relic"}</strong></div>
              <div style="font-size:0.82rem;color:var(--ink-warm);">${seen ? r.desc : "Draft during a run to unlock."}</div>
            </div>`;
          }).join("")}
        </div>`;
      $("#close-codex").onclick = () => { showCodex = false; renderAll(); };
    } else if (state.phase === "master_select" || state.phase === "lost") {
      ov.classList.remove("hidden");
      ov.innerHTML = `
        <h3 style="color:var(--walnut-deep);">${state.phase === "lost" ? "Forge Cooled — Choose Your Next Master" : "Choose Your Forge Master"}</h3>
        <div class="card-grid">
          ${MASTERS.map(m => `
            <button class="choice-card ${m.id === state.master.id ? "is-selected" : ""}" data-pick-master="${m.id}">
              <div style="font-size:1.35rem;">${m.icon}</div>
              <strong style="color:var(--walnut-deep);">${m.name}</strong>
              <span style="font-size:0.82rem;color:var(--ink-warm);">${m.perk}</span>
            </button>`).join("")}
        </div>`;
      ov.querySelectorAll("[data-pick-master]").forEach(b => { b.onclick = () => startRun(b.dataset.pickMaster); });
    } else if (state.phase === "draft") {
      ov.classList.remove("hidden");
      ov.innerHTML = `
        <h3 style="color:var(--walnut-deep);">Ring ${state.ring} Cleared — Forge 1 Relic for Ring ${state.ring + 1}</h3>
        <div class="card-grid">
          ${state.draftChoices.map(r => `
            <button class="choice-card" data-draft-relic="${r.id}">
              <div style="font-size:1.4rem;">${r.icon}</div>
              <strong style="color:var(--walnut-deep);">${r.name}</strong>
              <span style="font-size:0.82rem;color:var(--ink-warm);">${r.desc}</span>
            </button>`).join("")}
        </div>`;
      ov.querySelectorAll("[data-draft-relic]").forEach(b => { b.onclick = () => draftRelic(b.dataset.draftRelic); });
    } else if (state.phase === "won") {
      ov.classList.remove("hidden");
      ov.innerHTML = `
        <h3 style="color:var(--walnut-deep);">All 8 Forge Rings Ignited (${state.heat} Total Heat)</h3>
        <div style="display:flex;gap:0.65rem;margin-top:0.75rem;">
          <button class="btn-brass" id="btn-endless">Continue into Endless Ascent (Ring 9+)</button>
          <button class="btn-enamel" id="btn-restart-win">Start Fresh Run</button>
        </div>`;
      $("#btn-endless").onclick = () => { state.endless = true; state.phase = "draft"; state.draftChoices = [...RELICS].sort(() => Math.random() - 0.5).slice(0, 3); renderAll(); };
      $("#btn-restart-win").onclick = () => openMasterSelect();
    } else {
      ov.classList.add("hidden");
    }

    // Render 12 radial pits around circle
    const ringEl = $("#forge-ring");
    ringEl.querySelectorAll(".radial-pit").forEach(el => el.remove());
    state.pits.forEach((p, i) => {
      const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const x = 50 + Math.cos(angle) * 39.5;
      const y = 50 + Math.sin(angle) * 39.5;
      const isStorm = state.stormPits.includes(i);
      const movable = state.phase === "play" && p.seeds.length > 0;
      const btn = document.createElement("button");
      btn.className = `radial-pit ${movable ? "is-movable" : ""} ${p.relic ? "has-relic" : ""} ${isStorm ? "is-storm" : ""} ${state.lastLandPit === i ? "is-last-land" : ""}`;
      btn.style.left = `${x}%`;
      btn.style.top = `${y}%`;
      btn.dataset.pit = String(i);
      btn.disabled = !movable;
      btn.title = `Basin ${i + 1}${p.relic ? " • " + p.relic.name + ": " + p.relic.desc : ""}`;
      btn.innerHTML = `
        <span class="pit-badge">${i + 1}${isStorm ? "⚡" : ""}</span>
        ${p.relic ? `<span class="pit-relic-glyph">${p.relic.icon}</span>` : ""}
        <div class="pit-dots">${p.seeds.slice(0, 10).map(s => `<span class="gem gem-${s}"></span>`).join("")}</div>
        <span class="pit-count">${p.seeds.length}</span>
      `;
      btn.onclick = () => sowBasin(i);
      ringEl.appendChild(btn);
    });

    // Active Relics sidebar
    const forged = state.pits.filter(p => p.relic);
    $("#active-relics-list").innerHTML = forged.map(p => `
      <div class="relic-row">
        <strong style="color:var(--walnut-deep);">Basin ${p.idx + 1} · ${p.relic.icon} ${p.relic.name}</strong>
        <div style="font-size:0.84rem;color:var(--ink-warm);margin-top:2px;">${p.relic.desc}</div>
      </div>
    `).join("");

    // Career stats
    $("#career-stats").innerHTML = `
      <div>Best Heat: <strong style="color:var(--ember);">${career.bestHeat}</strong></div>
      <div>Highest Ring: <strong style="color:var(--walnut-deep);">${career.bestRing}</strong></div>
      <div>Runs Played: <strong style="color:var(--walnut-deep);">${career.runs}</strong></div>
      <div>8-Ring Victories: <strong style="color:var(--emerald);">${career.wins}</strong></div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#btn-choose-master").onclick = () => openMasterSelect();
    $("#btn-codex").onclick = () => { showCodex = !showCodex; renderAll(); };
    $("#btn-audio").onclick = () => {
      const m = AudioFX.toggle();
      $("#btn-audio").textContent = m ? "Sound: Muted" : "Sound: On";
    };
    $("#shop-purify").onclick = () => {
      if (state.phase !== "play" || state.gold < 4) return;
      state.gold -= 4;
      state.pits.forEach(p => { p.seeds = p.seeds.map(x => x === "ash" ? "amber" : x); });
      AudioFX.relic();
      state.status = "✨ Shop: Purified all Ash across the ring into Gold Amber (-4g)!";
      renderAll();
    };
    $("#shop-turn").onclick = () => {
      if (state.phase !== "play" || state.gold < 5) return;
      state.gold -= 5; state.turnsLeft++;
      AudioFX.relic();
      state.status = "⏳ Shop: Added +1 Extra Turn (-5g)!";
      renderAll();
    };
    $("#shop-fire").onclick = () => {
      if (state.phase !== "play" || state.gold < 3) return;
      state.gold -= 3;
      const target = state.pits.find(p => p.relic) || state.pits[0];
      target.seeds.push("fire", "fire", "fire");
      AudioFX.relic();
      state.status = `🔥 Shop: Added 3 Fire Seeds into Basin ${target.idx + 1} (-3g)!`;
      renderAll();
    };
    startRun("kilnwright");
  });
})();
