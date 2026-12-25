/**
 * NorthStar 6-Wing STEM — 60-Second STEM Speedrun Arena
 * Backed by NspStemBattle (72 verified AP & College questions).
 * Pure textContent DOM rendering (zero XSS), deterministic seeds, localStorage Hall of Fame.
 */
(function () {
  "use strict";

  const Battle = window.NspStemBattle;
  if (!Battle || !Battle.QUESTION_BANK || !Battle.generateMixedRound) return;

  const WING_ORDER = ["math", "science", "cs", "bio", "econ", "stats"];
  const WING_LABELS = {
    all: "All 6 STEM Wings",
    math: "Wing I · Math",
    science: "Wing II · Phys & Chem",
    cs: "Wing III · CS & AI",
    bio: "Wing IV · Bio & Neuro",
    econ: "Wing V · Econ & Fin",
    stats: "Wing VI · Data & Stats",
  };
  const LETTERS = ["A", "B", "C", "D"];
  const HOF_KEY = "nsp_stem_speedrun_hof_v1";

  const state = {
    wing: "all",
    duration: 60,
    seed: "202612",
    phase: "ready", // ready | playing | finished
    timeLeft: 60.0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    answeredCount: 0,
    lap: 0,
    deck: [],
    deckIdx: 0,
    locked: false,
    missed: [],
    lastFlash: null,
  };

  let rafId = null;
  let lastTick = 0;
  let advanceTimer = null;

  // DOM
  const hudTimer = document.getElementById("hudTimer");
  const hudScore = document.getElementById("hudScore");
  const hudCombo = document.getElementById("hudCombo");
  const hudAcc = document.getElementById("hudAcc");
  const hudBest = document.getElementById("hudBest");
  const chronoFill = document.getElementById("chronoFill");
  const chronoTrack = document.querySelector(".chrono-track");

  const wingBtns = Array.from(document.querySelectorAll("[data-wing]"));
  const durBtns = Array.from(document.querySelectorAll("[data-dur]"));
  const seedInput = document.getElementById("speedSeedInput");
  const rollSeedBtn = document.getElementById("rollSeedBtn");
  const copyChallengeBtn = document.getElementById("copyChallengeBtn");
  const hofList = document.getElementById("hofList");
  const spdStatus = document.getElementById("spdStatus");
  const arena = document.getElementById("spdArena");

  function setStatus(msg) {
    if (spdStatus) spdStatus.textContent = msg;
  }

  function sanitizeSeed(val) {
    const clean = String(val || "").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20);
    return clean || "202612";
  }

  function comboMultiplier(streak) {
    if (streak >= 8) return 5;
    if (streak >= 5) return 3;
    if (streak >= 2) return 2;
    return 1;
  }

  function rankForScore(score, acc) {
    if (score >= 2200 && acc >= 85) return "PRISM Grandmaster";
    if (score >= 1300) return "Quantum Sprinter";
    if (score >= 600) return "Observatory Ace";
    return "Lab Challenger";
  }

  function loadHof() {
    try {
      const raw = localStorage.getItem(HOF_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveHofEntry(entry) {
    const list = loadHof();
    list.push(entry);
    list.sort((a, b) => (b.score || 0) - (a.score || 0));
    const trimmed = list.slice(0, 5);
    try {
      localStorage.setItem(HOF_KEY, JSON.stringify(trimmed));
    } catch (_) {}
    renderHof();
  }

  function renderHof() {
    const list = loadHof();
    hofList.textContent = "";
    const topScore = list.length ? list[0].score : 0;
    hudBest.textContent = String(topScore);
    if (!list.length) {
      const li = document.createElement("li");
      li.className = "hof-item";
      const sp = document.createElement("span");
      sp.textContent = "Complete a run to log your first local record!";
      li.appendChild(sp);
      hofList.appendChild(li);
      return;
    }
    list.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "hof-item";
      const left = document.createElement("strong");
      left.textContent = `#${i + 1} · ${item.score} pts`;
      const right = document.createElement("span");
      right.textContent = `${item.wing.toUpperCase()} · ${item.acc}% · ${item.dur}s`;
      li.appendChild(left);
      li.appendChild(right);
      hofList.appendChild(li);
    });
  }

  function buildShareUrl() {
    const u = new URL(window.location.href);
    u.searchParams.set("wings", state.wing);
    u.searchParams.set("seed", state.seed);
    u.searchParams.set("dur", String(state.duration));
    return u.toString();
  }

  function syncUrl() {
    try {
      window.history.replaceState({}, "", buildShareUrl());
    } catch (_) {}
  }

  function buildDeckForLap(lapNum) {
    const domains = state.wing === "all" ? WING_ORDER : [state.wing];
    const lapSeed = lapNum === 0 ? state.seed : `${state.seed}_L${lapNum}`;
    const round = Battle.generateMixedRound(domains, lapSeed, 72);
    return round.questions;
  }

  function stopTimers() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (advanceTimer !== null) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }
  }

  function updateHud() {
    hudTimer.textContent = `${Math.max(0, state.timeLeft).toFixed(1)}s`;
    hudScore.textContent = String(state.score);
    hudCombo.textContent = `${state.streak} · ${comboMultiplier(state.streak)}×`;
    if (state.answeredCount > 0) {
      hudAcc.textContent = `${Math.round((state.correctCount / state.answeredCount) * 100)}%`;
    } else {
      hudAcc.textContent = "—";
    }
    const pct = Math.max(0, Math.min(100, (state.timeLeft / state.duration) * 100));
    chronoFill.style.width = `${pct.toFixed(1)}%`;
    chronoFill.classList.toggle("is-warn", pct <= 40 && pct > 18);
    chronoFill.classList.toggle("is-danger", pct <= 18);
    if (chronoTrack) chronoTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  function finishRun() {
    stopTimers();
    state.phase = "finished";
    state.timeLeft = 0;
    state.locked = false;
    updateHud();
    const acc = state.answeredCount > 0 ? Math.round((state.correctCount / state.answeredCount) * 100) : 0;
    if (state.answeredCount > 0) {
      saveHofEntry({
        score: state.score,
        acc,
        wing: state.wing,
        dur: state.duration,
        seed: state.seed,
      });
    }
    renderArena();
  }

  function tick(now) {
    if (state.phase !== "playing") return;
    const dt = Math.min(0.25, Math.max(0, (now - lastTick) / 1000));
    lastTick = now;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      finishRun();
      return;
    }
    updateHud();
    rafId = requestAnimationFrame(tick);
  }

  function startRun() {
    stopTimers();
    state.phase = "playing";
    state.timeLeft = state.duration;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.correctCount = 0;
    state.answeredCount = 0;
    state.lap = 0;
    state.deck = buildDeckForLap(0);
    state.deckIdx = 0;
    state.locked = false;
    state.missed = [];
    state.lastFlash = null;
    syncUrl();
    updateHud();
    renderArena();
    lastTick = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function nextQuestion() {
    if (state.phase !== "playing") return;
    state.deckIdx++;
    if (state.deckIdx >= state.deck.length) {
      state.lap++;
      state.deck = buildDeckForLap(state.lap);
      state.deckIdx = 0;
    }
    state.locked = false;
    state.lastFlash = null;
    renderArena();
  }

  function submitChoice(choiceIdx) {
    if (state.phase !== "playing" || state.locked) return;
    const curQ = state.deck[state.deckIdx];
    if (!curQ) return;
    state.locked = true;
    state.answeredCount++;

    const isCorrect = choiceIdx === curQ.answer;
    if (isCorrect) {
      state.correctCount++;
      state.streak++;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      const mult = comboMultiplier(state.streak);
      const pts = 100 * mult;
      state.score += pts;
      let bonusTxt = "";
      if (state.streak > 0 && state.streak % 3 === 0) {
        state.timeLeft = Math.min(state.duration + 15, state.timeLeft + 2.0);
        bonusTxt = " · +2.0s STREAK BONUS!";
      }
      state.lastFlash = {
        ok: true,
        picked: choiceIdx,
        msg: `CORRECT! +${pts} PTS (${mult}× COMBO)${bonusTxt}`,
      };
    } else {
      state.streak = 0;
      state.missed.push({
        q: curQ,
        picked: choiceIdx,
      });
      state.lastFlash = {
        ok: false,
        picked: choiceIdx,
        msg: `STREAK RESET — Answer: ${LETTERS[curQ.answer]}. ${curQ.choices[curQ.answer]}`,
      };
    }
    updateHud();
    renderArena();
    advanceTimer = setTimeout(() => {
      advanceTimer = null;
      nextQuestion();
    }, 520);
  }

  function renderReady() {
    arena.textContent = "";
    const top = document.createElement("div");

    const eye = document.createElement("p");
    eye.className = "arena-eyebrow";
    eye.textContent = `ARCADE CHRONOMETER READY · ${WING_LABELS[state.wing]} · SEED ${state.seed}`;

    const h1 = document.createElement("h1");
    h1.className = "arena-hero-title";
    h1.append("Race the ");
    const sp = document.createElement("span");
    sp.textContent = `${state.duration}-Second STEM Clock`;
    h1.append(sp);

    const lead = document.createElement("p");
    lead.className = "arena-lead";
    lead.textContent =
      "Chain verified AP & College questions across Math, Physics & Chemistry, CS & AI, Biology & Neuroscience, Economics & Finance, and Data Science & Statistics. Build streaks for 5× combo multipliers and +2.0s time bonuses — and review every missed rationale at the finish line.";

    const rules = document.createElement("div");
    rules.className = "rules-strip";
    [
      ["Combo Ladder", "2+ streak = 2× · 5+ = 3× · 8+ = 5× points per hit!"],
      ["+2.0s Time Surge", "Every 3rd consecutive hit adds +2.0 seconds to your clock."],
      ["Keyboard Turbo", "Tap 1–4 or A–D for lightning answers · Share one Seed URL!"],
    ].forEach(([t, d]) => {
      const box = document.createElement("div");
      box.className = "rule-chip";
      const st = document.createElement("strong");
      st.textContent = t;
      const tx = document.createElement("span");
      tx.textContent = d;
      box.append(st, tx);
      rules.appendChild(box);
    });

    top.append(eye, h1, lead, rules);

    const foot = document.createElement("div");
    foot.className = "spd-actions-row";
    const startBtn = document.createElement("button");
    startBtn.type = "button";
    startBtn.id = "startRunBtn";
    startBtn.className = "spd-btn spd-btn-gold start-cta";
    startBtn.textContent = `LAUNCH ${state.duration}s SPEEDRUN →`;
    startBtn.addEventListener("click", startRun);
    foot.appendChild(startBtn);

    arena.append(top, foot);
  }

  function renderPlaying() {
    const curQ = state.deck[state.deckIdx];
    if (!curQ) return;
    arena.textContent = "";

    const top = document.createElement("div");
    const metaBar = document.createElement("div");
    metaBar.className = "q-meta-bar";

    const badges = document.createElement("div");
    badges.className = "q-badges";

    const b1 = document.createElement("span");
    b1.className = "q-badge";
    b1.textContent = WING_LABELS[curQ.domain] || curQ.domain;

    const b2 = document.createElement("span");
    b2.className = "q-badge is-gold";
    b2.textContent = curQ.topic;

    const b3 = document.createElement("span");
    b3.className = "q-badge is-streak";
    b3.textContent = `Q#${state.answeredCount + (state.locked ? 0 : 1)} · ${comboMultiplier(state.streak)}× COMBO`;

    badges.append(b1, b2, b3);

    const endEarlyBtn = document.createElement("button");
    endEarlyBtn.type = "button";
    endEarlyBtn.id = "endRunEarlyBtn";
    endEarlyBtn.className = "spd-btn";
    endEarlyBtn.textContent = "Finish & Review";
    endEarlyBtn.addEventListener("click", finishRun);

    metaBar.append(badges, endEarlyBtn);

    const promptP = document.createElement("p");
    promptP.className = "q-prompt-live";
    promptP.id = "livePromptText";
    promptP.textContent = curQ.prompt;

    const grid = document.createElement("div");
    grid.className = "choices-grid";
    curQ.choices.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.setAttribute("data-choice-idx", String(idx));
      if (state.locked) {
        btn.disabled = true;
        if (idx === curQ.answer) btn.classList.add("is-correct");
        else if (state.lastFlash && idx === state.lastFlash.picked) btn.classList.add("is-wrong");
      }

      const key = document.createElement("span");
      key.className = "choice-key";
      key.textContent = LETTERS[idx];

      const txt = document.createElement("span");
      txt.textContent = ch;

      btn.append(key, txt);
      btn.addEventListener("click", () => submitChoice(idx));
      grid.appendChild(btn);
    });

    top.append(metaBar, promptP, grid);

    const flash = document.createElement("div");
    flash.className = "flash-banner";
    if (state.lastFlash) {
      flash.classList.add(state.lastFlash.ok ? "is-good" : "is-bad");
      flash.textContent = state.lastFlash.msg;
    } else {
      flash.textContent = `Seed ${state.seed} · Press 1–4 or A–D for instant selection!`;
    }

    arena.append(top, flash);
  }

  function renderFinished() {
    arena.textContent = "";
    const acc = state.answeredCount > 0 ? Math.round((state.correctCount / state.answeredCount) * 100) : 0;
    const rank = rankForScore(state.score, acc);

    const wrap = document.createElement("div");
    const eye = document.createElement("p");
    eye.className = "arena-eyebrow";
    eye.textContent = `SPEEDRUN COMPLETE · SEED ${state.seed} · ${WING_LABELS[state.wing]}`;

    const h2 = document.createElement("h2");
    h2.className = "arena-hero-title";
    h2.append("Final Rank: ");
    const sp = document.createElement("span");
    sp.textContent = rank;
    h2.append(sp);

    const stats = document.createElement("div");
    stats.className = "debrief-grid";
    [
      [String(state.score), "Total Score"],
      [`${state.correctCount} / ${state.answeredCount}`, `Accuracy (${acc}%)`],
      [`${state.maxStreak}×`, "Peak Hot Streak"],
      [`${state.duration}s`, "Run Mode"],
    ].forEach(([val, lbl]) => {
      const box = document.createElement("div");
      box.className = "debrief-stat";
      const st = document.createElement("strong");
      st.textContent = val;
      const sn = document.createElement("span");
      sn.textContent = lbl;
      box.append(st, sn);
      stats.appendChild(box);
    });

    const acts = document.createElement("div");
    acts.className = "spd-actions-row";

    const replayBtn = document.createElement("button");
    replayBtn.type = "button";
    replayBtn.id = "replayRunBtn";
    replayBtn.className = "spd-btn spd-btn-gold";
    replayBtn.textContent = `Replay Seed ${state.seed} →`;
    replayBtn.addEventListener("click", startRun);

    const freshBtn = document.createElement("button");
    freshBtn.type = "button";
    freshBtn.className = "spd-btn spd-btn-emerald";
    freshBtn.textContent = "Roll Fresh Seed & Go →";
    freshBtn.addEventListener("click", () => {
      state.seed = String(Math.floor(100000 + Math.random() * 900000));
      seedInput.value = state.seed;
      startRun();
    });

    const shareScoreBtn = document.createElement("button");
    shareScoreBtn.type = "button";
    shareScoreBtn.className = "spd-btn";
    shareScoreBtn.textContent = "Copy Challenge Scorecard";
    shareScoreBtn.addEventListener("click", () => {
      const card = `NorthStar ${state.duration}s STEM Speedrun | Score: ${state.score} (${rank}) | Accuracy: ${acc}% | Peak Streak: ${state.maxStreak}x | Beat my Seed ${state.seed}: ${buildShareUrl()}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(card).catch(() => {});
      }
      setStatus("Copied challenge scorecard to clipboard!");
    });

    acts.append(replayBtn, freshBtn, shareScoreBtn);
    wrap.append(eye, h2, stats, acts);

    // Missed Question Study Review Ledger
    const missedBox = document.createElement("div");
    missedBox.className = "missed-box";
    const mh = document.createElement("h3");
    if (state.missed.length) {
      mh.textContent = `Missed-Question Mastery Review (${state.missed.length})`;
      const ol = document.createElement("ol");
      ol.className = "missed-list";
      state.missed.forEach((m) => {
        const li = document.createElement("li");
        const topLine = document.createElement("div");
        const strongTopic = document.createElement("strong");
        strongTopic.textContent = `[${WING_LABELS[m.q.domain] || m.q.domain} · ${m.q.topic}] `;
        topLine.append(strongTopic, m.q.prompt);

        const ansLine = document.createElement("div");
        const ansSpan = document.createElement("span");
        ansSpan.className = "missed-ans";
        ansSpan.textContent = `Correct: ${LETTERS[m.q.answer]}. ${m.q.choices[m.q.answer]}`;
        ansLine.append(ansSpan, ` — ${m.q.rationale}`);

        li.append(topLine, ansLine);
        ol.appendChild(li);
      });
      missedBox.append(mh, ol);
    } else {
      mh.textContent = state.answeredCount > 0 ? "FLAWLESS ACCURACY — ZERO MISSED QUESTIONS!" : "Ready for Your Next Speedrun!";
      const p = document.createElement("p");
      p.style.margin = "0";
      p.style.fontSize = "0.88rem";
      p.textContent =
        state.answeredCount > 0
          ? "Every single question you answered was dead-on accurate. Roll a fresh seed or try a 30s Blitz!"
          : "Hit Replay above and tap 1–4 or A–D to fire through verified AP & College STEM challenges.";
      missedBox.append(mh, p);
    }

    wrap.appendChild(missedBox);
    arena.appendChild(wrap);
  }

  function renderArena() {
    if (state.phase === "ready") renderReady();
    else if (state.phase === "playing") renderPlaying();
    else renderFinished();
  }

  // Controls Wiring
  wingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTimers();
      state.wing = btn.getAttribute("data-wing") || "all";
      state.phase = "ready";
      state.timeLeft = state.duration;
      wingBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      syncUrl();
      updateHud();
      renderArena();
      setStatus(`Pool set to ${WING_LABELS[state.wing]}.`);
    });
  });

  durBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTimers();
      state.duration = parseInt(btn.getAttribute("data-dur"), 10) || 60;
      state.phase = "ready";
      state.timeLeft = state.duration;
      durBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      syncUrl();
      updateHud();
      renderArena();
      setStatus(`Chronometer set to ${state.duration} seconds.`);
    });
  });

  seedInput.addEventListener("change", () => {
    stopTimers();
    state.seed = sanitizeSeed(seedInput.value);
    seedInput.value = state.seed;
    state.phase = "ready";
    state.timeLeft = state.duration;
    syncUrl();
    updateHud();
    renderArena();
    setStatus(`Loaded deterministic challenge Seed ${state.seed}.`);
  });

  rollSeedBtn.addEventListener("click", () => {
    stopTimers();
    state.seed = String(Math.floor(100000 + Math.random() * 900000));
    seedInput.value = state.seed;
    state.phase = "ready";
    state.timeLeft = state.duration;
    syncUrl();
    updateHud();
    renderArena();
    setStatus(`Rolled fresh challenge Seed ${state.seed}.`);
  });

  copyChallengeBtn.addEventListener("click", () => {
    const url = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setStatus("Copied challenge Seed URL — race your friends on the exact same deck!");
  });

  // Keyboard shortcuts (1-4, A-D during play; Enter/Space on ready)
  document.addEventListener("keydown", (ev) => {
    if (document.activeElement === seedInput) return;
    const k = ev.key.toLowerCase();
    if (state.phase === "playing") {
      if (k === "1" || k === "a") submitChoice(0);
      else if (k === "2" || k === "b") submitChoice(1);
      else if (k === "3" || k === "c") submitChoice(2);
      else if (k === "4" || k === "d") submitChoice(3);
    } else if (state.phase === "ready" && (k === "enter" || k === " ")) {
      const ae = document.activeElement;
      if (ae && /^(BUTTON|INPUT|TEXTAREA|SELECT|A)$/.test(ae.tagName)) return;
      ev.preventDefault();
      startRun();
    }
  });

  // Hydrate URL query (?wings=...&seed=...&dur=...)
  const params = new URLSearchParams(window.location.search);
  const wParam = (params.get("wings") || params.get("wing") || "").trim().toLowerCase();
  if (wParam && (wParam === "all" || WING_ORDER.includes(wParam))) {
    state.wing = wParam;
    wingBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-wing") === state.wing));
  }
  const dParam = parseInt(params.get("dur") || "", 10);
  if ([30, 60, 90].includes(dParam)) {
    state.duration = dParam;
    state.timeLeft = dParam;
    durBtns.forEach((b) => b.classList.toggle("is-active", parseInt(b.getAttribute("data-dur"), 10) === dParam));
  }
  const sParam = params.get("seed");
  if (sParam && sParam.trim()) {
    state.seed = sanitizeSeed(sParam);
    seedInput.value = state.seed;
  }

  window.NspSpeedrun = {
    getState: () => ({ ...state }),
    startRun,
    submitChoice,
    finishRun,
  };

  renderHof();
  updateHud();
  renderArena();
})();
