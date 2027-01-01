/**
 * World Atlas of Human Games — Interactive Controller
 * Connects dataset API / static JSON to Chronological Atlas, Playable Ancient Arena,
 * Phylogenetic Lineages, 4 Branch Dossiers, Comparator, and NorthStar Game Playbook.
 */
(function () {
  "use strict";

  let DATASET = null;
  let activeView = "atlas";
  let activePillar = "ALL";
  let activeLineageId = null;
  let activeDossierId = null;
  let compareIds = ["ur", "chaturanga", "balatro"];

  // Playable Arena state
  let currentArenaId = "ur";
  let arenaMode = "ai"; // "ai" | "2p"
  let arenaEngine = null;
  let aiTimer = null;

  // NorthStar Playable Lab state
  let currentLabId = "seed_ember";
  let labMode = "ai";
  let labEngine = null;
  let labTimer = null;

  // Auspicious Calendar & Occasions state
  let activeMonthNum = new Date().getMonth() + 1;
  let activeOccCat = "ALL";
  let activeOccSize = "ALL";
  let occZeroGearOnly = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const fmt = (s) => String(s || "").replace(/\*([^*]+)\*/g, "<em>$1</em>");

  async function boot() {
    try {
      if (window.WORLD_GAMES_EMBEDDED_DATA) {
        DATASET = window.WORLD_GAMES_EMBEDDED_DATA;
      } else {
        const res = await fetch("data/world_games_dataset.json", { cache: "no-store" });
        DATASET = await res.json();
      }
    } catch (err) {
      $("#catalog-grid").innerHTML = `<p>Could not load dataset: ${err}</p>`;
      return;
    }

    activeLineageId = DATASET.lineages[0].id;
    activeDossierId = DATASET.deep_dives[0].id;

    populateHeroStats();
    populateFilterDropdowns();
    renderEpochStrip();
    renderCatalog();
    renderLineages();
    renderDossiers();
    renderPlaybook();
    renderAuspiciousCalendar();
    renderOccasions();
    initArena("ur");
    initLab("seed_ember");
    updateCompareCount();
  }

  function populateHeroStats() {
    $("#stat-games").textContent = DATASET.meta.total_games;
    $("#stat-playable").textContent = DATASET.meta.playable_ancient_games;
    $("#stat-dossiers").textContent = DATASET.meta.deep_dives_count;
    $("#stat-blueprints").textContent = `${DATASET.meta.playable_prototypes || 5} / ${DATASET.meta.blueprints_count}`;
  }

  function populateFilterDropdowns() {
    const epSel = $("#filter-epoch");
    DATASET.epochs.forEach(ep => {
      const o = document.createElement("option");
      o.value = ep.id;
      o.textContent = `Epoch ${ep.id} • ${ep.name} (${ep.span})`;
      epSel.appendChild(o);
    });

    const regSel = $("#filter-region");
    DATASET.regions.forEach(r => {
      const o = document.createElement("option");
      o.value = r.id;
      o.textContent = r.id;
      regSel.appendChild(o);
    });

    const famSel = $("#filter-family");
    const families = [...new Set(DATASET.games.map(g => g.family))].sort();
    families.forEach(f => {
      const o = document.createElement("option");
      o.value = f;
      o.textContent = f;
      famSel.appendChild(o);
    });
  }

  function getRegionColor(regionId) {
    const found = DATASET.regions.find(r => r.id === regionId);
    return found ? found.color : "#E6B84C";
  }

  function renderEpochStrip() {
    const activeEp = $("#filter-epoch").value;
    const strip = $("#epoch-strip");
    const focalMap = {
      I: "left 65% / 155%",
      II: "right 45% / 155%",
      III: "left 55% / 155%",
      IV: "right 50% / 155%",
      V: "left 50% / 155%",
      VI: "right 55% / 155%",
      VII: "center 82% / 145%",
      VIII: "center 18% / 145%"
    };
    strip.innerHTML = DATASET.epochs.map(ep => {
      const count = DATASET.games.filter(g => g.epoch === ep.id).length;
      const sel = activeEp === ep.id;
      const [pos, sz] = (focalMap[ep.id] || "center / cover").split(" / ");
      return `
        <button class="epoch-plate-card ${sel ? "is-selected" : ""}" style="background-image:url('${ep.plate}');background-position:${pos};background-size:${sz};" data-epoch-click="${ep.id}">
          <span class="epoch-plate-span">Epoch ${ep.id} • ${ep.span}</span>
          <span class="epoch-plate-name">${ep.name}</span>
          <span class="epoch-plate-count">${count} cataloged games</span>
        </button>`;
    }).join("");

    $$("[data-epoch-click]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.epochClick;
        const sel = $("#filter-epoch");
        sel.value = sel.value === id ? "ALL" : id;
        renderEpochStrip();
        renderCatalog();
      };
    });
  }

  function getFilteredGames() {
    const q = ($("#search-input").value || "").trim().toLowerCase();
    const ep = $("#filter-epoch").value;
    const reg = $("#filter-region").value;
    const fam = $("#filter-family").value;

    return DATASET.games.filter(g => {
      if (ep !== "ALL" && g.epoch !== ep) return false;
      if (reg !== "ALL" && g.region !== reg) return false;
      if (fam !== "ALL" && g.family !== fam) return false;
      if (activePillar !== "ALL" && !g.pillars.includes(activePillar)) return false;
      if (q) {
        const hay = [g.name, g.native_name, g.origin_place, g.region, g.family, g.summary, g.legacy, ...g.ludemes].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCatalog() {
    const items = getFilteredGames();
    $("#catalog-count").textContent = `Showing ${items.length} of ${DATASET.games.length} verified human games`;

    const grid = $("#catalog-grid");
    if (!items.length) {
      grid.innerHTML = `
        <div class="folio-card" style="grid-column:1/-1;text-align:center;padding:2.5rem;">
          <h3>No games match your current filter</h3>
          <p class="folio-summary">Try broadening your search or resetting the filters.</p>
          <div><button class="btn-gold" onclick="window.AtlasUI.resetFilters()">Show All Games</button></div>
        </div>`;
      return;
    }

    grid.innerHTML = items.map(g => {
      const regCol = getRegionColor(g.region);
      const pinned = compareIds.includes(g.id);
      const plate = g.playable_id ? GAME_MUSEUM_PLATES[g.playable_id] : null;
      return `
        <article class="folio-card">
          <div>
            ${plate ? `
              <div class="folio-plate-banner" data-lightbox-key="${g.playable_id}" title="Inspect full-size museum painting">
                <img src="${plate.src}" alt="${plate.title} — Hand-Painted Museum Plate" loading="lazy" />
              </div>` : ""}
            <div class="folio-card-top">
              <span class="folio-date">${g.date_display} • Epoch ${g.epoch}</span>
              <span class="folio-region-tag" style="background:${regCol}33;border-color:${regCol}">${g.region}</span>
            </div>
            <h3>${g.name}</h3>
            <div class="folio-native">${g.native_name || g.origin_place} — ${g.family}</div>
            <p class="folio-summary" style="margin-top:0.55rem;">${g.summary}</p>
            <div class="ludeme-tags" style="margin-top:0.7rem;">
              ${g.pillars.map(p => `<span class="ludeme-tag">${p}</span>`).join("")}
              ${g.ludemes.slice(0, 2).map(l => `<span class="ludeme-tag">${l}</span>`).join("")}
            </div>
          </div>
          <div class="folio-card-foot">
            <button class="card-link-btn" data-inspect-id="${g.id}">Inspect Ludemes &rarr;</button>
            <div style="display:flex;gap:0.45rem;align-items:center;">
              ${g.playable_id ? `<button class="play-now-badge" data-play-id="${g.playable_id}">▶ Play Live</button>` : ""}
              <button class="pin-btn ${pinned ? "is-pinned" : ""}" data-pin-id="${g.id}">${pinned ? "Pinned" : "+ Compare"}</button>
            </div>
          </div>
        </article>`;
    }).join("");

    $$("[data-inspect-id]").forEach(btn => { btn.onclick = () => openInspector(btn.dataset.inspectId); });
    $$("[data-lightbox-key]").forEach(el => { el.onclick = () => openPlateLightbox(el.dataset.lightboxKey); });
    $$("[data-play-id]").forEach(btn => {
      btn.onclick = () => {
        switchView("arena");
        initArena(btn.dataset.playId);
      };
    });
    $$("[data-pin-id]").forEach(btn => { btn.onclick = () => toggleCompare(btn.dataset.pinId); });
  }

  function openInspector(id) {
    const g = DATASET.games.find(x => x.id === id);
    if (!g) return;
    const ep = DATASET.epochs.find(e => e.id === g.epoch);
    const plate = g.playable_id ? GAME_MUSEUM_PLATES[g.playable_id] : null;
    $("#modal-body").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:start;gap:1rem;border-bottom:1.5px solid var(--gold-dim);padding-bottom:0.85rem;">
        <div>
          <div style="font-size:0.82rem;color:var(--gold-bright);font-weight:700;">Epoch ${ep.id}: ${ep.name} • ${g.family}</div>
          <h2 style="font-size:1.75rem;margin-top:0.2rem;">${g.name}</h2>
          <div style="font-size:0.9rem;color:var(--parchment-ink);margin-top:0.2rem;">${g.date_display} • ${g.origin_place} (${g.region})</div>
        </div>
        <button class="pin-btn" onclick="window.AtlasUI.closeModal()">Close</button>
      </div>
      ${plate ? `
        <figure class="museum-plate-figure" style="margin-top:1rem;">
          <button class="museum-plate-btn" onclick="window.AtlasUI.openPlateLightbox('${g.playable_id}')">
            <img class="museum-plate-img" src="${plate.src}" alt="${plate.title} — Hand-Painted Museum Plate" />
          </button>
          <figcaption class="museum-plate-bar">
            <span>${plate.caption}</span>
            <span class="museum-plate-zoom">Inspect Full Painting ↗</span>
          </figcaption>
        </figure>` : ""}
      <p style="margin-top:1rem;font-size:1rem;">${g.summary}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.85rem;margin-top:1rem;">
        <div class="law-card">
          <div style="font-size:0.8rem;color:var(--gold-bright);font-weight:700;">CORE LUDEMES (MECHANICS)</div>
          <ul style="margin:0.5rem 0 0;padding-left:1.15rem;font-size:0.9rem;">
            ${g.ludemes.map(l => `<li>${l}</li>`).join("")}
          </ul>
        </div>
        <div class="law-card">
          <div style="font-size:0.8rem;color:var(--gold-bright);font-weight:700;">LUDOLOGY &amp; EVIDENCE</div>
          <div style="margin-top:0.5rem;font-size:0.9rem;">
            <div><strong>Medium:</strong> ${g.medium}</div>
            <div><strong>Players:</strong> ${g.players}</div>
            <div><strong>Caillois:</strong> ${g.pillars.join(", ")} (${g.spectrum})</div>
            <div><strong>Dating:</strong> ${g.evidence}</div>
          </div>
        </div>
      </div>
      <div class="dossier-thesis" style="margin-top:1.1rem;margin-bottom:1rem;">
        <strong>Historical Legacy:</strong> ${g.legacy}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
        <span style="font-size:0.86rem;color:var(--parchment-ink);">Phylogenetic Lineage: <strong>${g.lineage}</strong></span>
        <div style="display:flex;gap:0.6rem;">
          ${g.playable_id ? `<button class="btn-gold" onclick="window.AtlasUI.closeModal();window.AtlasUI.launchGame('${g.playable_id}')">▶ Play Live in Ancient Arena</button>` : ""}
          <button class="btn-lapis" onclick="window.AtlasUI.toggleCompare('${g.id}');window.AtlasUI.openInspector('${g.id}')">
            ${compareIds.includes(g.id) ? "Remove from Compare" : "Pin to Comparator"}
          </button>
        </div>
      </div>
    `;
    $("#inspector-modal").classList.remove("hidden");
  }

  function closeModal() {
    $("#inspector-modal").classList.add("hidden");
  }

  // ── ALL 15 BESPOKE HAND-PAINTED MUSEUM GAME PLATES ──
  const GAME_MUSEUM_PLATES = {
    ur: { src: "assets/painted_game_ur.jpg", title: "The Royal Game of Ur", caption: "Lapis lazuli, carnelian & mother-of-pearl rosettes • Sumeria, c. 2600 BCE", kind: "arena" },
    senet: { src: "assets/painted_game_senet.jpg", title: "Senet", caption: "Ebony, ivory & turquoise faience 30-square chest • Ancient Egypt, c. 3100 BCE", kind: "arena" },
    hnefatafl: { src: "assets/painted_game_hnefatafl.jpg", title: "Hnefatafl (Brandubh 7×7)", caption: "Carved oak, Norse knotwork & bone king on cobalt wool • Viking Age", kind: "arena" },
    oware: { src: "assets/painted_game_oware.jpg", title: "Oware (Abapa)", caption: "Akan mahogany vessel, brass rosettes & emerald seeds on kente silk • West Africa", kind: "arena" },
    patolli: { src: "assets/painted_game_patolli.jpg", title: "Patolli", caption: "Cochineal-trimmed reed cross mat, turquoise stones & casting beans • Mesoamerica", kind: "arena" },
    konane: { src: "assets/painted_game_konane.jpg", title: "Kōnane", caption: "Carved volcanic basalt papamū, coral pebbles & lava stones • Hawai'i", kind: "arena" },
    go9: { src: "assets/painted_game_go9.jpg", title: "Go 9×9 (Weiqi / Baduk)", caption: "Golden kaya floor goban, slate & clamshell stones • East Asia", kind: "arena" },
    shogi5: { src: "assets/painted_game_shogi5.jpg", title: "Minishogi 5×5", caption: "Lacquered hinoki wood board, gilded pentagonal pieces & drop stands • Japan", kind: "arena" },
    fanorona: { src: "assets/painted_game_fanorona.jpg", title: "Fanorona 5×5", caption: "Madagascar rosewood, 24K brass diagonal lattice, jasper & moonstone • Merina Palace", kind: "arena" },
    puluc: { src: "assets/painted_game_puluc.jpg", title: "Puluc (Maya Bul)", caption: "Emerald-jade & obsidian stepped temple track with prisoner towers • Classic Maya", kind: "arena" },
    seed_ember: { src: "assets/painted_forge_of_twelve.jpg", title: "Seed & Ember: Forge of Twelve", caption: "Twelve hammered copper basins around a blazing furnace • NorthStar Prototype #1", kind: "lab" },
    kings_crossing: { src: "assets/painted_proto_kings_crossing.jpg", title: "King's Crossing", caption: "Lapis harbor, emerald marble bridges & 24K flagship escape • NorthStar Prototype #2", kind: "lab" },
    river_52: { src: "assets/painted_proto_river52.jpg", title: "River of Fifty-Two", caption: "Serpentine cobalt-enamel calendar track, leather cups & ruby hourglass • NorthStar Prototype #3", kind: "lab" },
    ghost_watch: { src: "assets/painted_proto_ghost_watch.jpg", title: "Ghost Watch", caption: "Moonlit manor floorplan, seven hammered-gold bells & lantern wisps • NorthStar Prototype #4", kind: "lab" },
    breath_arena: { src: "assets/painted_proto_breath_arena.jpg", title: "Breath of the Arena", caption: "Sunlit marble temple arena, 24K midline & golden reversal orb • NorthStar Prototype #5", kind: "lab" }
  };

  function openPlateLightbox(key) {
    const p = GAME_MUSEUM_PLATES[key];
    if (!p) return;
    const launchFn = p.kind === "lab"
      ? `window.AtlasUI.closePlateLightbox();window.AtlasUI.closeModal();window.AtlasUI.launchPrototype('${key}')`
      : `window.AtlasUI.closePlateLightbox();window.AtlasUI.closeModal();window.AtlasUI.launchGame('${key}')`;
    $("#plate-lightbox-body").innerHTML = `
      <img class="plate-lightbox-img" src="${p.src}" alt="${p.title} — Bespoke Museum Oil Painting" />
      <div class="plate-lightbox-foot">
        <div>
          <div style="font-size:0.78rem;color:var(--gold-bright);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Bespoke Hand-Painted Museum Plate</div>
          <h3 style="font-size:1.35rem;margin:0.15rem 0 0;color:var(--ivory);">${p.title}</h3>
          <div style="font-size:0.86rem;color:var(--parchment-ink);margin-top:0.15rem;">${p.caption}</div>
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <button class="btn-gold" onclick="${launchFn}">▶ Play ${p.title}</button>
          <button class="btn-lapis" onclick="window.AtlasUI.closePlateLightbox()">Close</button>
        </div>
      </div>
    `;
    $("#plate-lightbox").classList.remove("hidden");
  }

  function closePlateLightbox() {
    $("#plate-lightbox").classList.add("hidden");
  }

  // ── PLAYABLE ANCIENT ARENA ──
  function initArena(gameId) {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    currentArenaId = gameId;
    arenaEngine = window.AncientGamesArena.create(gameId);
    const frame = $("#view-arena .arena-frame");
    const plate = GAME_MUSEUM_PLATES[gameId];
    if (frame && plate) {
      frame.style.backgroundImage = `linear-gradient(180deg, rgba(5, 5, 8, 0.36), rgba(5, 5, 8, 0.62)), url("${plate.src}")`;
    }
    renderArenaSelector();
    renderArenaRules();
    refreshArenaBoard();
  }

  function renderArenaSelector() {
    const order = ["ur", "senet", "hnefatafl", "oware", "patolli", "konane", "go9", "shogi5", "fanorona", "puluc"];
    const eras = {
      ur: "c. 2600 BCE • Iraq",
      senet: "c. 3100 BCE • Egypt",
      hnefatafl: "c. 400 CE • Nordic",
      oware: "c. 300 CE • Africa",
      patolli: "c. 200 BCE • Aztec",
      konane: "Pre-1778 • Hawai'i",
      go9: "548 BCE • China",
      shogi5: "16th c. • Japan",
      fanorona: "c. 1600 • Madagascar",
      puluc: "Maya • Belize"
    };
    $("#arena-selector").innerHTML = order.map(id => {
      const m = window.AncientGamesArena.META[id];
      const plate = GAME_MUSEUM_PLATES[id];
      const bgStyle = plate ? `style="background-image:url('${plate.src}')"` : "";
      return `
        <button class="arena-game-btn ${id === currentArenaId ? "is-active" : ""}" data-arena-pick="${id}" ${bgStyle}>
          <span class="ag-name">${m.title.replace("The ", "")}</span>
          <span class="ag-era">${eras[id]}</span>
        </button>`;
    }).join("");
    $$("[data-arena-pick]").forEach(btn => { btn.onclick = () => initArena(btn.dataset.arenaPick); });
  }

  function renderArenaRules() {
    const m = window.AncientGamesArena.META[currentArenaId];
    const plate = GAME_MUSEUM_PLATES[currentArenaId];
    const muted = window.AncientGamesArena.SoundFX.isMuted();
    $("#arena-rules-panel").innerHTML = `
      ${plate ? `
        <figure class="museum-plate-figure">
          <button class="museum-plate-btn" id="arena-plate-zoom-btn" title="View full-size museum painting">
            <img class="museum-plate-img" src="${plate.src}" alt="${plate.title} — Hand-Painted Museum Plate" />
          </button>
          <figcaption class="museum-plate-bar">
            <span>${plate.caption}</span>
            <span class="museum-plate-zoom">Full Painting ↗</span>
          </figcaption>
        </figure>` : ""}
      <div>
        <div style="font-size:0.8rem;color:var(--gold-bright);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Live Playable Simulation</div>
        <h2 style="font-size:1.5rem;margin-top:0.2rem;">${m.title}</h2>
        <div style="font-size:0.86rem;color:var(--parchment-ink);margin-top:0.15rem;">${m.subtitle}</div>
      </div>
      <div class="arena-controls-bar">
        <button class="btn-gold" id="arena-reset-btn">New Match</button>
        <button class="btn-lapis" id="arena-mode-btn">${arenaMode === "ai" ? "Mode: vs. Smart AI" : "Mode: 2-Player Hotseat"}</button>
        <button class="btn-lapis" id="arena-mute-btn">${muted ? "Audio: Muted" : "Audio: Tactile On"}</button>
      </div>
      <div style="border-top:1px solid rgba(230,184,76,0.28);padding-top:0.85rem;">
        <h3 style="font-size:1.05rem;color:var(--gold-bright);margin-bottom:0.5rem;">Authentic Historical Rules</h3>
        <ul style="margin:0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.9rem;">
          ${m.rules.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </div>
    `;
    const zBtn = $("#arena-plate-zoom-btn");
    if (zBtn) zBtn.onclick = () => openPlateLightbox(currentArenaId);
    $("#arena-reset-btn").onclick = () => initArena(currentArenaId);
    $("#arena-mode-btn").onclick = () => {
      arenaMode = arenaMode === "ai" ? "2p" : "ai";
      renderArenaRules();
      refreshArenaBoard();
    };
    $("#arena-mute-btn").onclick = () => {
      window.AncientGamesArena.SoundFX.toggleMute();
      renderArenaRules();
    };
  }

  function refreshArenaBoard() {
    const stage = $("#arena-stage");
    arenaEngine.render(stage, refreshArenaBoard, arenaMode);
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    if (arenaMode === "ai" && !arenaEngine.state.winner && arenaEngine.state.turn === 2) {
      aiTimer = setTimeout(() => {
        arenaEngine.aiStep();
        refreshArenaBoard();
      }, 520);
    }
  }

  // ── NORTHSTAR ORIGINAL PLAYABLE PROTOTYPE LAB ──
  function initLab(protoId) {
    if (labTimer) { clearTimeout(labTimer); labTimer = null; }
    currentLabId = protoId;
    labEngine = window.NorthStarPrototypes.create(protoId);
    const frame = $("#view-lab .arena-frame");
    const plate = GAME_MUSEUM_PLATES[protoId];
    if (frame && plate) {
      frame.style.backgroundImage = `linear-gradient(180deg, rgba(5, 5, 8, 0.36), rgba(5, 5, 8, 0.62)), url("${plate.src}")`;
    }
    renderLabSelector();
    renderLabRules();
    refreshLabBoard();
  }

  function renderLabSelector() {
    const order = ["seed_ember", "kings_crossing", "river_52", "ghost_watch", "breath_arena"];
    $("#lab-selector").innerHTML = order.map(id => {
      const m = window.NorthStarPrototypes.META[id];
      const plate = GAME_MUSEUM_PLATES[id];
      const bgStyle = plate ? `style="background-image:url('${plate.src}')"` : "";
      return `
        <button class="arena-game-btn ${id === currentLabId ? "is-active" : ""}" data-lab-pick="${id}" ${bgStyle}>
          <span class="ag-name">★ ${m.title}</span>
          <span class="ag-era">${m.subtitle.replace("NorthStar Prototype ", "")}</span>
        </button>`;
    }).join("");
    $$("[data-lab-pick]").forEach(btn => { btn.onclick = () => initLab(btn.dataset.labPick); });
  }

  function renderLabRules() {
    const m = window.NorthStarPrototypes.META[currentLabId];
    const plate = GAME_MUSEUM_PLATES[currentLabId];
    const isDuel = currentLabId === "kings_crossing";
    $("#lab-rules-panel").innerHTML = `
      ${plate ? `
        <figure class="museum-plate-figure">
          <button class="museum-plate-btn" id="lab-plate-zoom-btn" title="View full-size museum painting">
            <img class="museum-plate-img" src="${plate.src}" alt="${plate.title} — Hand-Painted Museum Plate" />
          </button>
          <figcaption class="museum-plate-bar">
            <span>${plate.caption}</span>
            <span class="museum-plate-zoom">Full Painting ↗</span>
          </figcaption>
        </figure>` : ""}
      <div>
        <div style="font-size:0.8rem;color:var(--gold-bright);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">NorthStar Playable Prototype</div>
        <h2 style="font-size:1.55rem;margin-top:0.2rem;">${m.title}</h2>
        <div style="font-size:0.84rem;color:var(--parchment-ink);margin-top:0.2rem;"><strong>Ancestral DNA:</strong> ${m.dna}</div>
      </div>
      <div class="arena-controls-bar">
        <button class="btn-gold" id="lab-reset-btn">New Run / Match</button>
        ${isDuel ? `<button class="btn-lapis" id="lab-mode-btn">${labMode === "ai" ? "Mode: vs. Smart AI" : "Mode: 2-Player Hotseat"}</button>` : ""}
      </div>
      <div style="border-top:1px solid rgba(230,184,76,0.28);padding-top:0.85rem;">
        <h3 style="font-size:1.05rem;color:var(--gold-bright);margin-bottom:0.5rem;">How to Play</h3>
        <ul style="margin:0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.9rem;">
          ${m.rules.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </div>
    `;
    const zBtn = $("#lab-plate-zoom-btn");
    if (zBtn) zBtn.onclick = () => openPlateLightbox(currentLabId);
    $("#lab-reset-btn").onclick = () => initLab(currentLabId);
    const modeBtn = $("#lab-mode-btn");
    if (modeBtn) modeBtn.onclick = () => {
      labMode = labMode === "ai" ? "2p" : "ai";
      renderLabRules();
      refreshLabBoard();
    };
  }

  function refreshLabBoard() {
    const stage = $("#lab-stage");
    labEngine.render(stage, refreshLabBoard, labMode);
    if (labTimer) { clearTimeout(labTimer); labTimer = null; }
    if (currentLabId === "kings_crossing" && labMode === "ai" && !labEngine.state.winner && labEngine.state.turn === 2) {
      labTimer = setTimeout(() => {
        labEngine.aiStep();
        refreshLabBoard();
      }, 520);
    }
  }

  // ── PHYLOGENETIC LINEAGES ──
  function renderLineages() {
    $("#lineage-tabs").innerHTML = DATASET.lineages.map(l => `
      <button class="pillar-chip ${l.id === activeLineageId ? "is-active" : ""}" data-lin-id="${l.id}">${l.name}</button>
    `).join("");
    $$("[data-lin-id]").forEach(btn => {
      btn.onclick = () => { activeLineageId = btn.dataset.linId; renderLineages(); };
    });

    const lin = DATASET.lineages.find(l => l.id === activeLineageId);
    const nodes = lin.chain.map(id => DATASET.games.find(g => g.id === id)).filter(Boolean);
    $("#lineage-stage").innerHTML = `
      <div class="dossier-thesis">
        <strong style="color:var(--gold-bright);">${lin.name} Lineage:</strong> ${lin.thesis}
      </div>
      <div class="lineage-chain">
        ${nodes.map((g, i) => `
          <div class="lineage-node">
            <div class="lineage-step-num">${i + 1}</div>
            <div class="lineage-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                <div>
                  <span style="font-size:0.82rem;color:var(--gold-bright);font-weight:700;">${g.date_display} • ${g.region}</span>
                  <h3 style="font-size:1.2rem;margin-top:0.15rem;">${g.name}</h3>
                </div>
                <div style="display:flex;gap:0.5rem;">
                  ${g.playable_id ? `<button class="play-now-badge" onclick="window.AtlasUI.launchGame('${g.playable_id}')">▶ Play</button>` : ""}
                  <button class="pin-btn" onclick="window.AtlasUI.openInspector('${g.id}')">Inspect</button>
                </div>
              </div>
              <p style="margin:0.55rem 0 0.65rem;font-size:0.93rem;">${g.legacy}</p>
              <div class="ludeme-tags">${g.ludemes.map(ld => `<span class="ludeme-tag">${ld}</span>`).join("")}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ── 4 BRANCH DOSSIERS ──
  function renderDossiers() {
    $("#dossier-toc").innerHTML = DATASET.deep_dives.map(d => `
      <button class="dossier-toc-btn ${d.id === activeDossierId ? "is-active" : ""}" data-dos-id="${d.id}">
        <div style="font-size:0.74rem;color:var(--gold-bright);font-weight:700;">${d.kicker}</div>
        <div style="font-family:var(--font-serif);font-weight:700;font-size:0.98rem;margin-top:0.2rem;color:var(--ivory);">${d.title}</div>
      </button>
    `).join("");

    $$("[data-dos-id]").forEach(btn => {
      btn.onclick = () => { activeDossierId = btn.dataset.dosId; renderDossiers(); };
    });

    const d = DATASET.deep_dives.find(x => x.id === activeDossierId);
    $("#dossier-article").innerHTML = `
      <div style="font-size:0.84rem;color:var(--gold-bright);font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">${d.kicker}</div>
      <h2 style="font-size:clamp(1.6rem,3vw,2.25rem);margin-top:0.35rem;">${d.title}</h2>
      <div style="font-size:0.95rem;color:var(--parchment-ink);margin-top:0.3rem;">${d.subtitle}</div>
      <div class="dossier-thesis"><strong>Core Thesis:</strong> ${d.thesis}</div>
      ${d.sections.map(s => `
        <section style="margin-bottom:1.65rem;">
          <h3 style="font-size:1.3rem;color:var(--gold-bright);margin-bottom:0.5rem;">${s.heading}</h3>
          ${s.body ? `<p>${fmt(s.body)}</p>` : ""}
          ${s.bullets ? `<ul style="padding-left:1.3rem;display:flex;flex-direction:column;gap:0.5rem;">${s.bullets.map(b => `<li>${fmt(b)}</li>`).join("")}</ul>` : ""}
        </section>
      `).join("")}
    `;
  }

  // ── NORTHSTAR PLAYBOOK ──
  function renderPlaybook() {
    const pb = DATASET.playbook;
    $("#playbook-stage").innerHTML = `
      <div class="dossier-thesis">
        <strong style="color:var(--gold-bright);">${pb.title}</strong> — ${pb.subtitle}
      </div>
      <h2 style="font-size:1.7rem;color:var(--gold-bright);">Part I: 12 Timeless Laws Distilled from 9,000 Years of Play</h2>
      <div class="laws-grid">
        ${pb.laws.map(l => `
          <div class="law-card">
            <div class="law-num">${l.num}</div>
            <h3 style="font-size:1.12rem;margin-top:0.25rem;">${l.name}</h3>
            <div style="font-size:0.8rem;color:var(--gold-bright);margin:0.3rem 0 0.5rem;">${l.ancestors}</div>
            <p style="font-size:0.9rem;margin:0;">${fmt(l.principle)}</p>
          </div>
        `).join("")}
      </div>

      <h2 style="font-size:1.7rem;color:var(--gold-bright);margin-bottom:1rem;">Part II: 5 Original NorthStar Game Blueprints</h2>
      <div class="blueprints-grid">
        ${pb.blueprints.map(bp => `
          <article class="blueprint-card">
            <div style="font-size:0.78rem;color:var(--gold-bright);font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">${bp.genre}</div>
            <h3 style="font-size:1.45rem;">${bp.name}</h3>
            <div style="font-size:0.94rem;color:var(--parchment-ink);font-style:italic;">${bp.tagline}</div>
            <div class="ludeme-tags">${bp.ancestral_dna.map(a => `<span class="ludeme-tag">${a}</span>`).join("")}</div>
            <p style="font-size:0.93rem;margin:0.2rem 0;"><strong>Core Loop:</strong> ${fmt(bp.core_loop)}</p>
            <p style="font-size:0.88rem;color:var(--parchment-ink);margin:0;"><strong>Material Aesthetic (Rule 67):</strong> ${fmt(bp.materials)}</p>
            <p style="font-size:0.88rem;color:var(--emerald-bright);margin:0;"><strong>Replay Hook:</strong> ${fmt(bp.why_second_round)}</p>
            ${({ bp_01: "kings_crossing", bp_02: "seed_ember", bp_03: "river_52", bp_04: "ghost_watch", bp_05: "breath_arena" })[bp.id] ? `<div><button class="btn-gold" style="margin-top:0.4rem;" onclick="window.AtlasUI.launchPrototype('${({ bp_01: "kings_crossing", bp_02: "seed_ember", bp_03: "river_52", bp_04: "ghost_watch", bp_05: "breath_arena" })[bp.id]}')">▶ Play ${bp.name} Prototype Live</button></div>` : ""}
          </article>
        `).join("")}
      </div>
    `;
  }

  // ── COMPARATOR ──
  function toggleCompare(id) {
    if (compareIds.includes(id)) {
      compareIds = compareIds.filter(x => x !== id);
    } else {
      if (compareIds.length >= 3) compareIds.shift();
      compareIds.push(id);
    }
    updateCompareCount();
    renderCatalog();
    renderCompare();
  }

  function updateCompareCount() {
    $("#compare-badge").textContent = compareIds.length;
  }

  function renderCompare() {
    const grid = $("#compare-grid");
    if (!compareIds.length) {
      grid.innerHTML = `<div class="folio-card" style="grid-column:1/-1;text-align:center;">Pin up to 3 games from the Atlas or choose a curated preset above.</div>`;
      return;
    }
    grid.innerHTML = compareIds.map(id => {
      const g = DATASET.games.find(x => x.id === id);
      if (!g) return "";
      return `
        <div class="blueprint-card">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div>
              <div style="font-size:0.8rem;color:var(--gold-bright);font-weight:700;">${g.date_display} • Epoch ${g.epoch}</div>
              <h3 style="font-size:1.35rem;margin-top:0.2rem;">${g.name}</h3>
              <div style="font-size:0.84rem;color:var(--parchment-ink);">${g.region} • ${g.family}</div>
            </div>
            <button class="pin-btn" onclick="window.AtlasUI.toggleCompare('${g.id}')">Remove</button>
          </div>
          <div style="font-size:0.88rem;display:flex;flex-direction:column;gap:0.3rem;">
            <div><strong>Medium:</strong> ${g.medium}</div>
            <div><strong>Caillois:</strong> ${g.pillars.join(", ")} (${g.spectrum})</div>
            <div><strong>Lineage:</strong> ${g.lineage}</div>
            <div><strong>Evidence:</strong> ${g.evidence}</div>
          </div>
          <div class="ludeme-tags">${g.ludemes.map(l => `<span class="ludeme-tag">${l}</span>`).join("")}</div>
          <p style="font-size:0.9rem;margin:0;">${g.summary}</p>
          <div style="font-size:0.86rem;color:var(--parchment-ink);border-top:1px solid rgba(230,184,76,0.25);padding-top:0.65rem;">
            <strong>Legacy:</strong> ${g.legacy}
          </div>
        </div>`;
    }).join("");
  }

  // ── 12-MONTH AUSPICIOUS CALENDAR & OCCASIONS FINDER ──
  function renderAuspiciousCalendar() {
    if (!DATASET.auspicious_calendar) return;
    const months = DATASET.auspicious_calendar.months;
    const rhythms = DATASET.auspicious_calendar.daily_rhythms;
    const gameMap = new Map(DATASET.games.map(g => [g.id, g]));

    $("#calendar-month-strip").innerHTML = months.map(m => `
      <button class="month-btn ${m.month_num === activeMonthNum ? "is-active" : ""}" data-cal-m="${m.month_num}">
        <span class="m-abbr">${m.abbr}</span>
        <span class="m-sea">${m.season.split(" ")[0]}</span>
      </button>
    `).join("");

    $$("[data-cal-m]").forEach(btn => {
      btn.onclick = () => { activeMonthNum = Number(btn.dataset.calM); renderAuspiciousCalendar(); };
    });

    const cur = months.find(m => m.month_num === activeMonthNum) || months[0];
    $("#calendar-month-detail").innerHTML = `
      <div class="blueprint-card" style="border-color:${cur.color};">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0.75rem;border-bottom:1.5px solid rgba(230,184,76,0.3);padding-bottom:0.75rem;">
          <div>
            <div style="font-size:0.82rem;color:var(--gold-bright);font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Month ${String(cur.month_num).padStart(2, "0")} • ${cur.season}</div>
            <h3 style="font-size:1.75rem;margin-top:0.15rem;">${cur.name} — Auspicious Activities &amp; Play</h3>
          </div>
          <div style="font-size:0.85rem;color:var(--parchment-ink);">${cur.astronomical}</div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-top:0.35rem;">
          <div class="law-card">
            <div style="font-size:0.78rem;color:var(--gold-bright);font-weight:700;">NORTHSTAR ALMANAC HOLIDAY CROSS-REFERENCE</div>
            <p style="font-size:0.9rem;margin:0.45rem 0 0;">${cur.almanac_xref}</p>
          </div>
          <div class="law-card">
            <div style="font-size:0.78rem;color:var(--emerald-bright);font-weight:700;">EMPIRICAL SCIENCE &amp; CHRONOBIOLOGY</div>
            <p style="font-size:0.9rem;margin:0.45rem 0 0;">${cur.science_anchor}</p>
          </div>
          <div class="law-card">
            <div style="font-size:0.78rem;color:var(--turquoise);font-weight:700;">HISTORICAL CULTURAL ALMANAC HERITAGE</div>
            <p style="font-size:0.9rem;margin:0.45rem 0 0;">${cur.cultural_tradition}</p>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:1.25rem;margin-top:0.5rem;">
          <div class="law-card">
            <div style="font-size:0.82rem;color:var(--gold-bright);font-weight:700;margin-bottom:0.5rem;">MOST AUSPICIOUS ACTIVITIES IN ${cur.name.toUpperCase()}</div>
            <ul style="margin:0;padding-left:1.2rem;display:flex;flex-direction:column;gap:0.4rem;font-size:0.92rem;">
              ${cur.auspicious_activities.map(a => `<li>${a}</li>`).join("")}
            </ul>
          </div>
          <div class="law-card">
            <div style="font-size:0.82rem;color:var(--gold-bright);font-weight:700;margin-bottom:0.5rem;">TOP GAMES FOR ${cur.name.toUpperCase()} (CLICK TO INSPECT OR PLAY)</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${cur.top_games.map(gid => {
                const g = gameMap.get(gid);
                if (!g) return "";
                return g.playable_id
                  ? `<button class="play-now-badge" onclick="window.AtlasUI.launchGame('${g.playable_id}')">▶ ${g.name}</button>`
                  : `<button class="pin-btn" onclick="window.AtlasUI.openInspector('${g.id}')">${g.name}</button>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    $("#daily-chrono-grid").innerHTML = rhythms.map(w => `
      <div class="law-card">
        <h4 style="font-size:1.1rem;color:var(--gold-bright);">${w.window}</h4>
        <p style="font-size:0.84rem;color:var(--parchment-ink);margin:0.35rem 0 0.55rem;">${w.science}</p>
        <ul style="margin:0 0 0.65rem;padding-left:1.15rem;font-size:0.88rem;">
          ${w.auspicious_activities.map(a => `<li>${a}</li>`).join("")}
        </ul>
        <div class="ludeme-tags">
          ${w.best_games.map(gid => {
            const g = gameMap.get(gid);
            return g ? `<button class="pin-btn" onclick="window.AtlasUI.openInspector('${g.id}')">${g.name}</button>` : "";
          }).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderOccasions() {
    if (!DATASET.occasions) return;
    const gameMap = new Map(DATASET.games.map(g => [g.id, g]));
    const filtered = DATASET.occasions.filter(o => {
      if (activeOccCat !== "ALL" && o.category !== activeOccCat) return false;
      if (activeOccSize !== "ALL" && !o.group_sizes.includes(activeOccSize)) return false;
      if (occZeroGearOnly && !o.zero_gear) return false;
      return true;
    });

    const grid = $("#occasions-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="folio-card" style="grid-column:1/-1;text-align:center;">No occasions match that exact combination — try loosening Group Size or Zero-Gear filter.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(o => `
      <article class="blueprint-card" style="border-color:${o.accent};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span style="font-size:0.78rem;color:var(--gold-bright);font-weight:700;text-transform:uppercase;">${o.category} • ${o.when}</span>
          ${o.zero_gear ? `<span class="ludeme-tag" style="border-color:var(--emerald-bright);color:var(--emerald-bright);">0-Gear Option</span>` : ""}
        </div>
        <h3 style="font-size:1.35rem;">${o.name}</h3>
        <div style="font-size:0.88rem;color:var(--parchment-ink);font-style:italic;">${o.vibe}</div>
        <ul style="margin:0.3rem 0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.88rem;">
          ${o.picks.map(pk => {
            const g = gameMap.get(pk.game_id);
            if (!g) return "";
            const act = g.playable_id
              ? `<button class="play-now-badge" style="padding:2px 7px;font-size:0.74rem;margin-left:4px;" onclick="window.AtlasUI.launchGame('${g.playable_id}')">▶ Play</button>`
              : `<button class="card-link-btn" style="font-size:0.78rem;margin-left:4px;" onclick="window.AtlasUI.openInspector('${g.id}')">Inspect</button>`;
            return `<li><strong>${g.name}</strong>${act} — ${pk.why}</li>`;
          }).join("")}
        </ul>
        <div style="font-size:0.84rem;color:var(--gold-bright);border-top:1px solid rgba(230,184,76,0.22);padding-top:0.55rem;">
          <strong>Host Tip:</strong> <span style="color:var(--parchment-ink);">${o.host_tip}</span>
        </div>
      </article>
    `).join("");
  }

  // ── NAVIGATION & PUBLIC API ──
  function switchView(view) {
    activeView = view;
    const hero = $(".hero-mural");
    if (hero) hero.style.display = view === "atlas" ? "" : "none";
    ["atlas", "arena", "lab", "calendar", "lineages", "dossiers", "playbook", "compare"].forEach(v => {
      const sec = $(`#view-${v}`);
      if (sec) sec.classList.toggle("hidden", v !== view);
      const tab = $(`#tab-${v}`);
      if (tab) tab.classList.toggle("is-active", v === view);
    });
    if (view === "compare") renderCompare();
    if (view === "arena" && !arenaEngine) initArena(currentArenaId);
    if (view === "lab" && !labEngine) initLab(currentLabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setPillar(pillar) {
    activePillar = pillar;
    $$("[data-pillar-pick]").forEach(b => b.classList.toggle("is-active", b.dataset.pillarPick === pillar));
    renderCatalog();
  }

  function resetFilters() {
    $("#search-input").value = "";
    $("#filter-epoch").value = "ALL";
    $("#filter-region").value = "ALL";
    $("#filter-family").value = "ALL";
    setPillar("ALL");
    renderEpochStrip();
  }

  window.AtlasUI = {
    switchView,
    setPillar,
    resetFilters,
    openInspector,
    closeModal,
    openPlateLightbox,
    closePlateLightbox,
    toggleCompare,
    loadPreset(ids) { compareIds = [...ids]; updateCompareCount(); renderCompare(); },
    launchGame(id) { switchView("arena"); initArena(id); },
    launchPrototype(id) { switchView("lab"); initLab(id); }
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closePlateLightbox(); closeModal(); }
  });

  document.addEventListener("DOMContentLoaded", () => {
    $("#search-input").addEventListener("input", renderCatalog);
    $("#filter-epoch").addEventListener("change", () => { renderEpochStrip(); renderCatalog(); });
    $("#filter-region").addEventListener("change", renderCatalog);
    $("#filter-family").addEventListener("change", renderCatalog);
    $$("[data-pillar-pick]").forEach(btn => { btn.onclick = () => setPillar(btn.dataset.pillarPick); });
    $$("[data-occ-cat]").forEach(btn => {
      btn.onclick = () => {
        activeOccCat = btn.dataset.occCat;
        $$("[data-occ-cat]").forEach(b => b.classList.toggle("is-active", b.dataset.occCat === activeOccCat));
        renderOccasions();
      };
    });
    $$("[data-occ-size]").forEach(btn => {
      btn.onclick = () => {
        activeOccSize = btn.dataset.occSize;
        $$("[data-occ-size]").forEach(b => b.classList.toggle("is-active", b.dataset.occSize === activeOccSize));
        renderOccasions();
      };
    });
    const zgBtn = $("#occ-zero-gear-btn");
    if (zgBtn) zgBtn.onclick = () => {
      occZeroGearOnly = !occZeroGearOnly;
      zgBtn.classList.toggle("is-active", occZeroGearOnly);
      renderOccasions();
    };
    boot();
  });
})();
