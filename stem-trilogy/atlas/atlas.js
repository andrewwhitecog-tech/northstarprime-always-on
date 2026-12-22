/**
 * NorthStar Visual STEM Formula & Concept Constellation Atlas (/stem-trilogy/atlas/)
 * 24 interconnected STEM equations across 6 Wings rendered in crisp SVG with pure createElementNS/textContent.
 * Styled for the locked Rule 72 Hybrid C + A + B Atelier, Collector's Cabinet, and Field Journal aesthetic.
 */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const WINGS = {
    math: {
      label: "Wing I · Math",
      color: "#C42847",
      ink: "#A81D32",
      lab: "/stem-trilogy/",
      labLabel: "Open 6-Wing STEM Hub",
      poster: "/stem-trilogy/posters/NorthStar_Wing1_Math_11x17_Wall_Poster.pdf",
    },
    science: {
      label: "Wing II · Phys & Chem",
      color: "#E5B946",
      ink: "#9A6700",
      lab: "/science-observatory/",
      labLabel: "Launch Wing II · Phys & Chem Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing2_Physics_Chem_11x17_Wall_Poster.pdf",
    },
    cs: {
      label: "Wing III · CS & AI",
      color: "#1B9E77",
      ink: "#0E6B4E",
      lab: "/cs-observatory/",
      labLabel: "Launch Wing III · CS & AI Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing3_CS_AI_11x17_Wall_Poster.pdf",
    },
    bio: {
      label: "Wing IV · Bio & Neuro",
      color: "#9B5DE5",
      ink: "#5D218B",
      lab: "/bio-observatory/",
      labLabel: "Launch Wing IV · Bio & Neuro Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing4_Bio_Neuro_11x17_Wall_Poster.pdf",
    },
    econ: {
      label: "Wing V · Econ & Fin",
      color: "#E07A22",
      ink: "#B45309",
      lab: "/econ-observatory/",
      labLabel: "Launch Wing V · Econ & Fin Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing5_Econ_Finance_11x17_Wall_Poster.pdf",
    },
    stats: {
      label: "Wing VI · Data & Stats",
      color: "#2E86C1",
      ink: "#1B4696",
      lab: "/stats-observatory/",
      labLabel: "Launch Wing VI · Data & Stats Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing6_Data_Stats_11x17_Wall_Poster.pdf",
    },
  };

  // 24 hand-placed constellation stars arranged in 6 clean non-overlapping orbital sectors
  const NODES = [
    // MATH (Inner-Top-Left Hub)
    { id: "gradient", wing: "math", x: 350, y: 205, label: "Gradient Descent", course: "Multivariable Calc", eq: "θ_new = θ − η·∇L(θ)", plain: "Follow the negative slope vector −∇L straight downhill to minimize prediction loss or energy.", app: "weather-chaos" },
    { id: "fourier", wing: "math", x: 185, y: 120, label: "Fourier FFT", course: "Calc BC / Signal Math", eq: "X(f) = ∫ x(t)·e^(−i2πft) dt", plain: "Decomposes any messy time wave into pure sine pitches — powering Spotify, Shazam, MRI, and Wi-Fi.", app: "spotify-fft" },
    { id: "matrices", wing: "math", x: 145, y: 245, label: "Matrix Transforms", course: "Linear Algebra", eq: "v' = A·v  |  Area' = |det(A)|·Area", plain: "Rotates, stretches, and projects millions of 3D points per frame on modern GPUs and neural layers.", app: "game-matrices" },
    { id: "bayes", wing: "math", x: 465, y: 310, label: "Bayes' Theorem", course: "Probability Theory", eq: "P(H|E) = P(E|H)·P(H) / P(E)", plain: "Updates your prior belief cleanly whenever new test evidence arrives — preventing base-rate traps.", app: "simpsons-paradox" },

    // PHYSICS & CHEM (Top-Right Sector)
    { id: "orbits", wing: "science", x: 560, y: 105, label: "RK4 Orbits", course: "AP Physics C", eq: "v_orb = √(GM/r)  |  v_esc = √2·v_orb", plain: "Integrates Newton's inverse-square gravity forward in time to plot satellites and planetary slingshots.", app: "starlink-orbits" },
    { id: "snell", wing: "science", x: 375, y: 80, label: "Snell's Law & TIR", course: "AP Physics 2 Optics", eq: "n₁·sin(θ₁) = n₂·sin(θ₂)  |  θ_c = arcsin(n₂/n₁)", plain: "Bends light between glass layers and traps 100% of laser data inside undersea fiber-optic cables.", app: "fiber-wifi" },
    { id: "decay", wing: "science", x: 715, y: 155, label: "Half-Life Decay", course: "AP Chemistry Kinetics", eq: "N(t) = N₀·(1/2)^(t / t_½)", plain: "First-order exponential clock dating 12,000-year fossils via Carbon-14 and scheduling safe PET tracers.", app: "carbon-dating" },
    { id: "thermo", wing: "science", x: 640, y: 225, label: "Le Chatelier Keq", course: "AP Chemistry Thermo", eq: "d(ln K)/dT = ΔH / (R·T²)", plain: "Predicts how industrial reactors and chemical cells shift when temperature or pressure changes.", app: "carbon-dating" },

    // CS & AI (Left-Mid Sector)
    { id: "backprop", wing: "cs", x: 255, y: 345, label: "Neural Backprop", course: "Machine Learning", eq: "∂L/∂w = (∂L/∂ŷ)·(∂ŷ/∂z)·(∂z/∂w)", plain: "Applies the multivariable Chain Rule backwards through hidden layers to learn curved XOR & vision tasks.", app: "neural-backprop" },
    { id: "astar", wing: "cs", x: 110, y: 380, label: "A* Graph Search", course: "Algorithms / AP CS", eq: "f(n) = g(n) + h(n)", plain: "Guides shortest-path routing straight toward the destination, exploring 50% fewer cells on our 20×14 maze.", app: "google-maps-astar" },
    { id: "rsa", wing: "cs", x: 135, y: 505, label: "Prime RSA & Hash", course: "Number Theory / Sec", eq: "c = m^e mod n  |  e·d ≡ 1 (mod φ(n))", plain: "Uses prime multiplication trapdoors and 50% bit-avalanche hashes to secure every HTTPS bank login.", app: "https-rsa" },
    { id: "bigo", wing: "cs", x: 280, y: 465, label: "Big-O Scaling", course: "Data Structures", eq: "O(1) < O(log n) < O(n log n) < O(n²) < O(2^n)", plain: "Explains why MergeSort sorts 1,000,000 items in 0.2s while O(n²) stalls for hours.", app: "google-maps-astar" },

    // BIO & NEURO (Far-Right Sector)
    { id: "codons", wing: "bio", x: 800, y: 280, label: "DNA 64-Codons", course: "AP Bio Genetics", eq: "64 mRNA Codons → 20 Amino Acids + 3 STOP", plain: "Translates nucleotide triplets into proteins — where one A→T swap causes Sickle-Cell disease.", app: "crispr-casgevy" },
    { id: "crispr", wing: "bio", x: 785, y: 405, label: "CRISPR SpCas9", course: "Molecular Biotech", eq: "5'-NGG-3' PAM  |  Blunt DSB at PAM − 3 bp", plain: "Programmable 20-nt RNA GPS uniquely targeting 1 site among 3 billion human DNA letters.", app: "crispr-casgevy" },
    { id: "neuron", wing: "bio", x: 645, y: 350, label: "Hodgkin-Huxley", course: "Neurobiology", eq: "C·dV/dt = I_stim − gNa·m³h(V−ENa) − gK·n⁴(V−EK)", plain: "Coupled differential equations driving all-or-none +40 mV nerve spikes (and how Lidocaine mutes pain).", app: "lidocaine-neurons" },
    { id: "enzyme", wing: "bio", x: 685, y: 475, label: "Michaelis-Menten", course: "Biochemistry", eq: "v = Vmax·[S] / (Km·(1 + [I]/Ki) + [S])", plain: "Models how statins and ER methanol antidotes competitively slow enzyme throughput.", app: "statin-enzymes" },

    // ECON & FINANCE (Bottom-Right Sector)
    { id: "nash", wing: "econ", x: 525, y: 540, label: "Nash Equilibrium", course: "Game Theory / Micro", eq: "u_i(s_i*, s_−i*) ≥ u_i(s_i, s_−i*)", plain: "Predicts airline price wars, Prisoner's Dilemma traps, and optimal mixed penalty-kick probabilities.", app: "airline-nash" },
    { id: "taxdwl", wing: "econ", x: 645, y: 570, label: "Tax Elasticity DWL", course: "AP Microeconomics", eq: "Buyer Share = b_d / (b_d + b_s)  |  DWL = ½·t·ΔQ", plain: "Proves the more inelastic side absorbs excise taxes and deadweight loss grows quadratically with t².", app: "airline-nash" },
    { id: "compound", wing: "econ", x: 795, y: 525, label: "Compound Fee Drag", course: "Personal Finance", eq: "A(t) = P·(1 + r − f)^t  |  r_real = (1+r)/(1+π) − 1", plain: "Shows how a 1.25% mutual fund fee drains $217k+ over 35 years ($500/mo @ 7%) and how inflation erodes nominal raises.", app: "401k-fee-drag" },
    { id: "kelly", wing: "econ", x: 425, y: 560, label: "Kelly & −1/L Cliff", course: "Risk Math / Finance", eq: "f* = (bp − q)/b  |  r_wipeout = −1 / L", plain: "Proves why over-betting past the zero-growth threshold (~2·f* for small edges) ruins positive-EV edges and 5× margin wipes out at a −20% dip.", app: "kelly-leverage" },

    // DATA & STATS (Bottom-Center / Center-Right)
    { id: "phacking", wing: "stats", x: 370, y: 405, label: "p-Hacking FWER", course: "AP Statistics", eq: "FWER = 1 − (1 − α)^m  |  α_Bonf = α / m", plain: "Testing 20 random guesses creates a 64.2% false-alarm rate — Bonferroni restores rigor.", app: "phacking-headlines" },
    { id: "abpower", wing: "stats", x: 485, y: 455, label: "A/B Power 1/MDE²", course: "Experimental Design", eq: "n_arm ≈ 2·(z_α/2 + z_β)²·p(1−p) / MDE²", plain: "Halving your target conversion lift quadruples required users — guiding Netflix & product experiments.", app: "netflix-ab-power" },
    { id: "simpson", wing: "stats", x: 545, y: 385, label: "Simpson's Paradox", course: "Causal Inference", eq: "r_(XY·Z) = (r_XY − r_XZ·r_YZ) / √((1−r_XZ²)(1−r_YZ²))", plain: "Reveals how a hidden confounder Z flips pooled averages upside down and fakes correlations.", app: "simpsons-paradox" },
    { id: "bayesup", wing: "stats", x: 525, y: 240, label: "Bayesian Posterior", course: "Bayesian Statistics", eq: "Beta(α₀, β₀) + k wins, f fails → Beta(α₀+k, β₀+f)", plain: "Updates probability intervals continuously as data streams in, letting evidence overwhelm biased priors.", app: "simpsons-paradox" },
  ];

  // Directed edges: [from_prereq, to_downstream]
  const EDGES = [
    ["gradient", "backprop"],
    ["matrices", "backprop"],
    ["matrices", "fourier"],
    ["fourier", "snell"],
    ["gradient", "orbits"],
    ["orbits", "neuron"],
    ["decay", "compound"],
    ["decay", "thermo"],
    ["thermo", "enzyme"],
    ["codons", "crispr"],
    ["bayes", "bayesup"],
    ["bayes", "simpson"],
    ["bayes", "kelly"],
    ["bayes", "phacking"],
    ["phacking", "abpower"],
    ["abpower", "simpson"],
    ["bayesup", "abpower"],
    ["backprop", "abpower"],
    ["bigo", "astar"],
    ["bigo", "rsa"],
    ["astar", "nash"],
    ["rsa", "nash"],
    ["kelly", "compound"],
    ["nash", "taxdwl"],
    ["simpson", "crispr"],
    ["enzyme", "neuron"],
    ["gradient", "taxdwl"],
    ["fourier", "astar"],
  ];

  const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));
  let selectedId = "gradient";
  let wingFilter = "all";
  let query = "";

  const svg = document.getElementById("atlasSvg");
  const searchInput = document.getElementById("atlasSearch");
  const wingPills = Array.from(document.querySelectorAll("#atlasWingPills [data-w]"));

  const folioRibbon = document.getElementById("folioRibbon");
  const inspWing = document.getElementById("inspWing");
  const inspCourse = document.getElementById("inspCourse");
  const inspTitle = document.getElementById("inspTitle");
  const inspEq = document.getElementById("inspEq");
  const inspPlain = document.getElementById("inspPlain");
  const prereqChips = document.getElementById("prereqChips");
  const downstreamChips = document.getElementById("downstreamChips");
  const inspLabLink = document.getElementById("inspLabLink");
  const inspAppLink = document.getElementById("inspAppLink");
  const inspPosterLink = document.getElementById("inspPosterLink");

  function elSvg(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function matchesFilter(node) {
    if (wingFilter !== "all" && node.wing !== wingFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const blob = [node.label, node.course, node.eq, node.plain, WINGS[node.wing].label].join(" ").toLowerCase();
    return blob.includes(q);
  }

  function renderGraph() {
    svg.textContent = "";

    // Engraved brass astrolabe rings and celestial meridians
    const bgG = elSvg("g", { opacity: "0.34" });
    [115, 220, 325].forEach((r) => {
      bgG.appendChild(
        elSvg("circle", {
          cx: 460,
          cy: 310,
          r,
          fill: "none",
          stroke: "#C59B27",
          "stroke-width": 1.1,
          "stroke-dasharray": "5 6",
        })
      );
    });
    bgG.appendChild(elSvg("line", { x1: 460, y1: 18, x2: 460, y2: 602, stroke: "#B68016", "stroke-width": 0.8, opacity: "0.5" }));
    bgG.appendChild(elSvg("line", { x1: 28, y1: 310, x2: 892, y2: 310, stroke: "#B68016", "stroke-width": 0.8, opacity: "0.5" }));
    svg.appendChild(bgG);

    const prereqIds = new Set(EDGES.filter(([, to]) => to === selectedId).map(([fr]) => fr));
    const downIds = new Set(EDGES.filter(([fr]) => fr === selectedId).map(([, to]) => to));
    const activeIds = new Set([selectedId, ...prereqIds, ...downIds]);

    // Draw edges
    const edgeG = elSvg("g");
    EDGES.forEach(([fr, to]) => {
      const a = NODE_MAP[fr];
      const b = NODE_MAP[to];
      if (!a || !b) return;
      let cls = "atlas-edge";
      if (to === selectedId) cls += " is-prereq";
      else if (fr === selectedId) cls += " is-downstream";
      else cls += " is-dim";
      edgeG.appendChild(elSvg("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: cls }));
    });
    svg.appendChild(edgeG);

    // Draw nodes as gilded enamel medallions
    const nodeG = elSvg("g");
    NODES.forEach((n) => {
      const w = WINGS[n.wing];
      const matched = matchesFilter(n);
      const isSelected = n.id === selectedId;
      const isConnected = activeIds.has(n.id);
      const dim = !matched || (wingFilter === "all" && !query.trim() && !isConnected);

      const g = elSvg("g", {
        class: "atlas-node" + (isSelected ? " is-selected" : "") + (dim ? " is-dim" : ""),
        "data-node-id": n.id,
        tabindex: "0",
        role: "button",
        "aria-label": `${n.label} (${w.label})`,
      });

      const lblW = Math.max(82, n.label.length * 7.1 + 16);
      g.appendChild(
        elSvg("rect", {
          x: n.x - lblW / 2,
          y: n.y - 18,
          width: lblW,
          height: 56,
          fill: "transparent",
          stroke: "none",
        })
      );

      if (isSelected) {
        g.appendChild(elSvg("circle", { cx: n.x, cy: n.y, r: 21, fill: "none", stroke: "#E5B946", "stroke-width": 2.2 }));
        g.appendChild(elSvg("circle", { cx: n.x, cy: n.y, r: 16.5, fill: w.color, opacity: "0.28" }));
      }
      g.appendChild(
        elSvg("circle", {
          cx: n.x,
          cy: n.y,
          r: isSelected ? 12 : 9,
          fill: w.color,
          stroke: "#F5E6B8",
          "stroke-width": isSelected ? 2.4 : 1.6,
          class: "node-core",
        })
      );

      // Engraved mahogany & brass plaque behind each star name
      g.appendChild(
        elSvg("rect", {
          x: n.x - lblW / 2,
          y: n.y + 15,
          width: lblW,
          height: 20,
          rx: 4,
          fill: isSelected ? "#4A1224" : "#221226",
          stroke: isSelected ? "#E5B946" : "#B68016",
          "stroke-width": isSelected ? 1.8 : 1.1,
        })
      );
      const txt = elSvg("text", { x: n.x, y: n.y + 28.5 });
      txt.textContent = n.label;
      g.appendChild(txt);

      const selectThis = () => {
        selectedId = n.id;
        try {
          const u = new URL(window.location.href);
          u.searchParams.set("node", n.id);
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        renderAll();
      };
      g.addEventListener("click", selectThis);
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectThis();
        }
      });
      nodeG.appendChild(g);
    });
    svg.appendChild(nodeG);
  }

  function renderLineage(container, ids, isDown) {
    container.textContent = "";
    if (!ids.length) {
      const sp = document.createElement("span");
      sp.className = "conn-none";
      sp.textContent = isDown
        ? "Applied capstone concept — launches straight into real-world labs."
        : "Foundational building block — zero prerequisites required.";
      container.appendChild(sp);
      return;
    }
    ids.forEach((id) => {
      const node = NODE_MAP[id];
      if (!node) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lineage-link" + (isDown ? " is-down" : "");
      btn.textContent = `${node.label} \u2192`;
      btn.addEventListener("click", () => {
        selectedId = id;
        renderAll();
      });
      container.appendChild(btn);
    });
  }

  function renderInspector() {
    const n = NODE_MAP[selectedId] || NODES[0];
    const w = WINGS[n.wing];
    if (folioRibbon) folioRibbon.style.background = w.color;
    inspWing.textContent = w.label;
    inspWing.style.color = w.ink;
    inspCourse.textContent = n.course;
    inspTitle.textContent = n.label;
    inspEq.textContent = n.eq;
    inspPlain.textContent = n.plain;

    const pre = EDGES.filter(([, to]) => to === n.id).map(([fr]) => fr);
    const down = EDGES.filter(([fr]) => fr === n.id).map(([, to]) => to);
    renderLineage(prereqChips, pre, false);
    renderLineage(downstreamChips, down, true);

    inspLabLink.href = w.lab;
    inspLabLink.textContent = `${w.labLabel} \u2192`;
    inspAppLink.href = `/stem-trilogy/real-world/?app=${n.app}`;
    inspPosterLink.href = w.poster;
  }

  function renderAll() {
    renderGraph();
    renderInspector();
  }

  wingPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      wingFilter = btn.getAttribute("data-w") || "all";
      wingPills.forEach((b) => b.classList.toggle("is-active", b === btn));
      const firstMatch = NODES.find(matchesFilter);
      if (firstMatch && !matchesFilter(NODE_MAP[selectedId])) selectedId = firstMatch.id;
      renderAll();
    });
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value || "";
    const firstMatch = NODES.find(matchesFilter);
    if (firstMatch && !matchesFilter(NODE_MAP[selectedId])) selectedId = firstMatch.id;
    renderAll();
  });

  const params = new URLSearchParams(window.location.search);
  const nParam = (params.get("node") || "").trim().toLowerCase();
  if (nParam && NODE_MAP[nParam]) selectedId = nParam;

  window.NspConceptAtlas = { NODES, EDGES, getSelectedId: () => selectedId };
  renderAll();
})();
