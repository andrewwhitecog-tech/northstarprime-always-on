/**
 * NorthStar Prime — Master Knowledge Compendium Interactive UI Controller
 * Wires the browser AI engine, optional Local Ollama / Browser On-Device AI,
 * HTML5 Canvas Cross-Wiki Constellation, and 50-Wiki Pillar Switchboard.
 */

import { CompendiumAIEngine } from "./compendium-ai.js";

const state = {
  engine: null,
  meta: null,
  wikis: [],
  docs: [],
  mode: "synthesize", // "synthesize" | "compare" | "index"
  backend: "browser_rag", // "browser_rag" | "browser_llm" | "local_bridge" | "local_ollama"
  ollamaModel: "gemma4:latest",
  localBridgeUrl: "http://127.0.0.1:8791",
  ollamaUrl: "http://127.0.0.1:11434",
  pillar: "all",
  wikiId: "all",
  motif: "all",
  query: "eye portal liminal threshold Bill Cipher Sharingan Backrooms Vorath",
  indexLimit: 24,
  lastSynthesis: null,
  activeCanvasNode: null,
};

const els = {};

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtNum(n) {
  return Number(n || 0).toLocaleString("en-US");
}

function setBeacon(text, tone = "emerald") {
  if (!els.beaconText) return;
  els.beaconText.textContent = text;
  if (els.beacon) {
    els.beacon.style.borderColor =
      tone === "gold" ? "rgba(245,197,66,0.75)" : "rgba(16,245,155,0.65)";
    els.beacon.style.color = tone === "gold" ? "#ffe066" : "#10f59b";
  }
}

async function probeNeuralBackends(silent = true) {
  // 1. Check Browser On-Device AI (Chrome Prompt API)
  const hasBrowserAi =
    typeof window !== "undefined" &&
    (typeof window.LanguageModel !== "undefined" || (window.ai && window.ai.languageModel));

  if (hasBrowserAi) {
    ensureBackendOption("browser_llm", "Browser On-Device AI (Zero-Key)");
  }

  // 2. Probe NorthStar Local Full-Corpus Ollama Bridge (127.0.0.1:8765)
  let bridgeOk = false;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1400);
    const res = await fetch(`${state.localBridgeUrl}/api/health`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && data.ok) {
        bridgeOk = true;
        if (data.default_model) state.ollamaModel = data.default_model;
        ensureBackendOption(
          "local_bridge",
          `Local Full-Corpus Ollama (${state.ollamaModel})`
        );
        if (!silent || location.hostname === "127.0.0.1" || location.hostname === "localhost") {
          state.backend = "local_bridge";
          if (els.backendSelect) els.backendSelect.value = "local_bridge";
          setBeacon(`Local Ollama AI Connected · ${state.ollamaModel} (15k+ Full DB)`, "emerald");
        }
      }
    }
  } catch {
    // Expected when visiting public northstarprime.net without local bridge running
  }

  if (!bridgeOk && !silent) {
    // Try direct Ollama 11434 as fallback
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 1500);
      const res = await fetch(`${state.ollamaUrl}/api/tags`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const models = (data.models || []).map((m) => m.name);
        if (models.length) {
          state.ollamaModel = models[0];
          ensureBackendOption("local_ollama", `Direct Ollama (${state.ollamaModel})`);
          state.backend = "local_ollama";
          if (els.backendSelect) els.backendSelect.value = "local_ollama";
          setBeacon(`Direct Local Ollama Connected · ${state.ollamaModel}`, "emerald");
          return;
        }
      }
    } catch {
      // Fall through cleanly
    }
    setBeacon("Instant Browser RAG AI Active (Start local bridge for Ollama)", "gold");
  }
}

function ensureBackendOption(val, label) {
  if (!els.backendSelect) return;
  let opt = els.backendSelect.querySelector(`option[value="${val}"]`);
  if (!opt) {
    opt = document.createElement("option");
    opt.value = val;
    els.backendSelect.appendChild(opt);
  }
  opt.textContent = label;
}

