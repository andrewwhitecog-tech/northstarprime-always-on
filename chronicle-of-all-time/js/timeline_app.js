/* ============================================================================
 * CHRONICLE OF ALL TIME — Synchronized Multi-Lane History Atlas Engine
 * Handles dual-scale timeline projection, live six-region simultaneity,
 * interactive world map + active trade arcs, painted analog dials,
 * primary-source Oracle Codex, and side-by-side two-year comparison.
 * ============================================================================ */
(function () {
  "use strict";

  const SPAN_START = -3500;
  const SPAN_END = 2026;
  const BASE_TIMELINE_WIDTH = 3980; // Exact native 5.04:1 aspect ratio at 790px height -> ZERO stretching!
  const STAGE_HEIGHT = 790;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Verified cross-continental historical convergence & split veins connecting the 6 organic branches
  const CONVERGENCE_BRANCHES = [
    { name: "Bronze Lapis & Tin Vein", year1: -2500, r1: 3, year2: -1750, r2: 1, color: "#e5be53" },
    { name: "Nile–Levant Diplomacy", year1: -1550, r1: 0, year2: -1259, r2: 1, color: "#FF6B00" },
    { name: "Phoenician–Greek Alphabet", year1: -1050, r1: 1, year2: -776, r2: 2, color: "#4f8cc9" },
    { name: "Hellenistic Synthesis", year1: -331, r1: 2, year2: -240, r2: 0, color: "#4f8cc9" },
    { name: "Alexander → Maurya Bridge", year1: -326, r1: 1, year2: -268, r2: 3, color: "#FF00CC" },
    { name: "Silk Road East–Central Vein", year1: -138, r1: 4, year2: 105, r2: 3, color: "#FF00CC" },
    { name: "Silk Road Persia–Rome Vein", year1: 50, r1: 3, year2: 200, r2: 2, color: "#e5be53" },
    { name: "Indian Ocean Monsoon Arc", year1: 150, r1: 0, year2: 500, r2: 3, color: "#3ca874" },
    { name: "Trans-Saharan Gold Artery", year1: 450, r1: 0, year2: 859, r2: 1, color: "#e5be53" },
    { name: "Papermaking Westward Vein", year1: 751, r1: 4, year2: 820, r2: 1, color: "#4f8cc9" },
    { name: "Viking Atlantic Crossing", year1: 985, r1: 2, year2: 1021, r2: 5, color: "#B8FF00" },
    { name: "Pax Mongolica Eurasian Braid", year1: 1206, r1: 3, year2: 1279, r2: 4, color: "#FF6B00" },
    { name: "Pax Mongolica Westward Braid", year1: 1240, r1: 3, year2: 1325, r2: 2, color: "#FF6B00" },
    { name: "Zheng He Indian Ocean Arc", year1: 1405, r1: 4, year2: 1418, r2: 0, color: "#3ca874" },
    { name: "1492 Columbian Transatlantic Union", year1: 1492, r1: 2, year2: 1521, r2: 5, color: "#B8FF00" },
    { name: "Atlantic African–Americas Crossing", year1: 1526, r1: 0, year2: 1620, r2: 5, color: "#e5be53" },
    { name: "1571 Manila Galleon Transpacific", year1: 1571, r1: 5, year2: 1610, r2: 4, color: "#3ca874" },
    { name: "Global Steam & Telegraph Web", year1: 1858, r1: 2, year2: 1876, r2: 5, color: "#4f8cc9" },
    { name: "Meiji–Global Industrial Braid", year1: 1868, r1: 4, year2: 1905, r2: 2, color: "#3ca874" },
    { name: "Space & Digital Global Convergence", year1: 1969, r1: 5, year2: 2022, r2: 3, color: "#4f8cc9" },
    { name: "Global Fiber Mesh Union", year1: 1989, r1: 2, year2: 2024, r2: 0, color: "#e5be53" },
  ];

  /**
   * Organic river/branch center Y coordinate on the ONE unified 790px oil-style canvas.
   * Branches flow naturally with gentle harmonic waves, braid closer across Afro-Eurasia during
   * Silk Road centuries, and sweep all 6 continents together into global convergence after 1492 -> 2026!
   */
  function branchY(regionIdx, u) {
    const baseCenters = [126, 238, 350, 464, 576, 698];
    const centerMid = 418;
    // Gentle modern global convergence pull after 1492 (u > 0.62)
    const modernPull = u > 0.62 ? Math.pow((u - 0.62) / 0.38, 1.45) * 0.24 : 0;
    const base = baseCenters[regionIdx] * (1 - modernPull) + centerMid * modernPull;

    // Gentle organic sinusoidal river meanders (distinct phase per continent, zero overlap!)
    const phase = regionIdx * 1.18 + 0.4;
    const wave1 = Math.sin(u * Math.PI * 3.2 + phase) * 15;
    const wave2 = Math.cos(u * Math.PI * 6.0 - phase * 0.7) * 6;
    // Subtle Silk Road inward pull for Eurasia (regions 1,2,3,4) between u=0.28..0.58
    let silkPull = 0;
    if (regionIdx >= 1 && regionIdx <= 4 && u > 0.24 && u < 0.64) {
      const bell = Math.sin(((u - 0.24) / 0.4) * Math.PI);
      silkPull = (390 - baseCenters[regionIdx]) * 0.08 * bell;
    }
    return Math.round(base + wave1 + wave2 + silkPull);
  }

  // Accurate simplified world landmass polygons [lon, lat] for crisp stylized gold-and-indigo map
  const WORLD_POLYGONS = [
    // North & Central America
    [[-168,66],[-162,70],[-140,70],[-125,70],[-110,69],[-94,69],[-80,63],[-64,60],[-55,52],[-60,46],[-67,45],[-70,41],[-75,38],[-81,31],[-81,25],[-83,29],[-90,29],[-97,26],[-97,19],[-88,21],[-87,16],[-83,10],[-79,8],[-77,8],[-84,10],[-92,15],[-105,20],[-110,24],[-117,32],[-124,41],[-124,48],[-135,57],[-152,60],[-164,60],[-168,66]],
    // Greenland
    [[-52,60],[-42,60],[-20,70],[-18,81],[-45,83],[-68,77],[-54,68],[-52,60]],
    // South America
    [[-78,9],[-72,11],[-62,10],[-50,1],[-35,-6],[-38,-14],[-41,-22],[-48,-26],[-53,-34],[-65,-42],[-67,-54],[-73,-53],[-75,-46],[-71,-30],[-71,-18],[-81,-5],[-79,2],[-78,9]],
    // Europe (Mainland)
    [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,58],[5,61],[12,66],[20,70],[31,70],[42,67],[58,68],[60,52],[46,45],[38,45],[30,46],[28,41],[24,37],[19,40],[16,40],[13,45],[9,44],[4,43],[0,39],[-5,36],[-9,37]],
    // British Isles
    [[-6,50],[-3,55],[-5,58],[0,58],[1,52],[-2,50],[-6,50]],
    // Africa
    [[-17,15],[-13,28],[-6,35],[10,37],[12,33],[25,32],[32,31],[36,24],[43,12],[51,12],[49,4],[41,-2],[40,-14],[35,-24],[28,-33],[18,-34],[15,-26],[12,-16],[12,-6],[9,4],[2,6],[-8,5],[-16,11],[-17,15]],
    // Madagascar
    [[44,-25],[47,-25],[50,-15],[49,-12],[44,-18],[44,-25]],
    // Eurasia / Middle East / Asia
    [[26,40],[36,36],[35,31],[34,28],[43,13],[53,16],[59,22],[56,26],[49,30],[56,27],[66,25],[72,22],[77,8],[80,14],[88,22],[94,18],[98,16],[101,8],[104,1],[103,10],[109,12],[108,21],[118,24],[122,31],[120,38],[126,38],[129,35],[130,42],[141,53],[140,60],[162,60],[178,66],[160,70],[125,73],[95,76],[68,72],[60,68],[58,52],[46,45],[40,41],[26,40]],
    // Sri Lanka
    [[80,9],[82,7],[80,6],[79,8],[80,9]],
    // Japan
    [[130,31],[133,34],[140,36],[141,41],[145,44],[141,45],[139,38],[131,34],[130,31]],
    // Maritime SE Asia (Sumatra, Java, Borneo, Philippines)
    [[95,5],[105,-6],[106,-6],[97,5],[95,5]],
    [[106,-6],[115,-8],[114,-9],[106,-7],[106,-6]],
    [[109,1],[118,6],[119,-3],[112,-3],[109,1]],
    [[120,18],[126,8],[122,7],[120,14],[120,18]],
    // Australia
    [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-18],[153,-26],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113,-26],[114,-22]],
    // New Zealand
    [[173,-35],[178,-38],[174,-42],[168,-46],[166,-45],[173,-39],[173,-35]],
  ];

  const state = {
    dataset: null,
    currentYear: -508,
    windowYears: 50,
    scaleMode: "balanced", // "balanced" | "linear"
    zoom: 1.0,
    activeDomains: new Set(["empire", "science", "culture", "trade", "conflict", "milestone"]),
    isPlaying: false,
    playRaf: null,
    lastPlayTs: 0,
    mapBeacons: [],
    mapAnimPhase: 0,
    mapBgImg: null,
    mapBgReady: false,
    artMode: "balanced", // "balanced" | "vivid" | "pure"
    showCatastrophes: true,
    currentSlice: null,
    inspectedYear: -508,
  };

  // ==================== HISTORICAL CALENDAR MATH (NO YEAR 0) ====================
  function normalizeYear(raw) {
    let y = Math.round(Number(raw));
    if (Number.isNaN(y)) return -508;
    y = Math.max(SPAN_START, Math.min(SPAN_END, y));
    return y === 0 ? 1 : y;
  }

  function stepYear(cur, delta) {
    let next = cur + delta;
    if (cur < 0 && next >= 0) next += 1;
    else if (cur > 0 && next <= 0) next -= 1;
    return normalizeYear(next);
  }

  function formatYear(y) {
    const n = normalizeYear(y);
    return n < 0 ? `${Math.abs(n)} BCE` : `${n} CE`;
  }

  function yearDistance(y1, y2) {
    const a = normalizeYear(y1);
    const b = normalizeYear(y2);
    if ((a < 0 && b > 0) || (b < 0 && a > 0)) {
      return Math.abs(b - a) - 1;
    }
    return Math.abs(b - a);
  }

  function interpolatePop(year) {
    const curve = state.dataset.population_curve;
    const y = normalizeYear(year);
    if (y <= curve[0][0]) return curve[0][1];
    if (y >= curve[curve.length - 1][0]) return curve[curve.length - 1][1];
    for (let i = 0; i < curve.length - 1; i++) {
      const [x0, p0] = curve[i];
      const [x1, p1] = curve[i + 1];
      if (y >= x0 && y <= x1) {
        const t = (y - x0) / Math.max(1, x1 - x0);
        return Math.exp(Math.log(p0) + t * (Math.log(p1) - Math.log(p0)));
      }
    }
    return curve[curve.length - 1][1];
  }

  function formatPop(millions) {
    if (millions >= 1000) return `${(millions / 1000).toFixed(2)}B`;
    return `${Math.round(millions)}M`;
  }

  // ==================== DUAL-SCALE PROJECTION (BALANCED vs LINEAR) ====================
  function yearToNorm(year) {
    const y = normalizeYear(year);
    if (state.scaleMode === "linear") {
      return (y - SPAN_START) / (SPAN_END - SPAN_START);
    }
    const epochs = state.dataset.epochs;
    const n = epochs.length;
    for (let i = 0; i < n; i++) {
      const ep = epochs[i];
      if (y <= ep.end_year || i === n - 1) {
        const clamped = Math.max(ep.start_year, Math.min(ep.end_year, y));
        const frac = (clamped - ep.start_year) / Math.max(1, ep.end_year - ep.start_year);
        return (i + frac) / n;
      }
    }
    return 1;
  }

  function normToYear(u) {
    const clamped = Math.max(0, Math.min(1, u));
    if (state.scaleMode === "linear") {
      return normalizeYear(SPAN_START + clamped * (SPAN_END - SPAN_START));
    }
    const epochs = state.dataset.epochs;
    const n = epochs.length;
    const scaled = clamped * n;
    const idx = Math.min(n - 1, Math.floor(scaled));
    const frac = scaled - idx;
    const ep = epochs[idx];
    return normalizeYear(ep.start_year + frac * (ep.end_year - ep.start_year));
  }

  function timelineWidth() {
    return Math.round(BASE_TIMELINE_WIDTH * state.zoom);
  }

  function yearToX(year) {
    return Math.round(yearToNorm(year) * timelineWidth());
  }

  function xToYear(x) {
    return normToYear(x / timelineWidth());
  }

  // ==================== LIVE SIMULTANEITY SLICE COMPUTATION ====================
  function computeSlice(year, win) {
    const ds = state.dataset;
    const y = normalizeYear(year);
    let activeEpoch = ds.epochs[ds.epochs.length - 1];
    for (const ep of ds.epochs) {
      if (y >= ep.start_year && y <= ep.end_year) {
        activeEpoch = ep;
        break;
      }
    }

    const byRegion = {};
    let totalActiveCivs = 0;
    let totalSliceEvents = 0;

    for (const reg of ds.regions) {
      const activeCivs = ds.civilizations
        .filter((c) => c.region === reg.id && c.start_year <= y && y <= c.end_year)
        .map((c) => {
          const span = Math.max(1, yearDistance(c.start_year, c.end_year));
          const elapsed = yearDistance(c.start_year, y);
          return { ...c, progress_pct: Math.min(100, Math.max(0, Math.round((elapsed / span) * 100))) };
        });
      totalActiveCivs += activeCivs.length;

      const exact = [];
      const nearby = [];
      for (const ev of ds.events) {
        if (ev.region !== reg.id) continue;
        if (!state.activeDomains.has(ev.domain)) continue;
        if (ev.start_year <= y && y <= ev.end_year) {
          exact.push({ ...ev, delta_years: 0, abs_delta: 0, is_exact: true });
        } else {
          const d = Math.min(yearDistance(y, ev.start_year), yearDistance(y, ev.end_year));
          if (d <= win) {
            const signed = ev.end_year < y ? -d : d;
            nearby.push({ ...ev, delta_years: signed, abs_delta: d, is_exact: false });
          }
        }
      }
      exact.sort((a, b) => b.importance - a.importance || a.start_year - b.start_year);
      nearby.sort((a, b) => a.abs_delta - b.abs_delta || b.importance - a.importance);

      // If no event within window, grab the single closest event in this region so no continent ever looks blank!
      let fallback = null;
      if (exact.length === 0 && nearby.length === 0) {
        let best = null;
        let bestDist = Infinity;
        for (const ev of ds.events) {
          if (ev.region !== reg.id || !state.activeDomains.has(ev.domain)) continue;
          const d = Math.min(yearDistance(y, ev.start_year), yearDistance(y, ev.end_year));
          if (d < bestDist) {
            bestDist = d;
            best = { ...ev, delta_years: ev.end_year < y ? -d : d, abs_delta: d, is_exact: false, is_nearest_fallback: true };
          }
        }
        fallback = best;
      }

      const combined = [...exact, ...nearby];
      totalSliceEvents += combined.length;

      byRegion[reg.id] = {
        region: reg,
        activeCivs,
        events: combined,
        fallback,
      };
    }

    const activeRoutes = ds.trade_routes.filter((r) => r.start_year <= y && y <= r.end_year);
    let nearestSync = null;
    let bestSyncDist = 999999;
    for (const s of ds.synchronies) {
      const d = yearDistance(y, s.year);
      if (d <= 25 && d < bestSyncDist) {
        bestSyncDist = d;
        nearestSync = { ...s, delta_years: d };
      }
    }

    return {
      year: y,
      yearLabel: formatYear(y),
      window: win,
      epoch: activeEpoch,
      popMillions: interpolatePop(y),
      totalActiveCivs,
      totalSliceEvents,
      activeRoutes,
      nearestSync,
      byRegion,
    };
  }

  // ==================== BUILD STATIC CHROME & CONTROLS ====================
  function buildControlsAndSidebar() {
    const ds = state.dataset;
    document.getElementById("kpiEvents").textContent = String(ds.events.length);
    document.getElementById("kpiCivs").textContent = String(ds.civilizations.length);

    // Synchrony Presets Strip
    const strip = document.getElementById("syncPresetsStrip");
    ds.synchronies.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ch-sync-pill";
      btn.dataset.syncYear = String(s.year);
      btn.innerHTML = `<span class="sy-yr">${s.label}</span><span>${s.title}</span>`;
      btn.addEventListener("click", () => {
        stopTour();
        setYear(s.year, true);
      });
      strip.appendChild(btn);
    });

    // Domain Filter Chips
    const domWrap = document.getElementById("domainFilters");
    ds.domains.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ch-chip active";
      btn.dataset.domain = d.id;
      btn.innerHTML = `<span class="dot" style="background:${d.color};box-shadow:0 0 8px ${d.color}"></span>${d.name}`;
      btn.addEventListener("click", () => {
        if (state.activeDomains.has(d.id)) {
          if (state.activeDomains.size > 1) {
            state.activeDomains.delete(d.id);
            btn.classList.remove("active");
          }
        } else {
          state.activeDomains.add(d.id);
          btn.classList.add("active");
        }
        applyDomainVisibility();
        updateSliceViews();
      });
      domWrap.appendChild(btn);
    });

    // Epoch Quick-Jump Bar
    const epBar = document.getElementById("epochJumpBar");
    ds.epochs.forEach((ep) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ch-epoch-btn";
      btn.dataset.epochId = ep.id;
      btn.innerHTML = `<span class="ep-span">${formatYear(ep.start_year)}–${formatYear(ep.end_year)}</span><span class="ep-name">${ep.short}</span>`;
      btn.addEventListener("click", () => {
        stopTour();
        const mid = Math.round((ep.start_year + ep.end_year) / 2);
        setYear(normalizeYear(mid), true);
      });
      epBar.appendChild(btn);
    });

    // Floating Translucent Continental Branch Legend on left margin
    const legend = document.getElementById("branchLegend");
    if (legend) {
      legend.innerHTML = "";
      ds.regions.forEach((reg) => {
        const evCount = ds.events.filter((e) => e.region === reg.id).length;
        const civCount = ds.civilizations.filter((c) => c.region === reg.id).length;
        const el = document.createElement("div");
        el.className = "ch-branch-tag";
        el.style.setProperty("--lane-color", reg.color);
        el.innerHTML = `<div class="bt-name">${reg.name}</div><div class="bt-meta">${civCount} polities &middot; ${evCount} events</div>`;
        legend.appendChild(el);
      });
    }

    // Unified canvas fallback safety
    const uniImg = document.getElementById("unifiedMasterImg");
    if (uniImg) {
      uniImg.addEventListener("error", () => {
        if (!uniImg.dataset.fb) {
          uniImg.dataset.fb = "1";
          uniImg.src = "assets/hero_chronicle_observatory.webp";
        }
      });
    }

    // Load oil-and-gold-leaf style world map plate for canvas backdrop
    const mapImg = new Image();
    mapImg.onload = () => {
      state.mapBgImg = mapImg;
      state.mapBgReady = true;
      drawWorldMap();
    };
    mapImg.src = "assets/painted_world_map_atlas.webp";

    // Hero fallback safety
    const heroImg = document.getElementById("heroObservatoryImg");
    heroImg.addEventListener("error", () => {
      if (!heroImg.dataset.fb) {
        heroImg.dataset.fb = "1";
        heroImg.src = "assets/mural_epoch2_iron.webp";
      }
    });
  }

  // ==================== RENDER ONE UNIFIED MULTI-BRANCHING OIL-STYLE CANVAS ====================
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function buildBranchPathD(regionIdx, xStart, xEnd, W, yOffset = 0, steps = 48) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = xStart + ((xEnd - xStart) * i) / steps;
      const u = Math.max(0, Math.min(1, x / W));
      const y = branchY(regionIdx, u) + yOffset;
      pts.push([x, y]);
    }
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const mx = ((prev[0] + cur[0]) / 2).toFixed(1);
      const my = ((prev[1] + cur[1]) / 2).toFixed(1);
      d += ` Q ${prev[0].toFixed(1)} ${prev[1].toFixed(1)}, ${mx} ${my}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    return d;
  }

  function renderTimelineStage() {
    const ds = state.dataset;
    const W = timelineWidth();
    const H = STAGE_HEIGHT;
    const wrap = document.getElementById("timelineCanvasWrap");
    wrap.style.width = `${W}px`;

    // 1. Top Translucent Epoch Horizon Markers
    const epRow = document.getElementById("epochMarkersRow");
    epRow.innerHTML = "";
    ds.epochs.forEach((ep) => {
      const x0 = yearToX(ep.start_year);
      const x1 = yearToX(ep.end_year);
      const mk = document.createElement("div");
      mk.className = "ch-epoch-mark";
      mk.style.left = `${x0}px`;
      mk.style.width = `${Math.max(40, x1 - x0)}px`;
      mk.innerHTML = `<span class="em-span">${ep.id} &middot; ${formatYear(ep.start_year)} – ${formatYear(ep.end_year)}</span><span class="em-name">${ep.name}</span>`;
      epRow.appendChild(mk);
    });

    // 2. Precision Chronological Year Ruler
    const ruler = document.getElementById("yearRuler");
    ruler.innerHTML = "";
    const majorTicks = state.scaleMode === "linear"
      ? [-3500, -3000, -2500, -2000, -1500, -1000, -500, 1, 500, 1000, 1500, 1800, 2000]
      : [-3500, -3000, -2500, -2000, -1500, -1200, -900, -600, -300, 1, 250, 500, 750, 1000, 1200, 1400, 1450, 1550, 1650, 1750, 1815, 1880, 1945, 1975, 2000, 2026];

    let lastTickX = -999;
    for (const yr of majorTicks) {
      const tx = yearToX(yr);
      if (tx - lastTickX < 62) continue;
      lastTickX = tx;
      const tick = document.createElement("div");
      tick.className = "ch-ruler-tick";
      tick.style.left = `${tx}px`;
      tick.textContent = formatYear(yr);
      ruler.appendChild(tick);
    }

    // 3. Organic Multi-Branching River-Tree SVG directly over the ONE unified oil-style canvas!
    const svg = document.getElementById("branchTreeSvg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = "";

    const defs = svgEl("defs");
    // Soft luminous painterly glow filter
    const filt = svgEl("filter", { id: "branchGlow", x: "-10%", y: "-20%", width: "120%", height: "140%" });
    filt.appendChild(svgEl("feGaussianBlur", { stdDeviation: "3.2", result: "blur" }));
    const merge = svgEl("feMerge");
    merge.appendChild(svgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    filt.appendChild(merge);
    defs.appendChild(filt);
    svg.appendChild(defs);

    const gCatLines = svgEl("g", { class: "g-catastrophes" });
    const gConv = svgEl("g", { class: "g-convergences" });
    const gRivers = svgEl("g", { class: "g-rivers" });
    const gCivs = svgEl("g", { class: "g-civs" });
    const gStems = svgEl("g", { class: "g-stems" });
    const gCatTags = svgEl("g", { class: "g-catastrophe-tags" });
    svg.appendChild(gCatLines);
    svg.appendChild(gConv);
    svg.appendChild(gRivers);
    svg.appendChild(gCivs);
    svg.appendChild(gStems);
    svg.appendChild(gCatTags);

    const CAT_SHORT_NAMES = {
      "-1600": "Thera Eruption",
      "-1177": "Bronze Age Collapse",
      "165": "Antonine Plague",
      "536": "Volcanic Winter & Plague",
      "1258": "Sack of Baghdad",
      "1347": "Black Death",
      "1520": "Americas Great Dying",
      "1556": "Shaanxi Earthquake",
      "1618": "Thirty Years' War",
      "1815": "Mt. Tambora Eruption",
      "1850": "Taiping Rebellion",
      "1914": "World War I",
      "1931": "Central China Floods",
      "1939": "World War II",
      "1959": "Great Chinese Famine",
      "1981": "HIV/AIDS Pandemic",
      "2004": "Indian Ocean Tsunami",
      "2020": "COVID-19 Pandemic",
    };

    // 3.0 Draw Crimson Vertical Human Catastrophe Fractures (lines behind bands, named tags ABOVE bands!)
    if (state.showCatastrophes && Array.isArray(ds.catastrophes)) {
      const evById = Object.fromEntries(ds.events.map((e) => [e.id, e]));
      const catRowRight = [-9999, -9999, -9999];
      ds.catastrophes.forEach((cat) => {
        const x = yearToX(cat.year);
        const lineGrp = svgEl("g", { class: "ch-civ-hit" });
        lineGrp.appendChild(svgEl("rect", { x: x - 6, y: 64, width: 12, height: H - 64, fill: "rgba(255,23,68,0.14)" }));
        lineGrp.appendChild(svgEl("line", { x1: x, y1: 64, x2: x, y2: H, stroke: "#b83238", "stroke-width": "2.1", "stroke-dasharray": "6 4", opacity: "0.86" }));

        const shortName = CAT_SHORT_NAMES[String(cat.year)] || cat.title.replace(new RegExp("^" + Math.abs(cat.year) + "\\s*((?:BCE|CE)\\b)?\\s*", "i"), "").slice(0, 22);
        const shortTag = `${formatYear(cat.year)} ${shortName}`;
        const bw = shortTag.length * 5.8 + 20;
        const bx = Math.max(8, Math.min(W - bw - 8, x - bw / 2));
        let row = 0;
        for (let r = 0; r < catRowRight.length; r++) {
          if (bx >= catRowRight[r] + 6) { row = r; break; }
          if (catRowRight[r] < catRowRight[row]) row = r;
        }
        catRowRight[row] = Math.max(catRowRight[row], bx + bw);
        const badgeY = 82 + row * 22;

        const tagGrp = svgEl("g", { class: "ch-civ-hit" });
        tagGrp.appendChild(svgEl("rect", { x: bx, y: badgeY, width: bw, height: 20, rx: 2, fill: "#f6ebd2" })); tagGrp.appendChild(svgEl("rect", { x: bx, y: badgeY, width: 4, height: 20, rx: 1, fill: "#b83238" }));
        const ct = svgEl("text", { x: bx + bw / 2 + 2, y: badgeY + 13.5, fill: "#24140a", "font-size": "9.8", "font-weight": "700", "text-anchor": "middle", "font-family": "'Palatino Linotype', Georgia, serif" });
        ct.textContent = `⚠ ${shortTag}`;
        tagGrp.appendChild(ct);

        const bindCat = (el) => {
          el.addEventListener("mouseenter", (e) => showTooltip(e, `${formatYear(cat.year)} · ${cat.kind}`, cat.title, `Verified Impact: ${cat.toll}`));
          el.addEventListener("mousemove", moveTooltip);
          el.addEventListener("mouseleave", hideTooltip);
          el.addEventListener("click", (e) => {
            e.stopPropagation();
            stopTour();
            setYear(cat.year, false);
            const ev = evById[cat.event_id];
            if (ev) openInspectorEvent(ev);
          });
        };
        bindCat(lineGrp);
        bindCat(tagGrp);
        gCatLines.appendChild(lineGrp);
        gCatTags.appendChild(tagGrp);
      });
    }

    // 3A. Draw real cross-continental Convergence & Split Veins (Silk Road, 1492 Union, Monsoon, etc.)
    CONVERGENCE_BRANCHES.forEach((cb) => {
      const x1 = yearToX(cb.year1);
      const x2 = yearToX(cb.year2);
      const y1 = branchY(cb.r1, x1 / W);
      const y2 = branchY(cb.r2, x2 / W);
      const cx1 = x1 + (x2 - x1) * 0.45;
      const cx2 = x1 + (x2 - x1) * 0.55;
      const d = `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;

      gConv.appendChild(svgEl("path", { d, fill: "none", stroke: "rgba(5,5,8,0.72)", "stroke-width": "7", "stroke-linecap": "round" }));
      gConv.appendChild(svgEl("path", { d, fill: "none", stroke: cb.color, "stroke-width": "2.6", "stroke-dasharray": "7 5", opacity: "0.78", filter: "url(#branchGlow)" }));
      // Subtle convergence jewel nodes at endpoints
      gConv.appendChild(svgEl("circle", { cx: x1, cy: y1, r: "3.5", fill: "#e5be53", stroke: "#24120b", "stroke-width": "1" }));
      gConv.appendChild(svgEl("circle", { cx: x2, cy: y2, r: "3.5", fill: cb.color, stroke: "#FFFFFF", "stroke-width": "1" }));
    });

    // Special historical Byzantine East/West Fork off Europe's branch (330 CE – 1453 CE)
    const byzX1 = yearToX(330);
    const byzX2 = yearToX(1453);
    const byzD = buildBranchPathD(2, byzX1, byzX2, W, -28, 22);
    gConv.appendChild(svgEl("path", { d: byzD, fill: "none", stroke: "rgba(5,5,8,0.75)", "stroke-width": "8", "stroke-linecap": "round" }));
    gConv.appendChild(svgEl("path", { d: byzD, fill: "none", stroke: "#e5be53", "stroke-width": "2.4", opacity: "0.86" }));

    // 3B. Draw the 6 Main Continuous Hand-Inked Organic Continental Branches
    const regIdxMap = {};
    ds.regions.forEach((reg, idx) => {
      regIdxMap[reg.id] = idx;
      const d = buildBranchPathD(idx, 0, W, W, 0, 84);
      // Obsidian depth halo
      gRivers.appendChild(svgEl("path", { d, fill: "none", stroke: "rgba(5,5,8,0.82)", "stroke-width": "15", "stroke-linecap": "round" }));
      // Luminous continental jewel river
      gRivers.appendChild(svgEl("path", { d, fill: "none", stroke: reg.color, "stroke-width": "6", "stroke-linecap": "round", opacity: "0.88", filter: "url(#branchGlow)" }));
      // Inner 24K hammered-gold filigree filament
      gRivers.appendChild(svgEl("path", { d, fill: "none", stroke: "#e5be53", "stroke-width": "1.3", "stroke-linecap": "round", opacity: "0.75" }));
    });

    // 3C. Draw Curved Gilded Civilization Sheaths hugging each organic branch with SVG <textPath>!
    let pathSeq = 0;
    ds.regions.forEach((reg, rIdx) => {
      const civs = ds.civilizations.filter((c) => c.region === reg.id);
      const rowRight = [-9999, -9999];
      civs.forEach((c) => {
        const x0 = yearToX(c.start_year);
        const x1 = yearToX(c.end_year);
        const spanW = Math.max(38, x1 - x0);
        const row = x0 >= rowRight[0] - 4 ? 0 : 1;
        rowRight[row] = Math.max(rowRight[row], x0 + spanW);
        const yOff = row === 0 ? -15 : 17;
        const d = buildBranchPathD(rIdx, x0, x0 + spanW, W, yOff, Math.max(8, Math.round(spanW / 32)));
        const pid = `civpath_${++pathSeq}`;

        defs.appendChild(svgEl("path", { id: pid, d }));

        const grp = svgEl("g", { class: "ch-civ-hit", "data-civ-id": c.id });
        // Translucent obsidian-velvet curved sheath
        grp.appendChild(svgEl("path", { d, fill: "none", stroke: "rgba(5,5,8,0.78)", "stroke-width": "19", "stroke-linecap": "round" }));
        // Jewel-colored curved edge highlight
        grp.appendChild(svgEl("path", { d, fill: "none", stroke: reg.color, "stroke-width": "16.5", "stroke-linecap": "round", opacity: "0.28" }));
        grp.appendChild(svgEl("path", { d, fill: "none", stroke: reg.color, "stroke-width": "1.4", "stroke-linecap": "round", opacity: "0.92" }));

        // Curved calligraphy civilization name along <textPath>
        if (spanW >= 54) {
          const maxChars = Math.max(6, Math.floor((spanW - 14) / 6.2));
          const lbl = c.name.length > maxChars ? `${c.name.slice(0, maxChars - 1)}…` : c.name;
          const textEl = svgEl("text", {
            fill: "#FFFFFF",
            "font-size": "10.5",
            "font-weight": "900",
            "font-family": "'Palatino Linotype', Georgia, serif",
            dy: "3.5",
            style: "text-shadow:0 1px 6px rgba(5,5,8,0.99);pointer-events:none;",
          });
          const tp = svgEl("textPath", { href: `#${pid}`, startOffset: "50%", "text-anchor": "middle" });
          tp.textContent = lbl;
          textEl.appendChild(tp);
          grp.appendChild(textEl);
        }

        grp.addEventListener("mouseenter", (e) => showTooltip(e, `${formatYear(c.start_year)} – ${formatYear(c.end_year)}`, c.name, c.summary));
        grp.addEventListener("mousemove", moveTooltip);
        grp.addEventListener("mouseleave", hideTooltip);
        grp.addEventListener("click", (e) => {
          e.stopPropagation();
          openInspectorCiv(c);
        });
        gCivs.appendChild(grp);
      });
    });

    // 3D. Sprout All Verified Event Blooms on delicate curved golden stems off their exact organic branches!
    const eventsLayer = document.getElementById("branchEventsLayer");
    eventsLayer.innerHTML = "";
    const domainColorMap = Object.fromEntries(ds.domains.map((d) => [d.id, d.color]));
    const regEventIdx = {};

    ds.events.forEach((ev) => {
      const rIdx = regIdxMap[ev.region] ?? 0;
      const reg = ds.regions[rIdx];
      const idxInReg = (regEventIdx[ev.region] = (regEventIdx[ev.region] || 0) + 1);
      const x = yearToX(ev.start_year);
      const by = branchY(rIdx, x / W);
      // Alternate botanical stem up/down off the main river curve so blooms fan cleanly without clashing
      const dir = idxInReg % 2 === 0 ? 1 : -1;
      const stemLen = ev.importance === 3 ? 34 : 26;
      const ey = Math.max(76, Math.min(H - 18, by + dir * stemLen));
      const color = domainColorMap[ev.domain] || "#4f8cc9";

      // Curved golden botanical stem connecting branch -> event jewel
      const ctrlX = x + dir * 6;
      const ctrlY = (by + ey) / 2;
      gStems.appendChild(svgEl("path", {
        d: `M ${x} ${by} Q ${ctrlX} ${ctrlY}, ${x} ${ey}`,
        fill: "none",
        stroke: "#e5be53",
        "stroke-width": "1.5",
        opacity: "0.82",
      }));

      const node = document.createElement("button");
      node.type = "button";
      node.className = `ch-event-node${ev.importance === 3 ? " imp3" : ""}`;
      node.dataset.eventId = ev.id;
      node.dataset.domain = ev.domain;
      node.style.left = `${x}px`;
      node.style.top = `${ey}px`;
      node.style.setProperty("--ev-color", color);
      node.setAttribute("aria-label", `${ev.date_display}: ${ev.title}`);
      node.addEventListener("mouseenter", (e) => showTooltip(e, `${ev.date_display} · ${reg.short}`, ev.title, ev.summary));
      node.addEventListener("mousemove", moveTooltip);
      node.addEventListener("mouseleave", hideTooltip);
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        stopTour();
        setYear(ev.start_year, false);
        openInspectorEvent(ev);
      });
      eventsLayer.appendChild(node);
    });

    applyDomainVisibility();
    positionCrosshair();
  }

  function applyDomainVisibility() {
    document.querySelectorAll(".ch-event-node").forEach((el) => {
      const visible = state.activeDomains.has(el.dataset.domain);
      el.classList.toggle("dimmed", !visible);
    });
  }

  function positionCrosshair(shouldCenter = false) {
    const x = yearToX(state.currentYear);
    const ch = document.getElementById("crosshairLine");
    const badge = document.getElementById("crosshairBadge");
    ch.style.left = `${x}px`;
    badge.textContent = formatYear(state.currentYear);

    // Highlight simultaneity window band
    const yLeft = stepYear(state.currentYear, -state.windowYears);
    const yRight = stepYear(state.currentYear, state.windowYears);
    const xL = yearToX(yLeft);
    const xR = yearToX(yRight);
    const wb = document.getElementById("windowBand");
    wb.style.left = `${xL}px`;
    wb.style.width = `${Math.max(10, xR - xL)}px`;

    if (shouldCenter) {
      const scroller = document.getElementById("timelineScroll");
      scroller.scrollTo({ left: Math.max(0, x - scroller.clientWidth / 2), behavior: "smooth" });
    }
  }

  // ==================== UPDATE ALL SIMULTANEITY VIEWS ====================
  function updateSliceViews() {
    const slice = computeSlice(state.currentYear, state.windowYears);
    state.currentSlice = slice;
    const ds = state.dataset;
    const domainColorMap = Object.fromEntries(ds.domains.map((d) => [d.id, d.color]));

    // Header & inputs
    document.getElementById("hdrYearLabel").textContent = slice.yearLabel;
    document.getElementById("directYearInput").value = String(slice.year);
    const norm = yearToNorm(slice.year);
    document.getElementById("yearScrubber").value = String(Math.round(norm * 10000));

    // Active Epoch & Synchrony highlights
    document.querySelectorAll(".ch-epoch-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.epochId === slice.epoch.id);
    });
    document.querySelectorAll(".ch-sync-pill").forEach((b) => {
      const sy = Number(b.dataset.syncYear);
      b.classList.toggle("active", yearDistance(sy, slice.year) <= 10);
    });

    // Highlight active civ ribbons and in-slice event nodes on timeline
    const activeCivIds = new Set();
    const inSliceEvIds = new Set();
    Object.values(slice.byRegion).forEach((rb) => {
      rb.activeCivs.forEach((c) => activeCivIds.add(c.id));
      rb.events.forEach((e) => inSliceEvIds.add(e.id));
    });
    document.querySelectorAll(".ch-civ-hit").forEach((bar) => {
      const isAct = activeCivIds.has(bar.getAttribute("data-civ-id"));
      bar.style.filter = isAct ? "brightness(1.38) drop-shadow(0 0 8px #e5be53)" : "";
    });
    document.querySelectorAll(".ch-event-node").forEach((node) => {
      node.classList.toggle("in-slice", inSliceEvIds.has(node.dataset.eventId));
    });

    // Update 6-Continent Simultaneity Matrix Header & Banner
    document.getElementById("matrixHeading").textContent = `What Was Happening Around the World in ${slice.yearLabel.toUpperCase()}`;
    document.getElementById("matrixEpochTag").textContent = `${slice.epoch.id} · ${slice.epoch.name}`;
    document.getElementById("matrixCountsTag").textContent = `${slice.totalActiveCivs} Active Polities · ${slice.totalSliceEvents} Events (±${slice.window}y)`;

    const sbTitle = document.getElementById("syncBannerTitle");
    const sbText = document.getElementById("syncBannerText");
    if (slice.nearestSync) {
      sbTitle.textContent = `Landmark Synchrony · ${slice.nearestSync.label}: ${slice.nearestSync.title}`;
      sbText.textContent = slice.nearestSync.blurb;
    } else {
      sbTitle.textContent = `${slice.epoch.name} (${formatYear(slice.epoch.start_year)} – ${formatYear(slice.epoch.end_year)})`;
      sbText.textContent = `${slice.epoch.tagline} Estimated global human population: ~${formatPop(slice.popMillions)}.`;
    }

    // Build 6 Continental Region Chambers (each with time-synchronized sliding painted oil banner!)
    const matrix = document.getElementById("simultaneityMatrix");
    matrix.innerHTML = "";
    const muralPosPct = Math.round(norm * 100);
    ds.regions.forEach((reg) => {
      const data = slice.byRegion[reg.id];
      const card = document.createElement("article");
      card.className = "ch-region-card";
      card.style.setProperty("--reg-color", reg.color);

      const head = document.createElement("div");
      head.className = "ch-rc-mural-banner";
      if (reg.lane_mural) {
        head.style.backgroundImage = `url('${reg.lane_mural}')`;
        head.style.backgroundPosition = `${muralPosPct}% 52%`;
      }
      head.innerHTML = `<h3>${reg.name}</h3><span class="ch-rc-badge">${data.activeCivs.length} active &middot; ${data.events.length} in window</span>`;
      card.appendChild(head);

      const body = document.createElement("div");
      body.className = "ch-rc-body";

      // Active Civilizations
      if (data.activeCivs.length > 0) {
        data.activeCivs.slice(0, 2).forEach((civ) => {
          const pill = document.createElement("div");
          pill.className = "ch-active-civ-pill";
          pill.innerHTML = `
            <div class="ac-top"><span>${civ.name}</span><span class="ac-span">${formatYear(civ.start_year)}–${formatYear(civ.end_year)}</span></div>
            <div class="ch-prog-track"><div class="ch-prog-fill" style="width:${civ.progress_pct}%"></div></div>
          `;
          pill.addEventListener("click", () => openInspectorCiv(civ));
          body.appendChild(pill);
        });
      }

      // Events in slice (or nearest anchor fallback)
      const list = data.events.length > 0 ? data.events.slice(0, 3) : (data.fallback ? [data.fallback] : []);
      list.forEach((ev) => {
        const el = document.createElement("div");
        el.className = "ch-slice-ev";
        el.style.setProperty("--ev-color", domainColorMap[ev.domain] || "#4f8cc9");
        const deltaTxt = ev.is_exact
          ? "Exact year"
          : (ev.delta_years < 0 ? `${ev.delta_years}y` : `+${ev.delta_years}y`);
        const nearTag = ev.is_nearest_fallback ? " (Nearest)" : "";
        el.innerHTML = `
          <div class="se-top">
            <span class="se-date">${ev.date_display}</span>
            <span class="se-delta${ev.is_exact ? " exact" : ""}">${deltaTxt}${nearTag}</span>
          </div>
          <div class="se-title">${ev.title}</div>
          <div class="se-src">Source: ${ev.primary_source}</div>
        `;
        el.addEventListener("click", () => openInspectorEvent(ev));
        body.appendChild(el);
      });

      card.appendChild(body);
      matrix.appendChild(card);
    });

    // Update Active Epoch Painted Mural Showcase
    const epImg = document.getElementById("activeEpochMuralImg");
    epImg.src = slice.epoch.mural;
    epImg.onerror = () => {
      if (!epImg.dataset.fb) {
        epImg.dataset.fb = "1";
        epImg.src = "assets/mural_epoch2_iron.webp";
      }
    };
    document.getElementById("activeEpochTitle").textContent = `${slice.epoch.id} · ${slice.epoch.name} (${formatYear(slice.epoch.start_year)} – ${formatYear(slice.epoch.end_year)})`;
    document.getElementById("activeEpochTagline").textContent = slice.epoch.tagline;

    // Map Route Legend
    document.getElementById("mapRouteCount").textContent = `${slice.activeRoutes.length} Active Routes`;
    document.getElementById("mapActiveRoutesList").textContent = slice.activeRoutes.length
      ? slice.activeRoutes.map((r) => r.name).join(" · ")
      : "Pre-transcontinental regional routes";

    positionCrosshair(false);
    drawWorldMap();
  }

  // ==================== INTERACTIVE OIL-STYLE WORLD SYNCHRONY MAP ====================
  function lonLatToXY(lon, lat, W, H) {
    const x = ((lon + 180) / 360) * W;
    const y = ((90 - lat) / 180) * H;
    return [x, y];
  }

  function drawWorldMap() {
    const cv = document.getElementById("worldMapCanvas");
    if (!cv || !state.currentSlice) return;
    const ctx = cv.getContext("2d");
    const W = cv.width;
    const H = cv.height;
    const slice = state.currentSlice;

    // Antique warm oil-and-parchment cartographic pigment palette
    const warmRegColor = (id) => ({
      africa_nile: "#b57c1c",
      middle_east: "#a84a1e",
      europe: "#7d1522",
      south_central_asia: "#8f2c44",
      east_se_asia: "#1e6140",
      americas_oceania: "#2b527a",
    }[id] || "#b57c1c");

    // Clean, untruncated cartographic label normalizer (zero '...' ellipses!)
    const cleanCartoTitle = (rawTitle) => {
      const s = String(rawTitle || "").trim();
      const mapShort = [
        [/thirty years/i, "Thirty Years' War"],
        [/peace of westphalia/i, "Peace of Westphalia"],
        [/galileo/i, "Galileo's Telescope"],
        [/hooke\s*(&|and)\s*leeuwenhoek/i, "Hooke & Leeuwenhoek"],
        [/taj mahal/i, "Taj Mahal & Harvard"],
        [/tokugawa/i, "Tokugawa Edo Japan"],
        [/trans-?atlantic slave/i, "Trans-Atlantic Trade"],
        [/epidemic collapse|great dying/i, "Great Dying (Americas)"],
        [/ottoman conquest/i, "Fall of Constantinople"],
        [/cleisthenes/i, "Athenian Democracy"],
        [/cyrus the great/i, "Cyrus Takes Babylon"],
        [/nok culture/i, "Nok Iron Smelting"],
        [/axial age/i, "Axial Age Convergence"],
        [/warring states/i, "Warring States & Sun Tzu"],
        [/chavin de huantar/i, "Chavin & Paracas"],
      ];
      for (const [rx, label] of mapShort) {
        if (rx.test(s)) return label;
      }
      // Fallback: pick clean leading clause before colon, parenthesis, or & without cutting mid-word
      let base = s.split(/[:(—–]/)[0].trim();
      if (base.length > 26) {
        const words = base.split(/\s+/);
        let acc = "";
        for (const w of words) {
          if ((acc + " " + w).trim().length > 24) break;
          acc = (acc + " " + w).trim();
        }
        if (acc) base = acc;
      }
      return base;
    };

    // 1. Warm Antique Illuminated Parchment & Sepia Cartography (replaces dark charcoal/purple base!)
    const oceanGrad = ctx.createRadialGradient(W * 0.5, H * 0.48, 30, W * 0.5, H * 0.48, W * 0.68);
    oceanGrad.addColorStop(0, "#ebd9b4");
    oceanGrad.addColorStop(0.65, "#dfc79a");
    oceanGrad.addColorStop(1, "#cdb180");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle texture blend from the painted atlas artwork at warm sepia opacity
    if (state.mapBgReady && state.mapBgImg) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.filter = "sepia(1) saturate(1.1) brightness(1.15)";
      ctx.drawImage(state.mapBgImg, 0, 0, W, H);
      ctx.restore();
    }

    // Engraved warm copper-sepia graticule & compass rose lines
    ctx.strokeStyle = "rgba(92, 62, 36, 0.20)";
    ctx.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const [gx] = lonLatToXY(lon, 0, W, H);
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const [, gy] = lonLatToXY(0, lat, W, H);
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // Hand-inked warm parchment landmasses with sepia coastlines
    ctx.fillStyle = "#c8a46e";
    ctx.strokeStyle = "#5c3b1e";
    ctx.lineWidth = 1.4;
    for (const poly of WORLD_POLYGONS) {
      ctx.beginPath();
      poly.forEach(([lon, lat], idx) => {
        const [x, y] = lonLatToXY(lon, lat, W, H);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 2. Engraved Venetian Crimson & Antique Bronze Trade Routes
    slice.activeRoutes.forEach((route, rIdx) => {
      const pts = route.points.map(([lat, lon]) => lonLatToXY(lon, lat, W, H));
      ctx.save();
      ctx.strokeStyle = rIdx % 2 === 0 ? "#8c2618" : "#1f5a4a";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -state.mapAnimPhase * 12;
      ctx.beginPath();
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[i + 1];
        if (Math.abs(x2 - x1) > W * 0.55) continue;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - Math.min(44, Math.hypot(x2 - x1, y2 - y1) * 0.16);
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
      }
      ctx.stroke();
      ctx.restore();
    });

    // 3. Brass & Crimson Map Pins + Generously Spaced Untruncated Ivory Callout Plaques
    const beacons = [];
    const placedLabels = [];

    Object.values(slice.byRegion).forEach((rb) => {
      const rColor = warmRegColor(rb.region.id);

      rb.activeCivs.forEach((civ) => {
        const [x, y] = lonLatToXY(civ.lon, civ.lat, W, H);
        beacons.push({ x, y, r: 9, kind: "civ", item: civ, color: rColor });
        ctx.fillStyle = "#fbf4e3";
        ctx.strokeStyle = rColor;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      rb.events.forEach((ev) => {
        const [x, y] = lonLatToXY(ev.lon, ev.lat, W, H);
        const pinColor = ev.is_exact ? "#7d1522" : "#9c6b16";
        beacons.push({ x, y, r: 11, kind: "event", item: ev, color: pinColor });

        ctx.save();
        ctx.fillStyle = pinColor;
        ctx.beginPath();
        ctx.arc(x, y, ev.is_exact ? 6 : 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fbf4e3";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        if (ev.is_exact || ev.importance === 3) {
          ctx.font = "700 12px 'Palatino Linotype', Georgia, serif";
          const shortTitle = cleanCartoTitle(ev.title);
          const tw = ctx.measureText(shortTitle).width + 18;
          const th = 22;

          // Multi-candidate placement with generous 10px margin so dense Europe tags never crowd or touch!
          const candidates = [
            [x + 14, y - th / 2],
            [x - tw - 14, y - th / 2],
            [x + 14, y - th - 10],
            [x - tw - 14, y - th - 10],
            [x + 14, y + 12],
            [x - tw - 14, y + 12],
            [x - tw / 2, y - th - 14],
            [x - tw / 2, y + 16],
            [x + 20, y - th * 2 - 14],
            [x - tw - 20, y + th + 16],
            [x + 20, y + th + 18],
            [x - tw - 20, y - th * 2 - 14],
          ];
          let lx = candidates[0][0];
          let ly = candidates[0][1];
          const marginX = 10;
          const marginY = 9;
          for (const [cx0, cy0] of candidates) {
            const tx = Math.max(8, Math.min(W - tw - 8, cx0));
            const ty = Math.max(8, Math.min(H - th - 8, cy0));
            const collides = placedLabels.some(
              (b) => !(tx + tw + marginX < b.x || tx > b.x + b.w + marginX || ty + th + marginY < b.y || ty > b.y + b.h + marginY)
            );
            if (!collides) {
              lx = tx;
              ly = ty;
              break;
            }
          }
          lx = Math.max(8, Math.min(W - tw - 8, lx));
          ly = Math.max(8, Math.min(H - th - 8, ly));
          placedLabels.push({ x: lx, y: ly, w: tw, h: th });

          // Subtle leader hairline from pin to plaque when displaced
          const anchorX = lx > x ? lx : lx + tw;
          const anchorY = ly + th / 2;
          if (Math.hypot(anchorX - x, anchorY - y) > 16) {
            ctx.save();
            ctx.strokeStyle = "rgba(92, 59, 30, 0.55)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(anchorX, anchorY);
            ctx.stroke();
            ctx.restore();
          }

          // Illuminated ivory cartographic label plaque with subtle drop shadow & crimson tab
          ctx.save();
          ctx.shadowColor = "rgba(42, 24, 10, 0.28)";
          ctx.shadowBlur = 5;
          ctx.shadowOffsetY = 2;
          ctx.fillStyle = "#fbf4e3";
          ctx.fillRect(lx, ly, tw, th);
          ctx.restore();
          ctx.fillStyle = pinColor;
          ctx.fillRect(lx, ly, 4, th);

          ctx.textAlign = "left";
          ctx.fillStyle = "#24140a";
          ctx.fillText(shortTitle, lx + 9, ly + 15);
        }
      });
    });

    state.mapBeacons = beacons;
  }

  function startMapLoop() {
    function tick() {
      state.mapAnimPhase += 0.03;
      drawWorldMap();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ==================== ORACLE CODEX INSPECTOR ====================
  function openInspectorEvent(ev) {
    const ds = state.dataset;
    const reg = ds.regions.find((r) => r.id === ev.region);
    const dom = ds.domains.find((d) => d.id === ev.domain);
    state.inspectedYear = ev.start_year;

    document.getElementById("inspTitle").textContent = ev.title;
    document.getElementById("inspBadges").innerHTML = `
      <span class="ch-pill-tag gold ch-num">${ev.date_display}</span>
      <span class="ch-pill-tag">${reg ? reg.name : ev.region}</span>
      <span class="ch-pill-tag magenta">${dom ? dom.name : ev.domain}</span>
      <span class="ch-pill-tag lime">${ev.verification_tier}</span>
    `;
    document.getElementById("inspSummary").textContent = ev.summary;
    document.getElementById("inspSource").textContent = ev.primary_source;
    document.getElementById("inspParallelWrap").style.display = "block";
    document.getElementById("inspParallel").textContent = ev.parallel_hook;

    renderContemporaneousLinks(ev.start_year, ev.id);
    document.getElementById("inspectorModal").classList.add("open");
  }

  function openInspectorCiv(civ) {
    const ds = state.dataset;
    const reg = ds.regions.find((r) => r.id === civ.region);
    const mid = normalizeYear(Math.round((civ.start_year + civ.end_year) / 2));
    state.inspectedYear = mid;

    document.getElementById("inspTitle").textContent = civ.name;
    document.getElementById("inspBadges").innerHTML = `
      <span class="ch-pill-tag gold ch-num">${formatYear(civ.start_year)} – ${formatYear(civ.end_year)}</span>
      <span class="ch-pill-tag">${reg ? reg.name : civ.region}</span>
      <span class="ch-pill-tag magenta">Capital: ${civ.capital}</span>
      <span class="ch-pill-tag lime">VERIFIED POLITY</span>
    `;
    document.getElementById("inspSummary").textContent = civ.summary;
    document.getElementById("inspSource").textContent = civ.primary_source;
    document.getElementById("inspParallelWrap").style.display = "none";

    renderContemporaneousLinks(state.currentYear, civ.id);
    document.getElementById("inspectorModal").classList.add("open");
  }

  function renderContemporaneousLinks(refYear, excludeId) {
    const ds = state.dataset;
    const regMap = Object.fromEntries(ds.regions.map((r) => [r.id, r]));
    const others = ds.events
      .filter((e) => e.id !== excludeId)
      .map((e) => ({
        ...e,
        dist: Math.min(yearDistance(refYear, e.start_year), yearDistance(refYear, e.end_year)),
      }))
      .sort((a, b) => a.dist - b.dist || b.importance - a.importance)
      .slice(0, 6);

    const grid = document.getElementById("inspContempGrid");
    grid.innerHTML = "";
    others.forEach((ev) => {
      const reg = regMap[ev.region];
      const card = document.createElement("div");
      card.className = "ch-slice-ev";
      card.style.setProperty("--ev-color", reg ? reg.color : "#4f8cc9");
      card.innerHTML = `
        <div class="se-top">
          <span class="se-date">${ev.date_display} &middot; ${reg ? reg.short : ""}</span>
          <span class="se-delta${ev.dist === 0 ? " exact" : ""}">${ev.dist === 0 ? "EXACT" : `±${ev.dist}y`}</span>
        </div>
        <div class="se-title">${ev.title}</div>
      `;
      card.addEventListener("click", () => {
        setYear(ev.start_year, true);
        openInspectorEvent(ev);
      });
      grid.appendChild(card);
    });
  }

  // ==================== COMPARE TWO YEARS STUDIO ====================
  function renderCompare(y1Raw, y2Raw) {
    const y1 = normalizeYear(y1Raw);
    const y2 = normalizeYear(y2Raw);
    document.getElementById("cmpYear1").value = String(y1);
    document.getElementById("cmpYear2").value = String(y2);

    const s1 = computeSlice(y1, 75);
    const s2 = computeSlice(y2, 75);
    const gap = yearDistance(y1, y2);
    const popRatio = (s2.popMillions / Math.max(0.1, s1.popMillions)).toFixed(2);

    document.getElementById("cmpGapHeadline").textContent =
      `Exact Historical Span: ${gap.toLocaleString()} years (BCE/CE calendar, no Year 0) · Population Shift: ${formatPop(s1.popMillions)} → ${formatPop(s2.popMillions)} (${popRatio}×)`;

    const out = document.getElementById("compareOutput");
    out.innerHTML = "";
    [s1, s2].forEach((sl, idx) => {
      const col = document.createElement("div");
      col.className = "vp-glass-card";
      const accent = idx === 0 ? "#e5be53" : "#4f8cc9";
      col.style.borderColor = accent;
      let html = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong class="ch-num" style="font-size:1.2rem;color:${accent};">${sl.yearLabel}</strong>
          <span class="ch-pill-tag gold ch-num">Pop ~${formatPop(sl.popMillions)}</span>
        </div>
        <div style="font-size:0.78rem;color:#B5FAFF;margin-bottom:10px;">${sl.epoch.name}</div>
      `;
      state.dataset.regions.forEach((reg) => {
        const rb = sl.byRegion[reg.id];
        const civs = rb.activeCivs.map((c) => c.name).join(", ") || "Regional societies";
        const topEv = rb.events[0] || rb.fallback;
        html += `
          <div style="border-left:3px solid ${reg.color};padding:5px 8px;margin-bottom:7px;background:rgba(9,6,29,0.85);border-radius:6px;">
            <div style="font-size:0.72rem;font-weight:900;color:${reg.color};">${reg.name}</div>
            <div style="font-size:0.77rem;font-weight:700;color:#FFFFFF;">${civs}</div>
            ${topEv ? `<div style="font-size:0.71rem;color:#B5FAFF;">${topEv.date_display}: ${topEv.title}</div>` : ""}
          </div>
        `;
      });
      col.innerHTML = html;
      out.appendChild(col);
    });
  }

  // ==================== PAINTED MURAL GALLERY ====================
  function buildGallery() {
    const grid = document.getElementById("galleryGrid");
    grid.innerHTML = "";
    const plates = [
      {
        title: "Hero Observatory Tableau · All Recorded History",
        span: "3500 BCE – 2026 CE",
        mural: "assets/hero_chronicle_observatory.webp",
        tagline: "Celestial golden astrolabe Eye-portal hovering above world architecture from Sumer and Giza to Saturn V and James Webb.",
        jumpYear: -508,
      },
      ...state.dataset.epochs.map((ep) => ({
        title: `${ep.id} · ${ep.name}`,
        span: `${formatYear(ep.start_year)} – ${formatYear(ep.end_year)}`,
        mural: ep.mural,
        tagline: ep.tagline,
        jumpYear: normalizeYear(Math.round((ep.start_year + ep.end_year) / 2)),
      })),
      ...state.dataset.regions.map((reg) => ({
        title: `Regional Scroll · ${reg.name}`,
        span: "3500 BCE – 2026 CE",
        mural: reg.lane_mural || "assets/mural_epoch2_iron.webp",
        tagline: `Full-length oil-and-gouache style chronological frieze spanning 5,500 years of ${reg.name}.`,
        jumpYear: -508,
      })),
      {
        title: "Unified Seamless Panoramic Master Canvas (Full 5:1 Triptych)",
        span: "3500 BCE – 2026 CE · Zero Stretched Tiles",
        mural: "assets/unified_history_master_canvas.webp",
        tagline: "Three interlocking museum oil-and-gouache frescoes seamlessly feathered into one continuous multi-branching world history canvas.",
        jumpYear: -508,
      },
      {
        title: "Illuminated Celestial World Map Atlas",
        span: "Global Equirectangular Projection",
        mural: "assets/painted_world_map_atlas.webp",
        tagline: "Oil-and-gold-leaf style cartography grounding live beacons and active historical trade routes.",
        jumpYear: 1492,
      },
      {
        title: "Cosmic Act I · Big Bang, CMB & First Population III Stars",
        span: "13.80 Ga – 11.50 Ga",
        mural: "assets/cosmic_triptych_1_bigbang_firststars.webp",
        tagline: "Primordial singularity, cosmic inflation, microwave background ripples, cosmic web & first sapphire stars.",
        jumpYear: -3500,
      },
      {
        title: "Cosmic Act II · Milky Way, Supernovae & Kilonova Gold Alchemy",
        span: "11.50 Ga – 5.00 Ga",
        mural: "assets/cosmic_triptych_2_milkyway_supernovae.webp",
        tagline: "Young Milky Way spiral assembly, core-collapse supernovae, colliding neutron stars & Pillars of Creation.",
        jumpYear: -3500,
      },
      {
        title: "Cosmic Act III · Solar Nebula, Theia Moon Impact & Hadean Oceans",
        span: "5.00 Ga – 4.00 Ga",
        mural: "assets/cosmic_triptych_3_solar_earth_moon.webp",
        tagline: "Newborn Sun, gas giants, Theia Moon-forming giant collision, comet ice & steaming primeval oceans.",
        jumpYear: -3500,
      },
      {
        title: "Evolution Act I · Hydrothermal LUCA, Stromatolites & Eukaryotes",
        span: "4.00 Ga – 1.60 Ga",
        mural: "assets/evo_triptych_1_origins.webp",
        tagline: "Deep-sea alkaline vents, earliest cellular life, oxygenating stromatolites, Snowball Earth & mitochondria.",
        jumpYear: -3500,
      },
      {
        title: "Evolution Act II · Cambrian Explosion, Forests & Great Dying",
        span: "1.60 Ga – 252 Ma",
        mural: "assets/evo_triptych_2_cambrian_forests.webp",
        tagline: "Ediacaran fronds, trilobites, Anomalocaris, giant Carboniferous forests, tetrapods & Permian embers.",
        jumpYear: -3500,
      },
      {
        title: "Evolution Act III · Dinosaurs, Chicxulub Meteor & Modern Life",
        span: "252 Ma – Present",
        mural: "assets/evo_triptych_3_dinosaurs_modern.webp",
        tagline: "Sauropods, feathered theropods, K-Pg asteroid impact, flowering orchids, primates, elephants & whales.",
        jumpYear: -3500,
      },
    ];

    plates.forEach((p) => {
      const card = document.createElement("div");
      card.className = "ch-gallery-item";
      card.style.cursor = "pointer";
      card.innerHTML = `
        <img src="${p.mural}" alt="${p.title}" loading="lazy" />
        <div class="gi-cap">
          <div class="ch-num" style="font-size:0.72rem;color:#e5be53;font-weight:900;">${p.span}</div>
          <div style="font-family:var(--ch-serif);font-weight:900;color:#FFFFFF;margin:2px 0;">${p.title}</div>
          <div style="font-size:0.74rem;color:#B5FAFF;line-height:1.35;">${p.tagline}</div>
        </div>
      `;
      const img = card.querySelector("img");
      img.onerror = () => {
        if (!img.dataset.fb) {
          img.dataset.fb = "1";
          img.src = "assets/mural_epoch2_iron.webp";
        }
      };
      card.addEventListener("click", () => {
        document.getElementById("galleryModal").classList.remove("open");
        setYear(p.jumpYear, true);
      });
      grid.appendChild(card);
    });
  }

  // ==================== TOOLTIPS, SEARCH & INTERACTION ====================
  const tooltipEl = document.getElementById("hoverTooltip");
  function showTooltip(e, dateTxt, title, desc) {
    tooltipEl.innerHTML = `<div class="tt-date">${dateTxt}</div><div class="tt-title">${title}</div><div class="tt-desc">${desc}</div>`;
    tooltipEl.style.display = "block";
    moveTooltip(e);
  }
  function moveTooltip(e) {
    const pad = 14;
    const tx = Math.min(window.innerWidth - 335, e.clientX + pad);
    const ty = Math.min(window.innerHeight - 160, e.clientY + pad);
    tooltipEl.style.left = `${Math.max(8, tx)}px`;
    tooltipEl.style.top = `${Math.max(8, ty)}px`;
  }
  function hideTooltip() {
    tooltipEl.style.display = "none";
  }

  function setYear(year, centerTimeline = false) {
    state.currentYear = normalizeYear(year);
    updateSliceViews();
    if (centerTimeline) positionCrosshair(true);
  }

  function toggleTour() {
    if (state.isPlaying) {
      stopTour();
      return;
    }
    state.isPlaying = true;
    document.getElementById("btnPlayTour").innerHTML = "&#10074;&#10074; Pause Tour";
    state.lastPlayTs = performance.now();
    function step(ts) {
      if (!state.isPlaying) return;
      const dt = (ts - state.lastPlayTs) / 1000;
      state.lastPlayTs = ts;
      const u = yearToNorm(state.currentYear);
      const nextU = u + dt * 0.022;
      if (nextU >= 1) {
        setYear(SPAN_END, true);
        stopTour();
        return;
      }
      setYear(normToYear(nextU), false);
      // Keep crosshair comfortably inside viewport while touring
      const scroller = document.getElementById("timelineScroll");
      const cx = yearToX(state.currentYear);
      if (cx > scroller.scrollLeft + scroller.clientWidth * 0.78 || cx < scroller.scrollLeft + 60) {
        scroller.scrollLeft = Math.max(0, cx - scroller.clientWidth * 0.35);
      }
      state.playRaf = requestAnimationFrame(step);
    }
    state.playRaf = requestAnimationFrame(step);
  }

  function stopTour() {
    state.isPlaying = false;
    if (state.playRaf) cancelAnimationFrame(state.playRaf);
    const btn = document.getElementById("btnPlayTour");
    if (btn) btn.innerHTML = "&#9654; Play History";
  }

  function wireEvents() {
    // Scrubber
    const scrubber = document.getElementById("yearScrubber");
    scrubber.addEventListener("input", () => {
      stopTour();
      setYear(normToYear(Number(scrubber.value) / 10000), true);
    });

    // Step buttons
    document.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopTour();
        setYear(stepYear(state.currentYear, Number(btn.dataset.step)), true);
      });
    });

    // Direct Year Jump
    const directInput = document.getElementById("directYearInput");
    function applyDirectJump() {
      stopTour();
      const raw = directInput.value.trim().toUpperCase();
      let parsed = parseInt(raw, 10);
      if (raw.includes("BCE") || raw.includes("BC")) parsed = -Math.abs(parsed);
      if (!Number.isNaN(parsed)) setYear(parsed, true);
    }
    document.getElementById("btnJumpYear").addEventListener("click", applyDirectJump);
    directInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyDirectJump();
    });

    // Play / Pause Tour
    document.getElementById("btnPlayTour").addEventListener("click", toggleTour);

    // Art Illumination Modes (Balanced / Vivid Mural / Pure Painting)
    const setArtMode = (mode) => {
      state.artMode = mode;
      const frame = document.getElementById("timelineFrame");
      frame.classList.remove("art-vivid", "art-pure");
      if (mode === "vivid") frame.classList.add("art-vivid");
      if (mode === "pure") frame.classList.add("art-pure");
      ["btnArtBalanced", "btnArtVivid", "btnArtPure"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("primary");
      });
      const activeId = mode === "vivid" ? "btnArtVivid" : (mode === "pure" ? "btnArtPure" : "btnArtBalanced");
      const activeBtn = document.getElementById(activeId);
      if (activeBtn) activeBtn.classList.add("primary");
    };
    document.getElementById("btnArtBalanced").addEventListener("click", () => setArtMode("balanced"));
    document.getElementById("btnArtVivid").addEventListener("click", () => setArtMode("vivid"));
    document.getElementById("btnArtPure").addEventListener("click", () => setArtMode("pure"));

    const btnCat = document.getElementById("btnToggleCatastrophes");
    if (btnCat) {
      btnCat.addEventListener("click", () => {
        state.showCatastrophes = !state.showCatastrophes;
        btnCat.classList.toggle("primary", state.showCatastrophes);
        btnCat.textContent = state.showCatastrophes ? "Plagues, Wars & Disasters: ON" : "Plagues, Wars & Disasters: OFF";
        renderTimelineStage();
      });
    }

    // Scale Modes
    document.getElementById("btnScaleBalanced").addEventListener("click", () => {
      state.scaleMode = "balanced";
      document.getElementById("btnScaleBalanced").classList.add("primary");
      document.getElementById("btnScaleLinear").classList.remove("primary");
      renderTimelineStage();
      updateSliceViews();
      positionCrosshair(true);
    });
    document.getElementById("btnScaleLinear").addEventListener("click", () => {
      state.scaleMode = "linear";
      document.getElementById("btnScaleLinear").classList.add("primary");
      document.getElementById("btnScaleBalanced").classList.remove("primary");
      renderTimelineStage();
      updateSliceViews();
      positionCrosshair(true);
    });

    // Zoom Controls
    function setZoom(z) {
      state.zoom = Math.max(0.6, Math.min(6.0, Number(z.toFixed(2))));
      document.getElementById("zoomBadge").textContent = `${state.zoom.toFixed(1)}x`;
      renderTimelineStage();
      updateSliceViews();
      positionCrosshair(true);
    }
    document.getElementById("btnZoomIn").addEventListener("click", () => setZoom(state.zoom * 1.35));
    document.getElementById("btnZoomOut").addEventListener("click", () => setZoom(state.zoom / 1.35));
    document.getElementById("btnCenterNow").addEventListener("click", () => positionCrosshair(true));

    // Simultaneity Window Selector
    document.querySelectorAll("[data-win]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.windowYears = Number(btn.dataset.win);
        document.querySelectorAll("[data-win]").forEach((b) => b.classList.remove("primary"));
        btn.classList.add("primary");
        updateSliceViews();
      });
    });

    // Timeline Click-to-Lock & Drag-to-Pan
    const scroller = document.getElementById("timelineScroll");
    let dragStart = null;
    let dragScrollLeft = 0;
    let dragged = false;

    scroller.addEventListener("mousedown", (e) => {
      dragStart = e.clientX;
      dragScrollLeft = scroller.scrollLeft;
      dragged = false;
      scroller.classList.add("dragging");
    });
    window.addEventListener("mousemove", (e) => {
      if (dragStart === null) return;
      const dx = e.clientX - dragStart;
      if (Math.abs(dx) > 5) dragged = true;
      scroller.scrollLeft = dragScrollLeft - dx;
    });
    window.addEventListener("mouseup", () => {
      dragStart = null;
      scroller.classList.remove("dragging");
    });
    scroller.addEventListener("click", (e) => {
      if (dragged) return;
      const wrap = document.getElementById("timelineCanvasWrap");
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      stopTour();
      setYear(xToYear(x), false);
    });

    // World Map Click-on-Beacon
    const mapCv = document.getElementById("worldMapCanvas");
    mapCv.addEventListener("click", (e) => {
      const rect = mapCv.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * mapCv.width;
      const my = ((e.clientY - rect.top) / rect.height) * mapCv.height;
      let hit = null;
      let best = 20;
      for (const b of state.mapBeacons) {
        const d = Math.hypot(mx - b.x, my - b.y);
        if (d < best) {
          best = d;
          hit = b;
        }
      }
      if (hit) {
        if (hit.kind === "event") openInspectorEvent(hit.item);
        else openInspectorCiv(hit.item);
      }
    });

    // Live Search
    const searchInput = document.getElementById("searchInput");
    const searchRes = document.getElementById("searchResults");
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        searchRes.classList.remove("open");
        return;
      }
      const ds = state.dataset;
      const evMatches = ds.events
        .filter((e) => `${e.title} ${e.summary} ${e.primary_source} ${e.date_display}`.toLowerCase().includes(q))
        .slice(0, 8)
        .map((e) => ({ kind: "event", title: e.title, date: e.date_display, meta: e.verification_tier, item: e }));
      const civMatches = ds.civilizations
        .filter((c) => `${c.name} ${c.capital} ${c.summary}`.toLowerCase().includes(q))
        .slice(0, 4)
        .map((c) => ({ kind: "civ", title: c.name, date: `${formatYear(c.start_year)}–${formatYear(c.end_year)}`, meta: `Polity · ${c.capital}`, item: c }));
      const all = [...evMatches, ...civMatches];
      searchRes.innerHTML = "";
      if (!all.length) {
        searchRes.innerHTML = `<div class="ch-search-item"><div class="sr-meta">No matching verified records found.</div></div>`;
      } else {
        all.forEach((m) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "ch-search-item";
          b.innerHTML = `<div class="sr-top"><span>${m.title}</span><span class="sr-date">${m.date}</span></div><div class="sr-meta">${m.meta}</div>`;
          b.addEventListener("click", () => {
            searchRes.classList.remove("open");
            searchInput.value = "";
            stopTour();
            if (m.kind === "event") {
              setYear(m.item.start_year, true);
              openInspectorEvent(m.item);
            } else {
              const mid = normalizeYear(Math.round((m.item.start_year + m.item.end_year) / 2));
              setYear(mid, true);
              openInspectorCiv(m.item);
            }
          });
          searchRes.appendChild(b);
        });
      }
      searchRes.classList.add("open");
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".ch-search-box")) searchRes.classList.remove("open");
    });

    // Modals
    const closeAllModals = () => {
      document.querySelectorAll(".ch-modal-backdrop").forEach((m) => m.classList.remove("open"));
    };
    document.getElementById("btnCloseInspector").addEventListener("click", closeAllModals);
    document.getElementById("btnLockInspectorYear").addEventListener("click", () => {
      closeAllModals();
      setYear(state.inspectedYear, true);
    });

    document.getElementById("btnOpenCompare").addEventListener("click", () => {
      renderCompare(state.currentYear, 1969);
      document.getElementById("compareModal").classList.add("open");
    });
    document.getElementById("btnCloseCompare").addEventListener("click", closeAllModals);
    document.getElementById("btnRunCompare").addEventListener("click", () => {
      renderCompare(document.getElementById("cmpYear1").value, document.getElementById("cmpYear2").value);
    });
    document.querySelectorAll("[data-cmp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [a, b] = btn.dataset.cmp.split(",").map(Number);
        renderCompare(a, b);
      });
    });

    document.getElementById("btnOpenGallery").addEventListener("click", () => {
      buildGallery();
      document.getElementById("galleryModal").classList.add("open");
    });
    document.getElementById("activeEpochMuralCard").addEventListener("click", () => {
      buildGallery();
      document.getElementById("galleryModal").classList.add("open");
    });
    document.getElementById("btnCloseGallery").addEventListener("click", closeAllModals);

    const btnExp = document.getElementById("btnOpenExports");
    if (btnExp) {
      btnExp.addEventListener("click", () => {
        document.getElementById("exportsModal").classList.add("open");
      });
    }
    const btnCloseExp = document.getElementById("btnCloseExports");
    if (btnCloseExp) btnCloseExp.addEventListener("click", closeAllModals);

    document.querySelectorAll(".ch-modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeAllModals();
      });
    });

    // Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "Escape") closeAllModals();
      else if (e.key === "ArrowLeft") {
        stopTour();
        setYear(stepYear(state.currentYear, e.shiftKey ? -50 : -5), true);
      } else if (e.key === "ArrowRight") {
        stopTour();
        setYear(stepYear(state.currentYear, e.shiftKey ? 50 : 5), true);
      }
    });
  }

  // ==================== MOUNT PAINTED ANALOG NEEDLE DIALS ====================
  function mountTelemetryDials() {
    if (!window.VorathPaintedUI || !window.VorathPaintedUI.mountTriDial) return;
    window.VorathPaintedUI.mountTriDial("triDialCanvas", () => {
      const sl = state.currentSlice;
      if (!sl) return [];
      const popFrac = Math.min(1, Math.log10(Math.max(10, sl.popMillions) / 10) / Math.log10(8500 / 10));
      const civFrac = Math.min(1, sl.totalActiveCivs / 14);
      const spanFrac = Math.max(0, Math.min(1, (sl.year - SPAN_START) / (SPAN_END - SPAN_START)));
      return [
        { label: "WORLD POP", value: formatPop(sl.popMillions), frac: popFrac, color: "#4f8cc9" },
        { label: "POLITIES", value: `${sl.totalActiveCivs} ACTIVE`, frac: civFrac, color: "#FF00CC" },
        { label: "SPAN", value: `${Math.round(spanFrac * 100)}%`, frac: spanFrac, color: "#B8FF00" },
      ];
    });
  }

  // ==================== BOOT ====================
  async function boot() {
    try {
      state.dataset = (window.__CHRONICLE_OFFLINE_DATA__ && window.__CHRONICLE_OFFLINE_DATA__.history) || await (await fetch("data/history_dataset.json")).json();
      buildControlsAndSidebar();
      renderTimelineStage();
      wireEvents();
      setYear(-508, true); // Start on the iconic 508 BCE Axial Age Synchrony!
      mountTelemetryDials();
      startMapLoop();
    } catch (err) {
      console.error("Failed to load Chronicle of All Time dataset:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
