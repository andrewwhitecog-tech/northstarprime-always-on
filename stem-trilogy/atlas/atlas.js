/**
 * NorthStar Visual STEM Formula & Concept Constellation Atlas (/stem-trilogy/atlas/)
 * 24 interconnected STEM equations across 6 Wings rendered as an engraved celestial astrolabe chart
 * on desktop and an accessible touch-friendly editorial index on mobile.
 * Uses pure createElement / createElementNS / textContent DOM APIs only.
 */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const WINGS = {
    math: {
      label: "Wing I · Math",
      color: "#A81D32",
      ink: "#8E1428",
      lab: "/stem-trilogy/",
      labLabel: "Open 6-Wing STEM Hub",
      poster: "/stem-trilogy/posters/NorthStar_Wing1_Math_11x17_Wall_Poster.pdf",
    },
    science: {
      label: "Wing II · Phys & Chem",
      color: "#B45309",
      ink: "#8C3D04",
      lab: "/science-observatory/",
      labLabel: "Launch Wing II · Phys & Chem Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing2_Physics_Chem_11x17_Wall_Poster.pdf",
    },
    cs: {
      label: "Wing III · CS & AI",
      color: "#0E6B4E",
      ink: "#0B573F",
      lab: "/cs-observatory/",
      labLabel: "Launch Wing III · CS & AI Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing3_CS_AI_11x17_Wall_Poster.pdf",
    },
    bio: {
      label: "Wing IV · Bio & Neuro",
      color: "#6B21A8",
      ink: "#581C87",
      lab: "/bio-observatory/",
      labLabel: "Launch Wing IV · Bio & Neuro Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing4_Bio_Neuro_11x17_Wall_Poster.pdf",
    },
    econ: {
      label: "Wing V · Econ & Fin",
      color: "#9A3412",
      ink: "#7C2D12",
      lab: "/econ-observatory/",
      labLabel: "Launch Wing V · Econ & Fin Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing5_Econ_Finance_11x17_Wall_Poster.pdf",
    },
    stats: {
      label: "Wing VI · Data & Stats",
      color: "#1B4696",
      ink: "#15387A",
      lab: "/stats-observatory/",
      labLabel: "Launch Wing VI · Data & Stats Lab",
      poster: "/stem-trilogy/posters/NorthStar_Wing6_Data_Stats_11x17_Wall_Poster.pdf",
    },
  };

  // Safe structured math token helper: string | ["sub", text] | ["sup", text] | ["var", text]
  const NODES = [
    // MATH (Inner-Top-Left Hub)
    {
      id: "gradient", wing: "math", x: 345, y: 205, label: "Gradient Descent", course: "Multivariable Calc",
      eq: [["var", "θ"], ["sub", "new"], " = ", ["var", "θ"], " − ", ["var", "η"], " · ∇", ["var", "L"], "(", ["var", "θ"], ")"],
      eqPlain: "θnew = θ − η·∇L(θ)",
      plain: "Follow the negative slope vector −∇L straight downhill to minimize prediction loss or energy.",
      app: "weather-chaos",
    },
    {
      id: "fourier", wing: "math", x: 185, y: 120, label: "Fourier FFT", course: "Calc BC / Signal Math",
      eq: [["var", "X"], "(", ["var", "f"], ") = ∫ ", ["var", "x"], "(", ["var", "t"], ") · ", ["var", "e"], ["sup", "−i2πft"], " d", ["var", "t"]],
      eqPlain: "X(f) = ∫ x(t)·e^(−i2πft) dt",
      plain: "Decomposes any messy time wave into pure sine pitches — powering Spotify, Shazam, MRI, and Wi-Fi.",
      app: "spotify-fft",
    },
    {
      id: "matrices", wing: "math", x: 140, y: 245, label: "Matrix Transforms", course: "Linear Algebra",
      eq: [["var", "v"], "′ = ", ["var", "A"], " · ", ["var", "v"], "   |   Area′ = |det(", ["var", "A"], ")| · Area"],
      eqPlain: "v' = A·v | Area' = |det(A)|·Area",
      plain: "Rotates, stretches, and projects millions of 3D points per frame on modern GPUs and neural layers.",
      app: "game-matrices",
    },
    {
      id: "bayes", wing: "math", x: 465, y: 310, label: "Bayes' Theorem", course: "Probability Theory",
      eq: ["P(", ["var", "H"], " | ", ["var", "E"], ") = P(", ["var", "E"], " | ", ["var", "H"], ") · P(", ["var", "H"], ") / P(", ["var", "E"], ")"],
      eqPlain: "P(H|E) = P(E|H)·P(H) / P(E)",
      plain: "Updates your prior belief cleanly whenever new test evidence arrives — preventing base-rate traps.",
      app: "simpsons-paradox",
    },

    // PHYSICS & CHEM (Top-Right Sector)
    {
      id: "orbits", wing: "science", x: 560, y: 105, label: "RK4 Orbits", course: "AP Physics C",
      eq: [["var", "v"], ["sub", "orb"], " = √(", ["var", "GM"], " / ", ["var", "r"], ")   |   ", ["var", "v"], ["sub", "esc"], " = √2 · ", ["var", "v"], ["sub", "orb"]],
      eqPlain: "vorb = √(GM/r) | vesc = √2·vorb",
      plain: "Integrates Newton's inverse-square gravity forward in time to plot satellites and planetary slingshots.",
      app: "starlink-orbits",
    },
    {
      id: "snell", wing: "science", x: 375, y: 80, label: "Snell's Law & TIR", course: "AP Physics 2 Optics",
      eq: [["var", "n"], ["sub", "1"], " sin(", ["var", "θ"], ["sub", "1"], ") = ", ["var", "n"], ["sub", "2"], " sin(", ["var", "θ"], ["sub", "2"], ")   |   ", ["var", "θ"], ["sub", "c"], " = arcsin(", ["var", "n"], ["sub", "2"], " / ", ["var", "n"], ["sub", "1"], ")"],
      eqPlain: "n1 sin(θ1) = n2 sin(θ2) | θc = arcsin(n2/n1)",
      plain: "Bends light between glass layers and traps 100% of laser data inside undersea fiber-optic cables.",
      app: "fiber-wifi",
    },
    {
      id: "decay", wing: "science", x: 720, y: 155, label: "Half-Life Decay", course: "AP Chemistry Kinetics",
      eq: [["var", "N"], "(", ["var", "t"], ") = ", ["var", "N"], ["sub", "0"], " · (1/2)", ["sup", "t / t½"]],
      eqPlain: "N(t) = N0·(1/2)^(t/t½)",
      plain: "First-order exponential clock dating 12,000-year fossils via Carbon-14 and scheduling safe PET tracers.",
      app: "carbon-dating",
    },
    {
      id: "thermo", wing: "science", x: 645, y: 230, label: "Le Chatelier Keq", course: "AP Chemistry Thermo",
      eq: ["d(ln ", ["var", "K"], ") / d", ["var", "T"], " = Δ", ["var", "H"], "° / (", ["var", "R"], " · ", ["var", "T"], ["sup", "2"], ")"],
      eqPlain: "d(ln K)/dT = ΔH° / (R·T²)",
      plain: "Predicts how industrial reactors and chemical cells shift when temperature or pressure changes.",
      app: "carbon-dating",
    },

    // CS & AI (Left-Mid Sector)
    {
      id: "backprop", wing: "cs", x: 255, y: 345, label: "Neural Backprop", course: "Machine Learning",
      eq: ["∂", ["var", "L"], " / ∂", ["var", "w"], " = (∂", ["var", "L"], " / ∂ŷ) · (∂ŷ / ∂", ["var", "z"], ") · (∂", ["var", "z"], " / ∂", ["var", "w"], ")"],
      eqPlain: "∂L/∂w = (∂L/∂ŷ)·(∂ŷ/∂z)·(∂z/∂w)",
      plain: "Applies the multivariable Chain Rule backwards through hidden layers to learn curved XOR & vision tasks.",
      app: "neural-backprop",
    },
    {
      id: "astar", wing: "cs", x: 110, y: 385, label: "A* Graph Search", course: "Algorithms / AP CS",
      eq: [["var", "f"], "(", ["var", "n"], ") = ", ["var", "g"], "(", ["var", "n"], ") + ", ["var", "h"], "(", ["var", "n"], ")"],
      eqPlain: "f(n) = g(n) + h(n)",
      plain: "Guides shortest-path routing straight toward the destination, exploring 50% fewer cells on our 20×14 maze.",
      app: "google-maps-astar",
    },
    {
      id: "rsa", wing: "cs", x: 140, y: 505, label: "Prime RSA & Hash", course: "Number Theory / Sec",
      eq: [["var", "c"], " ≡ ", ["var", "m"], ["sup", "e"], " (mod ", ["var", "n"], ")   |   ", ["var", "e"], "·", ["var", "d"], " ≡ 1 (mod φ(", ["var", "n"], "))"],
      eqPlain: "c ≡ m^e (mod n) | e·d ≡ 1 (mod φ(n))",
      plain: "Uses prime multiplication trapdoors and 50% bit-avalanche hashes to secure every HTTPS bank login.",
      app: "https-rsa",
    },
    {
      id: "bigo", wing: "cs", x: 280, y: 470, label: "Big-O Scaling", course: "Data Structures",
      eq: ["O(1) < O(log ", ["var", "n"], ") < O(", ["var", "n"], " log ", ["var", "n"], ") < O(", ["var", "n"], ["sup", "2"], ") < O(2", ["sup", "n"], ")"],
      eqPlain: "O(1) < O(log n) < O(n log n) < O(n²) < O(2^n)",
      plain: "Explains why MergeSort sorts 1,000,000 items in 0.2s while O(n²) stalls for hours.",
      app: "google-maps-astar",
    },

    // BIO & NEURO (Far-Right Sector)
    {
      id: "codons", wing: "bio", x: 800, y: 285, label: "DNA 64-Codons", course: "AP Bio Genetics",
      eq: ["64 mRNA Codons → 20 Amino Acids + 3 STOP"],
      eqPlain: "64 mRNA Codons → 20 Amino Acids + 3 STOP",
      plain: "Translates nucleotide triplets into proteins — where one A→T swap causes Sickle-Cell disease.",
      app: "crispr-casgevy",
    },
    {
      id: "crispr", wing: "bio", x: 785, y: 405, label: "CRISPR SpCas9", course: "Molecular Biotech",
      eq: ["5′-NGG-3′ PAM   |   Blunt DSB at PAM − 3 bp"],
      eqPlain: "5'-NGG-3' PAM | Blunt DSB at PAM − 3 bp",
      plain: "Programmable 20-nt RNA GPS uniquely targeting 1 site among 3 billion human DNA letters.",
      app: "crispr-casgevy",
    },
    {
      id: "neuron", wing: "bio", x: 645, y: 350, label: "Hodgkin-Huxley", course: "Neurobiology",
      eq: [["var", "C"], " · d", ["var", "V"], "/d", ["var", "t"], " = ", ["var", "I"], ["sub", "stim"], " − ", ["var", "g"], ["sub", "Na"], ["var", "m"], ["sup", "3"], ["var", "h"], "(", ["var", "V"], " − ", ["var", "E"], ["sub", "Na"], ") − ", ["var", "g"], ["sub", "K"], ["var", "n"], ["sup", "4"], "(", ["var", "V"], " − ", ["var", "E"], ["sub", "K"], ")"],
      eqPlain: "C dV/dt = Istim − gNa m³h(V−ENa) − gK n⁴(V−EK)",
      plain: "Coupled differential equations driving all-or-none +40 mV nerve spikes (and how Lidocaine mutes pain).",
      app: "lidocaine-neurons",
    },
    {
      id: "enzyme", wing: "bio", x: 685, y: 475, label: "Michaelis-Menten", course: "Biochemistry",
      eq: [["var", "v"], " = ", ["var", "V"], ["sub", "max"], " [", ["var", "S"], "] / (", ["var", "K"], ["sub", "m"], "(1 + [", ["var", "I"], "] / ", ["var", "K"], ["sub", "i"], ") + [", ["var", "S"], "])"],
      eqPlain: "v = Vmax [S] / (Km(1 + [I]/Ki) + [S])",
      plain: "Models how statins and ER methanol antidotes competitively slow enzyme throughput.",
      app: "statin-enzymes",
    },

    // ECON & FINANCE (Bottom-Right Sector)
    {
      id: "nash", wing: "econ", x: 530, y: 540, label: "Nash Equilibrium", course: "Game Theory / Micro",
      eq: [["var", "u"], ["sub", "i"], "(", ["var", "s"], ["sub", "i"], ["sup", "*"], ", ", ["var", "s"], ["sub", "−i"], ["sup", "*"], ") ≥ ", ["var", "u"], ["sub", "i"], "(", ["var", "s"], ["sub", "i"], ", ", ["var", "s"], ["sub", "−i"], ["sup", "*"], ")"],
      eqPlain: "ui(si*, s−i*) ≥ ui(si, s−i*)",
      plain: "Predicts airline price wars, Prisoner's Dilemma traps, and optimal mixed penalty-kick probabilities.",
      app: "airline-nash",
    },
    {
      id: "taxdwl", wing: "econ", x: 650, y: 565, label: "Tax Elasticity DWL", course: "AP Microeconomics",
      eq: ["Buyer Share = ", ["var", "b"], ["sub", "d"], " / (", ["var", "b"], ["sub", "d"], " + ", ["var", "b"], ["sub", "s"], ")   |   DWL = ½ · ", ["var", "t"], " · Δ", ["var", "Q"]],
      eqPlain: "Buyer Share = bd / (bd + bs) | DWL = ½ t ΔQ",
      plain: "Proves the more inelastic side absorbs excise taxes and deadweight loss grows quadratically with t².",
      app: "airline-nash",
    },
    {
      id: "compound", wing: "econ", x: 795, y: 525, label: "Compound Fee Drag", course: "Personal Finance",
      eq: [["var", "A"], "(", ["var", "t"], ") = ", ["var", "P"], "(1 + ", ["var", "r"], " − ", ["var", "f"], ")", ["sup", "t"], "   |   ", ["var", "r"], ["sub", "real"], " = (1 + ", ["var", "r"], ") / (1 + π) − 1"],
      eqPlain: "A(t) = P(1 + r − f)^t | rreal = (1+r)/(1+π) − 1",
      plain: "Shows how a 1.25% mutual fund fee drains $217k+ over 35 years ($500/mo @ 7%) and how inflation erodes nominal raises.",
      app: "401k-fee-drag",
    },
    {
      id: "kelly", wing: "econ", x: 420, y: 555, label: "Kelly & −1/L Cliff", course: "Risk Math / Finance",
      eq: [["var", "f"], ["sup", "*"], " = (", ["var", "bp"], " − ", ["var", "q"], ") / ", ["var", "b"], "   |   ", ["var", "r"], ["sub", "wipeout"], " = −1 / ", ["var", "L"]],
      eqPlain: "f* = (bp − q)/b | rwipeout = −1/L",
      plain: "Proves why over-betting past the zero-growth threshold (~2f* for small edges) ruins positive-EV edges and 5× margin wipes out at a −20% dip.",
      app: "kelly-leverage",
    },

    // DATA & STATS (Bottom-Center / Center-Right)
    {
      id: "phacking", wing: "stats", x: 370, y: 405, label: "p-Hacking FWER", course: "AP Statistics",
      eq: ["FWER = 1 − (1 − α)", ["sup", "m"], "   |   α", ["sub", "Bonf"], " = α / ", ["var", "m"]],
      eqPlain: "FWER = 1 − (1 − α)^m | αBonf = α/m",
      plain: "Testing 20 random guesses creates a 64.2% false-alarm rate — Bonferroni restores rigor.",
      app: "phacking-headlines",
    },
    {
      id: "abpower", wing: "stats", x: 485, y: 455, label: "A/B Power 1/MDE²", course: "Experimental Design",
      eq: [["var", "n"], ["sub", "arm"], " ≈ 2(", ["var", "z"], ["sub", "α/2"], " + ", ["var", "z"], ["sub", "β"], ")", ["sup", "2"], " · ", ["var", "p"], "(1 − ", ["var", "p"], ") / MDE", ["sup", "2"]],
      eqPlain: "narm ≈ 2(zα/2 + zβ)² p(1−p) / MDE²",
      plain: "Halving your target conversion lift quadruples required users — guiding Netflix & product experiments.",
      app: "netflix-ab-power",
    },
    {
      id: "simpson", wing: "stats", x: 545, y: 385, label: "Simpson's Paradox", course: "Causal Inference",
      eq: [["var", "r"], ["sub", "XY·Z"], " = (", ["var", "r"], ["sub", "XY"], " − ", ["var", "r"], ["sub", "XZ"], ["var", "r"], ["sub", "YZ"], ") / √((1 − ", ["var", "r"], ["sub", "XZ"], ["sup", "2"], ")(1 − ", ["var", "r"], ["sub", "YZ"], ["sup", "2"], "))"],
      eqPlain: "rXY·Z = (rXY − rXZ rYZ) / √((1−rXZ²)(1−rYZ²))",
      plain: "Reveals how a hidden confounder Z flips pooled averages upside down and fakes correlations.",
      app: "simpsons-paradox",
    },
    {
      id: "bayesup", wing: "stats", x: 525, y: 240, label: "Bayesian Posterior", course: "Bayesian Statistics",
      eq: ["Beta(α", ["sub", "0"], ", β", ["sub", "0"], ") + ", ["var", "k"], " wins, ", ["var", "f"], " fails → Beta(α", ["sub", "0"], " + ", ["var", "k"], ", β", ["sub", "0"], " + ", ["var", "f"], ")"],
      eqPlain: "Beta(α0, β0) + k wins, f fails → Beta(α0+k, β0+f)",
      plain: "Updates probability intervals continuously as data streams in, letting evidence overwhelm biased priors.",
      app: "simpsons-paradox",
    },
  ];

  // Genuine, textbook-verified prerequisite edges: [from_prereq, to_downstream]
  const EDGES = [
    ["gradient", "backprop"],
    ["matrices", "backprop"],
    ["matrices", "fourier"],
    ["fourier", "snell"],
    ["decay", "compound"],
    ["compound", "kelly"],
    ["thermo", "enzyme"],
    ["enzyme", "neuron"],
    ["codons", "crispr"],
    ["bayes", "bayesup"],
    ["bayes", "simpson"],
    ["bayes", "kelly"],
    ["bayes", "phacking"],
    ["phacking", "abpower"],
    ["bayesup", "abpower"],
    ["bigo", "astar"],
    ["bigo", "rsa"],
    ["nash", "taxdwl"],
  ];

  const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));
  let selectedId = "gradient";
  let wingFilter = "all";
  let query = "";

  const svg = document.getElementById("atlasSvg");
  const mobileDeck = document.getElementById("atlasMobileDeck");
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

  function renderTypesetMath(container, tokens) {
    container.textContent = "";
    tokens.forEach((tok) => {
      if (typeof tok === "string") {
        container.appendChild(document.createTextNode(tok));
      } else if (Array.isArray(tok) && tok.length === 2) {
        const tag = tok[0] === "sub" || tok[0] === "sup" || tok[0] === "var" ? tok[0] : "span";
        const node = document.createElement(tag);
        node.textContent = tok[1];
        container.appendChild(node);
      }
    });
  }

  function matchesFilter(node) {
    if (wingFilter !== "all" && node.wing !== wingFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const blob = [node.label, node.course, node.eqPlain, node.plain, WINGS[node.wing].label].join(" ").toLowerCase();
    return blob.includes(q);
  }

  function selectNode(id, scrollInspector) {
    selectedId = id;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("node", id);
      window.history.replaceState({}, "", u.toString());
    } catch (_) {}
    renderAll();
    if (scrollInspector) {
      const deck = document.getElementById("inspectorDeck");
      if (deck) deck.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderGraph() {
    svg.textContent = "";

    // Engraved celestial astrolabe chart on warm archival parchment
    const bgG = elSvg("g");
    bgG.appendChild(elSvg("rect", { x: 0, y: 0, width: 920, height: 620, fill: "#F7EFE0" }));
    // Subtle outer brass compass frame & degree ticks
    bgG.appendChild(elSvg("circle", { cx: 460, cy: 310, r: 294, fill: "#FCF7EC", stroke: "#B68016", "stroke-width": 2.4 }));
    bgG.appendChild(elSvg("circle", { cx: 460, cy: 310, r: 286, fill: "none", stroke: "#8C6317", "stroke-width": 0.9 }));
    [110, 200, 286].forEach((r) => {
      bgG.appendChild(
        elSvg("circle", {
          cx: 460,
          cy: 310,
          r,
          fill: "none",
          stroke: "#C49A45",
          "stroke-width": 1.1,
          "stroke-dasharray": "4 6",
        })
      );
    });
    // 36 engraved brass degree ticks on the astrolabe ring
    for (let deg = 0; deg < 360; deg += 10) {
      const rad = (deg * Math.PI) / 180;
      const r1 = deg % 30 === 0 ? 276 : 281;
      const r2 = 294;
      bgG.appendChild(
        elSvg("line", {
          x1: (460 + Math.cos(rad) * r1).toFixed(1),
          y1: (310 + Math.sin(rad) * r1).toFixed(1),
          x2: (460 + Math.cos(rad) * r2).toFixed(1),
          y2: (310 + Math.sin(rad) * r2).toFixed(1),
          stroke: "#8C6317",
          "stroke-width": deg % 30 === 0 ? 1.5 : 0.8,
          opacity: "0.7",
        })
      );
    }
    bgG.appendChild(elSvg("line", { x1: 460, y1: 16, x2: 460, y2: 604, stroke: "#C49A45", "stroke-width": 0.9, opacity: "0.6" }));
    bgG.appendChild(elSvg("line", { x1: 24, y1: 310, x2: 896, y2: 310, stroke: "#C49A45", "stroke-width": 0.9, opacity: "0.6" }));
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

    // Draw nodes as high-contrast enamel medallions on archival parchment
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

      const lblW = Math.max(88, n.label.length * 7.4 + 18);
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
        g.appendChild(elSvg("circle", { cx: n.x, cy: n.y, r: 20, fill: "none", stroke: "#A81D32", "stroke-width": 2.4 }));
        g.appendChild(elSvg("circle", { cx: n.x, cy: n.y, r: 15.5, fill: w.color, opacity: "0.22" }));
      }
      g.appendChild(
        elSvg("circle", {
          cx: n.x,
          cy: n.y,
          r: isSelected ? 11.5 : 8.5,
          fill: w.color,
          stroke: "#1B1018",
          "stroke-width": isSelected ? 2.2 : 1.5,
          class: "node-core",
        })
      );

      // High-contrast ink label on clean parchment ribbon (no dark boxes)
      g.appendChild(
        elSvg("rect", {
          x: n.x - lblW / 2,
          y: n.y + 14,
          width: lblW,
          height: 20,
          rx: 3,
          fill: isSelected ? "#5E1428" : "rgba(252, 247, 236, 0.94)",
          stroke: isSelected ? "#B68016" : "rgba(182, 128, 22, 0.45)",
          "stroke-width": isSelected ? 1.6 : 0.9,
        })
      );
      const txt = elSvg("text", { x: n.x, y: n.y + 28 });
      txt.textContent = n.label;
      g.appendChild(txt);

      g.addEventListener("click", () => selectNode(n.id, false));
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectNode(n.id, false);
        }
      });
      nodeG.appendChild(g);
    });
    svg.appendChild(nodeG);
  }

  function renderMobileDeck() {
    if (!mobileDeck) return;
    mobileDeck.textContent = "";
    const matchedNodes = NODES.filter(matchesFilter);
    if (!matchedNodes.length) {
      const p = document.createElement("p");
      p.className = "mobile-empty";
      p.textContent = "No equations match this filter. Clear the search or choose All Six Wings.";
      mobileDeck.appendChild(p);
      return;
    }
    matchedNodes.forEach((n) => {
      const w = WINGS[n.wing];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mobile-star-item" + (n.id === selectedId ? " is-selected" : "");
      btn.style.borderLeftColor = w.color;
      btn.setAttribute("aria-pressed", n.id === selectedId ? "true" : "false");

      const top = document.createElement("span");
      top.className = "mobile-star-title";
      top.textContent = n.label;
      btn.appendChild(top);

      const sub = document.createElement("span");
      sub.className = "mobile-star-meta";
      sub.textContent = `${w.label} · ${n.course}`;
      btn.appendChild(sub);

      btn.addEventListener("click", () => selectNode(n.id, true));
      mobileDeck.appendChild(btn);
    });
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
    ids.forEach((id, idx) => {
      const node = NODE_MAP[id];
      if (!node) return;
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "lineage-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = " · ";
        container.appendChild(sep);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lineage-link" + (isDown ? " is-down" : "");
      btn.textContent = `${node.label} \u2192`;
      btn.addEventListener("click", () => selectNode(id, false));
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
    renderTypesetMath(inspEq, n.eq);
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
    renderMobileDeck();
    renderInspector();
  }

  wingPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      wingFilter = btn.getAttribute("data-w") || "all";
      wingPills.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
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