async function runNeuralAugmentation(query, synthesis) {
  if (state.backend === "browser_rag") return null;

  if (state.backend === "local_bridge") {
    try {
      setBeacon(`Synthesizing via Local Ollama (${state.ollamaModel})…`, "gold");
      const res = await fetch(`${state.localBridgeUrl}/api/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, model: state.ollamaModel }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.answer) {
          setBeacon(`Local Ollama AI Ready · ${data.model}`, "emerald");
          return {
            engine: `Local Full-Corpus Ollama (${data.model})`,
            answer: data.answer,
          };
        }
      }
    } catch {
      setBeacon("Local Bridge unreachable — Instant Browser RAG Active", "gold");
    }
    return null;
  }

  if (state.backend === "local_ollama") {
    try {
      setBeacon(`Streaming via Direct Ollama (${state.ollamaModel})…`, "gold");
      const prompt = state.engine.buildRagPrompt(query, synthesis.citations || []);
      const res = await fetch(`${state.ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: state.ollamaModel,
          prompt,
          stream: false,
          options: { temperature: 0.25, num_predict: 380 },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.response) {
          setBeacon(`Direct Ollama Ready · ${state.ollamaModel}`, "emerald");
          return {
            engine: `Direct Local Ollama (${state.ollamaModel})`,
            answer: data.response.trim(),
          };
        }
      }
    } catch {
      setBeacon("Direct Ollama unreachable — Instant Browser RAG Active", "gold");
    }
    return null;
  }

  if (state.backend === "browser_llm") {
    try {
      const api = window.LanguageModel || (window.ai && window.ai.languageModel);
      if (api && typeof api.create === "function") {
        setBeacon("Synthesizing via Browser On-Device AI…", "gold");
        const session = await api.create();
        const prompt = state.engine.buildRagPrompt(query, synthesis.citations || []);
        const answer = await session.prompt(prompt);
        setBeacon("Browser On-Device AI Ready", "emerald");
        return { engine: "Browser On-Device AI (Zero-Key)", answer: String(answer || "").trim() };
      }
    } catch {
      setBeacon("Browser On-Device AI unavailable — Instant Browser RAG Active", "gold");
    }
  }
  return null;
}

function updateFilterIndicator() {
  const parts = [];
  if (state.pillar !== "all") parts.push(`Pillar: ${state.pillar.replace(/_/g, " ")}`);
  if (state.wikiId !== "all") {
    const w = state.wikis.find((x) => x.id === state.wikiId);
    parts.push(`Wiki: ${w ? w.name : state.wikiId}`);
  }
  if (state.motif !== "all") parts.push(`Motif: ${state.motif.replace(/_/g, " ")}`);

  if (!parts.length) {
    els.filterIndicator.innerHTML = `<span>Scope: All 50 Wikis + EnWiki Core + NSP Research</span>`;
  } else {
    els.filterIndicator.innerHTML =
      `<span>${esc(parts.join(" · "))}</span>` +
      `<button type="button" class="clear-filter-btn" id="clear-filters-btn">Reset Scope</button>`;
    const btn = document.getElementById("clear-filters-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        state.pillar = "all";
        state.wikiId = "all";
        state.motif = "all";
        syncPillarButtons();
        executeQuery();
      });
    }
  }
}

function syncPillarButtons() {
  document.querySelectorAll(".pillar-btn").forEach((b) => {
    b.setAttribute("aria-pressed", b.dataset.pillar === state.pillar ? "true" : "false");
  });
}

function syncModeTabs() {
  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.setAttribute("aria-pressed", b.dataset.mode === state.mode ? "true" : "false");
  });
}

async function executeQuery() {
  if (!state.engine) return;
  updateFilterIndicator();
  const opts = {
    pillar: state.pillar,
    wikiId: state.wikiId,
    motif: state.motif,
  };

  if (state.mode === "synthesize") {
    const syn = state.engine.synthesize(state.query, opts);
    state.lastSynthesis = syn;
    renderSynthesis(syn, null);
    if (state.backend !== "browser_rag" && syn.citations.length) {
      const neural = await runNeuralAugmentation(state.query, syn);
      if (neural) renderSynthesis(syn, neural);
    }
  } else if (state.mode === "compare") {
    const cmp = state.engine.compare(state.query, opts);
    renderCompare(cmp);
  } else {
    const res = state.engine.search(state.query, { ...opts, limit: state.indexLimit });
    renderIndex(res);
  }
}

