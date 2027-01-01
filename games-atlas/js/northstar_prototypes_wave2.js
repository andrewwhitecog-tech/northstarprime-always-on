/**
 * NorthStar Original Game Design Playbook — Wave 2 Playable Prototypes (Completing 5/5 Live!)
 * 3. RIVER OF FIFTY-TWO: Patolli 52-space Cross + Liar's Dice Secret Bean Cup Bluffing + Puluc Hostage Stack
 * 4. GHOST WATCH: Inverted Hidden-Info Social Deduction (Hanabi + Mafia + Clocktower Ghost Bells)
 * 5. BREATH OF THE ARENA: Kabaddi 1-Button Rhythm-Stealth Raid Sport + Pac-Man Golden Reversal (60fps Canvas!)
 */
(function (global) {
  "use strict";

  const NS = global.NorthStarPrototypes;
  const SoundFX = global.AncientGamesArena ? global.AncientGamesArena.SoundFX : {
    clack() {}, capture() {}, bonus() {}, dice() {}, win() {}
  };
  if (!NS) return;

  // =========================================================================
  // PROTOTYPE 3: RIVER OF FIFTY-TWO (SECRET BEAN CUP BLUFFING + HOSTAGE RACE)
  // =========================================================================
  function createRiverOfFiftyTwo() {
    // 26-space streamlined high-tension calendar ring (2 laps = 52!) for snappy bluffing rounds
    const TRACK_LEN = 26;
    const CORNERS = new Set([5, 12, 18, 24]);
    const CROSSROADS = new Set([0, 6, 13, 19]);

    const state = {
      turn: 1, // 1=You (Jade), 2=Rival (Amber AI)
      phase: "roll", // roll | declare | challenge | resolved | over
      trueRoll: null,
      claimedRoll: null,
      beans: [0, 0, 0, 0, 0],
      pos: { 1: 0, 2: 13 }, // positions around 26-space loop
      laps: { 1: 0, 2: 0 }, // 2 laps = 52!
      wagers: { 1: 8, 2: 8 },
      hostageHeldBy: 0, // 0=none, 1=You hold Rival hostage, 2=Rival holds You hostage
      winner: null,
      status: "Shake your secret leather cup! Move honestly OR bluff a higher roll to ambush your rival!"
    };

    function advancePlayer(p, steps) {
      const foe = p === 1 ? 2 : 1;
      const oldPos = state.pos[p];
      const nextRaw = oldPos + steps;
      if (p === 1 && nextRaw >= TRACK_LEN) state.laps[1]++;
      if (p === 2 && oldPos < 13 && (nextRaw % TRACK_LEN) >= 13) state.laps[2]++;
      state.pos[p] = nextRaw % TRACK_LEN;

      let note = "";
      if (state.pos[p] === state.pos[foe]) {
        state.hostageHeldBy = p;
        state.wagers[p] += 2;
        state.wagers[foe] = Math.max(0, state.wagers[foe] - 2);
        SoundFX.capture();
        note = "⛓️ Ambush! Captured rival as hostage (+2 Wagers)! ";
      } else if (CORNERS.has(state.pos[p])) {
        state.wagers[p] += 1;
        SoundFX.bonus();
        note = "✦ Corner Triangle (+1 Wager)! ";
      } else {
        SoundFX.clack();
      }
      return note;
    }

    function checkWin() {
      for (const p of [1, 2]) {
        const foe = p === 1 ? 2 : 1;
        if (state.laps[p] >= 2 || state.wagers[foe] <= 0) {
          state.winner = p;
          state.phase = "over";
          SoundFX.win();
          state.status = `${p === 1 ? "You (Jade)" : "Rival (Amber)"} win River of Fifty-Two!`;
          return true;
        }
      }
      return false;
    }

    function rollSecretCup() {
      if (state.phase !== "roll" || state.winner) return;
      SoundFX.dice();
      state.beans = [0, 1, 2, 3, 4].map(() => (Math.random() < 0.5 ? 1 : 0));
      const dots = state.beans.reduce((a, b) => a + b, 0);
      state.trueRoll = dots === 5 ? 10 : (dots === 0 ? 1 : dots);
      state.phase = "declare";
      state.status = `Under your cup: true roll is ${state.trueRoll}. Declare honestly OR bluff higher!`;
    }

    function declareMove(claimed) {
      if (state.phase !== "declare") return;
      state.claimedRoll = claimed;
      const isBluff = claimed !== state.trueRoll;

      // Smart Rival AI decides whether to call bluff!
      const distToFoe = (state.pos[2] - state.pos[1] + TRACK_LEN) % TRACK_LEN;
      const suspicious = claimed >= 8 ? 0.52 : (claimed >= 5 ? 0.34 : 0.14);
      const callsBluff = Math.random() < (claimed === distToFoe ? suspicious + 0.2 : suspicious);

      if (callsBluff) {
        if (isBluff) {
          state.wagers[1] = Math.max(0, state.wagers[1] - 2);
          state.wagers[2] += 2;
          SoundFX.capture();
          state.status = `DUDO! Rival lifted your cup — caught bluffing ${claimed} (true roll ${state.trueRoll})! -2 Wagers!`;
        } else {
          state.wagers[1] += 2;
          state.wagers[2] = Math.max(0, state.wagers[2] - 2);
          const note = advancePlayer(1, claimed);
          SoundFX.bonus();
          state.status = `Rival wrongly called bluff on honest ${claimed}! You win +2 Wagers & advance! ${note}`;
        }
      } else {
        const note = advancePlayer(1, claimed);
        state.status = `Rival believed your claim of ${claimed}${isBluff ? " (BLUFF SUCCEEDED!)" : ""}! ${note}`;
      }

      if (checkWin()) return;
      state.turn = 2;
      state.phase = "ai_turn";
    }

    function aiPrepareClaim() {
      if (state.winner || state.turn !== 2 || state.phase !== "ai_turn") return;
      SoundFX.dice();
      const dots = [0, 1, 2, 3, 4].map(() => (Math.random() < 0.5 ? 1 : 0)).reduce((a, b) => a + b, 0);
      state.trueRoll = dots === 5 ? 10 : (dots === 0 ? 1 : dots);
      const willBluff = Math.random() < 0.42;
      const distToYou = (state.pos[1] - state.pos[2] + TRACK_LEN) % TRACK_LEN;
      state.claimedRoll = willBluff ? (distToYou <= 8 && distToYou >= 2 ? distToYou : Math.min(10, state.trueRoll + 3)) : state.trueRoll;
      state.phase = "challenge";
      state.status = `Rival shook the secret cup and claims a roll of ${state.claimedRoll}. Accept or Call Bluff ("Dudo!")?`;
    }

    function resolveChallenge(callBluff) {
      if (state.phase !== "challenge") return;
      const isBluff = state.claimedRoll !== state.trueRoll;
      if (callBluff) {
        if (isBluff) {
          state.wagers[1] += 2;
          state.wagers[2] = Math.max(0, state.wagers[2] - 2);
          SoundFX.bonus();
          state.status = `CAUGHT! Rival bluffed ${state.claimedRoll} (cup held ${state.trueRoll})! You seize +2 Wagers!`;
        } else {
          state.wagers[1] = Math.max(0, state.wagers[1] - 2);
          state.wagers[2] += 2;
          const note = advancePlayer(2, state.claimedRoll);
          SoundFX.capture();
          state.status = `Cup lifted — Rival was honest (${state.trueRoll})! You pay 2 Wagers. ${note}`;
        }
      } else {
        const note = advancePlayer(2, state.claimedRoll);
        state.status = `You accepted Rival's move of ${state.claimedRoll}. ${note}Your turn — shake the cup!`;
      }
      if (checkWin()) return;
      state.turn = 1;
      state.phase = "roll";
    }

    function render(mount, onUpdate) {
      const cells = Array.from({ length: TRACK_LEN }, (_, i) => {
        const p1 = state.pos[1] === i;
        const p2 = state.pos[2] === i;
        const cls = [
          "pat-cell",
          CORNERS.has(i) ? "pat-bonus" : "",
          CROSSROADS.has(i) ? "pat-center" : ""
        ].join(" ");
        return `
          <div class="${cls}" style="min-height:42px;position:relative;border-radius:7px;" title="Space ${i + 1}">
            <span class="cell-num">${i + 1}</span>
            ${p1 ? `<span class="token token-pat-p1" style="width:24px;height:24px;">●</span>` : ""}
            ${p2 ? `<span class="token token-pat-p2" style="width:24px;height:24px;">◆</span>` : ""}
          </div>`;
      }).join("");

      let controls = "";
      if (state.phase === "roll") {
        controls = `<button id="r52-roll" class="arena-action-btn">Shake Secret Bean Cup</button>`;
      } else if (state.phase === "declare") {
        const opts = [...new Set([state.trueRoll, Math.min(10, state.trueRoll + 2), Math.min(10, state.trueRoll + 4), 10])].sort((a, b) => a - b);
        controls = `
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;">
            ${opts.map(v => `
              <button class="${v === state.trueRoll ? "arena-action-btn" : "arena-sub-btn"}" data-r52-claim="${v}">
                ${v === state.trueRoll ? `Honest: Move ${v}` : `Bluff: Claim ${v}`}
              </button>`).join("")}
          </div>`;
      } else if (state.phase === "challenge") {
        controls = `
          <div style="display:flex;gap:0.65rem;justify-content:center;">
            <button id="r52-accept" class="arena-sub-btn">Accept Claim (${state.claimedRoll})</button>
            <button id="r52-dudo" class="arena-action-btn" style="background:linear-gradient(135deg,#FB7185,#D92B4B);color:#FFF7E6;">Call Bluff! ("Dudo!")</button>
          </div>`;
      }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill ${state.turn === 1 ? "active-turn" : ""}">
            <strong>You (Jade) • Lap ${state.laps[1]}/2</strong>
            <span>Wager Stones: ${state.wagers[1]}</span>
          </div>
          <div class="arena-pill p2-pill ${state.turn === 2 ? "active-turn" : ""}">
            <strong>Rival (Amber AI) • Lap ${state.laps[2]}/2</strong>
            <span>Wager Stones: ${state.wagers[2]}</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div style="display:grid;grid-template-columns:repeat(13,1fr);gap:4px;max-width:660px;margin:0 auto 1rem;">${cells}</div>
        <div class="arena-footer-actions">${controls}</div>
      `;

      const rBtn = mount.querySelector("#r52-roll");
      if (rBtn) rBtn.onclick = () => { rollSecretCup(); onUpdate(); };
      mount.querySelectorAll("[data-r52-claim]").forEach(btn => {
        btn.onclick = () => {
          declareMove(Number(btn.dataset.r52Claim));
          onUpdate();
          if (state.phase === "ai_turn") {
            setTimeout(() => { aiPrepareClaim(); onUpdate(); }, 550);
          }
        };
      });
      const acc = mount.querySelector("#r52-accept");
      if (acc) acc.onclick = () => { resolveChallenge(false); onUpdate(); };
      const dudo = mount.querySelector("#r52-dudo");
      if (dudo) dudo.onclick = () => { resolveChallenge(true); onUpdate(); };
    }

    return { state, render, aiStep() {} };
  }

  // =========================================================================
  // PROTOTYPE 4: GHOST WATCH (INVERTED HIDDEN-INFO SOCIAL DEDUCTION + GHOST BELLS)
  // =========================================================================
  function createGhostWatch() {
    const NAMES = ["You", "Bram (North)", "Sera (East)", "Oren (Southeast)", "Vesper (Southwest)", "Milo (West)"];
    const GOOD_ROLES = ["Watchman", "Bell-Ringer", "Oracle", "Lantern-Keeper", "Tinker"];

    const state = {
      round: 1,
      saboteurIdx: 1 + Math.floor(Math.random() * 5),
      roles: [],
      alive: [true, true, true, true, true, true],
      ghostVoteTarget: null,
      clues: [],
      phase: "investigate", // investigate | ghost_bell | won | lost
      winner: null,
      status: "Look at your two neighbors' medallions (Bram & Milo) — deduce BOTH the hidden Saboteur and your own unseen badge!"
    };

    // Assign roles: 1 Saboteur among 1..5, remaining are Good roles; Player (0) gets a random Good role (hidden from Player!)
    const pool = [...GOOD_ROLES].sort(() => Math.random() - 0.5);
    state.roles = NAMES.map((_, i) => i === state.saboteurIdx ? "Saboteur" : pool.pop());

    function generateRoundClues() {
      const s = state.saboteurIdx;
      const lines = [];
      for (let i = 1; i < 6; i++) {
        if (!state.alive[i]) continue;
        const left = (i + 5) % 6, right = (i + 1) % 6;
        if (i === s) {
          // Saboteur lies plausibly, accusing an innocent
          const innocent = [1, 2, 3, 4, 5].find(x => x !== s && state.alive[x]) || 1;
          lines.push(`<strong>${NAMES[i]}:</strong> "I saw a shadow near ${NAMES[innocent]}'s lane before midnight."`);
        } else {
          // Innocent speaks truthful neighbor evidence!
          if (left === s || right === s) {
            lines.push(`<strong>${NAMES[i]}:</strong> "Careful — one of my immediate neighbors (${NAMES[left]} or ${NAMES[right]}) carries a Saboteur crest!"`);
          } else if (left === 0 || right === 0) {
            lines.push(`<strong>${NAMES[i]}:</strong> "I can vouch for You — your badge reads <em>${state.roles[0]}</em>, and neither of my neighbors is the Saboteur."`);
          } else {
            lines.push(`<strong>${NAMES[i]}:</strong> "Both of my neighbors (${NAMES[left]} and ${NAMES[right]}) wear loyal town medallions."`);
          }
        }
      }
      state.clues = lines;
    }

    generateRoundClues();

    function accuse(idx) {
      if (state.phase !== "investigate") return;
      if (idx === state.saboteurIdx) {
        state.winner = 1;
        state.phase = "won";
        SoundFX.win();
        state.status = `VICTORY! You unmasked ${NAMES[idx]} as the Clocktower Saboteur in Round ${state.round}! (Your unseen badge was ${state.roles[0]}.)`;
        return;
      }
      // Wrong guess: that suspect is eliminated and becomes a Clocktower Ghost who rings a bell narrowing the Saboteur!
      state.alive[idx] = false;
      SoundFX.capture();
      const aliveInnocents = [1, 2, 3, 4, 5].filter(i => state.alive[i] && i !== state.saboteurIdx);
      if (aliveInnocents.length <= 1) {
        state.winner = 2;
        state.phase = "lost";
        state.status = `Midnight struck! The Saboteur was ${NAMES[state.saboteurIdx]}. Try a fresh town!`;
        return;
      }
      state.round++;
      const bellSide = state.saboteurIdx <= 3 ? "Eastern Half (Bram / Sera / Oren)" : "Western Half (Vesper / Milo)";
      generateRoundClues();
      state.clues.unshift(`🔔 <strong>Ghost Bell of ${NAMES[idx]}:</strong> "From the belfry, my brass bell tolls toward the <em>${bellSide}</em>!"`);
      state.status = `${NAMES[idx]} was innocent (${state.roles[idx]}) — their Ghost Bell now tolls from the tower! Round ${state.round}.`;
    }

    function render(mount, onUpdate) {
      const cards = NAMES.map((name, i) => {
        const isNeighbor = i === 1 || i === 5;
        const revealed = state.phase === "won" || state.phase === "lost" || !state.alive[i] || isNeighbor;
        const badgeText = i === 0
          ? (state.phase === "won" || state.phase === "lost" ? state.roles[0] : "Hidden from You (Ask neighbors!)")
          : (revealed ? (state.roles[i] === "Saboteur" ? "☠ Saboteur" : `✦ ${state.roles[i]}`) : "🔒 Unseen Medallion");
        const canAccuse = state.phase === "investigate" && i !== 0 && state.alive[i];

        return `
          <div class="law-card" style="border-color:${!state.alive[i] ? "var(--turquoise)" : (isNeighbor ? "var(--gold-bright)" : "var(--gold-dim)")};padding:0.85rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
              <strong style="color:var(--ivory);font-size:0.95rem;">${name}</strong>
              <span style="font-size:0.74rem;color:${state.alive[i] ? "var(--emerald-bright)" : "var(--turquoise)"};">${state.alive[i] ? "Alive" : "🔔 Ghost"}</span>
            </div>
            <div style="font-size:0.8rem;color:var(--gold-bright);margin:0.35rem 0 0.55rem;">${badgeText}</div>
            ${canAccuse ? `<button class="arena-sub-btn" style="width:100%;padding:0.38rem;" data-gw-accuse="${i}">Accuse Suspect</button>` : ""}
          </div>`;
      }).join("");

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill active-turn">
            <strong>Round ${state.round} • Clocktower Circle</strong>
            <span>Hanabi Rule: You directly see Bram &amp; Milo's badges, not your own!</span>
          </div>
        </div>
        <div class="arena-status">${state.status}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.65rem;margin-bottom:0.95rem;">${cards}</div>
        <div class="law-card" style="background:rgba(5,5,8,0.72);">
          <div style="font-size:0.78rem;color:var(--gold-bright);font-weight:700;margin-bottom:0.45rem;">NIGHTLY TESTIMONIES &amp; GHOST BELLS</div>
          <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.35rem;font-size:0.86rem;">
            ${state.clues.map(c => `<li>${c}</li>`).join("")}
          </ul>
        </div>
      `;

      mount.querySelectorAll("[data-gw-accuse]").forEach(btn => {
        btn.onclick = () => { accuse(Number(btn.dataset.gwAccuse)); onUpdate(); };
      });
    }

    return { state, render, aiStep() {} };
  }

  // =========================================================================
  // PROTOTYPE 5: BREATH OF THE ARENA (KABADDI 1-BUTTON STEALTH RAID CANVAS)
  // =========================================================================
  function createBreathOfTheArena() {
    const state = {
      running: false,
      score: 0,
      best: 0,
      breath: 100,
      holding: false,
      goldenTimer: 0,
      raider: { x: 85, y: 170, carried: 0 },
      orbs: [],
      defenders: [],
      rafId: null,
      status: "HOLD Spacebar (or hold the Breath Button) to hold your breath & raid right! Release to sprint home before your lung-ring empties!"
    };

    function spawnField() {
      state.orbs = [
        { x: 350, y: 80, gold: false, alive: true },
        { x: 470, y: 170, gold: true, alive: true },
        { x: 380, y: 265, gold: false, alive: true },
        { x: 540, y: 95, gold: false, alive: true },
        { x: 530, y: 255, gold: false, alive: true }
      ];
      state.defenders = [
        { x: 410, y: 110, vx: 1.6, vy: 1.4 },
        { x: 495, y: 220, vx: -1.5, vy: -1.7 }
      ];
    }

    spawnField();

    function render(mount) {
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }

      mount.innerHTML = `
        <div class="arena-hud">
          <div class="arena-pill p1-pill active-turn">
            <strong>Arena Score: <span id="ba-score">${state.score}</span></strong>
            <span>Best Raid: <span id="ba-best">${state.best}</span></span>
          </div>
          <div class="arena-dice-box">
            <button id="ba-hold-btn" class="arena-action-btn">HOLD BREATH &amp; RAID (or Spacebar)</button>
          </div>
        </div>
        <div id="ba-status" class="arena-status">${state.status}</div>
        <canvas id="ba-canvas" width="640" height="340" style="width:100%;max-width:640px;display:block;margin:0 auto;border-radius:14px;border:2.5px solid var(--gold);background:#070D21;"></canvas>
      `;

      const cv = mount.querySelector("#ba-canvas");
      const ctx = cv.getContext("2d");
      const holdBtn = mount.querySelector("#ba-hold-btn");
      const scoreEl = mount.querySelector("#ba-score");
      const bestEl = mount.querySelector("#ba-best");
      const statusEl = mount.querySelector("#ba-status");
      const bgPlate = new Image();
      bgPlate.src = "assets/painted_proto_breath_arena.jpg";

      const setHold = (v) => { state.holding = v; };
      holdBtn.onmousedown = () => setHold(true);
      holdBtn.onmouseup = () => setHold(false);
      holdBtn.onmouseleave = () => setHold(false);
      holdBtn.ontouchstart = (e) => { e.preventDefault(); setHold(true); };
      holdBtn.ontouchend = () => setHold(false);

      const onKeyDown = (e) => { if (e.code === "Space" && document.body.contains(cv)) { e.preventDefault(); setHold(true); } };
      const onKeyUp = (e) => { if (e.code === "Space") setHold(false); };
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);

      function step() {
        if (!document.body.contains(cv)) {
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("keyup", onKeyUp);
          return;
        }
        const W = cv.width, H = cv.height, MID = 220;

        // Raider motion: holding drives right & homes toward nearest live orb; releasing sprints back left to safe home!
        if (state.holding && state.breath > 0) {
          state.breath = Math.max(0, state.breath - 0.55);
          const target = state.orbs.find(o => o.alive) || { x: 520, y: 170 };
          const dx = target.x - state.raider.x, dy = target.y - state.raider.y;
          const dist = Math.hypot(dx, dy) || 1;
          state.raider.x = Math.min(W - 22, state.raider.x + (dx / dist) * 3.4);
          state.raider.y = Math.max(22, Math.min(H - 22, state.raider.y + (dy / dist) * 3.1));
        } else {
          // Sprint back to safe zone!
          if (state.raider.x > 85) {
            state.raider.x = Math.max(85, state.raider.x - 4.4);
            state.raider.y += (170 - state.raider.y) * 0.05;
            if (state.raider.x > MID) state.breath = Math.max(0, state.breath - 0.35);
          } else {
            state.breath = Math.min(100, state.breath + 1.8);
            if (state.raider.carried > 0) {
              state.score += state.raider.carried;
              state.best = Math.max(state.best, state.score);
              SoundFX.bonus();
              statusEl.textContent = `SAFE RETURN! Banked +${state.raider.carried} raid points!`;
              state.raider.carried = 0;
              scoreEl.textContent = state.score;
              bestEl.textContent = state.best;
              if (state.orbs.every(o => !o.alive)) spawnField();
            }
          }
        }

        if (state.goldenTimer > 0) state.goldenTimer--;

        // Orb collisions
        state.orbs.forEach(o => {
          if (!o.alive) return;
          if (Math.hypot(o.x - state.raider.x, o.y - state.raider.y) < 22) {
            o.alive = false;
            if (o.gold) {
              state.goldenTimer = 240; // 4 seconds Pac-Man reversal!
              state.raider.carried += 30;
              SoundFX.bonus();
              statusEl.textContent = "☀️ GOLDEN REVERSAL! Tackle defenders for +50 pts or sprint home!";
            } else {
              state.raider.carried += 15;
              SoundFX.clack();
            }
          }
        });

        // Defender patrols & collisions
        state.defenders.forEach(d => {
          d.x += d.vx; d.y += d.vy;
          if (d.x < MID + 24 || d.x > W - 24) d.vx *= -1;
          if (d.y < 24 || d.y > H - 24) d.vy *= -1;
          if (Math.hypot(d.x - state.raider.x, d.y - state.raider.y) < 24) {
            if (state.goldenTimer > 0) {
              state.raider.carried += 50;
              d.x = W - 40; d.y = 40;
              SoundFX.bonus();
            } else {
              // Tackled! Lose carried points & reset
              state.raider.x = 85; state.raider.y = 170; state.raider.carried = 0; state.breath = 100;
              SoundFX.capture();
              statusEl.textContent = "Tackled in enemy territory! Catch your breath and raid again.";
            }
          }
        });

        // Breath ran out in enemy half!
        if (state.breath <= 0 && state.raider.x > MID) {
          state.raider.x = 85; state.raider.y = 170; state.raider.carried = 0; state.breath = 100;
          SoundFX.capture();
          statusEl.textContent = "Out of breath across the line! Release earlier to sprint home safely.";
        }

        // ── DRAW HAND-PAINTED MUSEUM ARENA ──
        ctx.clearRect(0, 0, W, H);
        if (bgPlate.complete && bgPlate.naturalWidth > 0) {
          ctx.drawImage(bgPlate, 0, 0, W, H);
          ctx.fillStyle = "rgba(9, 15, 36, 0.34)"; ctx.fillRect(0, 0, MID, H);
          ctx.fillStyle = state.goldenTimer > 0 ? "rgba(92, 52, 6, 0.42)" : "rgba(26, 10, 46, 0.38)"; ctx.fillRect(MID, 0, W - MID, H);
        } else {
          ctx.fillStyle = "#0B1B3D"; ctx.fillRect(0, 0, MID, H);
          ctx.fillStyle = state.goldenTimer > 0 ? "#2E1A06" : "#1D0E2E"; ctx.fillRect(MID, 0, W - MID, H);
        }
        ctx.strokeStyle = "#FFD470"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(MID, 0); ctx.lineTo(MID, H); ctx.stroke();

        ctx.save();
        ctx.shadowColor = "rgba(5,5,8,0.95)"; ctx.shadowBlur = 6;
        ctx.fillStyle = "#FFF7E6"; ctx.font = "bold 12px Segoe UI";
        ctx.fillText("SAFE HOME ZONE", 18, 22);
        ctx.fillText(state.goldenTimer > 0 ? "GOLDEN REVERSAL — TACKLE DEFENDERS!" : "ENEMY RAID TERRITORY", MID + 16, 22);
        ctx.restore();

        // Draw Orbs
        state.orbs.forEach(o => {
          if (!o.alive) return;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.gold ? 12 : 9, 0, Math.PI * 2);
          ctx.fillStyle = o.gold ? "#FFD470" : "#06B6D4";
          ctx.fill();
        });

        // Draw Defenders
        state.defenders.forEach(d => {
          ctx.beginPath();
          ctx.arc(d.x, d.y, 14, 0, Math.PI * 2);
          ctx.fillStyle = state.goldenTimer > 0 ? "#2563EB" : "#D92B4B";
          ctx.fill();
          ctx.strokeStyle = "#FFF7E6"; ctx.lineWidth = 2; ctx.stroke();
        });

        // Draw Raider + Glowing Lung-Ring!
        ctx.beginPath();
        ctx.arc(state.raider.x, state.raider.y, 24, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (state.breath / 100)));
        ctx.strokeStyle = state.breath < 30 ? "#D92B4B" : "#10B981";
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(state.raider.x, state.raider.y, 13, 0, Math.PI * 2);
        ctx.fillStyle = state.goldenTimer > 0 ? "#FFD470" : "#10B981";
        ctx.fill();
        ctx.strokeStyle = "#FFF7E6"; ctx.lineWidth = 2; ctx.stroke();

        if (state.raider.carried > 0) {
          ctx.fillStyle = "#FFD470"; ctx.font = "bold 13px Segoe UI";
          ctx.fillText(`+${state.raider.carried}`, state.raider.x - 12, state.raider.y - 28);
        }

        state.rafId = requestAnimationFrame(step);
      }

      state.rafId = requestAnimationFrame(step);
    }

    return { state, render, aiStep() {} };
  }

  // Register all 3 new Wave-2 Prototypes onto NorthStarPrototypes (5/5 Live!)
  Object.assign(NS.META, {
    river_52: {
      id: "river_52",
      title: "River of Fifty-Two",
      subtitle: "NorthStar Prototype #3 • Calendar-Track Bluffing & Hostage Race",
      dna: "Patolli Calendar Track + Liar's Dice Secret Bean Cup + Puluc Hostage Stack",
      rules: [
        "Shake 5 beans secretly under your leather cup — then either Move Honestly OR Bluff a higher number!",
        "Your rival can Accept OR shout 'Dudo!' (Call Bluff) to lift the cup. Caught bluffers forfeit 2 Wager Stones; false accusers pay 2 Wager Stones!",
        "Land directly on your rival to capture them as a hostage (+2 Wagers); corners award +1 Wager.",
        "Win by completing 2 Calendar Laps (52 spaces) OR bankrupting your rival's 8 Wager Stones!"
      ]
    },
    ghost_watch: {
      id: "ghost_watch",
      title: "Ghost Watch",
      subtitle: "NorthStar Prototype #4 • Inverted Hidden-Info Deduction & Ghost Bells",
      dna: "Hanabi Inverted Hidden Hands + Mafia + Blood on the Clocktower Ghost Bells",
      rules: [
        "HANABI TWIST: You directly see the secret medallions of your two immediate neighbors (Bram & Milo), but NOT your own badge!",
        "Read the nightly testimonies — innocent townsfolk tell the truth about their neighbors while the hidden Saboteur lies.",
        "Accuse the true Saboteur to win! Wrong accusations turn that townsperson into a Clocktower Ghost whose brass bell narrows down the Saboteur's side of town."
      ]
    },
    breath_arena: {
      id: "breath_arena",
      title: "Breath of the Arena",
      subtitle: "NorthStar Prototype #5 • Kabaddi 1-Button Stealth Raid + Golden Reversal",
      dna: "Kabaddi Biological Lung-Timer + Pac-Man Power Reversal + 1-Button Arcade Flow",
      rules: [
        "HOLD Spacebar (or the Hold Breath button) to cross the midline on a single breath and collect glowing Azure Orbs (+15 pts).",
        "RELEASE to sprint back across the golden midline and bank your points before your glowing green Lung-Ring empties!",
        "Tagging the Golden Orb flips the entire arena for 4 seconds — letting you tackle blue defenders for +50 pts!"
      ]
    }
  });

  const origCreate = NS.create;
  NS.create = function (id) {
    if (id === "river_52") return createRiverOfFiftyTwo();
    if (id === "ghost_watch") return createGhostWatch();
    if (id === "breath_arena") return createBreathOfTheArena();
    return origCreate(id);
  };
})(window);
