/* ============================================================================
 * TREE OF LIFE — Oil-Style Evolutionary Chronicle of All Organisms
 * Strict Linear Scale of Time (4,000 Ma -> 0 Ma) + Smooth Linear Zoom Lenses
 * True Phylogenetic Branching Tree + Endosymbiotic Fusions + Big Five & 2.4 Ga Die-Off
 * Integrated directly over/alongside the Chronicle of All Time Atlas!
 * ============================================================================ */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const EVO_HEIGHT = 720;
  const EVO_WIDTH = 3600; // Native 5.0:1 unstretched ratio!

  const evoState = {
    data: null,
    viewStartMa: 4000.0,
    viewEndMa: 0.0,
    currentMa: 252.0, // Start right at the jaw-dropping 252 Ma Permian Great Dying / Pangaea hinge (or 541 Ma!)
    showExtinctions: true,
    activeLensId: "lens_full",
    layoutMode: "stacked", // "stacked" | "overlay" | "evo_only" | "human_only"
    overlayAlpha: 0.5,
  };

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function formatMa(ma) {
    if (ma >= 1000) return `${(ma / 1000).toFixed(2)} Ga (${Math.round(ma).toLocaleString()} Ma)`;
    if (ma >= 10) return `${Math.round(ma).toLocaleString()} Ma`;
    if (ma >= 1) return `${ma.toFixed(1)} Ma`;
    if (ma >= 0.01) return `${Math.round(ma * 1000).toLocaleString()} ka (${ma.toFixed(3)} Ma)`;
    if (ma > 0) return `${Math.round(ma * 1_000_000).toLocaleString()} yrs ago`;
    return "PRESENT (2026 CE)";
  }

  function formatMaShort(ma) {
    if (ma >= 1000) return `${(ma / 1000).toFixed(1)} Ga`;
    if (ma >= 10) return `${Math.round(ma)} Ma`;
    if (ma >= 1) return `${ma.toFixed(1)} Ma`;
    if (ma > 0.001) return `${Math.round(ma * 1000)} ka`;
    return "NOW";
  }

  // STRICT LINEAR TIME PROJECTION: constant Ma per pixel across [viewStartMa .. viewEndMa]
  function maToX(ma, W) {
    const span = Math.max(0.001, evoState.viewStartMa - evoState.viewEndMa);
    const u = (evoState.viewStartMa - ma) / span;
    return u * W;
  }

  function xToMa(x, W) {
    const span = Math.max(0.001, evoState.viewStartMa - evoState.viewEndMa);
    const u = Math.max(0, Math.min(1, x / W));
    return Math.max(0, evoState.viewStartMa - u * span);
  }

  function cladeY(clade) {
    return 72 + clade.y_slot * (EVO_HEIGHT - 102);
  }

  function interpolateEarthState(ma) {
    const curve = evoState.data.earth_state_curve;
    if (ma >= curve[0][0]) return { o2: curve[0][1], continent: curve[0][2], climate: curve[0][3] };
    if (ma <= curve[curve.length - 1][0]) {
      const last = curve[curve.length - 1];
      return { o2: last[1], continent: last[2], climate: last[3] };
    }
    for (let i = 0; i < curve.length - 1; i++) {
      const [m0, o0, c0, cl0] = curve[i];
      const [m1, o1, c1, cl1] = curve[i + 1];
      if (ma <= m0 && ma >= m1) {
        const t = (m0 - ma) / Math.max(0.0001, m0 - m1);
        const o2 = o0 + t * (o1 - o0);
        return { o2, continent: t < 0.5 ? c0 : c1, climate: t < 0.5 ? cl0 : cl1 };
      }
    }
    return { o2: 21, continent: "Modern Continents", climate: "Holocene" };
  }

  function openEvoInspector(title, badges, summary, source, extraLabel, extraText) {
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
      pw.querySelector(".par-lbl").textContent = extraLabel || "Evolutionary Significance";
      document.getElementById("inspParallel").textContent = extraText;
    } else {
      pw.style.display = "none";
    }
    const grid = document.getElementById("inspContempGrid");
    if (grid) {
      const alive = evoState.data.clades
        .filter((c) => c.start_ma >= evoState.currentMa && c.end_ma <= evoState.currentMa)
        .slice(0, 6);
      grid.innerHTML = alive
        .map(
          (c) => `
        <div class="ch-slice-ev" style="--ev-color:${c.color};">
          <div class="se-top">
            <span class="se-date">${formatMaShort(c.start_ma)} → ${c.extinct ? `EXTINCT ${formatMaShort(c.end_ma)}` : "LIVING"}</span>
            <span class="se-delta${c.extinct ? "" : " exact"}">${c.extinct ? "EXTINCT" : "ALIVE"}</span>
          </div>
          <div class="se-title">${c.name}</div>
        </div>`
        )
        .join("");
    }
    modal.classList.add("open");
  }

  function buildEvoControls() {
    const d = evoState.data;
    const lensWrap = document.getElementById("evoLensBar");
    if (lensWrap) {
      lensWrap.innerHTML = "";
      d.linear_lenses.forEach((ln) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `ch-btn sm${ln.id === evoState.activeLensId ? " primary" : ""}`;
        b.dataset.lensId = ln.id;
        b.textContent = ln.label;
        b.title = ln.blurb;
        b.addEventListener("click", () => {
          evoState.activeLensId = ln.id;
          evoState.viewStartMa = ln.start_ma;
          evoState.viewEndMa = ln.end_ma;
          if (evoState.currentMa > ln.start_ma || evoState.currentMa < ln.end_ma) {
            evoState.currentMa = ln.start_ma * 0.45;
          }
          lensWrap.querySelectorAll("button").forEach((x) => x.classList.remove("primary"));
          b.classList.add("primary");
          renderEvoStage();
          updateEvoSlice();
        });
        lensWrap.appendChild(b);
      });
    }

    // Mass Extinction Quick-Jump Strip
    const extStrip = document.getElementById("evoExtinctionStrip");
    if (extStrip) {
      extStrip.innerHTML = '<span class="ch-sync-label" style="border-color:#FF1744;color:#FF1744;">Mass Extinctions</span>';
      d.mass_extinctions.forEach((ex) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ch-sync-pill";
        b.style.borderColor = ex.color;
        b.innerHTML = `<span class="sy-yr" style="color:${ex.color};">${formatMaShort(ex.ma)}</span><span>${ex.name.replace(/^\d+\w+\s+Big Five:\s*/i, "")}</span>`;
        b.addEventListener("click", () => {
          // Ensure extinction is comfortably visible in current linear view
          if (ex.ma > evoState.viewStartMa) {
            evoState.viewStartMa = 4000.0;
            evoState.viewEndMa = 0.0;
            evoState.activeLensId = "lens_full";
            renderEvoStage();
          }
          setEvoMa(ex.ma, true);
        });
        extStrip.appendChild(b);
      });
    }

    const evoImg = document.getElementById("unifiedEvoImg");
    if (evoImg) {
      evoImg.addEventListener("error", () => {
        if (!evoImg.dataset.fb) {
          evoImg.dataset.fb = "1";
          evoImg.src = "assets/unified_history_master_canvas.webp";
        }
      });
    }
  }

  function renderEvoStage() {
    const d = evoState.data;
    const W = EVO_WIDTH;
    const H = EVO_HEIGHT;
    const wrap = document.getElementById("evoCanvasWrap");
    if (!wrap) return;
    wrap.style.width = `${W}px`;

    // 1. Top Geological Eon/Era Linear Header
    const eraRow = document.getElementById("evoEraMarkersRow");
    eraRow.innerHTML = "";
    d.geological_eras.forEach((ge) => {
      const x0 = Math.max(0, maToX(ge.start_ma, W));
      const x1 = Math.min(W, maToX(ge.end_ma, W));
      if (x1 <= x0 + 2) return;
      const el = document.createElement("div");
      el.className = "ch-epoch-mark";
      el.style.left = `${x0}px`;
      el.style.width = `${x1 - x0}px`;
      el.style.borderRightColor = ge.color;
      el.innerHTML = `<span class="em-span" style="color:${ge.color};">${formatMaShort(ge.start_ma)} – ${formatMaShort(ge.end_ma)}</span><span class="em-name">${ge.name}</span>`;
      eraRow.appendChild(el);
    });

    // 2. STRICT LINEAR Ma Year Ruler (exact constant interval!)
    const ruler = document.getElementById("evoRuler");
    ruler.innerHTML = "";
    const span = evoState.viewStartMa - evoState.viewEndMa;
    const stepMa = span >= 3000 ? 250 : span >= 1500 ? 100 : span >= 400 ? 50 : span >= 150 ? 20 : 0.5;
    for (let ma = Math.floor(evoState.viewStartMa / stepMa) * stepMa; ma >= evoState.viewEndMa; ma -= stepMa) {
      const x = maToX(ma, W);
      if (x < 0 || x > W - 40) continue;
      const tick = document.createElement("div");
      tick.className = "ch-ruler-tick";
      tick.style.left = `${x}px`;
      tick.textContent = formatMaShort(Math.max(0, ma));
      ruler.appendChild(tick);
    }

    // 3. True Phylogenetic Tree SVG on the ONE Unified Oil-Style Evolution Canvas
    const svg = document.getElementById("evoTreeSvg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = "";

    const defs = svgEl("defs");
    const filt = svgEl("filter", { id: "evoGlow", x: "-10%", y: "-20%", width: "120%", height: "140%" });
    filt.appendChild(svgEl("feGaussianBlur", { stdDeviation: "3.2", result: "b" }));
    const mg = svgEl("feMerge");
    mg.appendChild(svgEl("feMergeNode", { in: "b" }));
    mg.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    filt.appendChild(mg);
    defs.appendChild(filt);
    svg.appendChild(defs);

    const gExt = svgEl("g", { class: "g-extinctions" });
    const gEndo = svgEl("g", { class: "g-endosymbiosis" });
    const gBranches = svgEl("g", { class: "g-evo-branches" });
    const gLabels = svgEl("g", { class: "g-evo-labels" });
    svg.appendChild(gExt);
    svg.appendChild(gEndo);
    svg.appendChild(gBranches);
    svg.appendChild(gLabels);

    const cladeMap = Object.fromEntries(d.clades.map((c) => [c.id, c]));

    // 3A. Mass Extinction Crimson Fracture Shockwaves (vertical lines on exact Ma!)
    if (evoState.showExtinctions) {
      d.mass_extinctions.forEach((ex) => {
        const x = maToX(ex.ma, W);
        if (x < -10 || x > W + 10) return;
        const grp = svgEl("g", { class: "ch-civ-hit" });
        grp.appendChild(svgEl("rect", { x: x - 9, y: 64, width: 18, height: H - 64, fill: "rgba(255,23,68,0.16)" }));
        grp.appendChild(svgEl("line", { x1: x, y1: 64, x2: x, y2: H, stroke: ex.color, "stroke-width": "2.6", "stroke-dasharray": "8 4", filter: "url(#evoGlow)" }));
        // Top crimson fracture diamond tag
        grp.appendChild(svgEl("rect", { x: x - 62, y: 68, width: 124, height: 22, rx: 11, fill: "rgba(36,18,11,0.92)", stroke: ex.color, "stroke-width": "1.6" }));
        const t = svgEl("text", { x, y: 83, fill: "#FFFFFF", "font-size": "10", "font-weight": "900", "text-anchor": "middle", "font-family": "'Palatino Linotype', Georgia, serif" });
        t.textContent = `${formatMaShort(ex.ma)} · Extinction`;
        grp.appendChild(t);
        grp.addEventListener("click", (e) => {
          e.stopPropagation();
          setEvoMa(ex.ma, false);
          openEvoInspector(
            ex.name,
            [
              { text: formatMa(ex.ma), cls: "gold" },
              { text: ex.loss_pct, cls: "magenta" },
              { text: "MASS EXTINCTION EVENT", cls: "lime" },
            ],
            ex.cause,
            ex.primary_source,
            "Ecological Aftermath",
            "Mass extinctions erase dominant clades (marked by crimson dead-ends on the tree) and open vast adaptive radiations for surviving lineages."
          );
        });
        gExt.appendChild(grp);
      });
    }

    // 3B. Endosymbiotic Horizontal Organelle Fusions (Bacteria -> Eukaryotes Mitochondria, Cyanobacteria -> Plants Chloroplasts)
    d.endosymbioses.forEach((en) => {
      const fromC = cladeMap[en.from_clade];
      const toC = cladeMap[en.to_clade];
      if (!fromC || !toC) return;
      const x = maToX(en.ma, W);
      if (x < -40 || x > W + 40) return;
      const y1 = cladeY(fromC);
      const y2 = cladeY(toC);
      const pathD = `M ${x - 28} ${y1} C ${x + 12} ${y1}, ${x - 16} ${y2}, ${x + 12} ${y2}`;
      const grp = svgEl("g", { class: "ch-civ-hit" });
      grp.appendChild(svgEl("path", { d: pathD, fill: "none", stroke: "rgba(36,18,11,0.88)", "stroke-width": "9" }));
      grp.appendChild(svgEl("path", { d: pathD, fill: "none", stroke: en.color, "stroke-width": "3.2", "stroke-dasharray": "6 4", filter: "url(#evoGlow)" }));
      grp.appendChild(svgEl("circle", { cx: x + 12, cy: y2, r: 6.5, fill: "#FFD700", stroke: "#FFFFFF", "stroke-width": "2" }));
      grp.addEventListener("click", (e) => {
        e.stopPropagation();
        openEvoInspector(en.name, [{ text: formatMa(en.ma), cls: "gold" }, { text: "ENDOSYMBIOTIC FUSION", cls: "lime" }], en.detail, "Margulis (1967); mitochondrial & plastid phylogenomics.", "Why It Changed Life Forever", "Rather than simple branching, two distinct evolutionary domains merged permanently to power all plants, fungi, and animals.");
      });
      gEndo.appendChild(grp);
    });

    // 3C. Draw Every Phylogenetic Branch (Forking smoothly out of its Exact Evolutionary Parent!)
    d.clades.forEach((c) => {
      const xStart = maToX(c.start_ma, W);
      const xEnd = maToX(c.end_ma, W);
      if (xEnd < -20 || xStart > W + 20) return;
      const cy = cladeY(c);
      const grp = svgEl("g", { class: "ch-civ-hit", "data-clade-id": c.id });

      // Smooth organic fork curve from parent clade's Y at divergence time -> child clade's Y
      if (c.parent_id && cladeMap[c.parent_id]) {
        const py = cladeY(cladeMap[c.parent_id]);
        const forkSpan = Math.min(90, Math.max(18, (xEnd - xStart) * 0.25));
        const fxEnd = xStart + forkSpan;
        const forkD = `M ${xStart} ${py} C ${xStart + forkSpan * 0.45} ${py}, ${xStart + forkSpan * 0.55} ${cy}, ${fxEnd} ${cy}`;
        grp.appendChild(svgEl("path", { d: forkD, fill: "none", stroke: "rgba(5,5,8,0.85)", "stroke-width": "13", "stroke-linecap": "round" }));
        grp.appendChild(svgEl("path", { d: forkD, fill: "none", stroke: c.color, "stroke-width": "5", "stroke-linecap": "round", filter: "url(#evoGlow)" }));
      }

      // Main living or extinct branch horizontal organic wave from divergence -> end_ma
      const drawX0 = c.parent_id ? xStart + Math.min(90, Math.max(18, (xEnd - xStart) * 0.25)) : xStart;
      const clampedX0 = Math.max(-10, drawX0);
      const clampedX1 = Math.min(W + 10, xEnd);
      if (clampedX1 > clampedX0) {
        const steps = 20;
        let bd = "";
        for (let i = 0; i <= steps; i++) {
          const px = clampedX0 + ((clampedX1 - clampedX0) * i) / steps;
          const wave = Math.sin((px / W) * Math.PI * 5 + c.y_slot * 12) * 5;
          bd += (i === 0 ? "M " : " L ") + `${px.toFixed(1)} ${(cy + wave).toFixed(1)}`;
        }
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: "rgba(5,5,8,0.86)", "stroke-width": c.extinct ? "12" : "14", "stroke-linecap": "round" }));
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: c.color, "stroke-width": c.extinct ? "4.5" : "5.8", "stroke-linecap": "round", opacity: c.extinct ? "0.92" : "0.95", filter: "url(#evoGlow)" }));
        grp.appendChild(svgEl("path", { d: bd, fill: "none", stroke: "#FFD700", "stroke-width": "1.2", opacity: "0.72" }));
      }

      // EXTINCT DEAD-END CRIMSON CROSS MARKER (Trilobites @ 252 Ma, Non-Avian Dinosaurs @ 66 Ma!)
      if (c.extinct && xEnd >= 0 && xEnd <= W) {
        grp.appendChild(svgEl("circle", { cx: xEnd, cy, r: 8, fill: "#FF1744", stroke: "#FFFFFF", "stroke-width": "2" }));
        const xMark = svgEl("text", { x: xEnd, y: cy + 4, fill: "#FFFFFF", "font-size": "11", "font-weight": "900", "text-anchor": "middle" });
        xMark.textContent = "✕";
        grp.appendChild(xMark);
      }

      // Crisp Dark-Halo Branch Name Label pinned safely inside visible span
      const visLeft = Math.max(12, xStart + 28);
      const visRight = Math.min(W - 12, xEnd - 12);
      if (visRight - visLeft > 80) {
        const lx = Math.min(visRight - 140, Math.max(visLeft, (visLeft + visRight) * 0.18));
        const pillW = Math.min(visRight - lx, c.name.length * 6.8 + 18);
        if (pillW > 55) {
          gLabels.appendChild(svgEl("rect", { x: lx, y: cy - 22, width: pillW, height: 18, rx: 9, fill: "rgba(5,5,8,0.84)", stroke: c.color, "stroke-width": "1.2" }));
          const lt = svgEl("text", { x: lx + 8, y: cy - 9.5, fill: "#FFFFFF", "font-size": "10.5", "font-weight": "900", "font-family": "'Palatino Linotype', Georgia, serif" });
          const maxCh = Math.max(6, Math.floor((pillW - 14) / 6.3));
          lt.textContent = c.name.length > maxCh ? `${c.name.slice(0, maxCh - 1)}…` : c.name;
          gLabels.appendChild(lt);
        }
      }

      grp.addEventListener("click", (e) => {
        e.stopPropagation();
        openEvoInspector(
          c.name,
          [
            { text: `Origin: ${formatMa(c.start_ma)}`, cls: "gold" },
            { text: c.extinct ? `EXTINCT @ ${formatMa(c.end_ma)}` : "EXTANT / LIVING TODAY", cls: c.extinct ? "magenta" : "lime" },
          ],
          c.summary,
          c.primary_source,
          "Lineage Ancestry",
          c.parent_id && cladeMap[c.parent_id] ? `Branched directly from ${cladeMap[c.parent_id].name} at ~${formatMa(c.start_ma)}.` : "Root universal ancestor of all cellular life on Earth."
        );
      });
      gBranches.appendChild(grp);
    });

    // 3D. Verified Fossil & Evolutionary Milestone Jewels
    const evLayer = document.getElementById("evoEventsLayer");
    evLayer.innerHTML = "";
    d.milestones.forEach((m) => {
      const x = maToX(m.ma, W);
      if (x < -10 || x > W + 10) return;
      const cl = cladeMap[m.clade];
      if (!cl) return;
      const cy = cladeY(cl);
      const node = document.createElement("button");
      node.type = "button";
      node.className = `ch-event-node${m.importance === 3 ? " imp3" : ""}`;
      node.style.left = `${x}px`;
      node.style.top = `${cy}px`;
      node.style.setProperty("--ev-color", cl.color);
      node.title = `${m.date_display}: ${m.title}`;
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        setEvoMa(m.ma, false);
        openEvoInspector(
          m.title,
          [
            { text: m.date_display, cls: "gold" },
            { text: cl.name, cls: "" },
            { text: "RADIOMETRIC / FOSSIL RECORD", cls: "lime" },
          ],
          m.summary,
          m.primary_source,
          "Earth State At This Exact Time",
          (() => {
            const st = interpolateEarthState(m.ma);
            return `Atmospheric O₂: ~${st.o2 < 1 ? st.o2.toFixed(3) : Math.round(st.o2)}% · Supercontinent: ${st.continent} · Climate: ${st.climate}.`;
          })()
        );
      });
      evLayer.appendChild(node);
    });

    // Highlight Golden Human-History Portal Beacon on the far right edge (0 Ma)
    const nowX = maToX(0.0, W);
    const mamY = cladeY(cladeMap["cl_mammals"]);
    if (nowX >= 0 && nowX <= W) {
      gLabels.appendChild(svgEl("circle", { cx: nowX - 6, cy: mamY, r: 10, fill: "#FFD700", stroke: "#FFFFFF", "stroke-width": "2.5", filter: "url(#evoGlow)" }));
    }

    positionEvoCrosshair(false);
  }

  function positionEvoCrosshair(center = false) {
    const W = EVO_WIDTH;
    const x = Math.max(0, Math.min(W, maToX(evoState.currentMa, W)));
    const ch = document.getElementById("evoCrosshair");
    const badge = document.getElementById("evoCrosshairBadge");
    if (ch) ch.style.left = `${x}px`;
    if (badge) badge.textContent = formatMaShort(evoState.currentMa);
    if (center) {
      const scroller = document.getElementById("evoScroll");
      if (scroller) scroller.scrollTo({ left: Math.max(0, x - scroller.clientWidth / 2), behavior: "smooth" });
    }
  }

  function updateEvoSlice() {
    const ma = evoState.currentMa;
    const d = evoState.data;
    const st = interpolateEarthState(ma);

    const alive = d.clades.filter((c) => c.start_ma >= ma && c.end_ma <= ma);
    const extinctByNow = d.clades.filter((c) => c.extinct && c.end_ma > ma);

    // Closest milestone
    let nearest = d.milestones[0];
    let bestD = Infinity;
    d.milestones.forEach((m) => {
      const dist = Math.abs(m.ma - ma);
      if (dist < bestD) {
        bestD = dist;
        nearest = m;
      }
    });

    document.getElementById("evoLockedLabel").textContent = formatMa(ma);
    document.getElementById("evoO2Stat").textContent = st.o2 < 1 ? `${st.o2.toFixed(3)}% O₂` : `${Math.round(st.o2)}% O₂`;
    document.getElementById("evoContinentStat").textContent = st.continent;
    document.getElementById("evoAliveStat").textContent = `${alive.length} Active Clades (${extinctByNow.length} Extinct)`;
    document.getElementById("evoNearestCaption").innerHTML =
      `<strong style="color:#FFD700;">${nearest.date_display} — ${nearest.title}:</strong> ${nearest.summary} <span style="color:#00FF9C;">(Source: ${nearest.primary_source})</span>`;

    // Update slider position
    const sc = document.getElementById("evoScrubber");
    if (sc) {
      const span = Math.max(0.001, evoState.viewStartMa - evoState.viewEndMa);
      const u = (evoState.viewStartMa - ma) / span;
      sc.value = String(Math.round(Math.max(0, Math.min(1, u)) * 10000));
    }
    positionEvoCrosshair(false);
  }

  function setEvoMa(ma, center = false) {
    evoState.currentMa = Math.max(0, Math.min(4000, ma));
    updateEvoSlice();
    if (center) positionEvoCrosshair(true);
  }

  // ==================== STACKED TRILOGY vs OVERLAY / BLEND INTEGRATION CONTROLLER ====================
  function applyLayoutMode(mode) {
    evoState.layoutMode = mode;
    const shell = document.getElementById("integratedAtlasContainer");
    const blendBar = document.getElementById("overlayBlendBar");
    const cosBridge = document.getElementById("cosmicPortalBridge");
    const portalBridge = document.getElementById("portalMagnifyBridge");
    if (!shell) return;
    shell.classList.remove("mode-stacked", "mode-overlay", "mode-cosmic-only", "mode-evo-only", "mode-human-only");
    shell.classList.add(`mode-${mode.replace("_", "-")}`);
    if (blendBar) blendBar.style.display = mode === "overlay" ? "flex" : "none";
    if (cosBridge) cosBridge.style.display = mode === "stacked" ? "flex" : "none";
    if (portalBridge) portalBridge.style.display = mode === "stacked" ? "flex" : "none";

    document.querySelectorAll("[data-layout-mode]").forEach((b) => {
      b.classList.toggle("primary", b.dataset.layoutMode === mode);
    });
    updateOverlayOpacity();
  }

  function updateOverlayOpacity() {
    const cosSec = document.getElementById("cosmicPanelSection");
    const evoSec = document.getElementById("evolutionPanelSection");
    const humSec = document.getElementById("humanPanelSection");
    if (!evoSec || !humSec) return;
    if (evoState.layoutMode === "overlay") {
      const a = evoState.overlayAlpha; // 0 = Cosmos, 0.5 = Tree of Life, 1.0 = Human History
      const wCos = Math.max(0.08, 1 - a * 1.85);
      const wEvo = Math.max(0.14, 1 - Math.abs(a - 0.5) * 1.65);
      const wHum = Math.max(0.08, (a - 0.15) * 1.18);
      if (cosSec) {
        cosSec.style.opacity = String(Math.min(1, wCos).toFixed(2));
        cosSec.style.zIndex = a < 0.34 ? "7" : "3";
      }
      evoSec.style.opacity = String(Math.min(1, wEvo).toFixed(2));
      evoSec.style.zIndex = a >= 0.34 && a < 0.67 ? "7" : "5";
      humSec.style.opacity = String(Math.min(1, wHum).toFixed(2));
      humSec.style.zIndex = a >= 0.67 ? "7" : "4";
    } else {
      if (cosSec) {
        cosSec.style.opacity = "1";
        cosSec.style.zIndex = "";
      }
      evoSec.style.opacity = "1";
      humSec.style.opacity = "1";
      evoSec.style.zIndex = "";
      humSec.style.zIndex = "";
    }
  }

  function wireEvoEvents() {
    const sc = document.getElementById("evoScrubber");
    if (sc) {
      sc.addEventListener("input", () => {
        const u = Number(sc.value) / 10000;
        const ma = evoState.viewStartMa - u * (evoState.viewStartMa - evoState.viewEndMa);
        setEvoMa(ma, true);
      });
    }

    const scroller = document.getElementById("evoScroll");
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
        const rect = document.getElementById("evoCanvasWrap").getBoundingClientRect();
        const x = e.clientX - rect.left;
        setEvoMa(xToMa(x, EVO_WIDTH), false);
      });

      // Lockstep horizontal pan across all 3 canvases (Cosmos + Evolution + Human History) during Overlay Blend
      const cScroller = document.getElementById("cosmicScroll");
      const hScroller = document.getElementById("timelineScroll");
      const allScrollers = [cScroller, scroller, hScroller].filter(Boolean);
      if (allScrollers.length > 1) {
        let syncing = false;
        const syncAll = (src) => {
          if (syncing || evoState.layoutMode !== "overlay") return;
          syncing = true;
          const maxSrc = Math.max(1, src.scrollWidth - src.clientWidth);
          const ratio = src.scrollLeft / maxSrc;
          allScrollers.forEach((dst) => {
            if (dst === src) return;
            dst.scrollLeft = ratio * Math.max(1, dst.scrollWidth - dst.clientWidth);
          });
          requestAnimationFrame(() => { syncing = false; });
        };
        allScrollers.forEach((el) => el.addEventListener("scroll", () => syncAll(el)));
      }
    }

    const btnExt = document.getElementById("btnToggleExtinctions");
    if (btnExt) {
      btnExt.addEventListener("click", () => {
        evoState.showExtinctions = !evoState.showExtinctions;
        btnExt.classList.toggle("primary", evoState.showExtinctions);
        btnExt.textContent = evoState.showExtinctions ? "Mass Extinctions: ON" : "Mass Extinctions: OFF";
        renderEvoStage();
      });
    }

    // Integrated Stacked / Overlay / Focus Mode Buttons
    document.querySelectorAll("[data-layout-mode]").forEach((btn) => {
      btn.addEventListener("click", () => applyLayoutMode(btn.dataset.layoutMode));
    });

    const blendSlider = document.getElementById("overlayBlendSlider");
    if (blendSlider) {
      blendSlider.addEventListener("input", () => {
        evoState.overlayAlpha = Number(blendSlider.value) / 100;
        const pct = Math.round(evoState.overlayAlpha * 100);
        const phase = pct < 34 ? "Cosmic Deep-Time Lead" : pct < 67 ? "Tree of Life Lead" : "Human History Lead";
        document.getElementById("overlayBlendLabel").textContent = `${pct}% Blend · ${phase}`;
        updateOverlayOpacity();
      });
    }
  }

  async function bootEvolution() {
    try {
      evoState.data = (window.__CHRONICLE_OFFLINE_DATA__ && window.__CHRONICLE_OFFLINE_DATA__.evolution) || await (await fetch("data/evolution_dataset.json")).json();
      buildEvoControls();
      renderEvoStage();
      wireEvoEvents();
      setEvoMa(541.0, false); // Start highlighted on the iconic 541 Ma Cambrian Explosion!
      applyLayoutMode("stacked");
    } catch (err) {
      console.error("Failed to load Tree of Life Evolution dataset:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", bootEvolution);
})();