function renderSynthesis(syn, neural) {
  const bridgesHtml = (syn.bridges || [])
    .map((b) => `<span class="bridge-pill">${esc(b.label)}: ${b.count}</span>`)
    .join("");
  const motifsHtml = (syn.motifs || [])
    .map(
      (m) =>
        `<button type="button" class="motif-pill" data-motif="${esc(m.motif)}">#${esc(m.label)} (${m.count})</button>`
    )
    .join("");

  const neuralHtml = neural
    ? `<div class="neural-synthesis-box">
         <h3>Live Neural RAG Synthesis · ${esc(neural.engine)}</h3>
         <div class="neural-body">${esc(neural.answer)}</div>
       </div>`
    : "";

  const findingsHtml = (syn.findings || [])
    .map(
      (f) => `<li class="finding-row">
        <div class="cite-num">[${f.citeNum}]</div>
        <div>
          <div class="finding-title-line">
            <a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.title)} ↗</a>
            <span class="src-badge">${esc(f.source)}</span>
            <span class="lic-badge">${esc(f.license)}</span>
          </div>
          <p class="finding-text">${esc(f.statement)}</p>
        </div>
      </li>`
    )
    .join("");

  const expNote =
    syn.expandedTerms && syn.expandedTerms.length
      ? `<p class="canvas-caption" style="margin:0 0 14px;border:1px solid rgba(192,132,252,0.35);">AI Semantic Concept Expansion: ${esc(syn.expandedTerms.slice(0, 10).join(" · "))}</p>`
      : "";

  els.dossierStage.innerHTML = `
    <div class="dossier-head">
      <div>
        <h2>${esc(syn.headline)}</h2>
        <p class="dossier-overview">${esc(syn.overview)}</p>
      </div>
      <div class="dossier-actions">
        <button type="button" class="export-btn" id="export-md-btn">Export .MD Dossier</button>
      </div>
    </div>
    <div class="ribbon-row">${bridgesHtml}${motifsHtml}</div>
    ${expNote}
    ${neuralHtml}
    <ol class="findings-ledger">${findingsHtml || '<li class="finding-row"><div class="cite-num">0</div><div><p class="finding-text">No records match the current filter.</p></div></li>'}</ol>
  `;

  const expBtn = document.getElementById("export-md-btn");
  if (expBtn) {
    expBtn.addEventListener("click", () => {
      const md = state.engine.exportMarkdownDossier(syn);
      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "northstar_compendium_dossier.md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  els.dossierStage.querySelectorAll(".motif-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.motif = btn.dataset.motif;
      executeQuery();
    });
  });
}

function renderCompare(cmp) {
  const sharedHtml = cmp.sharedMotifs.length
    ? `<div class="ribbon-row">${cmp.sharedMotifs
        .map((m) => `<span class="bridge-pill">Shared Motif: ${esc(m.replace(/_/g, " "))}</span>`)
        .join("")}</div>`
    : "";

  const colsHtml = (cmp.columns || [])
    .map(
      (col) => `<article class="compare-col">
        <h3>${esc(col.subject)}</h3>
        <div class="ribbon-row" style="margin-bottom:8px;">
          <span class="src-badge">${fmtNum(col.matchedCount)} hits</span>
          ${col.motifs.slice(0, 3).map((m) => `<span class="lic-badge">${esc(m.replace(/_/g, " "))}</span>`).join("")}
        </div>
        <ul class="compare-evidence">
          ${col.evidence
            .map(
              (ev) => `<li>
                <strong><a href="${esc(ev.url)}" target="_blank" rel="noopener noreferrer">${esc(ev.title)} ↗</a></strong>
                <span>${esc(ev.source)} · ${esc(ev.license)}</span><br>
                ${esc(ev.excerpt.slice(0, 200))}${ev.excerpt.length > 200 ? "…" : ""}
              </li>`
            )
            .join("")}
        </ul>
      </article>`
    )
    .join("");

  els.dossierStage.innerHTML = `
    <div class="dossier-head">
      <div>
        <h2>Cross-Wiki Comparative Matrix</h2>
        <p class="dossier-overview">Tip: Use <code>vs</code> or commas (e.g. <code>JoJo vs Hunter x Hunter vs One Piece</code>) to compare any franchises, wikis, or scientific topics side-by-side.</p>
      </div>
    </div>
    ${sharedHtml}
    <div class="compare-grid">${colsHtml || "<p>Enter two or more topics to compare across the 50 wikis and Wikipedia core.</p>"}</div>
  `;
}

