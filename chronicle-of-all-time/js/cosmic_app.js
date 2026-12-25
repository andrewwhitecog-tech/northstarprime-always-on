/* ============================================================================
 * COSMIC DEEP-TIME — Oil-Style Chronicle of the Universe (13.80 Ga -> 4.00 Ga)
 * Strict Linear Scale of Time + 4 Linear Zoom Lenses + 7 Cosmic Lineages +
 * 6 Cosmic Cataclysms (Big Bang, Pop III Hypernovae, Gaia-Enceladus, Kilonova,
 * Theia Moon Impact, Late Heavy Bombardment) -> Seamless 4.00 Ga Handoff to LUCA!
 * ============================================================================ */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const COS_HEIGHT = 640;
  const COS_WIDTH = 3200; // Native 5.0:1 unstretched ratio!

  const cosState = {
    data: null,
    viewStartGa: 13.80,
    viewEndGa: 4.00,
    currentGa: 4.51, // Default highlighted on Theia Moon-Forming Giant Impact (4.51 Ga)
    showCataclysms: true,
    activeLensId: "cos_full",
  };

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function formatGa(ga) {
    if (ga >= 10) return `${ga.toFixed(2)} Ga`;
    return `${ga.toFixed(3)} Ga`;
  }

  function formatGaShort(ga) {
    return `${ga.toFixed(1)} Ga`;
  }

  function oilPigment(c) {
    const m = {
      "#00f5ff": "#4f8cc9", "#00f0ff": "#4f8cc9", "#00e5ff": "#4f8cc9",
      "#00ff9c": "#3ca874", "#10f59b": "#3ca874",
      "#ff2ef5": "#c85a72", "#ff00cc": "#c85a72",
      "#ff1744": "#b83238", "#ffd700": "#e5be53", "#f5c542": "#e5be53",
      "#3b82f6": "#4f8cc9", "#c084fc": "#a878c4"
    };
    return m[String(c || "").toLowerCase()] || c || "#cfa03b";
  }

  function gaToX(ga, W) {
    const span = Math.max(0.01, cosState.viewStartGa - cosState.viewEndGa);
    return ((cosState.viewStartGa - ga) / span) * W;
  }

  function xToGa(x, W) {
    const span = Math.max(0.01, cosState.viewStartGa - cosState.viewEndGa);
    const u = Math.max(0, Math.min(1, x / W));
    return Math.max(4.0, cosState.viewStartGa - u * span);
  }

  function branchY(br) {
    return 146 + br.y_slot * (COS_HEIGHT - 178);
  }

  function interpolateCosmicState(ga) {
    const curve = cosState.data.cosmic_state_curve;
    if (ga >= curve[0][0]) return { tempK: curve[0][1], era: curve[0][2], metals: curve[0][3] };
    if (ga <= curve[curve.length - 1][0]) {
      const last = curve[curve.length - 1];
      return { tempK: last[1], era: last[2], metals: last[3] };
    }
    for (let i = 0; i < curve.length - 1; i++) {
      const [g0, t0, e0, m0] = curve[i];
      const [g1, t1, e1, m1] = curve[i + 1];
      if (ga <= g0 && ga >= g1) {
        const u = (g0 - ga) / Math.max(0.0001, g0 - g1);
        return {
          tempK: t0 + u * (t1 - t0),
          era: u < 0.5 ? e0 : e1,
          metals: u < 0.5 ? m0 : m1,
        };
      }
    }
    return { tempK: 3.7, era: "Hadean Oceans", metals: "Prebiotic Earth" };
  }

  function openCosmicInspector(title, badges, summary, source, extraLabel, extraText) {
    const modal = document.getElementById("inspectorModal");
    if (!modal) return;
    document.getElementById("inspTitle").textContent = title;
    document.getElementById("inspBadges").innerHTML = badges
      .map((b) => `<span class="ch-pill-tag ${b.cls || ""}">${b.text}</span>`)
      .join("");
    document.getElementById("inspSummary").textContent = summary;
    document.getElementById("inspSource").textContent = source;
    const pw = document.getElementById("inspParallelWrap");
    if (extraText) {
      pw.style.display = "block";
      pw.querySelector(".par-lbl").textContent = extraLabel || "Astrophysical Significance";
      document.getElementById("inspParallel").textContent = extraText;
    } else {
      pw.style.display = "none";
    }
    const grid = document.getElementById("inspContempGrid");
    if (grid && cosState.data) {
      const active = cosState.data.branches.filter(
        (b) => b.start_ga >= cosState.currentGa && b.end_ga <= cosState.currentGa
      );
      grid.innerHTML = active
        .map(
          (b) => `
        <div class="ch-slice-ev" style="--ev-color:${b.color};">
          <div class="se-top">
            <span class="se-date">${formatGaShort(b.start_ga)} → ${b.extinct ? `EXTINCT ${formatGaShort(b.end_ga)}` : "4.0 Ga HANDOFF"}</span>
            <span class="se-delta${b.extinct ? "" : " exact"}">${b.extinct ? "EXTINCT" : "ACTIVE"}</span>
          </div>
          <div class="se-title">${b.name}</div>
        </div>`
        )
        .join("");
    }
    modal.classList.add("open");
  }

  function buildCosmicControls() {
    const d = cosState.data;
    const lensWrap = document.getElementById("cosmicLensBar");
    if (lensWrap) {
      lensWrap.innerHTML = "";
      d.linear_lenses.forEach((ln) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `ch-btn sm${ln.id === cosState.activeLensId ? " primary" : ""}`;
        b.dataset.cosLens = ln.id;
        b.textContent = ln.label;
        b.title = ln.blurb;
        b.addEventListener("click", () => {
          cosState.activeLensId = ln.id;
          cosState.viewStartGa = ln.start_ga;
          cosState.viewEndGa = ln.end_ga;
          if (cosState.currentGa > ln.start_ga || cosState.currentGa < ln.end_ga) {
            cosState.currentGa = (ln.start_ga + ln.end_ga) / 2;
          }
          lensWrap.querySelectorAll("button").forEach((x) => x.classList.remove("primary"));
          b.classList.add("primary");
          renderCosmicStage();
          updateCosmicSlice();
        });
        lensWrap.appendChild(b);
      });
    }

    const catStrip = document.getElementById("cosmicCataclysmStrip");
    if (catStrip) {
      catStrip.innerHTML = '<span class="ch-sync-label" style="border-color:#FF1744;color:#FF1744;">Cosmic Cataclysms</span>';
      d.cataclysms.forEach((cat) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ch-sync-pill";
        b.style.borderColor = cat.color;
        b.innerHTML = `<span class="sy-yr" style="color:${cat.color};">${formatGaShort(cat.ga)}</span><span>${cat.name}</span>`;
        b.addEventListener("click", () => {
          if (cat.ga > cosState.viewStartGa || cat.ga < cosState.viewEndGa) {
            cosState.viewStartGa = 13.80;
            cosState.viewEndGa = 4.00;
            cosState.activeLensId = "cos_full";
            renderCosmicStage();
          }
          setCosmicGa(cat.ga, true);
        });
        catStrip.appendChild(b);
      });
    }

    const cImg = document.getElementById("unifiedCosmicImg");
    if (cImg) {
      cImg.addEventListener("error", () => {
        if (!cImg.dataset.fb) {
          cImg.dataset.fb = "1";
          cImg.src = "assets/unified_evolution_master_canvas.webp";
        }
      });
    }
  }

  function renderCosmicStage() {
    const d = cosState.data;
    const W = COS_WIDTH;
    const H = COS_HEIGHT;
    const wrap = document.getElementById("cosmicCanvasWrap");
    if (!wrap) return;
    wrap.style.width = `${W}px`;

    // 1. Cosmic Era Header Markers
    const eraRow = document.getElementById("cosmicEraMarkersRow");
    eraRow.innerHTML = "";
    d.cosmic_eras.forEach((ce) => {
      const x0 = Math.max(0, gaToX(ce.start_ga, W));
      const x1 = Math.min(W, gaToX(ce.end_ga, W));
      if (x1 <= x0 + 2) return;
      const el = document.createElement("div");
      el.className = "ch-epoch-mark";
      el.style.left = `${x0}px`;
      el.style.width = `${x1 - x0}px`;
      el.style.borderRightColor = ce.color;
      el.innerHTML = `<span class="em-span" style="color:${ce.color};">${formatGaShort(ce.start_ga)} – ${formatGaShort(ce.end_ga)}</span><span class="em-name">${ce.name}</span>`;
      eraRow.appendChild(el);
    });

    // 2. Strict Linear Ga Ruler
    const ruler = document.getElementById("cosmicRuler");
    ruler.innerHTML = "";
    const span = cosState.viewStartGa - cosState.viewEndGa;
    const step = span >= 8 ? 0.5 : span >= 2 ? 0.2 : 0.05;
    for (let g = Math.floor(cosState.viewStartGa / step) * step; g >= cosState.viewEndGa - 0.001; g -= step) {
      const x = gaToX(g, W);
      if (x < 0 || x > W - 40) continue;
      const tick = document.createElement("div");
      tick.className = "ch-ruler-tick";
      tick.style.left = `${x}px`;
      tick.textContent = step < 0.1 ? `${g.toFixed(2)} Ga` : `${g.toFixed(1)} Ga`;
      ruler.appendChild(tick);
    }

    // 3. Cosmic Multi-Branching SVG
    const svg = document.getElementById("cosmicTreeSvg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = "";

    const defs = svgEl("defs");
    const filt = svgEl("filter", { id: "cosGlow", x: "-10%", y: "-20%", width: "120%", height: "140%" });
    filt.appendChild(svgEl("feGaussianBlur", { stdDeviation: "3.0", result: "b" }));
    const mg = svgEl("feMerge");
    mg.appendChild(svgEl("feMergeNode", { in: "b" }));
    mg.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    filt.appendChild(mg);
    defs.appendChild(filt);
    svg.appendChild(defs);

    const gCat = svgEl("g", { class: "g-cosmic-cataclysms" });
    const gBr = svgEl("g", { class: "g-cosmic-branches" });
    const gLbl = svgEl("g", { class: "g-cosmic-labels" });
    svg.appendChild(gCat);
    svg.appendChild(gBr);
    svg.appendChild(gLbl);

    const brMap = Object.fromEntries(d.branches.map((b) => [b.id, b]));

    // 3A. Cosmic Cataclysms (dashed vertical lines in gCat; plaques in gLbl TOP layer so NO line crosses any plaque!)
    if (cosState.showCataclysms) {
      const catShortTitle = (name) => {
        const s = String(name || "");
        if (/big bang/i.test(s)) return "Big Bang";
        if (/hypernova|pair-instability/i.test(s)) return "First Hypernovae";
        if (/gaia-enceladus/i.test(s)) return "Gaia-Enceladus Merger";
        if (/kilonova/i.test(s)) return "Kilonova Trigger";
        if (/theia/i.test(s)) return "Theia Moon Impact";
        return s.split("&")[0].trim();
      };
      d.cataclysms.forEach((cat, idx) => {
        const x = gaToX(cat.ga, W);
        if (x < -10 || x > W + 10) return;
        const lineGrp = svgEl("g", { class: "ch-civ-hit" });
        lineGrp.appendChild(svgEl("rect", { x: x - 6, y: 76, width: 12, height: H - 76, fill: "rgba(184,50,56,0.10)" }));
        lineGrp.appendChild(svgEl("line", { x1: x, y1: 76, x2: x, y2: H, stroke: oilPigment(cat.color), "stroke-width": "1.8", "stroke-dasharray": "6 5", opacity: "0.78" }));

        const lblTxt = `${formatGaShort(cat.ga)} · ${catShortTitle(cat.name)}`;
        const pw = Math.max(152, lblTxt.length * 7.2 + 24);
        const by = idx % 2 === 0 ? 84 : 114;
        const bx = Math.min(W - pw - 8, Math.max(8, x + 6));
        const lblGrp = svgEl("g", { class: "ch-civ-hit" });
        lblGrp.appendChild(svgEl("rect", { x: bx, y: by, width: pw, height: 24, rx: 2, fill: "#f6ebd2" }));
        lblGrp.appendChild(svgEl("rect", { x: bx, y: by, width: 4, height: 24, rx: 1, fill: oilPigment(cat.color) }));
        const t = svgEl("text", { x: bx + 12, y: by + 16, fill: "#24140a", "font-size": "12", "font-weight": "700", "text-anchor": "start", "font-family": "'Palatino Linotype', Georgia, serif" });
        t.textContent = lblTxt;
        lblGrp.appendChild(t);

        const onCatClick = (e) => {
          e.stopPropagation();
          setCosmicGa(cat.ga, false);
          openCosmicInspector(
            cat.name,
            [
              { text: formatGa(cat.ga), cls: "gold" },
              { text: cat.severity, cls: "magenta" },
              { text: "Cosmic Cataclysm", cls: "lime" },
            ],
            cat.cause,
            cat.primary_source,
            "Why It Made Life Possible",
            "Without supernovae, kilonovae, and Theia's giant impact, Earth would lack carbon, iron, oxygen, radioactive heat, and a tide-driving stabilizing Moon."
          );
        };
        lineGrp.addEventListener("click", onCatClick);
        lblGrp.addEventListener("click", onCatClick);
        gCat.appendChild(lineGrp);
        gLbl.appendChild(lblGrp);
      });
    }

    // 3B. Cosmic Evolutionary Branches
    d.branches.forEach((b) => {
      const x0 = gaToX(b.start_ga, W);
      const x1 = gaToX(b.end_ga, W);
      if (x1 < -20 || x0 > W + 20) return;
      const cy = branchY(b);
      const grp = svgEl("g", { class: "ch-civ-hit", "data-cosmic-branch": b.id });

      if (b.parent_id && brMap[b.parent_id]) {
        const py = branchY(brMap[b.parent_id]);
        const fspan = Math.min(90, Math.max(18, (x1 - x0) * 0.22));
        const fd = `M ${x0} ${py} C ${x0 + fspan * 0.45} ${py}, ${x0 + fspan * 0.55} ${cy}, ${x0 + fspan} ${cy}`;
        grp.appendChild(svgEl("path", { d: fd, fill: "none", stroke: "rgba(36,18,11,0.88)", "stroke-width": "13", "stroke-linecap": "round" }));
        grp.appendChild(svgEl("path", { d: fd, fill: "none", stroke: oilPigment(b.color), "stroke-width": "5", "stroke-linecap": "round" }));
      }

      const dx0 = Math.max(-10, b.parent_id ? x0 + Math.min(90, Math.max(18, (x1 - x0) * 0.22)) : x0);
      const dx1 = Math.min(W + 10, x1);
      if (dx1 > dx0) {
        let bd = "";
        for (let i = 0; i <= 22; i++) {
          const px = dx0 + ((dx1 - dx0) * i) / 22;
          const wave = Math.sin((px / W) * Math.PI * 4.5 + b.y_slot * 11) * 5.2;
          bd += (i === 0 ? "M " : " L ") + `${px.toFixed(1)} ${(cy + wave).toFixed(1)}`;
        }
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: "rgba(36,18,11,0.88)", "stroke-width": "14", "stroke-linecap": "round" }));
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: oilPigment(b.color), "stroke-width": "5.8", "stroke-linecap": "round" }));
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: "#cfa03b", "stroke-width": "1.2", opacity: "0.75" }));
      }

      if (b.extinct && x1 >= 0 && x1 <= W) {
        grp.appendChild(svgEl("circle", { cx: x1, cy, r: 8, fill: "#b83238", stroke: "#FFFFFF", "stroke-width": "2" }));
        const xm = svgEl("text", { x: x1, y: cy + 4, fill: "#FFFFFF", "font-size": "11", "font-weight": "900", "text-anchor": "middle" });
        xm.textContent = "✕";
        grp.appendChild(xm);
      }

      const forkClear = b.parent_id ? Math.min(90, Math.max(18, (x1 - x0) * 0.22)) + 16 : 36;
      const visL = Math.max(14, x0 + forkClear);
      const visR = Math.min(W - 14, x1 - 12);
      if (visR - visL > 85) {
        const lblText = b.name.replace("EXTINCT", "Extinct");
        const pw = Math.max(210, lblText.length * 7.4 + 28);
        gLbl.appendChild(svgEl("rect", { x: visL, y: cy - 29, width: pw, height: 25, rx: 2, fill: "#f6ebd2" }));
        gLbl.appendChild(svgEl("rect", { x: visL, y: cy - 29, width: 4, height: 25, rx: 1, fill: oilPigment(b.color) }));
        const lt = svgEl("text", { x: visL + 12, y: cy - 12.5, fill: "#24140a", "font-size": "12", "font-weight": "700", "font-family": "'Palatino Linotype', Georgia, serif" });
        lt.textContent = lblText;
        gLbl.appendChild(lt);
      }

      grp.addEventListener("click", (e) => {
        e.stopPropagation();
        openCosmicInspector(
          b.name,
          [
            { text: `${formatGaShort(b.start_ga)} → ${b.extinct ? "EXTINCT " + formatGaShort(b.end_ga) : "4.0 Ga → LIFE"}`, cls: "gold" },
            { text: "COSMIC LINEAGE", cls: "lime" },
          ],
          b.summary,
          b.primary_source,
          "Bridge to Biological Evolution",
          "Every atom of carbon, oxygen, phosphorus, and iron inside living organisms was forged along these cosmic branches before 4.00 Ga."
        );
      });
      gBr.appendChild(grp);
    });

    // 4. Interactive Milestone Nodes
    const evLayer = document.getElementById("cosmicEventsLayer");
    evLayer.innerHTML = "";
    d.milestones.forEach((m) => {
      const x = gaToX(m.ga, W);
      if (x < -10 || x > W + 10) return;
      const br = brMap[m.clade];
      if (!br) return;
      const cy = branchY(br);
      const node = document.createElement("button");
      node.type = "button";
      node.className = "ch-event-node imp3";
      node.style.left = `${x}px`;
      node.style.top = `${cy}px`;
      node.style.setProperty("--ev-color", br.color);
      node.title = `${m.date_display} — ${m.title}`;
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        setCosmicGa(m.ga, false);
        openCosmicInspector(
          m.title,
          [
            { text: m.date_display, cls: "gold" },
            { text: br.name, cls: "magenta" },
          ],
          m.summary,
          m.primary_source,
          "Strict-Linear Deep-Time Anchor",
          "Verified through CMB cosmology, JWST spectroscopy, Gaia astrometry, LIGO gravitational waves, or radiometric meteoritic/zircon dating."
        );
      });
      evLayer.appendChild(node);
    });
  }

  function setCosmicGa(ga, centerView) {
    cosState.currentGa = Math.max(4.0, Math.min(13.8, Number(ga)));
    updateCosmicSlice();
    if (centerView) {
      const scroller = document.getElementById("cosmicScroll");
      if (scroller) {
        const x = gaToX(cosState.currentGa, COS_WIDTH);
        scroller.scrollLeft = Math.max(0, x - scroller.clientWidth / 2);
      }
    }
  }

  function updateCosmicSlice() {
    const d = cosState.data;
    if (!d) return;
    const ga = cosState.currentGa;
    const x = gaToX(ga, COS_WIDTH);
    const ch = document.getElementById("cosmicCrosshair");
    const badge = document.getElementById("cosmicCrosshairBadge");
    if (ch) ch.style.left = `${x}px`;
    if (badge) badge.textContent = formatGa(ga);

    const sc = document.getElementById("cosmicScrubber");
    if (sc) {
      const u = (cosState.viewStartGa - ga) / Math.max(0.01, cosState.viewStartGa - cosState.viewEndGa);
      sc.value = String(Math.round(Math.max(0, Math.min(1, u)) * 10000));
    }

    const cs = interpolateCosmicState(ga);
    const lbl = document.getElementById("cosmicLockedLabel");
    const tmp = document.getElementById("cosmicTempStat");
    const era = document.getElementById("cosmicEraStat");
    const met = document.getElementById("cosmicMetalStat");
    if (lbl) lbl.textContent = formatGa(ga);
    if (tmp) tmp.textContent = cs.tempK >= 100 ? `${Math.round(cs.tempK).toLocaleString()} K CMB` : `${cs.tempK.toFixed(1)} K CMB`;
    if (era) era.textContent = cs.era;
    if (met) met.textContent = cs.metals;

    let nearest = d.milestones[0];
    let best = Infinity;
    d.milestones.forEach((m) => {
      const diff = Math.abs(m.ga - ga);
      if (diff < best) {
        best = diff;
        nearest = m;
      }
    });
    const cap = document.getElementById("cosmicNearestCaption");
    if (cap && nearest) {
      cap.innerHTML = `<strong style="color:#FFD700;">${nearest.date_display} — ${nearest.title}:</strong> ${nearest.summary} <span style="color:#00F5FF;">(Source: ${nearest.primary_source})</span>`;
    }
  }

  function wireCosmicEvents() {
    const sc = document.getElementById("cosmicScrubber");
    if (sc) {
      sc.addEventListener("input", () => {
        const u = Number(sc.value) / 10000;
        const ga = cosState.viewStartGa - u * (cosState.viewStartGa - cosState.viewEndGa);
        setCosmicGa(ga, true);
      });
    }

    const scroller = document.getElementById("cosmicScroll");
    if (scroller) {
      let dragX = null;
      let dragL = 0;
      let moved = false;
      scroller.addEventListener("mousedown", (e) => {
        dragX = e.clientX;
        dragL = scroller.scrollLeft;
        moved = false;
        scroller.classList.add("dragging");
      });
      window.addEventListener("mousemove", (e) => {
        if (dragX === null) return;
        const dx = e.clientX - dragX;
        if (Math.abs(dx) > 5) moved = true;
        scroller.scrollLeft = dragL - dx;
      });
      window.addEventListener("mouseup", () => {
        dragX = null;
        scroller.classList.remove("dragging");
      });
      scroller.addEventListener("click", (e) => {
        if (moved) return;
        const rect = document.getElementById("cosmicCanvasWrap").getBoundingClientRect();
        setCosmicGa(xToGa(e.clientX - rect.left, COS_WIDTH), false);
      });
    }

    const btnCat = document.getElementById("btnToggleCosmicCataclysms");
    if (btnCat) {
      btnCat.addEventListener("click", () => {
        cosState.showCataclysms = !cosState.showCataclysms;
        btnCat.classList.toggle("primary", cosState.showCataclysms);
        btnCat.textContent = cosState.showCataclysms ? "Cosmic Cataclysms: ON" : "Cosmic Cataclysms: OFF";
        renderCosmicStage();
      });
    }
  }

  async function bootCosmic() {
    try {
      cosState.data = (window.__CHRONICLE_OFFLINE_DATA__ && window.__CHRONICLE_OFFLINE_DATA__.cosmic) || await (await fetch("data/cosmic_dataset.json")).json();
      buildCosmicControls();
      renderCosmicStage();
      wireCosmicEvents();
      setCosmicGa(4.51, false);
    } catch (err) {
      console.error("Failed to load Cosmic Deep-Time dataset:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", bootCosmic);
})();
