/*
 * King's Crossing: Harbor of Crowns — Standalone Asymmetric Escape & Drop Engine
 * Ancestral DNA: Hnefatafl (Brandubh 7x7) x Shogi Capture-and-Drop x Maritime Harbor Chains
 * Zero external dependencies. Tactile WebAudio + Persistent localStorage Captain's Log.
 */
(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const STORAGE_KEY = "nsp_kings_crossing_harbor_crowns_v1";

  const PLATES = [
    {
      id: "diorama",
      title: "King's Crossing — Tabletop Diorama",
      src: "assets/painted_proto_kings_crossing.jpg",
      caption: "Lapis harbor, emerald marble bridges & 24K flagship escape"
    },
    {
      id: "board",
      title: "Harbor of Crowns — Overhead 7×7 Board",
      src: "assets/painted_kc_harbor_board.jpg",
      caption: "Hand-painted 7×7 lapis channels, emerald crossings & 4 corner lighthouses"
    },
    {
      id: "victory",
      title: "Lighthouse Ascent — Royal Flagship Victory",
      src: "assets/painted_kc_victory_lighthouse.jpg",
      caption: "The 24K golden flagship gliding past raiders into the blazing lighthouse beam"
    }
  ];

  const CAPTAINS = [
    {
      id: "golden_crown",
      name: "Admiral of the Golden Crown",
      side: 1,
      icon: "♛",
      desc: "Command the Royal Fleet. Begins with 1 Harbor Chain Barricade and receives +1 bonus Escort drop on your very first capture."
    },
    {
      id: "ironclad_warden",
      name: "Ironclad Harbor Warden",
      side: 1,
      icon: "🛡",
      desc: "Command the Royal Fleet. Your Golden Flagship carries 1 Royal Brace shield that deflects the first lethal surround!"
    },
    {
      id: "corsair_tide",
      name: "Corsair Admiral of the Tide",
      side: 2,
      icon: "◆",
      desc: "Command the Crimson Corsairs! Begins with 1 Corsair vessel already primed in your Shogi Drop Dock to ambush the AI Flagship."
    }
  ];

  const STAGES = [
    { id: 1, name: "Calm Sound", reefs: [], extraRaiders: [] },
    { id: 2, name: "Crosswind Reefs", reefs: [[1, 1], [5, 5]], extraRaiders: [] },
    { id: 3, name: "Fog of the Straits", reefs: [[1, 5], [5, 1]], extraRaiders: [[1, 2]] },
    { id: 4, name: "Corsair Blockade", reefs: [[2, 1], [4, 5]], extraRaiders: [[2, 0], [4, 6]] },
    { id: 5, name: "Grand Armada", reefs: [[1, 1], [1, 5], [5, 1], [5, 5]], extraRaiders: [[0, 2], [6, 4]] }
  ];

  // Tactile WebAudio Engine (carved wood clack, brass ship bell, victory horn)
  const Sound = (() => {
    let ctx = null;
    let muted = false;
    function ensure() {
      if (muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }
    function tone(freq, dur, type = "triangle", vol = 0.08, delay = 0) {
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
    return {
      isMuted: () => muted,
      toggle: () => { muted = !muted; return muted; },
      move: () => { tone(190, 0.08, "triangle", 0.09); tone(310, 0.06, "sine", 0.04, 0.02); },
      capture: () => { tone(523.25, 0.22, "sine", 0.09); tone(659.25, 0.25, "triangle", 0.07, 0.05); },
      drop: () => { tone(392, 0.14, "triangle", 0.08); tone(587.33, 0.18, "sine", 0.07, 0.04); },
      win: () => { tone(392, 0.18, "triangle", 0.09, 0); tone(493.88, 0.18, "triangle", 0.09, 0.12); tone(587.33, 0.35, "sine", 0.11, 0.24); }
    };
  })();

  function loadCareer() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { cleared: [], wins: 0, bestTurns: null, captures: 0 };
  }

  function saveCareer(c) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch (_) {}
  }

  // Board piece codes:
  // 0 = open lapis water, 1 = Golden Flagship (King), 2 = Emerald Escort,
  // 3 = Crimson Corsair (Raider), 4 = Harbor Chain Barricade, 5 = Storm Reef
  let career = loadCareer();
  let mode = "ai"; // "ai" or "2p"
  let captainId = "golden_crown";
  let stageIdx = 0; // 0..4
  let aiTimer = null;

  const state = {
    board: [],
    turn: 1, // 1 = Royal Fleet, 2 = Crimson Corsairs
    turnNum: 1,
    selected: null,
    dropMode: null, // null | "royal_escort" | "royal_chain" | "raider_drop"
    royalReserve: 0,
    raiderReserve: 0,
    chainsLeft: 1,
    kingBrace: 0,
    firstCaptureBonusGiven: false,
    capturesThisMatch: 0,
    dropsThisMatch: 0,
    lastMove: null,
    winner: 0,
    status: ""
  };

  const isCorner = (r, c) => (r === 0 || r === 6) && (c === 0 || c === 6);
  const isThrone = (r, c) => r === 3 && c === 3;
  const isRoyal = (p) => p === 1 || p === 2;
  const isRaider = (p) => p === 3;

  function currentCaptain() {
    return CAPTAINS.find((c) => c.id === captainId) || CAPTAINS[0];
  }

  function initStage(idx = stageIdx) {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    stageIdx = Math.max(0, Math.min(STAGES.length - 1, idx));
    const st = STAGES[stageIdx];
    const cap = currentCaptain();

    const b = Array.from({ length: 7 }, () => Array(7).fill(0));
    b[3][3] = 1; // Golden Flagship on Sun-Compass Medallion
    [[3, 2], [3, 4], [2, 3], [4, 3]].forEach(([r, c]) => { b[r][c] = 2; });
    [[0, 3], [1, 3], [5, 3], [6, 3], [3, 0], [3, 1], [3, 5], [3, 6]].forEach(([r, c]) => { b[r][c] = 3; });
    st.reefs.forEach(([r, c]) => { if (b[r][c] === 0) b[r][c] = 5; });
    st.extraRaiders.forEach(([r, c]) => { if (b[r][c] === 0) b[r][c] = 3; });

    state.board = b;
    state.turn = 1;
    state.turnNum = 1;
    state.selected = null;
    state.dropMode = null;
    state.royalReserve = 0;
    state.raiderReserve = cap.id === "corsair_tide" ? 1 : 0;
    state.chainsLeft = cap.id === "corsair_tide" ? 0 : 1;
    state.kingBrace = cap.id === "ironclad_warden" ? 1 : 0;
    state.firstCaptureBonusGiven = false;
    state.capturesThisMatch = 0;
    state.dropsThisMatch = 0;
    state.lastMove = null;
    state.winner = 0;
    state.status = cap.side === 1
      ? `Stage ${st.id} (${st.name}): Guide the Golden Flagship (♛) to any blazing Corner Lighthouse!`
      : `Stage ${st.id} (${st.name}): You command the Crimson Corsairs! Surround the AI Flagship before it escapes.`;

    setSidePainting(PLATES[0]);
    renderAll();
    maybeTriggerAI();
  }

  function legalSlides(r, c) {
    const p = state.board[r][c];
    const moves = [];
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 7 && nc >= 0 && nc < 7 && state.board[nr][nc] === 0) {
        if ((isCorner(nr, nc) || isThrone(nr, nc)) && p !== 1) {
          nr += dr; nc += dc;
          continue;
        }
        moves.push([nr, nc]);
        nr += dr; nc += dc;
      }
    }
    return moves;
  }

  function legalDropSquares() {
    const out = [];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (state.board[r][c] === 0 && !isCorner(r, c) && !isThrone(r, c)) {
          out.push([r, c]);
        }
      }
    }
    return out;
  }

  function isHostileAnvil(r, c, movingSide) {
    if (r < 0 || r >= 7 || c < 0 || c >= 7) return false;
    const p = state.board[r][c];
    if (movingSide === 1 && isRoyal(p)) return true;
    if (movingSide === 2 && isRaider(p)) return true;
    if (isCorner(r, c)) return true;
    if (isThrone(r, c) && p === 0) return true;
    return false;
  }

  function checkKingCaptured() {
    let kr = -1, kc = -1;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (state.board[r][c] === 1) { kr = r; kc = c; }
      }
    }
    if (kr === -1) return true;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let hostile = 0;
    for (const [dr, dc] of dirs) {
      const nr = kr + dr, nc = kc + dc;
      if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7) {
        // Edge counts if flanked on other 3 sides
        hostile++;
      } else if (state.board[nr][nc] === 3 || isCorner(nr, nc) || state.board[nr][nc] === 5) {
        hostile++;
      }
    }
    if (hostile >= 4) {
      if (state.kingBrace > 0) {
        state.kingBrace--;
        state.status = "🛡 IRONCLAD ROYAL BRACE! The Golden Flagship deflected a fatal surround!";
        Sound.capture();
        return false;
      }
      return true;
    }
    return false;
  }

  function resolveCaptures(r, c, movingSide) {
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let capturedCount = 0;
    for (const [dr, dc] of dirs) {
      const ar = r + dr, ac = c + dc;
      const br = r + 2 * dr, bc = c + 2 * dc;
      if (ar < 0 || ar >= 7 || ac < 0 || ac >= 7) continue;
      const victim = state.board[ar][ac];
      if (movingSide === 1 && victim === 3 && isHostileAnvil(br, bc, 1)) {
        state.board[ar][ac] = 0;
        state.royalReserve++;
        capturedCount++;
      } else if (movingSide === 2 && victim === 2 && isHostileAnvil(br, bc, 2)) {
        state.board[ar][ac] = 0;
        state.raiderReserve++;
        capturedCount++;
      }
    }
    if (capturedCount > 0) {
      state.capturesThisMatch += capturedCount;
      career.captures += capturedCount;
      saveCareer(career);
      if (movingSide === 1 && currentCaptain().id === "golden_crown" && !state.firstCaptureBonusGiven) {
        state.firstCaptureBonusGiven = true;
        state.royalReserve++;
      }
      Sound.capture();
    }
    return capturedCount;
  }

  function finishTurn(lastR, lastC, desc) {
    state.lastMove = [lastR, lastC];
    state.selected = null;
    state.dropMode = null;

    // Check Flagship escape
    if (state.board[lastR][lastC] === 1 && isCorner(lastR, lastC)) {
      state.winner = 1;
      state.status = `♛ CROWNED ESCAPE! The Golden Flagship reached the Corner Lighthouse in ${state.turnNum} turns!`;
      Sound.win();
      setSidePainting(PLATES[2]);
      recordVictory(1);
      renderAll();
      return;
    }

    if (checkKingCaptured()) {
      state.winner = 2;
      state.status = `◆ CORSAIR VICTORY! The Golden Flagship was boxed in after ${state.turnNum} turns!`;
      Sound.win();
      recordVictory(2);
      renderAll();
      return;
    }

    state.turn = state.turn === 1 ? 2 : 1;
    if (state.turn === 1) state.turnNum++;
    state.status = desc;
    renderAll();
    maybeTriggerAI();
  }

  function recordVictory(winSide) {
    const cap = currentCaptain();
    if (mode === "2p" || winSide === cap.side) {
      career.wins++;
      const stId = STAGES[stageIdx].id;
      if (!career.cleared.includes(stId)) career.cleared.push(stId);
      if (winSide === 1 && (career.bestTurns === null || state.turnNum < career.bestTurns)) {
        career.bestTurns = state.turnNum;
      }
      saveCareer(career);
    }
  }

  function performSlide(sr, sc, tr, tc) {
    const p = state.board[sr][sc];
    const movingSide = isRoyal(p) ? 1 : 2;
    state.board[tr][tc] = p;
    state.board[sr][sc] = 0;
    const caps = resolveCaptures(tr, tc, movingSide);
    if (!caps) Sound.move();
    const who = movingSide === 1 ? "Royal Fleet" : "Crimson Corsairs";
    const msg = caps
      ? `${who} captured ${caps} enemy vessel${caps > 1 ? "s" : ""} into the Shogi Drop Dock!`
      : `${who} sailed to (${tr + 1}, ${tc + 1}).`;
    finishTurn(tr, tc, msg);
  }

  function performDrop(r, c, kind) {
    if (kind === "royal_escort" && state.royalReserve > 0) {
      state.board[r][c] = 2;
      state.royalReserve--;
      state.dropsThisMatch++;
      Sound.drop();
      const caps = resolveCaptures(r, c, 1);
      finishTurn(r, c, caps ? `Emerald Drop Ambush! Captured ${caps} Corsair!` : "Dropped captured Emerald Escort into the harbor!");
    } else if (kind === "royal_chain" && state.chainsLeft > 0) {
      state.board[r][c] = 4;
      state.chainsLeft--;
      state.dropsThisMatch++;
      Sound.drop();
      finishTurn(r, c, "Deployed Golden Harbor Chain Barricade across the channel!");
    } else if (kind === "raider_drop" && state.raiderReserve > 0) {
      state.board[r][c] = 3;
      state.raiderReserve--;
      state.dropsThisMatch++;
      Sound.drop();
      const caps = resolveCaptures(r, c, 2);
      finishTurn(r, c, caps ? `Corsair Drop Ambush! Captured ${caps} Escort!` : "Dropped Crimson Corsair into the harbor!");
    }
  }

  // ── SMART TACTICAL AI ──
  function maybeTriggerAI() {
    if (mode !== "ai" || state.winner) return;
    const humanSide = currentCaptain().side;
    if (state.turn === humanSide) return;
    aiTimer = setTimeout(runAITurn, 460);
  }

  function runAITurn() {
    aiTimer = null;
    if (state.winner) return;
    const aiSide = state.turn;
    const candidates = [];

    // Evaluate all legal slides
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const p = state.board[r][c];
        if ((aiSide === 1 && isRoyal(p)) || (aiSide === 2 && isRaider(p))) {
          for (const [nr, nc] of legalSlides(r, c)) {
            let score = Math.random() * 4;
            if (aiSide === 1 && p === 1 && isCorner(nr, nc)) score += 1000;
            // Distance toward nearest corner (for King) or toward King (for Raiders)
            let kr = 3, kc = 3;
            for (let rr = 0; rr < 7; rr++) for (let cc = 0; cc < 7; cc++) if (state.board[rr][cc] === 1) { kr = rr; kc = cc; }
            if (aiSide === 1 && p === 1) {
              const distCorner = Math.min(nr + nc, nr + (6 - nc), (6 - nr) + nc, (6 - nr) + (6 - nc));
              score += (12 - distCorner) * 5;
            }
            if (aiSide === 2) {
              const distKing = Math.abs(nr - kr) + Math.abs(nc - kc);
              score += (12 - distKing) * 4.5;
              if (distKing === 1) score += 26;
              // Block corner approach lanes
              if ((nr === 0 || nr === 6 || nc === 0 || nc === 6) && (Math.abs(nr - kr) <= 2 || Math.abs(nc - kc) <= 2)) score += 8;
            }
            // Check immediate custodian capture potential
            const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
            for (const [dr, dc] of dirs) {
              const ar = nr + dr, ac = nc + dc, br = nr + 2 * dr, bc = nc + 2 * dc;
              if (ar >= 0 && ar < 7 && ac >= 0 && ac < 7) {
                const v = state.board[ar][ac];
                if (aiSide === 1 && v === 3 && isHostileAnvil(br, bc, 1)) score += 45;
                if (aiSide === 2 && v === 2 && isHostileAnvil(br, bc, 2)) score += 45;
              }
            }
            candidates.push({ type: "slide", sr: r, sc: c, tr: nr, tc: nc, score });
          }
        }
      }
    }

    // Evaluate Shogi drops if reserve available
    const reserve = aiSide === 1 ? state.royalReserve : state.raiderReserve;
    if (reserve > 0) {
      let kr = 3, kc = 3;
      for (let rr = 0; rr < 7; rr++) for (let cc = 0; cc < 7; cc++) if (state.board[rr][cc] === 1) { kr = rr; kc = cc; }
      for (const [dr, dc] of legalDropSquares()) {
        const dKing = Math.abs(dr - kr) + Math.abs(dc - kc);
        let score = (aiSide === 2 && dKing === 1) ? 58 : (16 - dKing * 2 + Math.random() * 5);
        candidates.push({ type: "drop", r: dr, c: dc, kind: aiSide === 1 ? "royal_escort" : "raider_drop", score });
      }
    }

    if (!candidates.length) {
      state.winner = aiSide === 1 ? 2 : 1;
      state.status = "No legal moves remaining!";
      renderAll();
      return;
    }

    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    if (best.type === "drop") {
      performDrop(best.r, best.c, best.kind);
    } else {
      performSlide(best.sr, best.sc, best.tr, best.tc);
    }
  }

  function handleCellClick(r, c) {
    if (state.winner) return;
    if (mode === "ai" && state.turn !== currentCaptain().side) return;

    if (state.dropMode) {
      const valid = legalDropSquares().some(([rr, cc]) => rr === r && cc === c);
      if (valid) {
        performDrop(r, c, state.dropMode);
      } else {
        state.dropMode = null;
        renderAll();
      }
      return;
    }

    const p = state.board[r][c];
    if (state.selected) {
      const [sr, sc] = state.selected;
      const dests = legalSlides(sr, sc);
      if (dests.some(([rr, cc]) => rr === r && cc === c)) {
        performSlide(sr, sc, r, c);
        return;
      }
    }

    const own = (state.turn === 1 && isRoyal(p)) || (state.turn === 2 && isRaider(p));
    if (own) {
      state.selected = [r, c];
      renderAll();
    } else {
      state.selected = null;
      renderAll();
    }
  }

  function setSidePainting(plate) {
    $("#side-art-img").src = plate.src;
    $("#side-art-caption").textContent = plate.caption;
  }

  function renderAll() {
    const st = STAGES[stageIdx];
    const cap = currentCaptain();
    let royals = 0, raiders = 0;
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      if (isRoyal(state.board[r][c])) royals++;
      if (isRaider(state.board[r][c])) raiders++;
    }

    $("#hud-stage-lbl").textContent = `STAGE ${st.id} / ${STAGES.length}`;
    $("#hud-stage-name").textContent = st.name;
    $("#hud-captain-name").textContent = `${cap.icon} ${cap.name}`;
    $("#hud-turn-val").textContent = state.winner
      ? (state.winner === 1 ? "♛ Royal Victory" : "◆ Corsair Victory")
      : (state.turn === 1 ? "♛ Royal Fleet" : "◆ Crimson Corsairs");
    $("#hud-turn-count").textContent = `Turn ${state.turnNum} • Brace: ${state.kingBrace}`;
    $("#hud-turn-card").classList.toggle("is-turn", !state.winner);
    $("#hud-tally-val").textContent = `${royals} vs ${raiders}`;
    $("#hud-drops-sub").textContent = `Drops: ${state.dropsThisMatch} • Captures: ${state.capturesThisMatch}`;
    $("#status-banner").textContent = state.status;

    // Dock buttons
    const canRoyalAct = !state.winner && state.turn === 1 && (mode === "2p" || cap.side === 1);
    const canRaiderAct = !state.winner && state.turn === 2 && (mode === "2p" || cap.side === 2);

    const bRoy = $("#btn-drop-royal");
    bRoy.disabled = !(canRoyalAct && state.royalReserve > 0);
    bRoy.classList.toggle("is-active", state.dropMode === "royal_escort");
    $("#drop-royal-count").textContent = `Reserve: ${state.royalReserve}`;

    const bChain = $("#btn-drop-chain");
    bChain.disabled = !(canRoyalAct && state.chainsLeft > 0);
    bChain.classList.toggle("is-active", state.dropMode === "royal_chain");
    $("#drop-chain-count").textContent = `Chains: ${state.chainsLeft}`;

    const bRaid = $("#btn-drop-raider");
    bRaid.disabled = !(canRaiderAct && state.raiderReserve > 0);
    bRaid.classList.toggle("is-active", state.dropMode === "raider_drop");
    $("#drop-raider-count").textContent = `Reserve: ${state.raiderReserve}`;

    // Advance stage button
    const nextBtn = $("#btn-next-stage");
    nextBtn.classList.toggle("hidden", !(state.winner && stageIdx < STAGES.length - 1));

    // Career Log
    $("#log-stages").textContent = `${career.cleared.length} / ${STAGES.length}`;
    $("#log-wins").textContent = String(career.wins);
    $("#log-best").textContent = career.bestTurns !== null ? `${career.bestTurns} turns` : "—";
    $("#log-caps").textContent = String(career.captures);

    // Render 7x7 Board overlaid onto painted_kc_harbor_board.jpg
    const destSet = new Set(
      state.selected ? legalSlides(state.selected[0], state.selected[1]).map(([r, c]) => `${r},${c}`) : []
    );
    const dropSet = new Set(
      state.dropMode ? legalDropSquares().map(([r, c]) => `${r},${c}`) : []
    );

    const boardEl = $("#harbor-board");
    let html = "";
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const p = state.board[r][c];
        const key = `${r},${c}`;
        const cls = ["harbor-cell"];
        if (state.selected && state.selected[0] === r && state.selected[1] === c) cls.push("is-selected");
        if (destSet.has(key)) cls.push("is-dest");
        if (dropSet.has(key)) cls.push("is-drop-dest");
        if (state.lastMove && state.lastMove[0] === r && state.lastMove[1] === c) cls.push("is-last-move");

        let pieceHtml = "";
        if (p === 1) pieceHtml = `<span class="vessel vessel-king" title="Golden Flagship">♛</span>`;
        else if (p === 2) pieceHtml = `<span class="vessel vessel-escort" title="Emerald Escort">▲</span>`;
        else if (p === 3) pieceHtml = `<span class="vessel vessel-raider" title="Crimson Corsair">◆</span>`;
        else if (p === 4) pieceHtml = `<span class="vessel vessel-chain" title="Harbor Chain Barricade"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="3" y="8" width="9" height="8" rx="4"/><rect x="12" y="8" width="9" height="8" rx="4"/></svg></span>`;
        else if (p === 5) pieceHtml = `<span class="vessel vessel-reef" title="Storm Reef">✦</span>`;

        html += `<button class="${cls.join(" ")}" data-r="${r}" data-c="${c}" aria-label="Row ${r + 1} Column ${c + 1}">${pieceHtml}</button>`;
      }
    }
    boardEl.innerHTML = html;
    boardEl.querySelectorAll(".harbor-cell").forEach((btn) => {
      btn.onclick = () => handleCellClick(Number(btn.dataset.r), Number(btn.dataset.c));
    });
  }

  function openCaptainsModal() {
    $("#captain-grid").innerHTML = CAPTAINS.map((cap) => `
      <button class="choice-card ${cap.id === captainId ? "is-selected" : ""}" data-cap-pick="${cap.id}">
        <div style="font-size:1.35rem;">${cap.icon}</div>
        <strong style="color:var(--gold-bright);font-family:var(--font-serif);font-size:1rem;">${cap.name}</strong>
        <div style="font-size:0.78rem;color:var(--parchment);">${cap.desc}</div>
      </button>
    `).join("");
    $("#stage-grid").innerHTML = STAGES.map((st, idx) => `
      <button class="stage-btn ${idx === stageIdx ? "is-selected" : ""}" data-stage-pick="${idx}">
        <div>Stage ${st.id}${career.cleared.includes(st.id) ? " ✓" : ""}</div>
        <div style="opacity:0.85;margin-top:2px;">${st.name}</div>
      </button>
    `).join("");
    $("#captain-grid").querySelectorAll("[data-cap-pick]").forEach((b) => {
      b.onclick = () => { captainId = b.dataset.capPick; $("#modal-captains").classList.add("hidden"); initStage(stageIdx); };
    });
    $("#stage-grid").querySelectorAll("[data-stage-pick]").forEach((b) => {
      b.onclick = () => { stageIdx = Number(b.dataset.stagePick); $("#modal-captains").classList.add("hidden"); initStage(stageIdx); };
    });
    $("#modal-captains").classList.remove("hidden");
  }

  function openGalleryModal(startIdx = 0) {
    function show(i) {
      const p = PLATES[i];
      $("#gallery-title").textContent = p.title;
      $("#gallery-main-img").src = p.src;
      $("#gallery-thumbs").innerHTML = PLATES.map((pl, idx) => `
        <button class="gallery-thumb ${idx === i ? "is-active" : ""}" data-gidx="${idx}">
          <img src="${pl.src}" alt="${pl.title}" />
          <strong>${pl.title}</strong>
        </button>
      `).join("");
      $("#gallery-thumbs").querySelectorAll("[data-gidx]").forEach((b) => {
        b.onclick = () => show(Number(b.dataset.gidx));
      });
    }
    show(startIdx);
    $("#modal-gallery").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#btn-captains").onclick = openCaptainsModal;
    $("#btn-close-captains").onclick = () => $("#modal-captains").classList.add("hidden");
    $("#btn-gallery").onclick = () => openGalleryModal(0);
    $("#btn-zoom-art").onclick = () => openGalleryModal(state.winner === 1 ? 2 : 0);
    $("#btn-close-gallery").onclick = () => $("#modal-gallery").classList.add("hidden");
    $("#btn-mode").onclick = () => {
      mode = mode === "ai" ? "2p" : "ai";
      $("#btn-mode").textContent = mode === "ai" ? "Mode: vs. Smart AI" : "Mode: 2-Player Hotseat";
      initStage(stageIdx);
    };
    $("#btn-audio").onclick = () => {
      const m = Sound.toggle();
      $("#btn-audio").textContent = m ? "Audio: Muted" : "Audio: On";
    };
    $("#btn-restart").onclick = () => initStage(stageIdx);
    $("#btn-next-stage").onclick = () => initStage(stageIdx + 1);

    $("#btn-drop-royal").onclick = () => {
      state.dropMode = state.dropMode === "royal_escort" ? null : "royal_escort";
      state.selected = null;
      renderAll();
    };
    $("#btn-drop-chain").onclick = () => {
      state.dropMode = state.dropMode === "royal_chain" ? null : "royal_chain";
      state.selected = null;
      renderAll();
    };
    $("#btn-drop-raider").onclick = () => {
      state.dropMode = state.dropMode === "raider_drop" ? null : "raider_drop";
      state.selected = null;
      renderAll();
    };

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $("#modal-captains").classList.add("hidden");
        $("#modal-gallery").classList.add("hidden");
      }
    });

    initStage(0);
  });
})();