function renderIndex(res) {
  const rowsHtml = res.results
    .map(
      (r, idx) => `<li class="finding-row">
        <div class="cite-num">${idx + 1}</div>
        <div>
          <div class="finding-title-line">
            <a href="${esc(r.doc.u)}" target="_blank" rel="noopener noreferrer">${esc(r.doc.t)} ↗</a>
            <span class="src-badge">${esc(r.doc.src)}</span>
            <span class="lic-badge">${esc(r.doc.lic)}</span>
            <span class="lic-badge">${esc(r.doc.id)}</span>
          </div>
          <p class="finding-text">${esc(r.doc.s)}</p>
        </div>
      </li>`
    )
    .join("");

  const hasMore = res.totalMatched > res.results.length;
  els.dossierStage.innerHTML = `
    <div class="ledger-controls">
      <div class="ledger-count">Showing ${res.results.length} of ${fmtNum(res.totalMatched)} matching entries</div>
    </div>
    <ol class="findings-ledger">${rowsHtml}</ol>
    ${hasMore ? `<button type="button" class="load-more-btn" id="load-more-btn">Load 24 More Entries (${fmtNum(res.totalMatched - res.results.length)} remaining)</button>` : ""}
  `;

  const lm = document.getElementById("load-more-btn");
  if (lm) {
    lm.addEventListener("click", () => {
      state.indexLimit += 24;
      executeQuery();
    });
  }
}

function buildSwitchboard() {
  // Pillar buttons
  const pills = state.meta.pillars || [];
  els.pillarFilters.innerHTML = pills
    .map(
      (p) => `<button type="button" class="pillar-btn" data-pillar="${esc(p.id)}" aria-pressed="${p.id === "all" ? "true" : "false"}">${esc(p.label)} (${fmtNum(p.count)})</button>`
    )
    .join("");

  els.pillarFilters.querySelectorAll(".pillar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pillar = btn.dataset.pillar;
      state.wikiId = "all";
      state.motif = "all";
      state.indexLimit = 24;
      syncPillarButtons();
      executeQuery();
    });
  });

  // Group all 50 harvested public wikis by pillar
  const pillarNames = {
    animation_comedy: "Animation & Satire (10 Wikis)",
    video_games: "Video Games & Virtual Worlds (10 Wikis)",
    anime_comics: "Anime, Manga & Comics (10 Wikis)",
    scifi_fantasy_arg: "Sci-Fi, Fantasy & ARGs (10 Wikis)",
    internet_tropes_music: "Internet Lore, Tropes & Music (10 Wikis)",
  };
  const grouped = new Map();
  for (const w of state.wikis) {
    if (!grouped.has(w.pillar)) grouped.set(w.pillar, []);
    grouped.get(w.pillar).push(w);
  }

  let html = "";
  let first = true;
  for (const [pkey, list] of grouped.entries()) {
    html += `<details class="wiki-group"${first ? " open" : ""}>
      <summary>${esc(pillarNames[pkey] || pkey)} · ${list.reduce((a, b) => a + b.indexed_pages, 0)} entries</summary>
      <ul class="wiki-list">
        ${list
          .map(
            (w) => `<li class="wiki-row">
              <button type="button" class="wiki-select-btn" data-wiki="${esc(w.id)}" data-pillar="${esc(w.pillar)}">
                ${esc(w.name)}
                <small>${esc(w.franchise)} · ${w.indexed_pages} indexed · ${fmtNum(w.remote_articles)} live wiki · ${esc(w.license)}</small>
              </button>
              <a class="wiki-ext-link" href="${esc(w.base_url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(w.name)}">Wiki ↗</a>
            </li>`
          )
          .join("")}
      </ul>
    </details>`;
    first = false;
  }
  els.wikiAccordion.innerHTML = html;

  els.wikiAccordion.querySelectorAll(".wiki-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.wikiId = btn.dataset.wiki;
      state.pillar = btn.dataset.pillar;
      state.motif = "all";
      const w = state.wikis.find((x) => x.id === state.wikiId);
      state.query = w ? w.franchise : "";
      if (els.queryInput) els.queryInput.value = state.query;
      state.mode = "index";
      syncModeTabs();
      syncPillarButtons();
      executeQuery();
    });
  });
}

