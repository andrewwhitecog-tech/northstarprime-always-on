/**
 * NorthStar Original Game Design Playbook — 2 Fully Playable Flagship Prototypes
 * 1. SEED & EMBER: Cascading Sowing Roguelike Engine (Oware/Bao + Slay the Spire + Balatro)
 * 2. KING'S CROSSING: Asymmetric Hnefatafl + Shogi Barricade Drops + Surakarta Corner-Loop Ambush
 */
(function (global) {
  "use strict";

  const SoundFX = global.AncientGamesArena ? global.AncientGamesArena.SoundFX : {
    clack() {}, capture() {}, bonus() {}, win() {}
  };

  // =========================================================================
  // PROTOTYPE 1: SEED & EMBER (CASCADING SOWING ROGUELIKE ENGINE)
  // =========================================================================
  function createSeedAndEmber() {
    const RELIC_POOL = [
      { id: "kiln", name: "Kiln of Ur", icon: "🔥", desc: "Landing here doubles Fire Heat (+14 per Fire seed)." },
      { id: "monsoon", name: "Monsoon Basin", icon: "🌊", desc: "Landing with Tide grants +1 free extra turn!" },
      { id: "alchemist", name: "Alchemist's Mill", icon: "✨", desc: "Converts all Ash in this pit into Gold Amber (+20 Heat)." },
      { id: "crucible", name: "Phoenix Crucible", icon: "☀️", desc: "Landing to make 3–4 seeds explodes for +45 Heat & ×1.5 Combo!" },
      { id: "compass", name: "Lapis Astrolabe", icon: "✦", desc: "Sows +2 bonus Fire seeds into opposite pit (+18 Heat)." },
      { id: "citadel", name: "Storm Ward", icon: "🛡️", desc: "Immune to Storm strikes and yields +25 Heat when targeted." }
    ];

    const TARGETS = [65, 145, 250, 390, 560];
    const SEED_TYPES = ["fire", "tide", "amber"];

    const state = {
      round: 1,
      turnsLeft: 6,
      heat: 0,
      target: TARGETS[0],
      gold: 3,
      combo: 1,
      pits: [],
      stormPits: [],
      draftChoices: null, // shown between rounds
      phase: "play", // play | draft | won | lost
      log: "Sow any glowing pit counter-clockwise. Your final seed triggers that pit's Relic — avoid Telegraphed Storms!"
    };

    function initPits() {
      state.pits = Array.from({ length: 12 }, (_, i) => ({
        idx: i,
        seeds: [SEED_TYPES[i % 3], SEED_TYPES[(i + 1) % 3], SEED_TYPES[(i + 2) % 3]],
        relic: i === 2 ? RELIC_POOL[0] : (i === 7 ? RELIC_POOL[3] : null)
      }));
      rollStorms();
    }

    function rollStorms() {
      const a = Math.floor(Math.random() * 12);
      let b = (a + 4 + Math.floor(Math.random() * 4)) % 12;
      state.stormPits = [a, b];
    }

    initPits();

    function sowPit(idx) {
      if (state.phase !== "play") return;
      const pit = state.pits[idx];
      if (!pit.seeds.length) return;

      const hand = [...pit.seeds];
      pit.seeds = [];
      let cur = idx;
      let lastSeed = hand[hand.length - 1];
      let earnedHeat = 0;
      let bonusTurn = false;
      let eventNote = "";

      while (hand.length > 0) {
        cur = (cur + 1) % 12;
        if (cur === idx && hand.length > 0) { /* allow wrapping cleanly */ }
        const s = hand.shift();
        state.pits[cur].seeds.push(s);
        if (s === "fire") earnedHeat += 5;
        else if (s === "amber") { earnedHeat += 3; state.gold++; }
        else if (s === "tide") earnedHeat += 4;
      }

      const landPit = state.pits[cur];
      // Check Relic trigger on final landing pit!
      if (landPit.relic) {
        const rid = landPit.relic.id;
        if (rid === "kiln") {
          const fires = landPit.seeds.filter(x => x === "fire").length;
          const bonus = Math.max(18, fires * 14);
          earnedHeat += bonus;
          eventNote = `🔥 Kiln of Ur erupts (+${bonus} Heat)! `;
        } else if (rid === "monsoon") {
          if (lastSeed === "tide" || landPit.seeds.includes("tide")) {
            bonusTurn = true;
            earnedHeat += 15;
            eventNote = "🌊 Monsoon Basin grants +1 Free Turn! ";
          }
        } else if (rid === "alchemist") {
          let purified = 0;
          landPit.seeds = landPit.seeds.map(x => { if (x === "ash") { purified++; return "amber"; } return x; });
          earnedHeat += 20 + purified * 12;
          eventNote = `✨ Alchemist's Mill transmuted ${purified} Ash (+${20 + purified * 12} Heat)! `;
        } else if (rid === "crucible") {
          if (landPit.seeds.length >= 3 && landPit.seeds.length <= 5) {
            earnedHeat += 45;
            state.combo = +(state.combo + 0.5).toFixed(1);
            eventNote = `☀️ Phoenix Crucible combo ×${state.combo} (+45 Heat)! `;
          }
        } else if (rid === "compass") {
          const opp = (cur + 6) % 12;
          state.pits[opp].seeds.push("fire", "fire");
          earnedHeat += 18;
          eventNote = "✦ Lapis Astrolabe seeded opposite pit (+18 Heat)! ";
        }
        SoundFX.bonus();
      } else {
        SoundFX.clack();
      }

      // Apply Combo Multiplier
      const totalGain = Math.round(earnedHeat * state.combo);
      state.heat += totalGain;

      // Resolve Telegraphed Storm Strikes!
      let stormMsg = "";
      state.stormPits.forEach(sp => {
        const target = state.pits[sp];
        if (target.relic && target.relic.id === "citadel") {
          state.heat += 25;
          stormMsg += `🛡️ Storm Ward absorbed Pit ${sp + 1} (+25 Heat)! `;
        } else if (target.seeds.length > 0) {
          target.seeds[0] = "ash";
          stormMsg += `⚡ Storm charred 1 seed in Pit ${sp + 1}. `;
        }
      });

      if (!bonusTurn) state.turnsLeft--;
      rollStorms();

      // Check Round Cleared!
      if (state.heat >= state.target) {
        if (state.round >= TARGETS.length) {
          state.phase = "won";
          SoundFX.win();
          state.log = `VICTORY! You ignited all 5 Forge Rings with ${state.heat} total Heat!`;
          return;
        }
        state.phase = "draft";
        SoundFX.win();
        const shuffled = [...RELIC_POOL].sort(() => Math.random() - 0.5);
        state.draftChoices = shuffled.slice(0, 3);
        state.log = `Round ${state.round} Ignited (${state.heat}/${state.target})! Forge 1 new Relic onto an empty pit for Round ${state.round + 1}.`;
        return;
      }

      if (state.turnsLeft <= 0) {
        state.phase = "lost";
        SoundFX.capture();
        state.log = `The Forge cooled at ${state.heat}/${state.target} Heat. Start a fresh run!`;
        return;
      }

      state.log = `+${totalGain} Heat (×${state.combo}). ${eventNote}${stormMsg}`;
    }

    function pickRelic(relicId) {
      const relic = RELIC_POOL.find(r => r.id === relicId);
      const openPit = state.pits.find(p => !p.relic) || state.pits[Math.floor(Math.random() * 12)];
      openPit.relic = relic;
      openPit.seeds.push("fire", "tide");
      state.round++;
      state.target = TARGETS[state.round - 1];
      state.turnsLeft = 6;
      state.phase = "play";
      state.draftChoices = null;
      SoundFX.bonus();
      state.log = `Forged ${relic.icon} ${relic.name} into Pit ${openPit.idx + 1}! Round ${state.round} target: ${state.target} Heat.`;
    }

    function render(mount, onUpdate) {
      const pct = Math.min(100, Math.round((state.heat / state.target) * 100));
      const topPits = [11, 10, 9, 8, 7, 6];
      const botPits = [0, 1, 2, 3, 4, 5];

      const renderPit = (idx) => {
        const p = state.pits[idx];
        const isStorm = state.stormPits.includes(idx);
        const clickable = state.phase === "play" && p.seeds.length > 0;
        const dots = p.seeds.slice(0, 12).map(s => `<span class="se-seed se-${s}"></span>`).join("");
        return `
          <button class="se-pit ${clickable ? "is-movable" : ""} ${isStorm ? "is-storm" : ""} ${p.relic ? "has-relic" : ""}"
            data-se-pit="${idx}" ${clickable ? "" : "disabled"} title="Pit ${idx + 1}${p.relic ? " • " + p.relic.name + ": " + p.relic.desc : ""}">
            <span class="se-pit-num">${idx + 1}${isStorm ? " ⚡" : ""}</span>
            ${p.relic ? `<span class="se-relic-icon">${p.relic.icon}</span>` : ""}
            <div class="se-seeds">${dots}</div>
            <span class="oware-count">${p.seeds.length}</span>
          </button>`;
      };

      const draftHtml = state.phase === "draft" && state.draftChoices ? `
        <div class="se-draft-panel">
          <h3 style="color:var(--gold-bright);margin-bottom:0.65rem;">Forge a Relic for Round ${state.round + 1}</h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;">
            ${state.draftChoices.map(r => `
              <button class="se-relic-choice" data-se-relic="${r.id}">
                <div style="font-size:1.5rem;">${r.icon}</div>
                <strong style="color:var(--gold-bright);">${r.name}</strong>
                <span style="font-size:0.8rem;color:var(--parchment-ink);">${r.desc}</span>
              </button>
            `).join("")}
          </div>
        </div>` : "";

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill active-turn">
            <strong>Round ${state.round}/5 • Forge Heat: ${state.heat} / ${state.target}</strong>
            <div style="width:210px;height:8px;background:#050508;border-radius:99px;overflow:hidden;margin-top:4px;border:1px solid var(--gold-dim);">
              <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#EA580C,#FFD470);"></div>
            </div>
          </div>
          <div class="arena-pill p2-pill">
            <strong>Turns Left: ${state.turnsLeft} • Combo ×${state.combo}</strong>
            <span>Gold: ${state.gold} • ⚡ Telegraphed Storms: Pits ${state.stormPits.map(x => x + 1).join(" & ")}</span>
          </div>
        </div>
        <div class="arena-status">${state.log}</div>
        ${draftHtml}
        <div class="oware-board">
          <div class="oware-row">${topPits.map(renderPit).join("")}</div>
          <div class="oware-row">${botPits.map(renderPit).join("")}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;margin-top:0.85rem;font-size:0.82rem;color:var(--parchment-ink);">
          <span><span class="se-seed se-fire" style="display:inline-block;vertical-align:middle;"></span> Fire (+5 Heat)</span>
          <span><span class="se-seed se-tide" style="display:inline-block;vertical-align:middle;"></span> Tide (+4 Heat / Monsoon Free Turn)</span>
          <span><span class="se-seed se-amber" style="display:inline-block;vertical-align:middle;"></span> Amber (+3 Heat + Gold)</span>
          <span><span class="se-seed se-ash" style="display:inline-block;vertical-align:middle;"></span> Ash (Storm Char — Purify!)</span>
        </div>
      `;

      mount.querySelectorAll("[data-se-pit]").forEach(btn => {
        btn.onclick = () => { sowPit(Number(btn.dataset.sePit)); onUpdate(); };
      });
      mount.querySelectorAll("[data-se-relic]").forEach(btn => {
        btn.onclick = () => { pickRelic(btn.dataset.seRelic); onUpdate(); };
      });
    }

    return { state, render, aiStep() {} };
  }

  // =========================================================================
  // PROTOTYPE 2: KING'S CROSSING (HNEFATAFL + SHOGI BARRICADE + SURAKARTA LOOPS)
  // =========================================================================
  function createKingsCrossing() {
    // 0=empty, 3=Crowned Courier, 1=Sentinel, 2=Raider, 9=Temporary Stone Barricade (lasts 2 turns!)
    const CORNERS = new Set(["0,0", "0,6", "6,0", "6,6"]);
    const LOOP_GATES = {
      "0,1": [1, 0], "1,0": [0, 1],
      "0,5": [1, 6], "1,6": [0, 5],
      "5,0": [6, 1], "6,1": [5, 0],
      "5,6": [6, 5], "6,5": [5, 6]
    };

    const state = {
      turn: 1, // 1=Escort (Courier+Sentinels), 2=Raiders
      board: Array.from({ length: 7 }, () => Array(7).fill(0)),
      barricadeTTL: {}, // "r,c" -> turns remaining
      barricadesInHand: 1, // Starts with 1 + gains +1 per captured Raider!
      dropMode: false,
      selected: null,
      movesCount: 0,
      winner: null,
      status: "King's Crossing: Guide the Crowned Courier to a Corner Shrine! Glowing corner gates allow Surakarta Loop Strikes!"
    };

    state.board[3][3] = 3;
    [[2, 3], [4, 3], [3, 2], [3, 4]].forEach(([r, c]) => state.board[r][c] = 1);
    [[0, 3], [1, 3], [5, 3], [6, 3], [3, 0], [3, 1], [3, 5], [3, 6]].forEach(([r, c]) => state.board[r][c] = 2);

    const sideOf = (v) => (v === 1 || v === 3) ? 1 : (v === 2 ? 2 : 0);

    function getMovesFrom(r, c) {
      const piece = state.board[r][c];
      if (!piece || piece === 9) return [];
      const side = sideOf(piece);
      const res = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && state.board[nr][nc] === 0) {
          if (piece === 3 || (!CORNERS.has(`${nr},${nc}`) && `${nr},${nc}` !== "3,3")) {
            res.push({ tr: nr, tc: nc, loopStrike: false });
          }
          nr += dr; nc += dc;
        }
      }
      // Surakarta Corner-Loop Ambush Strike! If piece stands on a corner gate, it can whip through the loop onto the paired gate to CAPTURE an enemy there (or slide onto it if empty)!
      const pair = LOOP_GATES[`${r},${c}`];
      if (pair && piece !== 3) {
        const [pr, pc] = pair;
        const occupant = state.board[pr][pc];
        if (occupant === 0 || (occupant !== 9 && sideOf(occupant) !== side && occupant !== 3)) {
          res.push({ tr: pr, tc: pc, loopStrike: occupant !== 0 });
        }
      }
      return res;
    }

    function tickBarricades() {
      for (const key of Object.keys(state.barricadeTTL)) {
        state.barricadeTTL[key]--;
        if (state.barricadeTTL[key] <= 0) {
          const [r, c] = key.split(",").map(Number);
          if (state.board[r][c] === 9) state.board[r][c] = 0;
          delete state.barricadeTTL[key];
        }
      }
    }

    function applyDropBarricade(r, c) {
      if (state.board[r][c] !== 0 || CORNERS.has(`${r},${c}`) || `${r},${c}` === "3,3") return;
      state.board[r][c] = 9;
      state.barricadeTTL[`${r},${c}`] = 4; // lasts 2 full rounds (4 half-turns)
      state.barricadesInHand--;
      state.dropMode = false;
      state.selected = null;
      state.movesCount++;
      SoundFX.bonus();
      state.turn = 2;
      state.status = "Dropped Shogi Stone Barricade (lasts 2 rounds)! Raiders' turn.";
    }

    function applyMove(fr, fc, m) {
      const piece = state.board[fr][fc];
      const side = sideOf(piece);
      let captured = 0;
      if (m.loopStrike) {
        captured++;
        if (side === 1) state.barricadesInHand++;
      }
      state.board[fr][fc] = 0;
      state.board[m.tr][m.tc] = piece;
      state.selected = null;
      state.dropMode = false;
      state.movesCount++;

      if (piece === 3 && CORNERS.has(`${m.tr},${m.tc}`)) {
        state.winner = 1;
        SoundFX.win();
        state.status = `Crowned Courier escaped in ${state.movesCount} moves! Escort wins King's Crossing!`;
        return;
      }

      // Custodian captures
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const mr = m.tr + dr, mc = m.tc + dc;
        const br = m.tr + dr * 2, bc = m.tc + dc * 2;
        if (mr < 0 || mr >= 7 || mc < 0 || mc >= 7) continue;
        const mid = state.board[mr][mc];
        if (mid === 0 || mid === 3 || mid === 9 || sideOf(mid) === side) continue;
        if (br >= 0 && br < 7 && bc >= 0 && bc < 7) {
          const back = state.board[br][bc];
          const hostile = (back !== 0 && back !== 9 && sideOf(back) !== sideOf(mid)) || CORNERS.has(`${br},${bc}`) || back === 9;
          if (hostile) {
            state.board[mr][mc] = 0;
            captured++;
            if (side === 1) state.barricadesInHand++;
          }
        }
      }

      // Check Courier surround
      let kPos = null;
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (state.board[r][c] === 3) kPos = [r, c];
      if (kPos) {
        let surr = 0;
        for (const [dr, dc] of dirs) {
          const nr = kPos[0] + dr, nc = kPos[1] + dc;
          if (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && (state.board[nr][nc] === 2 || CORNERS.has(`${nr},${nc}`))) surr++;
        }
        if (surr === 4) {
          state.winner = 2;
          SoundFX.win();
          state.status = `Raiders trapped the Crowned Courier in ${state.movesCount} moves!`;
          return;
        }
      }

      tickBarricades();
      captured ? SoundFX.capture() : SoundFX.clack();
      state.turn = side === 1 ? 2 : 1;
      state.status = `${m.loopStrike ? "🌀 Surakarta Corner-Loop Ambush! " : ""}${captured && side === 1 ? "+1 Barricade in Hand! " : ""}${state.turn === 1 ? "Escort's" : "Raiders'"} turn.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      let kPos = [3, 3];
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (state.board[r][c] === 3) kPos = [r, c];
      let best = null, bestS = -1e9;
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (state.board[r][c] !== 2) continue;
          for (const m of getMovesFrom(r, c)) {
            let s = -Math.abs(m.tr - kPos[0]) - Math.abs(m.tc - kPos[1]) + (m.loopStrike ? 45 : 0) + Math.random() * 1.5;
            if (s > bestS) { bestS = s; best = [r, c, m]; }
          }
        }
      }
      if (best) applyMove(...best);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const destMap = new Map();
      if (state.selected && !state.dropMode) {
        getMovesFrom(state.selected[0], state.selected[1]).forEach(m => destMap.set(`${m.tr},${m.tc}`, m));
      }

      let html = "";
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const val = state.board[r][c];
          const key = `${r},${c}`;
          const isCorner = CORNERS.has(key);
          const isGate = Boolean(LOOP_GATES[key]);
          const isSel = state.selected && state.selected[0] === r && state.selected[1] === c;
          const isDest = destMap.has(key);
          const isDropValid = canAct && state.turn === 1 && state.dropMode && val === 0 && !isCorner && key !== "3,3";
          const isOwn = canAct && !state.dropMode && val !== 0 && val !== 9 && sideOf(val) === state.turn;
          html += `
            <button class="tafl-cell ${isCorner ? "is-corner" : ""} ${isGate ? "is-loop-gate" : ""} ${isSel ? "is-selected" : ""} ${(isDest || isDropValid) ? "is-dest" : ""}"
              data-kc-r="${r}" data-kc-c="${c}" ${(isOwn || isDest || isDropValid) ? "" : "disabled"}>
              ${isCorner && !val ? `<span class="corner-mark">❖</span>` : ""}
              ${isGate && !val ? `<span class="corner-mark" style="color:var(--turquoise);">↺</span>` : ""}
              ${val === 3 ? `<span class="token token-king">♛</span>` : ""}
              ${val === 1 ? `<span class="token token-guard">●</span>` : ""}
              ${val === 2 ? `<span class="token token-raider">◆</span>` : ""}
              ${val === 9 ? `<span class="token token-barricade">🧱</span>` : ""}
            </button>`;
        }
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>Escort (Moves: ${state.movesCount})</strong>
            <span>Shogi Barricades in Hand: ${state.barricadesInHand}</span>
          </div>
          <div class="arena-dice-box">
            <button id="kc-drop-btn" class="arena-action-btn" ${(!canAct || state.turn !== 1 || state.barricadesInHand <= 0) ? "disabled" : ""}>
              ${state.dropMode ? "Cancel Barricade Drop" : `Drop Barricade (${state.barricadesInHand})`}
            </button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>Raiders</strong>
            <span>↺ Turquoise Gates = Loop Ambush</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="tafl-board">${html}</div>
      `;

      const dropBtn = mount.querySelector("#kc-drop-btn");
      if (dropBtn) dropBtn.onclick = () => { state.dropMode = !state.dropMode; state.selected = null; onUpdate(); };
      mount.querySelectorAll("[data-kc-r]").forEach(btn => {
        btn.onclick = () => {
          const r = Number(btn.dataset.kcR), c = Number(btn.dataset.kcC);
          if (state.dropMode) { applyDropBarricade(r, c); onUpdate(); return; }
          if (destMap.has(`${r},${c}`) && state.selected) { applyMove(state.selected[0], state.selected[1], destMap.get(`${r},${c}`)); onUpdate(); }
          else if (sideOf(state.board[r][c]) === state.turn) {
            state.selected = (state.selected && state.selected[0] === r && state.selected[1] === c) ? null : [r, c];
            onUpdate();
          }
        };
      });
    }

    return { state, render, aiStep };
  }

  global.NorthStarPrototypes = {
    META: {
      seed_ember: {
        id: "seed_ember",
        title: "Seed & Ember",
        subtitle: "NorthStar Original Prototype #1 • Sowing Roguelike Engine",
        dna: "Oware/Bao Relay Sowing + Slay the Spire Telegraphed Storms + Balatro Relics",
        rules: [
          "Click any non-empty pit to sow all its elemental seeds counter-clockwise.",
          "Your FINAL seed landing on a Relic pit triggers explosive combos (🔥 Kiln, 🌊 Monsoon Free Turn, ☀️ Crucible Multiplier, ✨ Alchemist).",
          "⚡ Telegraphed Storm Pits strike at the end of every turn, charring 1 seed into Ash unless guarded by a 🛡️ Storm Ward.",
          "Reach the Round Heat Target within 6 turns to draft a new Relic and ignite all 5 Forge Rings!"
        ]
      },
      kings_crossing: {
        id: "kings_crossing",
        title: "King's Crossing",
        subtitle: "NorthStar Original Prototype #2 • Asymmetric Escape + Drops + Loops",
        dna: "Hnefatafl Escape + Shogi Captured-Piece Drops + Surakarta Corner-Loop Ambush",
        rules: [
          "Escort wins when the Crowned Courier reaches any gilded Corner Shrine; Raiders win by surrounding the Courier on 4 sides.",
          "SHOGI DROP RULE: Every Raider you capture grants a Stone Barricade in your Hand — drop it on any open square to block Raiders for 2 rounds!",
          "SURAKARTA CORNER LOOPS: Any Sentinel or Raider standing on a turquoise ↺ gate can whip around the corner loop onto the paired gate to ambush an enemy!",
          "Beat the Raiders in the fewest possible moves, then test 2-Player Hotseat and swap sides."
        ]
      }
    },
    create(id) {
      return id === "kings_crossing" ? createKingsCrossing() : createSeedAndEmber();
    }
  };
})(window);
