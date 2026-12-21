/* PRISM Interactive Proof & Derivation Arena UI Controller
 * Strict safe textContent / createElement DOM construction only.
 */
(function () {
  "use strict";
  const Core = window.NspProofCore;
  if (!Core) return;

  const STORAGE_KEY = "nsp_proof_arena_seals_v1";
  const state = {
    proofIdx: 0,
    solved: {},
    orderByProof: {},
    rulesByProof: {},
    lastCheck: null,
    flawIdx: 0,
    flawResult: null,
    seed: 202621,
    sprintQs: [],
    sprintPos: 0,
    sprintScore: 0,
    sprintStreak: 0,
    sprintAnswered: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") state.solved = saved;
  } catch (_) {}

  function saveSolved() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.solved)); } catch (_) {}
  }

  function el(tag, cls, txt) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = String(txt);
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  // Initialize shuffled step order + unselected rule placeholders for all 8 proofs
  Core.PROOFS.forEach(function (pf) {
    state.orderByProof[pf.id] = pf.initialOrder.map(function (i) { return pf.steps[i].sid; });
    state.rulesByProof[pf.id] = pf.steps.map(function () { return ""; });
  });

  const sealNum = document.getElementById("sealNum");
  const sealPips = document.getElementById("sealPips");
  const proofTabs = document.getElementById("proofTabs");
  const theoremTitle = document.getElementById("theoremTitle");
  const theoremStmt = document.getElementById("theoremStmt");
  const stepChain = document.getElementById("stepChain");
  const verifyMsg = document.getElementById("verifyMsg");
  const strategyText = document.getElementById("strategyText");
  const ruleBank = document.getElementById("ruleBank");

  function renderSealGauge() {
    const cnt = Core.PROOFS.filter(function (p) { return !!state.solved[p.id]; }).length;
    sealNum.textContent = cnt + " / " + Core.PROOFS.length;
    clear(sealPips);
    Core.PROOFS.forEach(function (pf) {
      const done = !!state.solved[pf.id];
      sealPips.appendChild(el("span", "pip" + (done ? " is-done" : ""), pf.code + (done ? " ✓" : "")));
    });
  }

  function renderTabs() {
    clear(proofTabs);
    Core.PROOFS.forEach(function (pf, idx) {
      const cls = "proof-tab" + (idx === state.proofIdx ? " is-active" : "") + (state.solved[pf.id] ? " is-solved" : "");
      const b = el("button", cls);
      b.type = "button";
      b.setAttribute("data-proof", pf.id);
      b.appendChild(el("strong", "", pf.code));
      b.appendChild(el("span", "", pf.short));
      b.addEventListener("click", function () {
        state.proofIdx = idx;
        state.lastCheck = null;
        renderAllProofUI();
      });
      proofTabs.appendChild(b);
    });
  }

  function renderActiveProof() {
    const pf = Core.PROOFS[state.proofIdx];
    theoremTitle.textContent = pf.code + " · " + pf.title;
    theoremStmt.textContent = pf.theorem;
    strategyText.textContent = pf.strategy;

    clear(ruleBank);
    pf.rules.forEach(function (r, idx) {
      const chip = el("div", "rule-chip");
      chip.appendChild(el("strong", "", "AXIOM / RULE " + (idx + 1)));
      chip.appendChild(el("span", "", r));
      ruleBank.appendChild(chip);
    });

    const curIds = state.orderByProof[pf.id];
    const curRules = state.rulesByProof[pf.id];
    const byId = {};
    pf.steps.forEach(function (s) { byId[s.sid] = s; });

    clear(stepChain);
    curIds.forEach(function (sid, pos) {
      const stepObj = byId[sid];
      let rowCls = "step-row";
      if (state.lastCheck && state.lastCheck.stepChecks[pos]) {
        rowCls += state.lastCheck.stepChecks[pos].ok ? " is-ok" : " is-bad";
      }
      const row = el("div", rowCls);
      row.appendChild(el("div", "step-idx", String(pos + 1)));

      const body = el("div");
      body.appendChild(el("div", "step-math", stepObj.math));
      const sel = document.createElement("select");
      sel.className = "step-rule-sel";
      sel.setAttribute("aria-label", "Justification rule for step " + (pos + 1));
      const ph = document.createElement("option");
      ph.value = "";
      ph.textContent = "— Select Formal Justification Rule —";
      sel.appendChild(ph);
      pf.rules.forEach(function (r) {
        const opt = document.createElement("option");
        opt.value = r;
        opt.textContent = r;
        if (curRules[pos] === r) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", function () {
        curRules[pos] = sel.value;
        state.lastCheck = null;
      });
      body.appendChild(sel);
      row.appendChild(body);

      const btns = el("div", "step-btns");
      const up = el("button", "mini-btn", "↑");
      up.type = "button";
      up.title = "Move step up";
      up.disabled = pos === 0;
      up.addEventListener("click", function () {
        if (pos === 0) return;
        const t = curIds[pos - 1]; curIds[pos - 1] = curIds[pos]; curIds[pos] = t;
        const tr = curRules[pos - 1]; curRules[pos - 1] = curRules[pos]; curRules[pos] = tr;
        state.lastCheck = null;
        renderActiveProof();
      });
      const dn = el("button", "mini-btn", "↓");
      dn.type = "button";
      dn.title = "Move step down";
      dn.disabled = pos === curIds.length - 1;
      dn.addEventListener("click", function () {
        if (pos >= curIds.length - 1) return;
        const t = curIds[pos + 1]; curIds[pos + 1] = curIds[pos]; curIds[pos] = t;
        const tr = curRules[pos + 1]; curRules[pos + 1] = curRules[pos]; curRules[pos] = tr;
        state.lastCheck = null;
        renderActiveProof();
      });
      btns.appendChild(up);
      btns.appendChild(dn);
      row.appendChild(btns);
      stepChain.appendChild(row);
    });

    if (!state.lastCheck) {
      verifyMsg.className = "verify-msg";
      verifyMsg.textContent = "Arrange all 4 logical steps in valid deductive order, assign each step's justification rule, then click Verify Proof.";
    } else if (state.lastCheck.valid) {
      verifyMsg.className = "verify-msg is-ok";
      verifyMsg.textContent = "Q.E.D. VERIFIED ✓ — Every deductive step and formal justification holds! Codex Seal unlocked for " + pf.code + ".";
    } else {
      const okN = state.lastCheck.stepChecks.filter(function (c) { return c.ok; }).length;
      verifyMsg.className = "verify-msg is-bad";
      verifyMsg.textContent = okN + " / 4 steps fully verified. " + (state.lastCheck.orderOk ? "Order is exact — check your justification rules!" : "Check step ordering AND justification rules highlighted in crimson.");
    }
  }

  function renderAllProofUI() {
    renderSealGauge();
    renderTabs();
    renderActiveProof();
  }

  document.getElementById("verifyProofBtn").addEventListener("click", function () {
    const pf = Core.PROOFS[state.proofIdx];
    const chk = Core.verifyProof(pf.id, state.orderByProof[pf.id], state.rulesByProof[pf.id]);
    state.lastCheck = chk;
    if (chk.valid) {
      state.solved[pf.id] = true;
      saveSolved();
    }
    renderAllProofUI();
  });

  document.getElementById("resetProofBtn").addEventListener("click", function () {
    const pf = Core.PROOFS[state.proofIdx];
    state.orderByProof[pf.id] = pf.initialOrder.map(function (i) { return pf.steps[i].sid; });
    state.rulesByProof[pf.id] = pf.steps.map(function () { return ""; });
    state.lastCheck = null;
    renderActiveProof();
  });

  document.getElementById("hintProofBtn").addEventListener("click", function () {
    const pf = Core.PROOFS[state.proofIdx];
    // Lock the first misplaced step into its correct slot as a guided hint
    const curIds = state.orderByProof[pf.id];
    const curRules = state.rulesByProof[pf.id];
    for (let i = 0; i < pf.steps.length; i++) {
      const exp = pf.steps[i];
      if (curIds[i] !== exp.sid || curRules[i] !== exp.rule) {
        const curPos = curIds.indexOf(exp.sid);
        if (curPos !== -1 && curPos !== i) {
          const tmp = curIds[i]; curIds[i] = curIds[curPos]; curIds[curPos] = tmp;
        }
        curRules[i] = exp.rule;
        break;
      }
    }
    state.lastCheck = null;
    renderActiveProof();
  });

  // Spot-the-Flaw Red-Team Arena
  const flawTabs = document.getElementById("flawTabs");
  const flawClaim = document.getElementById("flawClaim");
  const flawLines = document.getElementById("flawLines");
  const flawFeedback = document.getElementById("flawFeedback");

  function renderFlawArena() {
    clear(flawTabs);
    Core.FLAWS.forEach(function (fl, idx) {
      const b = el("button", "flaw-tab" + (idx === state.flawIdx ? " is-active" : ""), fl.title);
      b.type = "button";
      b.addEventListener("click", function () {
        state.flawIdx = idx;
        state.flawResult = null;
        renderFlawArena();
      });
      flawTabs.appendChild(b);
    });
    const fl = Core.FLAWS[state.flawIdx];
    flawClaim.textContent = fl.title + " — " + fl.claim + " (Click the EXACT illegal line!)";
    clear(flawLines);
    fl.lines.forEach(function (ln, idx) {
      let cls = "flaw-line";
      if (state.flawResult && state.flawResult.picked === idx) {
        cls += state.flawResult.caught ? " is-caught" : " is-miss";
      }
      const b = el("button", cls, ln);
      b.type = "button";
      b.addEventListener("click", function () {
        const r = Core.checkFlaw(fl.id, idx);
        state.flawResult = { picked: idx, caught: r.caught, explain: r.explain };
        renderFlawArena();
      });
      flawLines.appendChild(b);
    });
    if (!state.flawResult) {
      flawFeedback.className = "verify-msg";
      flawFeedback.textContent = "Inspect every line like a journal referee. Click the single line where an illegal axiom or hidden division sneaks in.";
    } else if (state.flawResult.caught) {
      flawFeedback.className = "verify-msg is-ok";
      flawFeedback.textContent = "FALLACY CAUGHT ✓ — " + state.flawResult.explain;
    } else {
      flawFeedback.className = "verify-msg is-bad";
      flawFeedback.textContent = "That line is actually algebraically valid! Look closely at the next transition for a hidden divide-by-zero, discontinuity, or illegal commutativity.";
    }
  }

  // Classroom Proof Sprint (?battle=SEED)
  const seedInp = document.getElementById("seedInp");
  const sprintSeedStat = document.getElementById("sprintSeedStat");
  const sprintQStat = document.getElementById("sprintQStat");
  const sprintScoreStat = document.getElementById("sprintScoreStat");
  const sprintStreakStat = document.getElementById("sprintStreakStat");
  const sprintBox = document.getElementById("sprintBox");
  const sprintKeyBox = document.getElementById("sprintKeyBox");

  function loadSprint(sVal) {
    const s = Math.max(1000, Math.min(9999999, parseInt(sVal, 10) || 202621));
    state.seed = s;
    state.sprintQs = Core.buildSprint(s);
    state.sprintPos = 0;
    state.sprintScore = 0;
    state.sprintStreak = 0;
    state.sprintAnswered = false;
    seedInp.value = String(s);
    renderSprint();
    clear(sprintKeyBox);
    sprintKeyBox.appendChild(el("strong", "", "Teacher Proof Sprint Key — Seed " + s));
    const ol = document.createElement("ol");
    state.sprintQs.forEach(function (q) {
      ol.appendChild(el("li", "", q.topic + ": " + q.choices[q.answerIdx] + " — " + q.explain));
    });
    sprintKeyBox.appendChild(ol);
  }

  function renderSprint() {
    sprintSeedStat.textContent = String(state.seed);
    sprintQStat.textContent = Math.min(state.sprintPos + 1, state.sprintQs.length) + " / " + state.sprintQs.length;
    sprintScoreStat.textContent = state.sprintScore + " / " + state.sprintQs.length;
    sprintStreakStat.textContent = state.sprintStreak + "×";
    clear(sprintBox);
    if (state.sprintPos >= state.sprintQs.length) {
      sprintBox.appendChild(el("h3", "", "Proof Sprint Complete — Score " + state.sprintScore + " / " + state.sprintQs.length));
      const rep = el("button", "btn-cyan", "Replay This Seed");
      rep.type = "button";
      rep.addEventListener("click", function () { loadSprint(state.seed); });
      sprintBox.appendChild(rep);
      return;
    }
    const q = state.sprintQs[state.sprintPos];
    sprintBox.appendChild(el("p", "eyebrow", "QUESTION " + (state.sprintPos + 1) + " · " + q.topic));
    sprintBox.appendChild(el("h3", "", q.prompt));
    const opts = el("div", "battle-opts");
    const fb = el("div", "verify-msg");
    fb.hidden = true;
    q.choices.forEach(function (ch, idx) {
      const b = el("button", "battle-opt", String.fromCharCode(65 + idx) + ". " + ch);
      b.type = "button";
      b.addEventListener("click", function () {
        if (state.sprintAnswered) return;
        state.sprintAnswered = true;
        const all = opts.querySelectorAll("button");
        all[q.answerIdx].classList.add("is-right");
        if (idx === q.answerIdx) {
          state.sprintScore += 1; state.sprintStreak += 1;
          fb.className = "verify-msg is-ok";
          fb.textContent = "CORRECT — " + q.explain;
        } else {
          b.classList.add("is-wrong"); state.sprintStreak = 0;
          fb.className = "verify-msg is-bad";
          fb.textContent = "EXPLANATION — " + q.explain;
        }
        sprintScoreStat.textContent = state.sprintScore + " / " + state.sprintQs.length;
        sprintStreakStat.textContent = state.sprintStreak + "×";
        fb.hidden = false;
        const nxt = el("button", "btn-gold", state.sprintPos + 1 < state.sprintQs.length ? "Next Question →" : "Finish Sprint →");
        nxt.type = "button"; nxt.style.marginTop = "10px";
        nxt.addEventListener("click", function () { state.sprintPos += 1; state.sprintAnswered = false; renderSprint(); });
        sprintBox.appendChild(nxt);
      });
      opts.appendChild(b);
    });
    sprintBox.appendChild(opts);
    sprintBox.appendChild(fb);
  }

  document.getElementById("loadSeedBtn").addEventListener("click", function () { loadSprint(seedInp.value); });
  document.getElementById("rollSeedBtn").addEventListener("click", function () { loadSprint(Math.floor(100000 + Math.random() * 899999)); });
  document.getElementById("toggleKeyBtn").addEventListener("click", function () { sprintKeyBox.hidden = !sprintKeyBox.hidden; });
  document.getElementById("copyUrlBtn").addEventListener("click", function () {
    const u = window.location.origin + window.location.pathname + "?battle=" + state.seed;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).catch(function () {});
    this.textContent = "Copied ?battle=" + state.seed + " ✓";
    const btn = this;
    setTimeout(function () { btn.textContent = "Copy Class Link"; }, 1800);
  });

  renderAllProofUI();
  renderFlawArena();
  loadSprint(new URLSearchParams(window.location.search).get("battle") || 202621);
})();