function initConstellationCanvas() {
  const canvas = els.canvas;
  if (!canvas || !state.meta || !state.meta.graph) return;
  const ctx = canvas.getContext("2d");
  const { nodes, edges } = state.meta.graph;

  let width = 480;
  let height = 360;
  let positioned = [];
  let hovered = null;
  let phase = 0;

  function layout() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(260, Math.floor(rect.width || 440));
    height = Math.max(200, Math.floor(rect.height || 330));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const rInner = Math.min(width, height) * 0.28;
    const rOuter = Math.min(width, height) * 0.42;

    const ring1 = nodes.filter((n) => n.group === "pillar" || n.group === "enwiki" || n.group === "nsp");
    const ring2 = nodes.filter((n) => n.group === "motif");

    positioned = nodes.map((n) => {
      if (n.group === "core") {
        return { ...n, x: cx, y: cy, r: 16 };
      }
      const i1 = ring1.findIndex((x) => x.id === n.id);
      if (i1 >= 0) {
        const ang = (i1 / ring1.length) * Math.PI * 2 - Math.PI / 2;
        return { ...n, x: cx + Math.cos(ang) * rInner, y: cy + Math.sin(ang) * rInner, r: 10.5 };
      }
      const i2 = ring2.findIndex((x) => x.id === n.id);
      const ang = (i2 / Math.max(1, ring2.length)) * Math.PI * 2 + 0.25;
      return { ...n, x: cx + Math.cos(ang) * rOuter, y: cy + Math.sin(ang) * rOuter, r: 7.5 };
    });
  }

  function draw() {
    phase += 0.015;
    ctx.clearRect(0, 0, width, height);

    const byId = new Map(positioned.map((n) => [n.id, n]));

    // Orbital brass rings
    const cx = width / 2;
    const cy = height / 2;
    ctx.strokeStyle = "rgba(245, 197, 66, 0.24)";
    ctx.lineWidth = 1;
    for (const frac of [0.28, 0.42]) {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * frac, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Synaptic edges
    for (const e of edges) {
      const a = byId.get(e.source);
      const b = byId.get(e.target);
      if (!a || !b) continue;
      const isHot = hovered && (hovered.id === a.id || hovered.id === b.id);
      ctx.strokeStyle = isHot ? "rgba(0, 240, 255, 0.85)" : "rgba(192, 132, 252, 0.32)";
      ctx.lineWidth = isHot ? 2.2 : Math.max(0.9, e.weight * 0.45);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Nodes
    for (const n of positioned) {
      const pulse = n.group === "core" ? Math.sin(phase * 2) * 2.2 : 0;
      const isHot = hovered && hovered.id === n.id;
      const rad = n.r + (isHot ? 3 : 0) + pulse;

      ctx.beginPath();
      ctx.arc(n.x, n.y, rad + 4, 0, Math.PI * 2);
      ctx.fillStyle = isHot ? "rgba(0, 240, 255, 0.32)" : "rgba(245, 197, 66, 0.14)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = n.color || "#f5c542";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      // Label ring nodes & hovered nodes with crisp dark obsidian halo (Rule 62 — zero collision)
      if (n.group !== "motif" || isHot) {
        const shortMap = {
          core: "COMPENDIUM AI",
          animation_comedy: "Animation",
          video_games: "Video Games",
          anime_comics: "Anime & Comics",
          scifi_fantasy_arg: "Sci-Fi & ARGs",
          internet_tropes_music: "Internet & Music",
          enwiki: "Wikipedia Core",
          nsp_research: "NSP Research",
          public_domain: "PD & Quotes",
        };
        const shortLbl = shortMap[n.id] || n.label.split("(")[0].trim();
        ctx.font = isHot ? "700 10.5px 'Cascadia Code', monospace" : "700 9.5px 'Cascadia Code', monospace";
        const tw = ctx.measureText(shortLbl).width;
        const lx = Math.max(tw / 2 + 6, Math.min(width - tw / 2 - 6, n.x));
        const ly = n.group === "core" ? n.y + rad + 15 : n.y - rad - 7;
        ctx.fillStyle = "rgba(5, 5, 14, 0.88)";
        ctx.fillRect(lx - tw / 2 - 4, ly - 10, tw + 8, 13);
        ctx.strokeStyle = isHot ? "#00f0ff" : "rgba(245, 197, 66, 0.45)";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(lx - tw / 2 - 4, ly - 10, tw + 8, 13);
        ctx.fillStyle = isHot ? "#00f0ff" : "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(shortLbl, lx, ly);
      }
    }

    requestAnimationFrame(draw);
  }

  function findNodeAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    for (const n of positioned) {
      const dx = mx - n.x;
      const dy = my - n.y;
      if (dx * dx + dy * dy <= (n.r + 7) * (n.r + 7)) return n;
    }
    return null;
  }

  canvas.addEventListener("mousemove", (ev) => {
    hovered = findNodeAt(ev.clientX, ev.clientY);
    if (els.canvasCaption) {
      els.canvasCaption.textContent = hovered
        ? `${hovered.label} · ${fmtNum(hovered.count)} linked entries — Click node to synthesize`
        : "Click any pillar or motif star in the astrolabe to filter & synthesize live.";
    }
  });

  canvas.addEventListener("click", (ev) => {
    const hit = findNodeAt(ev.clientX, ev.clientY);
    if (!hit) return;
    if (hit.id === "core") {
      state.pillar = "all";
      state.wikiId = "all";
      state.motif = "all";
    } else if (hit.id.startsWith("motif:")) {
      state.pillar = "all";
      state.wikiId = "all";
      state.motif = hit.id.slice(6);
      state.query = hit.label;
      if (els.queryInput) els.queryInput.value = state.query;
    } else {
      state.pillar = hit.id;
      state.wikiId = "all";
      state.motif = "all";
      state.query = hit.label.split("(")[0].trim();
      if (els.queryInput) els.queryInput.value = state.query;
    }
    syncPillarButtons();
    executeQuery();
  });

  window.addEventListener("resize", layout);
  layout();
  draw();
}

