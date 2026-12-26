/**
 * NorthStar 6-Wing STEM Teacher Worksheet & Answer Key Generator
 * Backed by NspStemBattle (72 verified AP & College questions across 6 STEM Wings)
 */
(function () {
  "use strict";

  const Battle = window.NspStemBattle;
  if (!Battle || !Battle.QUESTION_BANK || !Battle.generateMixedRound) {
    return;
  }

  const WING_ORDER = ["math", "science", "cs", "bio", "econ", "stats"];
  const WING_LABELS = {
    math: "Wing I · Math",
    science: "Wing II · Physics & Chem",
    cs: "Wing III · CS & AI",
    bio: "Wing IV · Bio & Neuro",
    econ: "Wing V · Econ & Finance",
    stats: "Wing VI · Data & Stats",
  };
  const DEFAULT_TITLES = {
    all: "AP & College STEM Mixed Assessment",
    math: "AP Calculus, Linear Algebra & Probability Quiz",
    science: "AP Physics & Chemistry Observatory Quiz",
    cs: "AP Computer Science, Algorithms & AI Quiz",
    bio: "AP Biology, Genetics & Neuroscience Quiz",
    econ: "AP Economics, Game Theory & Finance Quiz",
    stats: "AP Statistics, Data Science & Causal Inference Quiz",
  };
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    wings: WING_ORDER.slice(),
    count: 12,
    seed: "202612",
    mode: "both",
    title: DEFAULT_TITLES.all,
    customTitleTouched: false,
  };

  let currentRound = null;

  // DOM References
  const presetBtns = Array.from(document.querySelectorAll("[data-preset]"));
  const wingInputs = Array.from(document.querySelectorAll('input[name="wing"]'));
  const countBtns = Array.from(document.querySelectorAll("[data-count]"));
  const modeBtns = Array.from(document.querySelectorAll("[data-mode]"));
  const seedInput = document.getElementById("seedInput");
  const rollSeedBtn = document.getElementById("rollSeedBtn");
  const titleInput = document.getElementById("titleInput");
  const poolBadge = document.getElementById("poolBadge");
  const pressStatus = document.getElementById("pressStatus");
  const ribbonSummary = document.getElementById("ribbonSummary");

  const studentSheet = document.getElementById("studentSheet");
  const teacherKeySheet = document.getElementById("teacherKeySheet");
  const sheetTitleEl = document.getElementById("sheetTitleEl");
  const sheetSubtitleEl = document.getElementById("sheetSubtitleEl");
  const sheetSeedBadge = document.getElementById("sheetSeedBadge");
  const scoreMaxEl = document.getElementById("scoreMaxEl");
  const questionList = document.getElementById("questionList");
  const sheetFooterMeta = document.getElementById("sheetFooterMeta");

  const keyTitleEl = document.getElementById("keyTitleEl");
  const keySubtitleEl = document.getElementById("keySubtitleEl");
  const keySeedBadge = document.getElementById("keySeedBadge");
  const answerKeyList = document.getElementById("answerKeyList");
  const keyFooterMeta = document.getElementById("keyFooterMeta");

  const printBothBtn = document.getElementById("printBothBtn");
  const printStudentBtn = document.getElementById("printStudentBtn");
  const printKeyBtn = document.getElementById("printKeyBtn");
  const copyUrlBtn = document.getElementById("copyUrlBtn");
  const downloadMdBtn = document.getElementById("downloadMdBtn");

  function setStatus(msg) {
    if (pressStatus) pressStatus.textContent = msg;
  }

  function sanitizeSeed(val) {
    const clean = String(val || "").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24);
    return clean || "202612";
  }

  function sanitizeTitle(val) {
    const clean = String(val || "").trim().slice(0, 90);
    return clean || DEFAULT_TITLES.all;
  }

  function activeWingSummary(wings) {
    if (wings.length === WING_ORDER.length) return "All 6 STEM Wings";
    return wings.map((w) => WING_LABELS[w] || w).join(" · ");
  }

  function buildShareUrl() {
    const u = new URL(window.location.href);
    u.searchParams.set("wings", state.wings.length === WING_ORDER.length ? "all" : state.wings.join(","));
    u.searchParams.set("count", String(state.count));
    u.searchParams.set("seed", state.seed);
    u.searchParams.set("mode", state.mode);
    if (state.customTitleTouched && state.title !== DEFAULT_TITLES.all) {
      u.searchParams.set("title", state.title);
    } else {
      u.searchParams.delete("title");
    }
    return u.toString();
  }

  function syncUrlBar() {
    try {
      window.history.replaceState({}, "", buildShareUrl());
    } catch (_) {
      // Ignore history restriction on non-origin contexts
    }
  }

  function hydrateFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const wParam = (params.get("wings") || params.get("wing") || "").trim().toLowerCase();
    if (wParam && wParam !== "all") {
      const parsed = wParam
        .split(",")
        .map((s) => s.trim())
        .filter((d) => WING_ORDER.includes(d));
      const unique = WING_ORDER.filter((d) => parsed.includes(d));
      if (unique.length) {
        state.wings = unique;
      }
    }

    const cParam = parseInt(params.get("count") || "", 10);
    if (Number.isFinite(cParam) && cParam >= 1) {
      state.count = Math.min(72, Math.max(1, cParam));
    }

    const sParam = params.get("seed");
    if (sParam && sParam.trim()) {
      state.seed = sanitizeSeed(sParam);
    }

    const mParam = (params.get("mode") || "").trim().toLowerCase();
    if (mParam === "student" || mParam === "key" || mParam === "both") {
      state.mode = mParam;
    }

    const tParam = params.get("title");
    if (tParam && tParam.trim()) {
      state.title = sanitizeTitle(tParam);
      state.customTitleTouched = true;
    } else if (state.wings.length === 1 && DEFAULT_TITLES[state.wings[0]]) {
      state.title = DEFAULT_TITLES[state.wings[0]];
    }
  }

  function buildMarkdown(round, modeOverride) {
    const activeMode = modeOverride || state.mode || "both";
    const includeStudent = activeMode === "student" || activeMode === "both";
    const includeKey = activeMode === "key" || activeMode === "both";
    const modeLabel =
      activeMode === "student"
        ? "Student Worksheet Only (No Answer Key)"
        : activeMode === "key"
          ? "Teacher Answer Key & Worked Rationales Only"
          : "Combined Student Worksheet + Teacher Answer Key";
    const lines = [];
    lines.push(`# ${state.title}`);
    lines.push("");
    lines.push(`- **Export Mode:** ${modeLabel}`);
    lines.push(`- **Coverage:** ${activeWingSummary(round.domains)}`);
    lines.push(`- **Questions:** ${round.questions.length}`);
    lines.push(`- **Deterministic Seed:** \`${round.seed}\``);
    lines.push(`- **Interactive Labs & Verification:** https://northstarprime.net/stem-trilogy/`);
    lines.push("");
    if (includeStudent) {
      lines.push("**Name:** __________________________  **Date:** ______________  **Period:** ______  **Score:** ____ / " + round.questions.length);
      lines.push("");
      lines.push("---");
      lines.push("");
      lines.push("## Student Quiz");
      lines.push("");
      round.questions.forEach((q, idx) => {
        lines.push(`### ${idx + 1}. [${WING_LABELS[q.domain] || q.domain} · ${q.topic}]`);
        lines.push("");
        lines.push(q.prompt);
        lines.push("");
        q.choices.forEach((ch, cIdx) => {
          lines.push(`- **${LETTERS[cIdx]}.** ${ch}`);
        });
        lines.push("");
      });
    }
    if (includeKey) {
      lines.push("---");
      lines.push("");
      lines.push("## Teacher Answer Key & Worked Rationales");
      lines.push("");
      round.questions.forEach((q, idx) => {
        lines.push(`${idx + 1}. **${LETTERS[q.answer]}. ${q.choices[q.answer]}** *(${WING_LABELS[q.domain] || q.domain} — ${q.topic})*`);
        lines.push(`   - Rationale: ${q.rationale}`);
      });
      lines.push("");
    }
    return lines.join("\n");
  }

  function syncControlsUi(poolSize, effectiveCount) {
    wingInputs.forEach((cb) => {
      cb.checked = state.wings.includes(cb.value);
    });

    presetBtns.forEach((btn) => {
      const p = btn.getAttribute("data-preset");
      const active =
        (p === "all" && state.wings.length === WING_ORDER.length) ||
        (state.wings.length === 1 && state.wings[0] === p);
      btn.classList.toggle("is-active", active);
    });

    countBtns.forEach((btn) => {
      const c = parseInt(btn.getAttribute("data-count"), 10);
      const isAll = c === 72;
      const active = isAll ? state.count >= poolSize && ![6, 8, 12, 18].includes(state.count) : state.count === c;
      btn.classList.toggle("is-active", active);
    });

    modeBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-mode") === state.mode);
    });

    if (seedInput.value !== state.seed) seedInput.value = state.seed;
    if (titleInput.value !== state.title) titleInput.value = state.title;
    poolBadge.textContent = `${effectiveCount} / ${poolSize} Qs`;
  }

  function applyModeVisibility(mode) {
    document.body.setAttribute("data-print-mode", mode);
    studentSheet.classList.toggle("is-hidden-screen", mode === "key");
    teacherKeySheet.classList.toggle("is-hidden-screen", mode === "student");
  }

  function renderWorksheet() {
    const poolSize = state.wings.reduce((sum, w) => sum + (Battle.QUESTION_BANK[w]?.questions.length || 0), 0);
    const round = Battle.generateMixedRound(state.wings, state.seed, state.count);
    currentRound = round;
    const shownCount = round.questions.length;

    syncControlsUi(poolSize, shownCount);
    applyModeVisibility(state.mode);
    syncUrlBar();

    const summaryStr = `${shownCount} Questions · ${activeWingSummary(round.domains)} · Seed ${round.seed}`;
    ribbonSummary.textContent = summaryStr;

    // Populate Student Quiz Sheet strictly with safe textContent (zero XSS)
    sheetSeedBadge.textContent = `SEED: ${round.seed}`;
    sheetTitleEl.textContent = state.title;
    sheetSubtitleEl.textContent = `Coverage: ${activeWingSummary(round.domains)} · ${shownCount} Multiple-Choice Questions`;
    scoreMaxEl.textContent = String(shownCount);
    sheetFooterMeta.textContent = `Seed ${round.seed} · ${shownCount} Verified Questions`;

    questionList.textContent = "";
    round.questions.forEach((q, idx) => {
      const li = document.createElement("li");
      li.className = "q-item";
      li.setAttribute("data-qid", q.id);

      const head = document.createElement("div");
      head.className = "q-head";

      const num = document.createElement("span");
      num.className = "q-num";
      num.textContent = `Q${idx + 1}`;

      const wingTag = document.createElement("span");
      wingTag.className = "q-wing-tag";
      wingTag.textContent = WING_LABELS[q.domain] || q.domain.toUpperCase();

      const topic = document.createElement("span");
      topic.className = "q-topic";
      topic.textContent = q.topic;

      head.appendChild(num);
      head.appendChild(wingTag);
      head.appendChild(topic);

      const promptP = document.createElement("p");
      promptP.className = "q-prompt";
      promptP.textContent = q.prompt;

      const choicesUl = document.createElement("ul");
      choicesUl.className = "q-choices";
      q.choices.forEach((ch, cIdx) => {
        const cli = document.createElement("li");
        cli.className = "q-choice";

        const bubble = document.createElement("span");
        bubble.className = "q-bubble";
        bubble.textContent = LETTERS[cIdx];

        const textSpan = document.createElement("span");
        textSpan.textContent = ch;

        cli.appendChild(bubble);
        cli.appendChild(textSpan);
        choicesUl.appendChild(cli);
      });

      li.appendChild(head);
      li.appendChild(promptP);
      li.appendChild(choicesUl);
      questionList.appendChild(li);
    });

    // Populate Teacher Answer Key Sheet
    keySeedBadge.textContent = `SEED: ${round.seed}`;
    keyTitleEl.textContent = `Answer Key — ${state.title}`;
    keySubtitleEl.textContent = `Verified Answers & Worked Scientific Rationales (${shownCount} Questions · ${activeWingSummary(round.domains)})`;
    keyFooterMeta.textContent = `Seed ${round.seed} · Verified Teacher Answer Key`;

    answerKeyList.textContent = "";
    round.questions.forEach((q, idx) => {
      const li = document.createElement("li");
      li.className = "key-item";

      const top = document.createElement("div");
      top.className = "key-top";

      const num = document.createElement("span");
      num.className = "q-num";
      num.textContent = `#${idx + 1}`;

      const ans = document.createElement("span");
      ans.className = "key-ans";
      ans.textContent = `${LETTERS[q.answer]}. ${q.choices[q.answer]}`;

      const tag = document.createElement("span");
      tag.className = "q-wing-tag";
      tag.textContent = `${WING_LABELS[q.domain] || q.domain} · ${q.topic}`;

      top.appendChild(num);
      top.appendChild(ans);
      top.appendChild(tag);

      const rat = document.createElement("p");
      rat.className = "key-rationale";
      rat.textContent = `Rationale: ${q.rationale}`;

      li.appendChild(top);
      li.appendChild(rat);
      answerKeyList.appendChild(li);
    });
  }

  function triggerPrint(targetMode) {
    const previousMode = state.mode;
    document.body.setAttribute("data-print-mode", targetMode);
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      document.body.setAttribute("data-print-mode", previousMode);
    };
    window.addEventListener("afterprint", restore, { once: true });
    window.print();
    setTimeout(restore, 1500);
  }

  // Wire Controls
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-preset");
      if (p === "all") {
        state.wings = WING_ORDER.slice();
        if (!state.customTitleTouched) state.title = DEFAULT_TITLES.all;
      } else if (WING_ORDER.includes(p)) {
        state.wings = [p];
        if (!state.customTitleTouched && DEFAULT_TITLES[p]) state.title = DEFAULT_TITLES[p];
      }
      setStatus(`Loaded preset: ${p === "all" ? "All 6 STEM Wings" : WING_LABELS[p]}`);
      renderWorksheet();
    });
  });

  wingInputs.forEach((cb) => {
    cb.addEventListener("change", () => {
      const selected = wingInputs.filter((el) => el.checked).map((el) => el.value);
      if (!selected.length) {
        cb.checked = true;
        setStatus("At least one STEM Wing must stay selected.");
        return;
      }
      state.wings = WING_ORDER.filter((d) => selected.includes(d));
      if (!state.customTitleTouched) {
        state.title =
          state.wings.length === 1 && DEFAULT_TITLES[state.wings[0]]
            ? DEFAULT_TITLES[state.wings[0]]
            : DEFAULT_TITLES.all;
      }
      setStatus(`Updated coverage: ${activeWingSummary(state.wings)}`);
      renderWorksheet();
    });
  });

  countBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.count = parseInt(btn.getAttribute("data-count"), 10) || 12;
      setStatus(`Question count set to ${state.count === 72 ? "Full Selected Pool" : state.count + " questions"}.`);
      renderWorksheet();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-mode") || "both";
      setStatus(`Print & preview mode: ${btn.textContent}.`);
      renderWorksheet();
    });
  });

  seedInput.addEventListener("change", () => {
    state.seed = sanitizeSeed(seedInput.value);
    setStatus(`Loaded deterministic Seed ${state.seed}.`);
    renderWorksheet();
  });

  seedInput.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      state.seed = sanitizeSeed(seedInput.value);
      setStatus(`Loaded deterministic Seed ${state.seed}.`);
      renderWorksheet();
    }
  });

  rollSeedBtn.addEventListener("click", () => {
    state.seed = String(Math.floor(100000 + Math.random() * 900000));
    setStatus(`Rolled fresh classroom Seed ${state.seed}.`);
    renderWorksheet();
  });

  titleInput.addEventListener("input", () => {
    state.customTitleTouched = true;
    state.title = sanitizeTitle(titleInput.value);
    sheetTitleEl.textContent = state.title;
    keyTitleEl.textContent = `Answer Key — ${state.title}`;
    syncUrlBar();
  });

  printBothBtn.addEventListener("click", () => {
    setStatus("Opening print dialog: Student Quiz + Page-Break Teacher Answer Key.");
    triggerPrint("both");
  });

  printStudentBtn.addEventListener("click", () => {
    setStatus("Opening print dialog: Student Quiz Only.");
    triggerPrint("student");
  });

  printKeyBtn.addEventListener("click", () => {
    setStatus("Opening print dialog: Teacher Answer Key Only.");
    triggerPrint("key");
  });

  copyUrlBtn.addEventListener("click", () => {
    const url = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => setStatus("Copied shareable Teacher Worksheet URL to clipboard!"),
        () => setStatus("Shareable URL ready in address bar.")
      );
    } else {
      setStatus("Shareable URL synced to browser address bar.");
    }
  });

  downloadMdBtn.addEventListener("click", () => {
    if (!currentRound) return;
    const mode = state.mode || "both";
    const md = buildMarkdown(currentRound, mode);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = state.wings.length === WING_ORDER.length ? "6wing-mixed" : state.wings.join("-");
    const modeSuffix = mode === "student" ? "student" : mode === "key" ? "teacher-key" : "student-and-key";
    a.href = url;
    a.download = `NorthStar_STEM_Worksheet_${slug}_${modeSuffix}_Seed_${currentRound.seed}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const statusLabel =
      mode === "student"
        ? `${currentRound.questions.length} Student Qs only — no answer key`
        : mode === "key"
          ? `Teacher Answer Key only (${currentRound.questions.length} Qs)`
          : `${currentRound.questions.length} Qs + Teacher Answer Key`;
    setStatus(`Downloaded Markdown (${statusLabel}).`);
  });

  // Export clean helper API for automated testing
  window.NspWorksheetGenerator = {
    getState: () => ({ ...state, wings: state.wings.slice() }),
    getCurrentRound: () => currentRound,
    buildMarkdown: (modeOverride) => (currentRound ? buildMarkdown(currentRound, modeOverride) : ""),
  };

  hydrateFromQuery();
  renderWorksheet();
})();
