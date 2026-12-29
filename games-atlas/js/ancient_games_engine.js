/**
 * World Atlas of Human Games — 6 Rule-Accurate Playable Ancient Game Engines
 * 1. Royal Game of Ur (c. 2600 BCE, Irving Finkel rules)
 * 2. Senet (c. 3100 BCE, Ancient Egypt)
 * 3. Hnefatafl / Brandubh 7x7 (c. 400 CE, Viking/Celtic Tafl)
 * 4. Oware — Abapa Rules (Pan-African Mancala)
 * 5. Patolli (c. 200 BCE–1500 CE, Mesoamerican 52-space Calendar Cross)
 * 6. Kōnane (Pre-contact Hawai'i 8x8 Basalt & Coral)
 *
 * Includes synthesized tactile Web Audio feedback (muteable) + smart heuristic AI + 2P local mode.
 */
(function (global) {
  "use strict";

  // ── TACTILE AUDIO SYNTHESIZER (Wood clack, stone click, chime, dice rattle) ──
  const SoundFX = (() => {
    let ctx = null;
    let muted = false;
    function getCtx() {
      if (muted) return null;
      if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }
    function playTone(freq, dur, type = "triangle", vol = 0.08) {
      const c = getCtx();
      if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, c.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.55), c.currentTime + dur);
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start();
      o.stop(c.currentTime + dur);
    }
    return {
      isMuted: () => muted,
      toggleMute: () => { muted = !muted; return muted; },
      clack: () => playTone(320, 0.06, "triangle", 0.09),
      capture: () => { playTone(220, 0.09, "sawtooth", 0.07); setTimeout(() => playTone(165, 0.12, "triangle", 0.08), 55); },
      dice: () => { [480, 560, 410, 620].forEach((f, i) => setTimeout(() => playTone(f, 0.04, "sine", 0.05), i * 32)); },
      bonus: () => { playTone(523.25, 0.12, "sine", 0.08); setTimeout(() => playTone(659.25, 0.15, "sine", 0.08), 70); },
      win: () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => playTone(f, 0.22, "triangle", 0.09), i * 100)); }
    };
  })();

  const ANCIENT_META = {
    ur: {
      id: "ur",
      title: "The Royal Game of Ur",
      subtitle: "Mesopotamia • c. 2600 BCE • Irving Finkel Rules",
      p1Label: "Lapis & Gold",
      p2Label: "Carnelian & Ivory",
      rules: [
        "Roll 4 tetrahedral binary dice (values 0–4). Rolling 0 passes the turn.",
        "Race all 7 stones along your private start (4 squares), down the shared 8-square central warpath, and out your 2-square exit.",
        "Rosettes (gold stars) grant an extra roll! The central rosette is also a safe sanctuary.",
        "Land on a rival stone in the shared warpath to send it back to start. Exact roll bears a stone off."
      ]
    },
    senet: {
      id: "senet",
      title: "Senet (Game of Passing)",
      subtitle: "Ancient Egypt • c. 3100 BCE • 30 Houses of the Duat",
      p1Label: "Turquoise Spools",
      p2Label: "Sun-Gold Cones",
      rules: [
        "Cast 4 flat throwing sticks (0 white = 5 steps; 1–4 white = 1–4 steps). Rolls of 1, 4, or 5 grant a bonus throw!",
        "Move in an S-curve from House 1 to House 30. Landing on a lone enemy swaps places with it.",
        "Two adjacent friendly pieces protect each other; three in a row form an impassable wall.",
        "Beware House 27 (Water) — landing there sends you back to House 15 (Rebirth). First to bear off all 5 pawns wins!"
      ]
    },
    hnefatafl: {
      id: "hnefatafl",
      title: "Hnefatafl (Brandubh 7×7)",
      subtitle: "Viking Scandinavia & Celtic Ireland • c. 400–1000 CE",
      p1Label: "Amber King & Guards (5)",
      p2Label: "Bronze Raiders (8)",
      rules: [
        "Pure asymmetric warfare: all pieces slide orthogonally like Chess Rooks (zero dice).",
        "Defenders win the instant the Amber King reaches any of the 4 gilded Corner Sanctuaries.",
        "Capture enemies by flanking them on two opposite orthogonal sides (corners & empty Throne act as hostile anvils).",
        "Raiders win by surrounding the King on all 4 orthogonal sides (or 3 sides against the Throne)."
      ]
    },
    oware: {
      id: "oware",
      title: "Oware (Abapa Mancala)",
      subtitle: "West Africa & Aksumite Lineage • c. 300 CE – Present",
      p1Label: "South Houses (Emerald)",
      p2Label: "North Houses (Ruby)",
      rules: [
        "Choose any non-empty house on your row to sow all its seeds counter-clockwise, one per pit.",
        "If your last seed lands in an opponent's pit creating 2 or 3 seeds, capture them — chaining backwards across consecutive 2/3 enemy pits!",
        "Abapa Ethics: If your opponent has 0 seeds, you must feed them if any move can reach their side.",
        "First player to capture 25 or more of the 48 seeds wins the match."
      ]
    },
    patolli: {
      id: "patolli",
      title: "Patolli",
      subtitle: "Teotihuacan, Maya & Aztec Mesoamerica • c. 200 BCE – 1500 CE",
      p1Label: "Jade Markers",
      p2Label: "Obsidian Markers",
      rules: [
        "Cast 5 painted beans: 0 = pass, 1–4 = move 1–4 spaces, all 5 = move 10 spaces + extra roll!",
        "Race 4 markers clockwise around the 52-space Calendar Cross and bear off by exact roll.",
        "Gold arm-end triangles grant an extra roll; Crimson hazard squares forfeit 1 wager stone; Central crossroads allow capturing rival markers!",
        "Win by bearing off all 4 markers OR claiming all 6 of your opponent's wager stones."
      ]
    },
    konane: {
      id: "konane",
      title: "Kōnane",
      subtitle: "Pre-Contact Hawai'i • Volcanic Basalt & White Coral",
      p1Label: "Black Basalt",
      p2Label: "White Coral",
      rules: [
        "Opening: Black removes 1 dark stone from the center or corner; White removes 1 orthogonally adjacent coral stone.",
        "On every turn, jump orthogonally over one or more opposing stones in a single straight line, capturing every jumped stone.",
        "Multi-jumps in the same straight line are allowed — click any highlighted destination along the line.",
        "Last legal move wins! Whoever has zero legal jumps on their turn loses."
      ]
    }
  };

  // =========================================================================
  // 1. ROYAL GAME OF UR ENGINE
  // =========================================================================
  function createUrEngine() {
    const ROSETTES = new Set([3, 7, 13]);
    // Map (player 1|2, trackIdx 0..13) -> [row 0..2, col 0..7]
    function trackToGrid(p, idx) {
      if (idx < 0 || idx > 13) return null;
      if (idx <= 3) return [p === 1 ? 0 : 2, 3 - idx];
      if (idx <= 11) return [1, idx - 4];
      return [p === 1 ? 0 : 2, 7 - (idx - 12)];
    }

    const state = {
      turn: 1,
      roll: null,
      dice: [0, 0, 0, 0],
      pieces: { 1: Array(7).fill(-1), 2: Array(7).fill(-1) },
      winner: null,
      status: "Cast the 4 tetrahedral dice to begin."
    };

    function getLegalMoves(p, r) {
      if (!r || r <= 0) return [];
      const mine = state.pieces[p];
      const foe = state.pieces[p === 1 ? 2 : 1];
      const moves = [];
      const seenStarts = new Set();
      for (let i = 0; i < mine.length; i++) {
        const cur = mine[i];
        if (cur === 14) continue;
        if (seenStarts.has(cur)) continue;
        const dest = cur + r;
        if (dest > 14) continue;
        if (dest < 14 && mine.includes(dest)) continue;
        if (dest >= 4 && dest <= 11 && dest === 7 && foe.includes(7)) continue; // Central rosette safe!
        seenStarts.add(cur);
        moves.push({ pieceIdx: i, from: cur, to: dest });
      }
      return moves;
    }

    function rollDice() {
      if (state.winner || state.roll !== null) return;
      SoundFX.dice();
      state.dice = [0, 1, 2, 3].map(() => (Math.random() < 0.5 ? 1 : 0));
      const sum = state.dice.reduce((a, b) => a + b, 0);
      state.roll = sum;
      const legal = getLegalMoves(state.turn, sum);
      if (sum === 0 || legal.length === 0) {
        const who = state.turn === 1 ? ANCIENT_META.ur.p1Label : ANCIENT_META.ur.p2Label;
        state.status = `${who} rolled ${sum} — no legal moves. Turn passes.`;
        state.roll = null;
        state.turn = state.turn === 1 ? 2 : 1;
      } else {
        const who = state.turn === 1 ? ANCIENT_META.ur.p1Label : ANCIENT_META.ur.p2Label;
        state.status = `${who} rolled ${sum}. Select a highlighted stone to move.`;
      }
    }

    function applyMove(move) {
      const p = state.turn;
      const foeP = p === 1 ? 2 : 1;
      state.pieces[p][move.pieceIdx] = move.to;
      let captured = false;
      if (move.to >= 4 && move.to <= 11) {
        const foeIdx = state.pieces[foeP].indexOf(move.to);
        if (foeIdx !== -1) {
          state.pieces[foeP][foeIdx] = -1;
          captured = true;
        }
      }
      const borne = state.pieces[p].filter(x => x === 14).length;
      if (borne === 7) {
        state.winner = p;
        state.roll = null;
        SoundFX.win();
        state.status = `${p === 1 ? ANCIENT_META.ur.p1Label : ANCIENT_META.ur.p2Label} wins the Royal Game of Ur!`;
        return;
      }
      if (ROSETTES.has(move.to)) {
        SoundFX.bonus();
        state.status = `Rosette landed! ${p === 1 ? ANCIENT_META.ur.p1Label : ANCIENT_META.ur.p2Label} earns a bonus roll!`;
        state.roll = null;
      } else {
        captured ? SoundFX.capture() : SoundFX.clack();
        state.roll = null;
        state.turn = foeP;
        state.status = `${captured ? "Captured rival stone! " : ""}${state.turn === 1 ? ANCIENT_META.ur.p1Label : ANCIENT_META.ur.p2Label}'s turn — cast dice.`;
      }
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      if (state.roll === null) {
        rollDice();
        return;
      }
      const moves = getLegalMoves(2, state.roll);
      if (!moves.length) return;
      // Heuristic: rosette > capture > bear off > advance furthest
      moves.sort((a, b) => {
        const score = (m) => {
          let s = m.to * 2;
          if (ROSETTES.has(m.to)) s += 50;
          if (m.to >= 4 && m.to <= 11 && state.pieces[1].includes(m.to)) s += 40;
          if (m.to === 14) s += 35;
          if (m.from === 7) s -= 20; // keep center safe
          return s;
        };
        return score(b) - score(a);
      });
      applyMove(moves[0]);
    }

    function render(mount, onUpdate, mode) {
      const legal = state.roll ? getLegalMoves(state.turn, state.roll) : [];
      const legalFrom = new Set(legal.map(m => m.from));
      const p1Start = state.pieces[1].filter(x => x === -1).length;
      const p1Done = state.pieces[1].filter(x => x === 14).length;
      const p2Start = state.pieces[2].filter(x => x === -1).length;
      const p2Done = state.pieces[2].filter(x => x === 14).length;

      // Build 3x8 visual grid
      const grid = Array.from({ length: 3 }, () => Array(8).fill(null));
      for (let i = 0; i < 14; i++) {
        const [r1, c1] = trackToGrid(1, i);
        grid[r1][c1] = { trackP1: i, isRosette: ROSETTES.has(i), shared: i >= 4 && i <= 11 };
        const [r2, c2] = trackToGrid(2, i);
        if (!grid[r2][c2]) grid[r2][c2] = { isRosette: ROSETTES.has(i), shared: i >= 4 && i <= 11 };
        grid[r2][c2].trackP2 = i;
      }

      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const canEnter = canAct && legalFrom.has(-1);

      let cellsHtml = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 8; c++) {
          const cell = grid[r][c];
          if (!cell) {
            cellsHtml += `<div class="ur-gap"></div>`;
            continue;
          }
          // Who occupies?
          let occP = null, occTrack = null;
          if (cell.shared) {
            if (state.pieces[1].includes(cell.trackP1)) { occP = 1; occTrack = cell.trackP1; }
            else if (state.pieces[2].includes(cell.trackP2)) { occP = 2; occTrack = cell.trackP2; }
          } else if (r === 0 && state.pieces[1].includes(cell.trackP1)) {
            occP = 1; occTrack = cell.trackP1;
          } else if (r === 2 && state.pieces[2].includes(cell.trackP2)) {
            occP = 2; occTrack = cell.trackP2;
          }
          const isMovable = canAct && occP === state.turn && legalFrom.has(occTrack);
          const moveObj = isMovable ? legal.find(m => m.from === occTrack) : null;
          cellsHtml += `
            <button class="ur-cell ${cell.isRosette ? "is-rosette" : ""} ${cell.shared ? "is-shared" : ""} ${isMovable ? "is-movable" : ""}"
              ${moveObj ? `data-ur-move="${moveObj.pieceIdx}"` : "disabled"}>
              ${cell.isRosette ? `<span class="rosette-star" aria-hidden="true">✦</span>` : ""}
              ${occP ? `<span class="token token-p${occP}">${occP === 1 ? "●" : "◆"}</span>` : ""}
            </button>`;
        }
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.ur.p1Label}</strong>
            <span>Reserve: ${p1Start} • Home: ${p1Done}/7</span>
          </div>
          <div class="arena-dice-box">
            <div class="dice-readout">${state.dice.map(d => `<span class="tetra-die ${d ? "lit" : ""}">${d ? "▲" : "△"}</span>`).join("")}</div>
            <button id="ur-roll-btn" class="arena-action-btn" ${(!canAct || state.roll !== null || state.winner) ? "disabled" : ""}>
              ${state.roll !== null ? `Rolled: ${state.roll}` : "Cast 4 Dice"}
            </button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.ur.p2Label}</strong>
            <span>Reserve: ${p2Start} • Home: ${p2Done}/7</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="ur-board">${cellsHtml}</div>
        <div class="arena-footer-actions">
          <button id="ur-enter-btn" class="arena-sub-btn" ${canEnter ? "" : "disabled"}>
            Enter New Stone from Reserve (+${state.roll || 0})
          </button>
        </div>
      `;

      const rollBtn = mount.querySelector("#ur-roll-btn");
      if (rollBtn) rollBtn.onclick = () => { rollDice(); onUpdate(); };
      const enterBtn = mount.querySelector("#ur-enter-btn");
      if (enterBtn && canEnter) {
        const m = legal.find(x => x.from === -1);
        enterBtn.onclick = () => { applyMove(m); onUpdate(); };
      }
      mount.querySelectorAll("[data-ur-move]").forEach(btn => {
        const idx = Number(btn.dataset.urMove);
        const m = legal.find(x => x.pieceIdx === idx);
        btn.onclick = () => { applyMove(m); onUpdate(); };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 2. SENET ENGINE (ANCIENT EGYPT)
  // =========================================================================
  function createSenetEngine() {
    const SAFE_HOUSES = new Set([14, 25, 27, 28]); // 0-indexed: 15 Rebirth, 26 Beauty, 28 Three Truths, 29 Re-Atoum
    const WATER_HOUSE = 26; // House 27
    const state = {
      turn: 1,
      roll: null,
      sticks: [0, 0, 0, 0],
      board: Array(30).fill(0),
      borne: { 1: 0, 2: 0 },
      winner: null,
      status: "Cast the 4 Egyptian throwing sticks to begin."
    };
    for (let i = 0; i < 10; i++) state.board[i] = i % 2 === 0 ? 1 : 2;

    function isProtected(idx, p) {
      if (SAFE_HOUSES.has(idx)) return true;
      return (idx > 0 && state.board[idx - 1] === p) || (idx < 29 && state.board[idx + 1] === p);
    }

    function hasBlockadeBetween(from, to, foe) {
      let run = 0;
      for (let i = from + 1; i < Math.min(to, 30); i++) {
        if (state.board[i] === foe) {
          run++;
          if (run >= 3) return true;
        } else {
          run = 0;
        }
      }
      return false;
    }

    function getLegalMoves(p, r) {
      if (!r) return [];
      const foe = p === 1 ? 2 : 1;
      const moves = [];
      for (let i = 0; i < 30; i++) {
        if (state.board[i] !== p) continue;
        // Exact exit rules on final houses
        if (i === 27 && r === 3) { moves.push({ from: i, to: 30 }); continue; }
        if (i === 28 && r === 2) { moves.push({ from: i, to: 30 }); continue; }
        if (i === 29) { moves.push({ from: i, to: 30 }); continue; }

        const dest = i + r;
        if (dest >= 30) {
          if (i >= 25 && i !== 27 && i !== 28) moves.push({ from: i, to: 30 });
          continue;
        }
        // Must land on House of Beauty (25) before going past it
        if (i < 25 && dest > 25) continue;
        if (state.board[dest] === p) continue;
        if (hasBlockadeBetween(i, dest, foe)) continue;
        if (state.board[dest] === foe && isProtected(dest, foe)) continue;
        moves.push({ from: i, to: dest });
      }
      return moves;
    }

    function rollSticks() {
      if (state.winner || state.roll !== null) return;
      SoundFX.dice();
      state.sticks = [0, 1, 2, 3].map(() => (Math.random() < 0.5 ? 1 : 0));
      const white = state.sticks.reduce((a, b) => a + b, 0);
      const val = white === 0 ? 5 : white;
      state.roll = val;
      const legal = getLegalMoves(state.turn, val);
      const who = state.turn === 1 ? ANCIENT_META.senet.p1Label : ANCIENT_META.senet.p2Label;
      if (!legal.length) {
        state.status = `${who} threw ${val} — no legal moves. Turn passes.`;
        state.roll = null;
        state.turn = state.turn === 1 ? 2 : 1;
      } else {
        state.status = `${who} threw ${val}. Select a highlighted pawn.`;
      }
    }

    function sendToRebirth(p) {
      let target = 14;
      while (target >= 0 && state.board[target] !== 0) target--;
      if (target < 0) target = state.board.indexOf(0);
      if (target >= 0) state.board[target] = p;
    }

    function applyMove(m) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      const r = state.roll;
      state.board[m.from] = 0;

      if (m.to === 30) {
        state.borne[p]++;
        SoundFX.bonus();
      } else if (m.to === WATER_HOUSE) {
        SoundFX.capture();
        sendToRebirth(p);
      } else if (state.board[m.to] === foe) {
        state.board[m.from] = foe; // classic Senet swap!
        state.board[m.to] = p;
        SoundFX.capture();
      } else {
        state.board[m.to] = p;
        SoundFX.clack();
      }

      if (state.borne[p] >= 5) {
        state.winner = p;
        state.roll = null;
        SoundFX.win();
        state.status = `${p === 1 ? ANCIENT_META.senet.p1Label : ANCIENT_META.senet.p2Label} completes the passage through the Duat!`;
        return;
      }

      const bonus = r === 1 || r === 4 || r === 5;
      state.roll = null;
      if (bonus) {
        state.status = `Threw ${r} — bonus throw for ${p === 1 ? ANCIENT_META.senet.p1Label : ANCIENT_META.senet.p2Label}!`;
      } else {
        state.turn = foe;
        state.status = `${state.turn === 1 ? ANCIENT_META.senet.p1Label : ANCIENT_META.senet.p2Label}'s turn — cast throwing sticks.`;
      }
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      if (state.roll === null) { rollSticks(); return; }
      const moves = getLegalMoves(2, state.roll);
      if (!moves.length) return;
      moves.sort((a, b) => {
        const sc = (m) => {
          let s = m.to * 2;
          if (m.to === 30) s += 80;
          if (m.to === WATER_HOUSE) s -= 90;
          if (m.to === 25) s += 40;
          if (m.to < 30 && state.board[m.to] === 1) s += 25;
          return s;
        };
        return sc(b) - sc(a);
      });
      applyMove(moves[0]);
    }

    function render(mount, onUpdate, mode) {
      const legal = state.roll ? getLegalMoves(state.turn, state.roll) : [];
      const legalMap = new Map(legal.map(m => [m.from, m]));
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);

      const HOUSE_GLYPHS = { 14: "☥", 25: "☀", 26: "≈", 27: "III", 28: "II", 29: "𓂀" };
      // Serpentine order: row 0 = 0..9, row 1 = 19..10, row 2 = 20..29
      const rows = [
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        [19, 18, 17, 16, 15, 14, 13, 12, 11, 10],
        [20, 21, 22, 23, 24, 25, 26, 27, 28, 29]
      ];

      let cellsHtml = "";
      rows.forEach(row => {
        row.forEach(idx => {
          const occ = state.board[idx];
          const mv = canAct ? legalMap.get(idx) : null;
          const isWater = idx === WATER_HOUSE;
          const isSafe = SAFE_HOUSES.has(idx);
          cellsHtml += `
            <button class="senet-cell ${isWater ? "is-water" : ""} ${isSafe ? "is-safe" : ""} ${mv ? "is-movable" : ""}"
              ${mv ? `data-senet-from="${idx}"` : "disabled"} title="House ${idx + 1}">
              <span class="cell-num">${idx + 1}</span>
              ${HOUSE_GLYPHS[idx] ? `<span class="house-glyph">${HOUSE_GLYPHS[idx]}</span>` : ""}
              ${occ ? `<span class="token token-senet-p${occ}">${occ === 1 ? "⛂" : "▲"}</span>` : ""}
            </button>`;
        });
      });

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.senet.p1Label}</strong>
            <span>Passed: ${state.borne[1]}/5</span>
          </div>
          <div class="arena-dice-box">
            <div class="sticks-readout">${state.sticks.map(s => `<span class="senet-stick ${s ? "white" : "dark"}"></span>`).join("")}</div>
            <button id="senet-roll-btn" class="arena-action-btn" ${(!canAct || state.roll !== null || state.winner) ? "disabled" : ""}>
              ${state.roll !== null ? `Throw: ${state.roll}` : "Cast 4 Sticks"}
            </button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.senet.p2Label}</strong>
            <span>Passed: ${state.borne[2]}/5</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="senet-board">${cellsHtml}</div>
      `;

      const rollBtn = mount.querySelector("#senet-roll-btn");
      if (rollBtn) rollBtn.onclick = () => { rollSticks(); onUpdate(); };
      mount.querySelectorAll("[data-senet-from]").forEach(btn => {
        const mv = legalMap.get(Number(btn.dataset.senetFrom));
        btn.onclick = () => { applyMove(mv); onUpdate(); };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 3. HNEFATAFL / BRANDUBH 7x7 ENGINE (VIKING / CELTIC ASYMMETRIC TAFL)
  // =========================================================================
  function createHnefataflEngine() {
    // 0 = empty, 1 = Defender Guard, 3 = Amber King, 2 = Bronze Raider
    const CORNERS = new Set(["0,0", "0,6", "6,0", "6,6"]);
    const THRONE = "3,3";
    const state = {
      turn: 1, // 1 = King/Defenders, 2 = Raiders
      board: Array.from({ length: 7 }, () => Array(7).fill(0)),
      selected: null,
      capturedDef: 0,
      capturedAtk: 0,
      winner: null,
      status: "Amber King & Guards move first — break out to any gilded corner!"
    };

    // Classic Brandubh 7x7 opening
    state.board[3][3] = 3; // King
    [[2, 3], [4, 3], [3, 2], [3, 4]].forEach(([r, c]) => state.board[r][c] = 1);
    [[0, 3], [1, 3], [5, 3], [6, 3], [3, 0], [3, 1], [3, 5], [3, 6]].forEach(([r, c]) => state.board[r][c] = 2);

    const sideOf = (val) => (val === 1 || val === 3) ? 1 : (val === 2 ? 2 : 0);
    const isRestricted = (r, c) => CORNERS.has(`${r},${c}`) || `${r},${c}` === THRONE;

    function getMovesFrom(r, c) {
      const piece = state.board[r][c];
      if (!piece) return [];
      const res = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && state.board[nr][nc] === 0) {
          if (piece === 3 || !isRestricted(nr, nc)) {
            res.push([nr, nc]);
          }
          nr += dr; nc += dc;
        }
      }
      return res;
    }

    function isHostileTo(r, c, targetSide) {
      if (r < 0 || r >= 7 || c < 0 || c >= 7) return false;
      const v = state.board[r][c];
      if (v !== 0) return sideOf(v) !== targetSide;
      if (CORNERS.has(`${r},${c}`)) return true;
      if (`${r},${c}` === THRONE && state.board[3][3] === 0) return true;
      return false;
    }

    function findKing() {
      for (let r = 0; r < 7; r++)
        for (let c = 0; c < 7; c++)
          if (state.board[r][c] === 3) return [r, c];
      return null;
    }

    function applyMove(fr, fc, tr, tc) {
      const piece = state.board[fr][fc];
      const moverSide = sideOf(piece);
      state.board[fr][fc] = 0;
      state.board[tr][tc] = piece;
      state.selected = null;

      // Check King escape
      if (piece === 3 && CORNERS.has(`${tr},${tc}`)) {
        state.winner = 1;
        SoundFX.win();
        state.status = "The Amber King escapes to sanctuary! Defenders win!";
        return;
      }

      // Custodian captures
      let captured = 0;
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const mr = tr + dr, mc = tc + dc;
        const br = tr + dr * 2, bc = tc + dc * 2;
        if (mr < 0 || mr >= 7 || mc < 0 || mc >= 7) continue;
        const mid = state.board[mr][mc];
        if (mid === 0 || mid === 3 || sideOf(mid) === moverSide) continue;
        if (isHostileTo(br, bc, sideOf(mid))) {
          state.board[mr][mc] = 0;
          captured++;
          if (mid === 1) state.capturedDef++; else state.capturedAtk++;
        }
      }

      // Check King capture (surrounded on all 4 sides, or 3 sides + throne)
      const kPos = findKing();
      if (kPos) {
        const [kr, kc] = kPos;
        let surrounded = 0;
        for (const [dr, dc] of dirs) {
          const nr = kr + dr, nc = kc + dc;
          if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7) continue;
          if (state.board[nr][nc] === 2 || `${nr},${nc}` === THRONE || CORNERS.has(`${nr},${nc}`)) {
            surrounded++;
          }
        }
        if (surrounded === 4) {
          state.winner = 2;
          SoundFX.win();
          state.status = "The Amber King is surrounded! Bronze Raiders win!";
          return;
        }
      }

      captured ? SoundFX.capture() : SoundFX.clack();
      state.turn = state.turn === 1 ? 2 : 1;
      state.status = `${captured ? `Flanked & captured ${captured} unit! ` : ""}${state.turn === 1 ? "Defenders'" : "Bronze Raiders'"} turn.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      const kPos = findKing() || [3, 3];
      let best = null, bestScore = -1e9;
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (state.board[r][c] !== 2) continue;
          for (const [tr, tc] of getMovesFrom(r, c)) {
            let s = -Math.abs(tr - kPos[0]) - Math.abs(tc - kPos[1]);
            // Bonus for blocking corner paths or flanking a defender
            if (tr === 0 || tr === 6 || tc === 0 || tc === 6) s += 2;
            const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
            for (const [dr, dc] of dirs) {
              const mr = tr + dr, mc = tc + dc;
              const br = tr + dr * 2, bc = tc + dc * 2;
              if (mr >= 0 && mr < 7 && mc >= 0 && mc < 7 && state.board[mr][mc] === 1 && isHostileTo(br, bc, 1)) s += 30;
              if (mr === kPos[0] && mc === kPos[1]) s += 14;
            }
            s += Math.random() * 1.2;
            if (s > bestScore) { bestScore = s; best = [r, c, tr, tc]; }
          }
        }
      }
      if (best) applyMove(...best);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const dests = new Set();
      if (state.selected) {
        getMovesFrom(state.selected[0], state.selected[1]).forEach(([r, c]) => dests.add(`${r},${c}`));
      }

      let html = "";
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const val = state.board[r][c];
          const key = `${r},${c}`;
          const isCorner = CORNERS.has(key);
          const isThrone = key === THRONE;
          const isSel = state.selected && state.selected[0] === r && state.selected[1] === c;
          const isDest = dests.has(key);
          const isOwn = canAct && val !== 0 && sideOf(val) === state.turn;
          html += `
            <button class="tafl-cell ${isCorner ? "is-corner" : ""} ${isThrone ? "is-throne" : ""} ${isSel ? "is-selected" : ""} ${isDest ? "is-dest" : ""}"
              data-tafl-r="${r}" data-tafl-c="${c}" ${(isOwn || isDest) ? "" : "disabled"}>
              ${isCorner && !val ? `<span class="corner-mark">❖</span>` : ""}
              ${isThrone && !val ? `<span class="corner-mark">╬</span>` : ""}
              ${val === 3 ? `<span class="token token-king">♛</span>` : ""}
              ${val === 1 ? `<span class="token token-guard">●</span>` : ""}
              ${val === 2 ? `<span class="token token-raider">◆</span>` : ""}
            </button>`;
        }
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.hnefatafl.p1Label}</strong>
            <span>Guards Lost: ${state.capturedDef}</span>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.hnefatafl.p2Label}</strong>
            <span>Raiders Captured: ${state.capturedAtk}</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="tafl-board">${html}</div>
      `;

      mount.querySelectorAll(".tafl-cell").forEach(btn => {
        btn.onclick = () => {
          const r = Number(btn.dataset.taflR), c = Number(btn.dataset.taflC);
          if (dests.has(`${r},${c}`) && state.selected) {
            applyMove(state.selected[0], state.selected[1], r, c);
            onUpdate();
          } else if (sideOf(state.board[r][c]) === state.turn) {
            state.selected = (state.selected && state.selected[0] === r && state.selected[1] === c) ? null : [r, c];
            onUpdate();
          }
        };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 4. OWARE (ABAPA MANCALA) ENGINE
  // =========================================================================
  function createOwareEngine() {
    // Pits 0..5 = P1 (South, left->right); Pits 6..11 = P2 (North, right->left counter-clockwise)
    const state = {
      turn: 1,
      pits: Array(12).fill(4),
      score: { 1: 0, 2: 0 },
      winner: null,
      lastPit: null,
      status: "South Houses move first — select a pit to sow counter-clockwise."
    };

    const sideRange = (p) => p === 1 ? [0, 5] : [6, 11];
    const sideTotal = (pits, p) => {
      const [a, b] = sideRange(p);
      let s = 0; for (let i = a; i <= b; i++) s += pits[i];
      return s;
    };

    function simulateSow(pits, p, idx) {
      const next = [...pits];
      let seeds = next[idx];
      next[idx] = 0;
      let cur = idx;
      while (seeds > 0) {
        cur = (cur + 1) % 12;
        if (cur === idx) continue; // Abapa skip starting pit on full lap
        next[cur]++;
        seeds--;
      }
      const foe = p === 1 ? 2 : 1;
      const [fa, fb] = sideRange(foe);
      let cap = 0;
      const capTest = [...next];
      let scan = cur;
      while (scan >= fa && scan <= fb && (capTest[scan] === 2 || capTest[scan] === 3)) {
        cap += capTest[scan];
        capTest[scan] = 0;
        scan--;
      }
      // Grand Slam protection: do not strip opponent completely if capturing
      if (cap > 0 && sideTotal(capTest, foe) === 0) {
        return { pits: next, captured: 0, last: cur };
      }
      return { pits: cap > 0 ? capTest : next, captured: cap, last: cur };
    }

    function getLegalPits(p) {
      const [a, b] = sideRange(p);
      const foe = p === 1 ? 2 : 1;
      const foeEmpty = sideTotal(state.pits, foe) === 0;
      const legal = [];
      for (let i = a; i <= b; i++) {
        if (state.pits[i] === 0) continue;
        const sim = simulateSow(state.pits, p, i);
        if (foeEmpty && sideTotal(sim.pits, foe) === 0) continue;
        legal.push(i);
      }
      return legal;
    }

    function applyMove(pitIdx) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      const res = simulateSow(state.pits, p, pitIdx);
      state.pits = res.pits;
      state.score[p] += res.captured;
      state.lastPit = res.last;

      if (state.score[p] >= 25) {
        state.winner = p;
        SoundFX.win();
        state.status = `${p === 1 ? "South" : "North"} captures ${state.score[p]} seeds and wins Oware!`;
        return;
      }

      state.turn = foe;
      const nextLegal = getLegalPits(foe);
      if (!nextLegal.length) {
        // Remaining seeds go to their owners
        state.score[1] += sideTotal(state.pits, 1);
        state.score[2] += sideTotal(state.pits, 2);
        state.pits = Array(12).fill(0);
        state.winner = state.score[1] >= state.score[2] ? 1 : 2;
        SoundFX.win();
        state.status = `Match concluded! South ${state.score[1]} – North ${state.score[2]}.`;
        return;
      }

      res.captured ? SoundFX.capture() : SoundFX.clack();
      state.status = `${res.captured ? `Captured ${res.captured} seeds! ` : ""}${state.turn === 1 ? "South's" : "North's"} turn.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      const legal = getLegalPits(2);
      if (!legal.length) return;
      let best = legal[0], bestVal = -1e9;
      for (const pit of legal) {
        const sim = simulateSow(state.pits, 2, pit);
        const val = sim.captured * 10 + (sim.pits[pit] === 0 ? 1 : 0) + Math.random();
        if (val > bestVal) { bestVal = val; best = pit; }
      }
      applyMove(best);
    }

    function render(mount, onUpdate, mode) {
      const legal = new Set(getLegalPits(state.turn));
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const topRow = [11, 10, 9, 8, 7, 6];
      const botRow = [0, 1, 2, 3, 4, 5];

      const renderPit = (idx, owner) => {
        const count = state.pits[idx];
        const clickable = canAct && state.turn === owner && legal.has(idx);
        const beads = Math.min(count, 16);
        const dots = Array.from({ length: beads }, (_, i) => `<span class="oware-seed s-${owner}" style="transform:rotate(${i * 47}deg)"></span>`).join("");
        return `
          <button class="oware-pit ${clickable ? "is-movable" : ""} ${state.lastPit === idx ? "is-last" : ""}"
            data-oware-pit="${idx}" ${clickable ? "" : "disabled"}>
            <div class="oware-seeds-wrap">${dots}</div>
            <span class="oware-count">${count}</span>
          </button>`;
      };

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.oware.p1Label}</strong>
            <span>Captured: ${state.score[1]} / 25</span>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.oware.p2Label}</strong>
            <span>Captured: ${state.score[2]} / 25</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="oware-board">
          <div class="oware-row">${topRow.map(i => renderPit(i, 2)).join("")}</div>
          <div class="oware-row">${botRow.map(i => renderPit(i, 1)).join("")}</div>
        </div>
      `;

      mount.querySelectorAll("[data-oware-pit]").forEach(btn => {
        btn.onclick = () => { applyMove(Number(btn.dataset.owarePit)); onUpdate(); };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 5. PATOLLI ENGINE (MESOAMERICAN 52-SPACE CALENDAR CROSS)
  // =========================================================================
  function createPatolliEngine() {
    // 52-step loop mapped onto a 14x14 visual cross!
    // Build the exact 52-coordinate perimeter of a classic Mesoamerican Patolli cross:
    const PATH_COORDS = [];
    // Top arm going up right-side (6..0), across top, down left-side: let's build cleanly clockwise around 4 arms of length 6 + 4 center squares = 52!
    // Arm 0 (North): cols 6 & 7, rows 0..5. Center: (6,6),(6,7),(7,7),(7,6).
    // Let's trace 52 spaces clockwise starting from North-Right going out:
    // Center(6,7) -> North right (5,7)..(0,7) -> North left (0,6)..(5,6) ->
    // West top (6,5)..(6,0) -> West bottom (7,0)..(7,5) -> Center(7,6) ->
    // South left (8,6)..(13,6) -> South right (13,7)..(8,7) -> Center(7,7) ->
    // East bottom (7,8)..(7,13) -> East top (6,13)..(6,8) -> Center(6,7)... wait count:
    // 4 arms * 12 = 48 + 4 center = 52 EXACT!
    // Center squares are indices: 0 (6,6), 13 (7,6), 26 (7,7), 39 (6,7) — let's build strictly continuous:
    (function build52() {
      // 0: Center NW (6,6) -> go North up col 6: (5,6)..(0,6) [6 cells] -> down col 7: (0,7)..(5,7) [6 cells]
      PATH_COORDS.push([6, 6]);
      for (let r = 5; r >= 0; r--) PATH_COORDS.push([r, 6]);
      for (let r = 0; r <= 5; r++) PATH_COORDS.push([r, 7]);
      // 13: Center NE (6,7) -> East row 6: (6,8)..(6,13) -> row 7: (7,13)..(7,8)
      PATH_COORDS.push([6, 7]);
      for (let c = 8; c <= 13; c++) PATH_COORDS.push([6, c]);
      for (let c = 13; c >= 8; c--) PATH_COORDS.push([7, c]);
      // 26: Center SE (7,7) -> South col 7: (8,7)..(13,7) -> col 6: (13,6)..(8,6)
      PATH_COORDS.push([7, 7]);
      for (let r = 8; r <= 13; r++) PATH_COORDS.push([r, 7]);
      for (let r = 13; r >= 8; r--) PATH_COORDS.push([r, 6]);
      // 39: Center SW (7,6) -> West row 7: (7,5)..(7,0) -> row 6: (6,0)..(6,5)
      PATH_COORDS.push([7, 6]);
      for (let c = 5; c >= 0; c--) PATH_COORDS.push([7, c]);
      for (let c = 0; c <= 5; c++) PATH_COORDS.push([6, c]);
    })();

    const CENTERS = new Set([0, 13, 26, 39]);
    const BONUS_CORNERS = new Set([6, 7, 19, 20, 32, 33, 45, 46]); // arm tips
    const PENALTY_SQUARES = new Set([4, 9, 17, 22, 30, 35, 43, 48]); // Aztec tribute squares

    // P1 enters at global 0 (progress 0..51, 52 = done); P2 enters at global 26 (progress 0..51, 52 = done)
    const offsetOf = (p) => p === 1 ? 0 : 26;
    const toGlobal = (p, prog) => (prog < 0 || prog >= 52) ? -1 : (prog + offsetOf(p)) % 52;

    const state = {
      turn: 1,
      roll: null,
      beans: [0, 0, 0, 0, 0],
      pieces: { 1: Array(4).fill(-1), 2: Array(4).fill(-1) },
      wagers: { 1: 6, 2: 6 },
      winner: null,
      status: "Cast the 5 painted beans to begin Patolli."
    };

    function getLegalMoves(p, r) {
      if (!r || r <= 0) return [];
      const mine = state.pieces[p];
      const foe = state.pieces[p === 1 ? 2 : 1];
      const moves = [];
      const seen = new Set();
      for (let i = 0; i < mine.length; i++) {
        const cur = mine[i];
        if (cur === 52 || seen.has(cur)) continue;
        const dest = cur === -1 ? (r - 1) : (cur + r);
        if (dest > 52) continue;
        if (dest < 52) {
          const gDest = toGlobal(p, dest);
          if (mine.some(m => m >= 0 && m < 52 && toGlobal(p, m) === gDest)) continue;
          const foeHit = foe.some(m => m >= 0 && m < 52 && toGlobal(p === 1 ? 2 : 1, m) === gDest);
          if (foeHit && !CENTERS.has(gDest)) continue; // captures happen on central crossroads!
        }
        seen.add(cur);
        moves.push({ pieceIdx: i, from: cur, to: dest });
      }
      return moves;
    }

    function rollBeans() {
      if (state.winner || state.roll !== null) return;
      SoundFX.dice();
      state.beans = [0, 1, 2, 3, 4].map(() => (Math.random() < 0.5 ? 1 : 0));
      const dots = state.beans.reduce((a, b) => a + b, 0);
      const val = dots === 5 ? 10 : dots;
      state.roll = val;
      const legal = getLegalMoves(state.turn, val);
      const who = state.turn === 1 ? ANCIENT_META.patolli.p1Label : ANCIENT_META.patolli.p2Label;
      if (val === 0 || !legal.length) {
        state.status = `${who} cast ${val} — no moves. Turn passes.`;
        state.roll = null;
        state.turn = state.turn === 1 ? 2 : 1;
      } else {
        state.status = `${who} cast ${val}${val === 10 ? " (All 5 Beans — Grand Leap!)" : ""}. Choose a marker.`;
      }
    }

    function applyMove(m) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      const wasTen = state.roll === 10;
      state.pieces[p][m.pieceIdx] = m.to;

      let extra = wasTen;
      let note = "";

      if (m.to === 52) {
        state.wagers[p]++;
        state.wagers[foe] = Math.max(0, state.wagers[foe] - 1);
        SoundFX.bonus();
        note = "Marker completes the 52-space Calendar (+1 wager)! ";
      } else {
        const g = toGlobal(p, m.to);
        // Capture on center crossroads
        if (CENTERS.has(g)) {
          const foeIdx = state.pieces[foe].findIndex(x => x >= 0 && x < 52 && toGlobal(foe, x) === g);
          if (foeIdx !== -1) {
            state.pieces[foe][foeIdx] = -1;
            state.wagers[p]++;
            state.wagers[foe] = Math.max(0, state.wagers[foe] - 1);
            SoundFX.capture();
            note = "Crossroads capture (+1 wager)! ";
          }
        }
        if (BONUS_CORNERS.has(g)) {
          extra = true;
          SoundFX.bonus();
          note += "Arm-tip triangle — bonus throw! ";
        } else if (PENALTY_SQUARES.has(g)) {
          state.wagers[p] = Math.max(0, state.wagers[p] - 1);
          state.wagers[foe]++;
          SoundFX.capture();
          note += "Crimson tribute square (-1 wager)! ";
        } else if (!note) {
          SoundFX.clack();
        }
      }

      const doneCount = state.pieces[p].filter(x => x === 52).length;
      if (doneCount === 4 || state.wagers[foe] <= 0) {
        state.winner = p;
        state.roll = null;
        SoundFX.win();
        state.status = `${p === 1 ? "Jade" : "Obsidian"} wins Patolli!`;
        return;
      }

      state.roll = null;
      if (!extra) state.turn = foe;
      state.status = `${note}${state.turn === 1 ? "Jade" : "Obsidian"}'s turn — cast beans.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      if (state.roll === null) { rollBeans(); return; }
      const legal = getLegalMoves(2, state.roll);
      if (!legal.length) return;
      legal.sort((a, b) => {
        const sc = (m) => {
          if (m.to === 52) return 200;
          const g = toGlobal(2, m.to);
          let s = m.to * 2;
          if (BONUS_CORNERS.has(g)) s += 40;
          if (CENTERS.has(g)) s += 30;
          if (PENALTY_SQUARES.has(g)) s -= 35;
          return s;
        };
        return sc(b) - sc(a);
      });
      applyMove(legal[0]);
    }

    function render(mount, onUpdate, mode) {
      const legal = state.roll ? getLegalMoves(state.turn, state.roll) : [];
      const legalByFrom = new Map(legal.map(m => [m.from, m]));
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const canEnter = canAct && legalByFrom.has(-1);

      const coordToIdx = new Map(PATH_COORDS.map(([r, c], idx) => [`${r},${c}`, idx]));
      let cellsHtml = "";
      for (let r = 0; r < 14; r++) {
        for (let c = 0; c < 14; c++) {
          const gIdx = coordToIdx.get(`${r},${c}`);
          if (gIdx === undefined) {
            cellsHtml += `<div class="pat-void"></div>`;
            continue;
          }
          // Find occupant
          let occP = null, occProg = null;
          for (const p of [1, 2]) {
            const idx = state.pieces[p].findIndex(pr => pr >= 0 && pr < 52 && toGlobal(p, pr) === gIdx);
            if (idx !== -1) { occP = p; occProg = state.pieces[p][idx]; break; }
          }
          const mv = (canAct && occP === state.turn) ? legalByFrom.get(occProg) : null;
          const cls = [
            "pat-cell",
            CENTERS.has(gIdx) ? "pat-center" : "",
            BONUS_CORNERS.has(gIdx) ? "pat-bonus" : "",
            PENALTY_SQUARES.has(gIdx) ? "pat-penalty" : "",
            mv ? "is-movable" : ""
          ].join(" ");
          cellsHtml += `
            <button class="${cls}" ${mv ? `data-pat-from="${occProg}"` : "disabled"} title="Calendar Space ${gIdx + 1}">
              ${occP ? `<span class="token token-pat-p${occP}">${occP === 1 ? "●" : "◆"}</span>` : ""}
            </button>`;
        }
      }

      const p1Home = state.pieces[1].filter(x => x === 52).length;
      const p2Home = state.pieces[2].filter(x => x === 52).length;
      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.patolli.p1Label}</strong>
            <span>Home: ${p1Home}/4 • Wagers: ${state.wagers[1]}</span>
          </div>
          <div class="arena-dice-box">
            <div class="beans-readout">${state.beans.map(b => `<span class="pat-bean ${b ? "dot" : ""}">${b ? "◉" : "●"}</span>`).join("")}</div>
            <button id="pat-roll-btn" class="arena-action-btn" ${(!canAct || state.roll !== null || state.winner) ? "disabled" : ""}>
              ${state.roll !== null ? `Cast: ${state.roll}` : "Cast 5 Beans"}
            </button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.patolli.p2Label}</strong>
            <span>Home: ${p2Home}/4 • Wagers: ${state.wagers[2]}</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="pat-board">${cellsHtml}</div>
        <div class="arena-footer-actions">
          <button id="pat-enter-btn" class="arena-sub-btn" ${canEnter ? "" : "disabled"}>
            Enter New Marker onto Calendar (+${state.roll || 0})
          </button>
        </div>
      `;

      const rollBtn = mount.querySelector("#pat-roll-btn");
      if (rollBtn) rollBtn.onclick = () => { rollBeans(); onUpdate(); };
      const enterBtn = mount.querySelector("#pat-enter-btn");
      if (enterBtn && canEnter) enterBtn.onclick = () => { applyMove(legalByFrom.get(-1)); onUpdate(); };
      mount.querySelectorAll("[data-pat-from]").forEach(btn => {
        btn.onclick = () => { applyMove(legalByFrom.get(Number(btn.dataset.patFrom))); onUpdate(); };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 6. KŌNANE ENGINE (HAWAI'I 8x8 BASALT & CORAL)
  // =========================================================================
  function createKonaneEngine() {
    // 1 = Black Basalt, 2 = White Coral, 0 = Empty
    const state = {
      phase: "remove_black", // remove_black -> remove_white -> play
      turn: 1,
      board: Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => (r + c) % 2 === 0 ? 1 : 2)),
      firstRemoved: null,
      selected: null,
      winner: null,
      status: "Opening: Black Basalt removes one dark stone from the center or a corner."
    };

    const VALID_OPEN_BLACK = new Set(["0,0", "3,3", "4,4", "7,7"]);

    function getJumpsFrom(r, c, p) {
      if (state.board[r][c] !== p) return [];
      const foe = p === 1 ? 2 : 1;
      const jumps = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let step = 1;
        while (true) {
          const mr = r + dr * (step * 2 - 1), mc = c + dc * (step * 2 - 1);
          const lr = r + dr * (step * 2), lc = c + dc * (step * 2);
          if (lr < 0 || lr >= 8 || lc < 0 || lc >= 8) break;
          if (state.board[mr][mc] !== foe || state.board[lr][lc] !== 0) break;
          jumps.push({ fr: r, fc: c, tr: lr, tc: lc, dr, dc, steps: step });
          step++;
        }
      }
      return jumps;
    }

    function getAllJumps(p) {
      const all = [];
      for (let r = 0; r < 8; r++)
        for (let c = 0; c < 8; c++)
          all.push(...getJumpsFrom(r, c, p));
      return all;
    }

    function applyRemoval(r, c) {
      if (state.phase === "remove_black") {
        state.board[r][c] = 0;
        state.firstRemoved = [r, c];
        state.phase = "remove_white";
        state.turn = 2;
        SoundFX.clack();
        state.status = "White Coral removes one orthogonally adjacent white stone.";
      } else if (state.phase === "remove_white") {
        state.board[r][c] = 0;
        state.phase = "play";
        state.turn = 1;
        SoundFX.clack();
        state.status = "Play begins! Black Basalt selects a stone to jump orthogonally.";
      }
    }

    function applyJump(j) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      state.board[j.fr][j.fc] = 0;
      for (let s = 1; s <= j.steps; s++) {
        state.board[j.fr + j.dr * (s * 2 - 1)][j.fc + j.dc * (s * 2 - 1)] = 0;
      }
      state.board[j.tr][j.tc] = p;
      state.selected = null;

      if (getAllJumps(foe).length === 0) {
        state.winner = p;
        SoundFX.win();
        state.status = `${p === 1 ? "Black Basalt" : "White Coral"} makes the last legal jump and wins Kōnane!`;
        return;
      }
      SoundFX.capture();
      state.turn = foe;
      state.status = `${state.turn === 1 ? "Black Basalt" : "White Coral"}'s turn — jump orthogonally.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      if (state.phase === "remove_white" && state.firstRemoved) {
        const [br, bc] = state.firstRemoved;
        const cands = [[-1, 0], [1, 0], [0, -1], [0, 1]]
          .map(([dr, dc]) => [br + dr, bc + dc])
          .filter(([r, c]) => r >= 0 && r < 8 && c >= 0 && c < 8 && state.board[r][c] === 2);
        if (cands.length) applyRemoval(...cands[Math.floor(Math.random() * cands.length)]);
        return;
      }
      const all = getAllJumps(2);
      if (!all.length) return;
      // Heuristic: prefer multi-jumps and moves minimizing opponent's replies
      let best = all[0], bestScore = -1e9;
      for (const j of all) {
        const backup = state.board.map(row => [...row]);
        state.board[j.fr][j.fc] = 0;
        for (let s = 1; s <= j.steps; s++) state.board[j.fr + j.dr * (s * 2 - 1)][j.fc + j.dc * (s * 2 - 1)] = 0;
        state.board[j.tr][j.tc] = 2;
        const oppMoves = getAllJumps(1).length;
        const myMoves = getAllJumps(2).length;
        state.board = backup;
        const sc = (myMoves - oppMoves * 1.4) + j.steps * 2 + (oppMoves === 0 ? 500 : 0) + Math.random() * 0.5;
        if (sc > bestScore) { bestScore = sc; best = j; }
      }
      applyJump(best);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const validRemoveWhite = new Set();
      if (state.phase === "remove_white" && state.firstRemoved) {
        const [br, bc] = state.firstRemoved;
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
          const r = br + dr, c = bc + dc;
          if (r >= 0 && r < 8 && c >= 0 && c < 8 && state.board[r][c] === 2) validRemoveWhite.add(`${r},${c}`);
        });
      }

      const selJumps = (state.phase === "play" && state.selected)
        ? getJumpsFrom(state.selected[0], state.selected[1], state.turn)
        : [];
      const destMap = new Map(selJumps.map(j => [`${j.tr},${j.tc}`, j]));
      const movableSet = new Set();
      if (state.phase === "play" && canAct) {
        getAllJumps(state.turn).forEach(j => movableSet.add(`${j.fr},${j.fc}`));
      }

      let bCount = 0, wCount = 0;
      let html = "";
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const v = state.board[r][c];
          if (v === 1) bCount++; else if (v === 2) wCount++;
          const key = `${r},${c}`;
          const isOpenBlack = canAct && state.phase === "remove_black" && VALID_OPEN_BLACK.has(key);
          const isOpenWhite = canAct && state.phase === "remove_white" && validRemoveWhite.has(key);
          const isDest = canAct && destMap.has(key);
          const isMovable = canAct && movableSet.has(key);
          const isSel = state.selected && state.selected[0] === r && state.selected[1] === c;
          const clickable = isOpenBlack || isOpenWhite || isDest || isMovable;

          html += `
            <button class="kon-cell ${isSel ? "is-selected" : ""} ${isDest ? "is-dest" : ""} ${(isOpenBlack || isOpenWhite || isMovable) ? "is-movable" : ""}"
              data-kon-r="${r}" data-kon-c="${c}" ${clickable ? "" : "disabled"}>
              ${v === 1 ? `<span class="kon-stone basalt"></span>` : ""}
              ${v === 2 ? `<span class="kon-stone coral"></span>` : ""}
            </button>`;
        }
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.konane.p1Label}</strong>
            <span>Stones: ${bCount}</span>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${ANCIENT_META.konane.p2Label}</strong>
            <span>Stones: ${wCount}</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="kon-board">${html}</div>
      `;

      mount.querySelectorAll(".kon-cell").forEach(btn => {
        btn.onclick = () => {
          const r = Number(btn.dataset.konR), c = Number(btn.dataset.konC);
          const key = `${r},${c}`;
          if (state.phase === "remove_black" && VALID_OPEN_BLACK.has(key)) {
            applyRemoval(r, c); onUpdate(); return;
          }
          if (state.phase === "remove_white" && validRemoveWhite.has(key)) {
            applyRemoval(r, c); onUpdate(); return;
          }
          if (destMap.has(key)) {
            applyJump(destMap.get(key)); onUpdate(); return;
          }
          if (movableSet.has(key)) {
            state.selected = (state.selected && state.selected[0] === r && state.selected[1] === c) ? null : [r, c];
            onUpdate();
          }
        };
      });
    }

    return { state, render, aiStep };
  }

  const FACTORIES = {
    ur: createUrEngine,
    senet: createSenetEngine,
    hnefatafl: createHnefataflEngine,
    oware: createOwareEngine,
    patolli: createPatolliEngine,
    konane: createKonaneEngine
  };

  global.AncientGamesArena = {
    META: ANCIENT_META,
    SoundFX,
    create(gameId) {
      return FACTORIES[gameId] ? FACTORIES[gameId]() : createUrEngine();
    }
  };
})(window);
