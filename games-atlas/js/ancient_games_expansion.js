/**
 * World Atlas of Human Games — Expansion Pack: 4 Additional Rule-Accurate Historical Engines
 * 7. Go 9x9 (Weiqi / Baduk — liberties, group capture, suicide & Ko protection, area scoring + 6.5 Komi)
 * 8. Minishogi 5x5 (Shogi — full directional pieces, promotion, AND authentic Shogi Drop Rule!)
 * 9. Fanorona 5x5 (Madagascar — Approach & Withdrawal line-sweep captures + chain captures!)
 * 10. Puluc / Bul (Classic Maya — 4 maize dice + living hostage-stack capture & rescue!)
 */
(function (global) {
  "use strict";

  const Arena = global.AncientGamesArena;
  if (!Arena) return;
  const SoundFX = Arena.SoundFX;

  Object.assign(Arena.META, {
    go9: {
      id: "go9",
      title: "Go 9×9 (Weiqi / Baduk)",
      subtitle: "Ancient China • Text 548 BCE • Pure Territory & Liberties",
      p1Label: "Black Obsidian Stones",
      p2Label: "White Shell Stones",
      rules: [
        "Alternate placing stones on empty intersections of the 9×9 grid (Black moves first; White receives +6.5 Komi).",
        "Surround all orthogonal liberties of an enemy stone or connected group to capture and remove it.",
        "Suicide moves (zero liberties without capturing) and immediate Ko repetitions are forbidden.",
        "Pass when no profitable territory remains; two consecutive passes end the match with Chinese area scoring (stones + enclosed territory)."
      ]
    },
    shogi5: {
      id: "shogi5",
      title: "Minishogi 5×5 (Shogi Drop Rule)",
      subtitle: "Japan • 16th-Century Drop Rule Revolution",
      p1Label: "Sente (Ivory Gold ↑)",
      p2Label: "Gote (Crimson ↓)",
      rules: [
        "5×5 Shogi with King (K), Gold (G), Silver (S), Bishop (B), Rook (R), and Pawn (P).",
        "THE SHOGI DROP RULE: Every enemy piece you capture joins your Hand and can be dropped onto any empty square fighting for you!",
        "Entering or moving inside the enemy's back rank automatically promotes Silver/Pawn (→ Gold), Rook (→ +R Dragon), and Bishop (→ +B Horse).",
        "Nifu rule: you may not drop an unpromoted Pawn onto a column that already holds your unpromoted Pawn. Capture the enemy King to win!"
      ]
    },
    fanorona: {
      id: "fanorona",
      title: "Fanorona 5×5",
      subtitle: "Merina Kingdom, Madagascar • c. 1600 CE",
      p1Label: "Ivory Stones",
      p2Label: "Carnelian Stones",
      rules: [
        "Move along marked orthogonal lines (and diagonals from bright strong intersections).",
        "APPROACH CAPTURE: Stepping directly toward an adjacent enemy sweeps the entire unbroken enemy row in front of you!",
        "WITHDRAWAL CAPTURE: Stepping directly away from an adjacent enemy sweeps the entire unbroken enemy row behind you!",
        "Captures are mandatory when available, and a piece may chain further captures in new directions on the same turn. Capture all enemy stones to win!"
      ]
    },
    puluc: {
      id: "puluc",
      title: "Puluc / Bul (Maya Hostage Race)",
      subtitle: "Kekchí Maya, Belize & Guatemala • Classic Era – Present",
      p1Label: "Jade Warriors (→)",
      p2Label: "Amber Warriors (←)",
      rules: [
        "Cast 4 binary maize kernels (0 white = 5 steps; 1–4 white = 1–4 steps).",
        "Advance warriors across the 11-space bridge toward the enemy camp.",
        "HOSTAGE-STACK CAPTURE: Landing on an enemy warrior does NOT erase them — it traps their entire stack underneath yours as living prisoners marching home!",
        "Carry enemy prisoners back to your own home camp to permanently eliminate them — or get ambushed along the way and have them rescued! Eliminate all 5 rivals to win."
      ]
    }
  });

  // =========================================================================
  // 7. GO 9x9 ENGINE (WEIQI / BADUK)
  // =========================================================================
  function createGo9Engine() {
    const N = 9;
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const HOSHI = new Set(["2,2", "2,6", "4,4", "6,2", "6,6"]);

    const state = {
      turn: 1, // 1=Black, 2=White
      board: Array.from({ length: N }, () => Array(N).fill(0)),
      captures: { 1: 0, 2: 0 },
      koKey: null,
      consecutivePasses: 0,
      lastMove: null,
      winner: null,
      scoreSummary: null,
      status: "Black moves first — place a stone on any intersection of the 9×9 grid."
    };

    const serialize = (b) => b.map(r => r.join("")).join("|");
    const cloneBoard = (b) => b.map(r => [...r]);

    function getGroup(b, r, c) {
      const color = b[r][c];
      const visited = new Set([`${r},${c}`]);
      const stones = [[r, c]];
      const libs = new Set();
      let idx = 0;
      while (idx < stones.length) {
        const [cr, cc] = stones[idx++];
        for (const [dr, dc] of DIRS) {
          const nr = cr + dr, nc = cc + dc;
          if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
          if (b[nr][nc] === 0) libs.add(`${nr},${nc}`);
          else if (b[nr][nc] === color && !visited.has(`${nr},${nc}`)) {
            visited.add(`${nr},${nc}`);
            stones.push([nr, nc]);
          }
        }
      }
      return { stones, libs: libs.size };
    }

    function tryMove(b, r, c, p, koKey) {
      if (b[r][c] !== 0) return null;
      const nb = cloneBoard(b);
      nb[r][c] = p;
      const foe = p === 1 ? 2 : 1;
      let captured = 0;
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
        if (nb[nr][nc] === foe) {
          const g = getGroup(nb, nr, nc);
          if (g.libs === 0) {
            g.stones.forEach(([sr, sc]) => { nb[sr][sc] = 0; captured++; });
          }
        }
      }
      const selfG = getGroup(nb, r, c);
      if (selfG.libs === 0) return null; // Suicide forbidden
      const key = serialize(nb);
      if (koKey && key === koKey) return null; // Simple Ko forbidden
      return { board: nb, captured, selfLibs: selfG.libs, key };
    }

    function computeAreaScore() {
      let blackArea = 0, whiteArea = 0;
      const seen = new Set();
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (state.board[r][c] === 1) { blackArea++; continue; }
          if (state.board[r][c] === 2) { whiteArea++; continue; }
          if (seen.has(`${r},${c}`)) continue;
          const q = [[r, c]];
          seen.add(`${r},${c}`);
          const region = [[r, c]];
          let touchesB = false, touchesW = false;
          let i = 0;
          while (i < q.length) {
            const [cr, cc] = q[i++];
            for (const [dr, dc] of DIRS) {
              const nr = cr + dr, nc = cc + dc;
              if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
              const v = state.board[nr][nc];
              if (v === 1) touchesB = true;
              else if (v === 2) touchesW = true;
              else if (!seen.has(`${nr},${nc}`)) {
                seen.add(`${nr},${nc}`);
                q.push([nr, nc]);
                region.push([nr, nc]);
              }
            }
          }
          if (touchesB && !touchesW) blackArea += region.length;
          else if (touchesW && !touchesB) whiteArea += region.length;
        }
      }
      const whiteTotal = whiteArea + 6.5;
      return { black: blackArea, white: whiteTotal, komi: 6.5 };
    }

    function finishAndScore() {
      const sc = computeAreaScore();
      state.scoreSummary = sc;
      state.winner = sc.black > sc.white ? 1 : 2;
      SoundFX.win();
      state.status = `Final Area Score — Black ${sc.black} vs White ${sc.white} (incl. 6.5 Komi). ${state.winner === 1 ? "Black" : "White"} wins!`;
    }

    function applyPlace(r, c) {
      if (state.winner) return false;
      const prevKey = serialize(state.board);
      const res = tryMove(state.board, r, c, state.turn, state.koKey);
      if (!res) return false;
      state.koKey = res.captured === 1 ? prevKey : null;
      state.board = res.board;
      state.captures[state.turn] += res.captured;
      state.consecutivePasses = 0;
      state.lastMove = [r, c];
      res.captured ? SoundFX.capture() : SoundFX.clack();
      state.turn = state.turn === 1 ? 2 : 1;
      state.status = `${res.captured ? `Captured ${res.captured} stone${res.captured > 1 ? "s" : ""}! ` : ""}${state.turn === 1 ? "Black" : "White"}'s turn.`;
      return true;
    }

    function applyPass() {
      if (state.winner) return;
      state.consecutivePasses++;
      SoundFX.clack();
      if (state.consecutivePasses >= 2) {
        finishAndScore();
        return;
      }
      const passer = state.turn === 1 ? "Black" : "White";
      state.turn = state.turn === 1 ? 2 : 1;
      state.status = `${passer} passed. ${state.turn === 1 ? "Black" : "White"}'s turn (pass again to score).`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      let best = null, bestScore = -1e9;
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const res = tryMove(state.board, r, c, 2, state.koKey);
          if (!res) continue;
          // Avoid filling own clear single-point eyes
          const adjOwn = DIRS.filter(([dr, dc]) => {
            const nr = r + dr, nc = c + dc;
            return nr < 0 || nr >= N || nc < 0 || nc >= N || state.board[nr][nc] === 2;
          }).length;
          if (adjOwn === 4 && res.captured === 0) continue;

          let s = res.captured * 35 + Math.min(res.selfLibs, 4) * 3;
          // Prefer 3rd/4th line & star points early
          const distEdge = Math.min(r, N - 1 - r, c, N - 1 - c);
          if (distEdge === 2 || distEdge === 3) s += 6;
          if (HOSHI.has(`${r},${c}`)) s += 4;
          // Threaten/Atari enemy groups
          for (const [dr, dc] of DIRS) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < N && nc >= 0 && nc < N && res.board[nr][nc] === 1) {
              const eg = getGroup(res.board, nr, nc);
              if (eg.libs === 1) s += 22;
              else if (eg.libs === 2) s += 7;
            }
          }
          // Save own Atari groups
          for (const [dr, dc] of DIRS) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < N && nc >= 0 && nc < N && state.board[nr][nc] === 2) {
              const og = getGroup(state.board, nr, nc);
              if (og.libs === 1 && res.selfLibs >= 2) s += 28;
            }
          }
          s += Math.random() * 2.5;
          if (s > bestScore) { bestScore = s; best = [r, c]; }
        }
      }
      if (!best || bestScore < 3) applyPass();
      else applyPlace(best[0], best[1]);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      let cells = "";
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const v = state.board[r][c];
          const isLast = state.lastMove && state.lastMove[0] === r && state.lastMove[1] === c;
          const isStar = HOSHI.has(`${r},${c}`);
          const playable = canAct && v === 0;
          cells += `
            <button class="go-cell ${isStar ? "is-hoshi" : ""} ${playable ? "is-open" : ""} ${isLast ? "is-last" : ""}"
              data-go-r="${r}" data-go-c="${c}" ${playable ? "" : "disabled"}>
              <span class="go-grid-lines"></span>
              ${isStar && !v ? `<span class="go-star-dot"></span>` : ""}
              ${v === 1 ? `<span class="go-stone go-black"></span>` : ""}
              ${v === 2 ? `<span class="go-stone go-white"></span>` : ""}
            </button>`;
        }
      }
      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${Arena.META.go9.p1Label}</strong>
            <span>Captures: ${state.captures[1]}</span>
          </div>
          <div class="arena-dice-box">
            <button id="go-pass-btn" class="arena-sub-btn" ${canAct ? "" : "disabled"}>Pass Turn</button>
            <button id="go-score-btn" class="arena-action-btn" ${state.winner ? "disabled" : ""}>Finish &amp; Score</button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${Arena.META.go9.p2Label}</strong>
            <span>Captures: ${state.captures[2]} • +6.5 Komi</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="go-board">${cells}</div>
      `;
      const passBtn = mount.querySelector("#go-pass-btn");
      if (passBtn) passBtn.onclick = () => { applyPass(); onUpdate(); };
      const scoreBtn = mount.querySelector("#go-score-btn");
      if (scoreBtn) scoreBtn.onclick = () => { finishAndScore(); onUpdate(); };
      mount.querySelectorAll("[data-go-r]").forEach(btn => {
        btn.onclick = () => {
          if (applyPlace(Number(btn.dataset.goR), Number(btn.dataset.goC))) onUpdate();
        };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 8. MINISHOGI 5x5 ENGINE (AUTHENTIC SHOGI DROP RULE!)
  // =========================================================================
  function createShogi5Engine() {
    const N = 5;
    // Piece object: { owner: 1|2, type: 'K'|'G'|'S'|'B'|'R'|'P', promoted: bool }
    const LABELS = {
      K: "玉 K", G: "金 G", S: "銀 S", B: "角 B", R: "飛 R", P: "歩 P",
      "+S": "全+S", "+B": "馬+B", "+R": "龍+R", "+P": "と+P"
    };
    const VALUES = { K: 1000, R: 9, B: 8, G: 6, S: 5, P: 2 };

    const state = {
      turn: 1, // 1=Sente (moves UP -1), 2=Gote (moves DOWN +1)
      board: Array.from({ length: N }, () => Array(N).fill(null)),
      hands: { 1: [], 2: [] },
      selectedBoard: null, // [r, c]
      selectedHandIdx: null, // idx in hands[turn]
      winner: null,
      status: "Sente (Ivory Gold ↑) moves first — select a piece on the board or drop a captured piece from your Hand."
    };

    // Standard Minishogi 5x5 initial setup
    const setupTop = ["R", "B", "S", "G", "K"];
    setupTop.forEach((t, c) => { state.board[0][c] = { owner: 2, type: t, promoted: false }; });
    state.board[1][4] = { owner: 2, type: "P", promoted: false };

    const setupBot = ["K", "G", "S", "B", "R"];
    setupBot.forEach((t, c) => { state.board[4][c] = { owner: 1, type: t, promoted: false }; });
    state.board[3][0] = { owner: 1, type: "P", promoted: false };

    function pieceMoves(r, c) {
      const pc = state.board[r][c];
      if (!pc) return [];
      const f = pc.owner === 1 ? -1 : 1; // forward direction
      const res = [];
      const addStep = (dr, dc) => {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= N || nc < 0 || nc >= N) return;
        if (state.board[nr][nc] && state.board[nr][nc].owner === pc.owner) return;
        res.push([nr, nc]);
      };
      const addSlide = (dr, dc) => {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < N && nc >= 0 && nc < N) {
          if (state.board[nr][nc]) {
            if (state.board[nr][nc].owner !== pc.owner) res.push([nr, nc]);
            break;
          }
          res.push([nr, nc]);
          nr += dr; nc += dc;
        }
      };

      const goldDirs = [[f, -1], [f, 0], [f, 1], [0, -1], [0, 1], [-f, 0]];
      if (pc.type === "K") {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) addStep(dr, dc);
      } else if (pc.type === "G" || (pc.promoted && (pc.type === "S" || pc.type === "P"))) {
        goldDirs.forEach(([dr, dc]) => addStep(dr, dc));
      } else if (pc.type === "S") {
        [[f, -1], [f, 0], [f, 1], [-f, -1], [-f, 1]].forEach(([dr, dc]) => addStep(dr, dc));
      } else if (pc.type === "P") {
        addStep(f, 0);
      } else if (pc.type === "R") {
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => addSlide(dr, dc));
        if (pc.promoted) [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([dr, dc]) => addStep(dr, dc));
      } else if (pc.type === "B") {
        [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([dr, dc]) => addSlide(dr, dc));
        if (pc.promoted) [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => addStep(dr, dc));
      }
      return res;
    }

    function dropTargets(owner, type) {
      const targets = [];
      const deadRow = owner === 1 ? 0 : 4;
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (state.board[r][c]) continue;
          if (type === "P") {
            if (r === deadRow) continue;
            // Nifu check: no unpromoted friendly pawn in same column
            let hasPawn = false;
            for (let rr = 0; rr < N; rr++) {
              const cell = state.board[rr][c];
              if (cell && cell.owner === owner && cell.type === "P" && !cell.promoted) hasPawn = true;
            }
            if (hasPawn) continue;
          }
          targets.push([r, c]);
        }
      }
      return targets;
    }

    function applyBoardMove(fr, fc, tr, tc) {
      const pc = state.board[fr][fc];
      const target = state.board[tr][tc];
      let capturedType = null;
      if (target) {
        capturedType = target.type;
        if (target.type === "K") {
          state.board[fr][fc] = null;
          state.board[tr][tc] = pc;
          state.winner = pc.owner;
          state.selectedBoard = null;
          SoundFX.win();
          state.status = `${pc.owner === 1 ? "Sente (Ivory Gold)" : "Gote (Crimson)"} captures the enemy King and wins Minishogi!`;
          return;
        }
        state.hands[pc.owner].push(target.type);
      }

      const promoRow = pc.owner === 1 ? 0 : 4;
      const canPromo = !pc.promoted && pc.type !== "K" && pc.type !== "G" && (fr === promoRow || tr === promoRow);
      state.board[fr][fc] = null;
      state.board[tr][tc] = { owner: pc.owner, type: pc.type, promoted: pc.promoted || canPromo };
      state.selectedBoard = null;
      state.selectedHandIdx = null;
      capturedType ? SoundFX.capture() : SoundFX.clack();
      state.turn = pc.owner === 1 ? 2 : 1;
      state.status = `${capturedType ? `Captured ${capturedType} into Hand! ` : ""}${canPromo ? "Promoted! " : ""}${state.turn === 1 ? "Sente's" : "Gote's"} turn.`;
    }

    function applyDrop(handIdx, tr, tc) {
      const p = state.turn;
      const type = state.hands[p][handIdx];
      state.hands[p].splice(handIdx, 1);
      state.board[tr][tc] = { owner: p, type, promoted: false };
      state.selectedBoard = null;
      state.selectedHandIdx = null;
      SoundFX.bonus();
      state.turn = p === 1 ? 2 : 1;
      state.status = `Dropped ${type} onto the battlefield! ${state.turn === 1 ? "Sente's" : "Gote's"} turn.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      let best = null, bestScore = -1e9;

      // Board moves
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const pc = state.board[r][c];
          if (!pc || pc.owner !== 2) continue;
          for (const [tr, tc] of pieceMoves(r, c)) {
            const tgt = state.board[tr][tc];
            let s = tgt ? VALUES[tgt.type] * 25 : 0;
            if (tr === 4 && !pc.promoted && pc.type !== "K" && pc.type !== "G") s += 15;
            s += tr * 1.5 + Math.random() * 2;
            if (s > bestScore) { bestScore = s; best = { kind: "move", fr: r, fc: c, tr, tc }; }
          }
        }
      }

      // Drop moves from Hand!
      const seenTypes = new Set();
      state.hands[2].forEach((type, idx) => {
        if (seenTypes.has(type)) return;
        seenTypes.add(type);
        for (const [tr, tc] of dropTargets(2, type)) {
          let s = VALUES[type] * 4 + tr * 3 + Math.random() * 2.5;
          if (s > bestScore) { bestScore = s; best = { kind: "drop", idx, tr, tc }; }
        }
      });

      if (!best) return;
      if (best.kind === "move") applyBoardMove(best.fr, best.fc, best.tr, best.tc);
      else applyDrop(best.idx, best.tr, best.tc);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const dests = new Set();
      if (state.selectedBoard) {
        pieceMoves(state.selectedBoard[0], state.selectedBoard[1]).forEach(([r, c]) => dests.add(`${r},${c}`));
      } else if (state.selectedHandIdx !== null) {
        const type = state.hands[state.turn][state.selectedHandIdx];
        if (type) dropTargets(state.turn, type).forEach(([r, c]) => dests.add(`${r},${c}`));
      }

      let cells = "";
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const pc = state.board[r][c];
          const key = `${r},${c}`;
          const isDest = canAct && dests.has(key);
          const isSel = state.selectedBoard && state.selectedBoard[0] === r && state.selectedBoard[1] === c;
          const isOwn = canAct && pc && pc.owner === state.turn;
          const lbl = pc ? LABELS[(pc.promoted ? "+" : "") + pc.type] : "";
          cells += `
            <button class="shogi-cell ${isSel ? "is-selected" : ""} ${isDest ? "is-dest" : ""}"
              data-shogi-r="${r}" data-shogi-c="${c}" ${(isOwn || isDest) ? "" : "disabled"}>
              ${pc ? `<span class="shogi-tile owner-${pc.owner} ${pc.promoted ? "is-promo" : ""}">${lbl}</span>` : ""}
            </button>`;
        }
      }

      const renderHand = (owner) => {
        const list = state.hands[owner];
        if (!list.length) return `<span style="opacity:0.65;font-size:0.78rem;">Hand empty</span>`;
        return list.map((t, i) => {
          const clickable = canAct && state.turn === owner;
          const sel = clickable && state.selectedHandIdx === i;
          return `<button class="shogi-hand-btn ${sel ? "is-selected" : ""}" data-shogi-hand="${owner}:${i}" ${clickable ? "" : "disabled"}>${LABELS[t]}</button>`;
        }).join("");
      };

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${Arena.META.shogi5.p2Label} Hand</strong>
            <div class="shogi-hand-row">${renderHand(2)}</div>
          </div>
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${Arena.META.shogi5.p1Label} Hand (Click to Drop)</strong>
            <div class="shogi-hand-row">${renderHand(1)}</div>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="shogi-board">${cells}</div>
      `;

      mount.querySelectorAll("[data-shogi-hand]").forEach(btn => {
        btn.onclick = () => {
          const [, idx] = btn.dataset.shogiHand.split(":").map(Number);
          state.selectedBoard = null;
          state.selectedHandIdx = state.selectedHandIdx === idx ? null : idx;
          onUpdate();
        };
      });
      mount.querySelectorAll("[data-shogi-r]").forEach(btn => {
        btn.onclick = () => {
          const r = Number(btn.dataset.shogiR), c = Number(btn.dataset.shogiC);
          if (dests.has(`${r},${c}`)) {
            if (state.selectedBoard) applyBoardMove(state.selectedBoard[0], state.selectedBoard[1], r, c);
            else if (state.selectedHandIdx !== null) applyDrop(state.selectedHandIdx, r, c);
            onUpdate();
          } else if (state.board[r][c] && state.board[r][c].owner === state.turn) {
            state.selectedHandIdx = null;
            state.selectedBoard = (state.selectedBoard && state.selectedBoard[0] === r && state.selectedBoard[1] === c) ? null : [r, c];
            onUpdate();
          }
        };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 9. FANORONA 5x5 ENGINE (MADAGASCAR APPROACH & WITHDRAWAL)
  // =========================================================================
  function createFanoronaEngine() {
    const N = 5;
    const state = {
      turn: 1, // 1=Ivory, 2=Carnelian
      board: Array.from({ length: N }, () => Array(N).fill(0)),
      selected: null,
      chainPiece: null,
      visitedInChain: new Set(),
      lastDir: null,
      pendingChoice: null, // when BOTH approach & withdrawal are possible!
      winner: null,
      status: "Ivory moves first — capture by stepping TOWARD or AWAY from an enemy line!"
    };

    // Classic Fanorona-Dimy (5x5) setup: rows 0-1 Carnelian (2), rows 3-4 Ivory (1), row 2 alternating with center empty
    for (let c = 0; c < N; c++) { state.board[0][c] = 2; state.board[1][c] = 2; state.board[3][c] = 1; state.board[4][c] = 1; }
    state.board[2] = [2, 1, 0, 2, 1];

    function dirsFor(r, c) {
      const orth = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      if ((r + c) % 2 === 0) return [...orth, [-1, -1], [-1, 1], [1, -1], [1, 1]];
      return orth;
    }

    function lineCaptures(fr, fc, dr, dc, p, mode) {
      const foe = p === 1 ? 2 : 1;
      const caps = [];
      let sr = mode === "approach" ? fr + dr * 2 : fr - dr;
      let sc = mode === "approach" ? fc + dc * 2 : fc - dc;
      const stepR = mode === "approach" ? dr : -dr;
      const stepC = mode === "approach" ? dc : -dc;
      while (sr >= 0 && sr < N && sc >= 0 && sc < N && state.board[sr][sc] === foe) {
        caps.push([sr, sc]);
        sr += stepR; sc += stepC;
      }
      return caps;
    }

    function getLegalMoves(p) {
      const capMoves = [], paikaMoves = [];
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (state.board[r][c] !== p) continue;
          if (state.chainPiece && (state.chainPiece[0] !== r || state.chainPiece[1] !== c)) continue;
          for (const [dr, dc] of dirsFor(r, c)) {
            const tr = r + dr, tc = c + dc;
            if (tr < 0 || tr >= N || tc < 0 || tc >= N || state.board[tr][tc] !== 0) continue;
            if (state.chainPiece) {
              if (state.visitedInChain.has(`${tr},${tc}`)) continue;
              if (state.lastDir && state.lastDir[0] === dr && state.lastDir[1] === dc) continue;
            }
            const app = lineCaptures(r, c, dr, dc, p, "approach");
            const wit = lineCaptures(r, c, dr, dc, p, "withdrawal");
            if (app.length || wit.length) {
              capMoves.push({ fr: r, fc: c, tr, tc, dr, dc, app, wit });
            } else if (!state.chainPiece) {
              paikaMoves.push({ fr: r, fc: c, tr, tc, dr, dc, app: [], wit: [] });
            }
          }
        }
      }
      return capMoves.length ? capMoves : paikaMoves;
    }

    function endTurn() {
      state.chainPiece = null;
      state.visitedInChain = new Set();
      state.lastDir = null;
      state.selected = null;
      state.pendingChoice = null;
      state.turn = state.turn === 1 ? 2 : 1;
      state.status = `${state.turn === 1 ? "Ivory" : "Carnelian"}'s turn.`;
    }

    function executeMove(m, chosenMode) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      const caps = chosenMode === "approach" ? m.app : (chosenMode === "withdrawal" ? m.wit : []);
      state.board[m.fr][m.fc] = 0;
      state.board[m.tr][m.tc] = p;
      caps.forEach(([cr, cc]) => { state.board[cr][cc] = 0; });
      state.pendingChoice = null;

      // Check victory
      let foeLeft = 0;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (state.board[r][c] === foe) foeLeft++;
      if (foeLeft === 0) {
        state.winner = p;
        SoundFX.win();
        state.status = `${p === 1 ? "Ivory" : "Carnelian"} sweeps the board and wins Fanorona!`;
        return;
      }

      if (caps.length > 0) {
        SoundFX.capture();
        if (!state.chainPiece) state.visitedInChain = new Set([`${m.fr},${m.fc}`]);
        state.visitedInChain.add(`${m.tr},${m.tc}`);
        state.chainPiece = [m.tr, m.tc];
        state.lastDir = [m.dr, m.dc];
        state.selected = [m.tr, m.tc];
        const nextCaps = getLegalMoves(p);
        if (nextCaps.length > 0) {
          state.status = `Swept ${caps.length} enemy stone${caps.length > 1 ? "s" : ""} (${chosenMode})! Chain another capture or End Turn.`;
          return;
        }
      } else {
        SoundFX.clack();
      }
      endTurn();
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      const moves = getLegalMoves(2);
      if (!moves.length) { endTurn(); return; }
      moves.sort((a, b) => Math.max(b.app.length, b.wit.length) - Math.max(a.app.length, a.wit.length));
      const m = moves[0];
      const mode = m.app.length >= m.wit.length ? (m.app.length ? "approach" : "none") : "withdrawal";
      executeMove(m, mode);
    }

    function render(mount, onUpdate, mode) {
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const legal = canAct ? getLegalMoves(state.turn) : [];
      const fromSet = new Set(legal.map(m => `${m.fr},${m.fc}`));
      const selMoves = state.selected ? legal.filter(m => m.fr === state.selected[0] && m.fc === state.selected[1]) : [];
      const destMap = new Map(selMoves.map(m => [`${m.tr},${m.tc}`, m]));

      let c1 = 0, c2 = 0, html = "";
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const v = state.board[r][c];
          if (v === 1) c1++; else if (v === 2) c2++;
          const key = `${r},${c}`;
          const strong = (r + c) % 2 === 0;
          const isSel = state.selected && state.selected[0] === r && state.selected[1] === c;
          const isDest = destMap.has(key);
          const isMov = fromSet.has(key);
          html += `
            <button class="fan-cell ${strong ? "is-strong" : ""} ${isSel ? "is-selected" : ""} ${isDest ? "is-dest" : ""} ${isMov ? "is-movable" : ""}"
              data-fan-r="${r}" data-fan-c="${c}" ${(isMov || isDest) ? "" : "disabled"}>
              ${v === 1 ? `<span class="token token-guard">●</span>` : ""}
              ${v === 2 ? `<span class="token token-raider">◆</span>` : ""}
            </button>`;
        }
      }

      const choiceBar = state.pendingChoice ? `
        <div class="arena-footer-actions" style="gap:0.65rem;">
          <button id="fan-app-btn" class="arena-action-btn">Approach Capture (${state.pendingChoice.app.length})</button>
          <button id="fan-wit-btn" class="arena-action-btn">Withdrawal Capture (${state.pendingChoice.wit.length})</button>
        </div>` : (state.chainPiece && canAct ? `
        <div class="arena-footer-actions">
          <button id="fan-end-chain" class="arena-sub-btn">End Capture Chain</button>
        </div>` : "");

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${Arena.META.fanorona.p1Label}</strong>
            <span>Stones Remaining: ${c1}</span>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${Arena.META.fanorona.p2Label}</strong>
            <span>Stones Remaining: ${c2}</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="fan-board">${html}</div>
        ${choiceBar}
      `;

      const appBtn = mount.querySelector("#fan-app-btn");
      if (appBtn) appBtn.onclick = () => { executeMove(state.pendingChoice, "approach"); onUpdate(); };
      const witBtn = mount.querySelector("#fan-wit-btn");
      if (witBtn) witBtn.onclick = () => { executeMove(state.pendingChoice, "withdrawal"); onUpdate(); };
      const endBtn = mount.querySelector("#fan-end-chain");
      if (endBtn) endBtn.onclick = () => { endTurn(); onUpdate(); };

      mount.querySelectorAll("[data-fan-r]").forEach(btn => {
        btn.onclick = () => {
          const r = Number(btn.dataset.fanR), c = Number(btn.dataset.fanC);
          const key = `${r},${c}`;
          if (destMap.has(key)) {
            const m = destMap.get(key);
            if (m.app.length > 0 && m.wit.length > 0) {
              state.pendingChoice = m;
              state.status = "Both Approach and Withdrawal captures are possible — pick one below!";
              onUpdate();
            } else {
              executeMove(m, m.app.length ? "approach" : (m.wit.length ? "withdrawal" : "none"));
              onUpdate();
            }
          } else if (fromSet.has(key) && !state.chainPiece) {
            state.pendingChoice = null;
            state.selected = (state.selected && state.selected[0] === r && state.selected[1] === c) ? null : [r, c];
            onUpdate();
          }
        };
      });
    }

    return { state, render, aiStep };
  }

  // =========================================================================
  // 10. PULUC / BUL ENGINE (CLASSIC MAYA HOSTAGE-STACK RACE)
  // =========================================================================
  function createPulucEngine() {
    // 11-space bridge: 0..10. P1 home = -1 (enters at 0, marches +1 until capturing, then marches -1 back to -1)
    // P2 home = 11 (enters at 10, marches -1 until capturing, then marches +1 back to 11)
    // Each stack: { id, owner: 1|2, pos: 0..10, dir: +1|-1, prisoners: [1|2,...] }
    let nextId = 1;
    const state = {
      turn: 1,
      roll: null,
      kernels: [0, 0, 0, 0],
      reserve: { 1: 5, 2: 5 },
      eliminated: { 1: 0, 2: 0 }, // how many enemy warriors each player eliminated
      stacks: [],
      winner: null,
      status: "Cast the 4 Maya maize kernels to begin Puluc."
    };

    function getLegalMoves(p, r) {
      if (!r) return [];
      const moves = [];
      // Option A: Enter new warrior from reserve
      if (state.reserve[p] > 0) {
        const dest = p === 1 ? (r - 1) : (11 - r);
        const ownAtDest = state.stacks.find(s => s.owner === p && s.pos === dest);
        if (!ownAtDest) moves.push({ kind: "enter", dest });
      }
      // Option B: Advance existing stack
      state.stacks.forEach(s => {
        if (s.owner !== p) return;
        const dest = s.pos + s.dir * r;
        if (s.dir === (p === 1 ? 1 : -1)) {
          // Marching forward toward enemy camp — turn around if reaching enemy edge!
          if ((p === 1 && dest > 10) || (p === 2 && dest < 0)) return;
          const ownAtDest = state.stacks.find(o => o.id !== s.id && o.owner === p && o.pos === dest);
          if (!ownAtDest) moves.push({ kind: "move", stackId: s.id, dest });
        } else {
          // Carrying prisoners home! Reach or pass home camp -> score!
          if ((p === 1 && dest <= -1) || (p === 2 && dest >= 11)) {
            moves.push({ kind: "home", stackId: s.id, dest });
          } else {
            const ownAtDest = state.stacks.find(o => o.id !== s.id && o.owner === p && o.pos === dest);
            if (!ownAtDest) moves.push({ kind: "move", stackId: s.id, dest });
          }
        }
      });
      return moves;
    }

    function rollKernels() {
      if (state.winner || state.roll !== null) return;
      SoundFX.dice();
      state.kernels = [0, 1, 2, 3].map(() => (Math.random() < 0.5 ? 1 : 0));
      const w = state.kernels.reduce((a, b) => a + b, 0);
      state.roll = w === 0 ? 5 : w;
      const legal = getLegalMoves(state.turn, state.roll);
      const who = state.turn === 1 ? "Jade" : "Amber";
      if (!legal.length) {
        state.status = `${who} cast ${state.roll} — no legal moves. Turn passes.`;
        state.roll = null;
        state.turn = state.turn === 1 ? 2 : 1;
      } else {
        state.status = `${who} cast ${state.roll}. Enter a warrior or move a highlighted stack.`;
      }
    }

    function applyMove(m) {
      const p = state.turn;
      const foe = p === 1 ? 2 : 1;
      let note = "";

      if (m.kind === "home") {
        const idx = state.stacks.findIndex(s => s.id === m.stackId);
        const st = state.stacks.splice(idx, 1)[0];
        state.reserve[p]++;
        let killed = 0;
        st.prisoners.forEach(pr => {
          if (pr === p) state.reserve[p]++;
          else { state.eliminated[p]++; killed++; }
        });
        SoundFX.bonus();
        note = `Returned home! Eliminated ${killed} enemy hostage${killed !== 1 ? "s" : ""}! `;
      } else {
        let mover;
        if (m.kind === "enter") {
          state.reserve[p]--;
          mover = { id: nextId++, owner: p, pos: m.dest, dir: p === 1 ? 1 : -1, prisoners: [] };
          state.stacks.push(mover);
        } else {
          mover = state.stacks.find(s => s.id === m.stackId);
          mover.pos = m.dest;
        }
        // Check hostile collision -> hostage stack capture!
        const foeIdx = state.stacks.findIndex(s => s.id !== mover.id && s.owner === foe && s.pos === mover.pos);
        if (foeIdx !== -1) {
          const victim = state.stacks.splice(foeIdx, 1)[0];
          // Rescue any of our own captured warriors underneath victim!
          victim.prisoners.forEach(pr => {
            if (pr === p) state.reserve[p]++;
            else mover.prisoners.push(pr);
          });
          mover.prisoners.push(foe);
          mover.dir = p === 1 ? -1 : 1; // Reverse direction to march hostages home!
          SoundFX.capture();
          note = `Hostage stack captured (${mover.prisoners.length} prisoner${mover.prisoners.length > 1 ? "s" : ""})! Marching home! `;
        } else {
          // If reached far end empty, turn around to march back
          if ((p === 1 && mover.pos === 10) || (p === 2 && mover.pos === 0)) {
            mover.dir = p === 1 ? -1 : 1;
          }
          SoundFX.clack();
        }
      }

      if (state.eliminated[p] >= 5) {
        state.winner = p;
        state.roll = null;
        SoundFX.win();
        state.status = `${p === 1 ? "Jade Warriors" : "Amber Warriors"} eliminated all 5 rivals and win Puluc!`;
        return;
      }

      state.roll = null;
      state.turn = foe;
      state.status = `${note}${state.turn === 1 ? "Jade" : "Amber"}'s turn — cast kernels.`;
    }

    function aiStep() {
      if (state.winner || state.turn !== 2) return;
      if (state.roll === null) { rollKernels(); return; }
      const legal = getLegalMoves(2, state.roll);
      if (!legal.length) return;
      legal.sort((a, b) => {
        const sc = (m) => {
          if (m.kind === "home") return 200;
          const foeHit = state.stacks.find(s => s.owner === 1 && s.pos === m.dest);
          if (foeHit) return 150 + foeHit.prisoners.length * 30;
          return m.kind === "enter" ? 40 : 25;
        };
        return sc(b) - sc(a);
      });
      applyMove(legal[0]);
    }

    function render(mount, onUpdate, mode) {
      const legal = state.roll ? getLegalMoves(state.turn, state.roll) : [];
      const canAct = !state.winner && (mode === "2p" || state.turn === 1);
      const enterMove = canAct ? legal.find(m => m.kind === "enter") : null;
      const moveByStack = new Map(legal.filter(m => m.stackId).map(m => [m.stackId, m]));

      let bridge = "";
      for (let i = 0; i < 11; i++) {
        const st = state.stacks.find(s => s.pos === i);
        const mv = (canAct && st && moveByStack.has(st.id)) ? moveByStack.get(st.id) : null;
        bridge += `
          <button class="puluc-cell ${mv ? "is-movable" : ""}" ${mv ? `data-pul-stack="${st.id}"` : "disabled"}>
            <span class="cell-num">${i + 1}</span>
            ${st ? `
              <div class="puluc-stack">
                <span class="token token-pul-p${st.owner}">${st.dir > 0 ? "→" : "←"}</span>
                ${st.prisoners.length ? `<span class="puluc-badge">+${st.prisoners.length}</span>` : ""}
              </div>` : ""}
          </button>`;
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>${Arena.META.puluc.p1Label}</strong>
            <span>Camp: ${state.reserve[1]} • Eliminated Foes: ${state.eliminated[1]}/5</span>
          </div>
          <div class="arena-dice-box">
            <div class="beans-readout">${state.kernels.map(k => `<span class="pat-bean ${k ? "dot" : ""}">${k ? "◉" : "●"}</span>`).join("")}</div>
            <button id="pul-roll-btn" class="arena-action-btn" ${(!canAct || state.roll !== null || state.winner) ? "disabled" : ""}>
              ${state.roll !== null ? `Cast: ${state.roll}` : "Cast 4 Kernels"}
            </button>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>${Arena.META.puluc.p2Label}</strong>
            <span>Camp: ${state.reserve[2]} • Eliminated Foes: ${state.eliminated[2]}/5</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div class="puluc-board">${bridge}</div>
        <div class="arena-footer-actions">
          <button id="pul-enter-btn" class="arena-sub-btn" ${enterMove ? "" : "disabled"}>
            Deploy Warrior from Camp (+${state.roll || 0})
          </button>
        </div>
      `;

      const rollBtn = mount.querySelector("#pul-roll-btn");
      if (rollBtn) rollBtn.onclick = () => { rollKernels(); onUpdate(); };
      const enterBtn = mount.querySelector("#pul-enter-btn");
      if (enterBtn && enterMove) enterBtn.onclick = () => { applyMove(enterMove); onUpdate(); };
      mount.querySelectorAll("[data-pul-stack]").forEach(btn => {
        const mv = moveByStack.get(Number(btn.dataset.pulStack));
        btn.onclick = () => { applyMove(mv); onUpdate(); };
      });
    }

    return { state, render, aiStep };
  }

  // Register expansion factories onto AncientGamesArena
  const origCreate = Arena.create;
  const EXTRA = {
    go9: createGo9Engine,
    shogi5: createShogi5Engine,
    fanorona: createFanoronaEngine,
    puluc: createPulucEngine
  };
  Arena.create = function (gameId) {
    if (EXTRA[gameId]) return EXTRA[gameId]();
    return origCreate(gameId);
  };
})(window);