async function boot() {
  els.queryInput = document.getElementById("oracle-query");
  els.queryForm = document.getElementById("oracle-form");
  els.dossierStage = document.getElementById("dossier-stage");
  els.promptStrip = document.getElementById("prompt-strip");
  els.filterIndicator = document.getElementById("filter-indicator");
  els.pillarFilters = document.getElementById("pillar-filter-list");
  els.wikiAccordion = document.getElementById("wiki-accordion");
  els.canvas = document.getElementById("constellation-canvas");
  els.canvasCaption = document.getElementById("canvas-caption");
  els.beacon = document.getElementById("ai-beacon");
  els.beaconText = document.getElementById("ai-beacon-text");
  els.backendSelect = document.getElementById("ai-backend-select");
  els.probeBtn = document.getElementById("probe-ai-btn");

  try {
    setBeacon("Loading 2,179 Knowledge Records & 50 Public Wikis…", "gold");
    const [metaRes, wikisRes, docsRes] = await Promise.all([
      fetch("data/compendium_meta.json"),
      fetch("data/compendium_wikis.json"),
      fetch("data/compendium_docs.json"),
    ]);
    state.meta = await metaRes.json();
    state.wikis = await wikisRes.json();
    state.docs = await docsRes.json();
    state.engine = new CompendiumAIEngine(state.docs, state.wikis, state.meta);

    // Populate live telemetry dials
    const t = state.meta.totals;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setVal("dial-wikis", `${t.pop_culture_wikis}/50`);
    setVal("dial-entries", fmtNum(t.public_web_entries));
    setVal("dial-ecosystem", `${(t.remote_wiki_ecosystem_articles / 1e6).toFixed(1)}M+`);
    setVal("dial-enwiki", `${fmtNum(t.enwiki_web_core_articles)} / ${fmtNum(t.enwiki_local_archive_articles)}`);
    setVal("dial-words", `${Math.round(t.pop_culture_wiki_words / 1000)}k`);
    setVal("dial-research", fmtNum(t.nsp_open_research_entries));

    // Populate prompt chips
    els.promptStrip.innerHTML = (state.meta.featured_prompts || [])
      .map(
        (p) =>
          `<button type="button" class="prompt-chip" data-q="${esc(p.query)}" data-mode="${esc(p.mode)}">${esc(p.label)}</button>`
      )
      .join("");
    els.promptStrip.querySelectorAll(".prompt-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.query = chip.dataset.q;
        state.mode = chip.dataset.mode || "synthesize";
        state.pillar = "all";
        state.wikiId = "all";
        state.motif = "all";
        if (els.queryInput) els.queryInput.value = state.query;
        syncModeTabs();
        syncPillarButtons();
        executeQuery();
      });
    });

    // Wire mode tabs
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.mode;
        state.indexLimit = 24;
        syncModeTabs();
        executeQuery();
      });
    });

    // Wire query form
    els.queryForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      state.query = els.queryInput.value.trim();
      state.indexLimit = 24;
      executeQuery();
    });

    // Wire backend selector & probe
    els.backendSelect.addEventListener("change", () => {
      state.backend = els.backendSelect.value;
      executeQuery();
    });
    els.probeBtn.addEventListener("click", () => probeNeuralBackends(false));

    buildSwitchboard();
    initConstellationCanvas();

    setBeacon("Instant Browser RAG AI Active · Zero Trackers · $0", "emerald");
    if (els.queryInput) els.queryInput.value = state.query;
    executeQuery();
    probeNeuralBackends(true);
  } catch (err) {
    setBeacon("Compendium Data Load Error", "gold");
    els.dossierStage.innerHTML = `<p style="color:#ff8cc6;">Unable to load compendium data bundles: ${esc(err.message)}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", boot);
