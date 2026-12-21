/**
 * NorthStar College Major & Career STEM Compass (/stem-trilogy/pathways/)
 * 8 personalized study roadmaps across all 6 STEM Wings, pure textContent DOM, localStorage persistence.
 */
(function () {
  "use strict";

  const STORE_KEY = "nsp_stem_pathways_v1";

  const TRACKS = [
    {
      id: "ai-ml",
      code: "TRACK 01",
      accent: "#10f5a8",
      name: "AI & Machine Learning Engineer",
      majors: "Computer Science · Data Science · Applied Math",
      wingsLabel: "MATH · CS & AI · DATA & STATS",
      worksheetWings: "math,cs,stats",
      speedrunWing: "cs",
      courses: "Multivariable Calculus, Linear Algebra, AP CS A, Probability & Statistical Learning",
      impact: "Train vision models, recommendation engines, LLMs, and autonomous decision pipelines.",
      summary: "Modern AI isn't magic — it's matrix multiplication, the multivariable chain rule (backpropagation), and statistical validation working together.",
      steps: [
        { id: "ai-1", type: "LIVE LAB · WING III", title: "Train the 2-6-1 Neural Network on XOR & Circles", why: "See why nonlinear hidden layers fold space and how backpropagation lowers loss.", href: "/cs-observatory/" },
        { id: "ai-2", type: "LIVE LAB · WING I", title: "Master Gradient Descent & Matrix Transforms", why: "Every neural layer is a matrix multiply optimized via −η∇L downhill steps.", href: "/math-playground/" },
        { id: "ai-3", type: "APP DECODER", title: "Decode Face ID & Backprop Learning-Rate Stability", why: "Test exact η convergence vs blowup thresholds in plain English.", href: "/stem-trilogy/real-world/?app=neural-backprop" },
        { id: "ai-4", type: "LIVE LAB · WING VI", title: "Run A/B Statistical Power & Bayesian Updating", why: "Prove whether a new model version truly outperforms baseline instead of overfitting noise.", href: "/stats-observatory/" },
        { id: "ai-5", type: "11×17 WALL POSTER", title: "Download CS/AI & Math Wall Reference Posters", why: "Keep Big-O, Chain Rule, and Matrix Determinants pinned above your desk.", href: "/stem-trilogy/posters/NorthStar_Wing3_CS_AI_11x17_Wall_Poster.pdf" },
        { id: "ai-6", type: "60s SPEEDRUN", title: "Score 600+ in CS & AI Speedrun Arena", why: "Lock rapid intuition on algorithms, complexity, and backprop under time pressure.", href: "/stem-trilogy/speedrun/?wings=cs&seed=202612&dur=60" },
      ],
    },
    {
      id: "biotech-crispr",
      code: "TRACK 02",
      accent: "#b76eff",
      name: "Biotech & CRISPR Gene-Therapy Researcher",
      majors: "Molecular Biology · Bioengineering · Biochemistry",
      wingsLabel: "BIO & NEURO · CHEM · DATA & STATS",
      worksheetWings: "bio,science,stats",
      speedrunWing: "bio",
      courses: "AP Biology, AP Chemistry, Genetics, Organic/Biochemistry, Biostatistics",
      impact: "Design programmable CRISPR therapies, precision enzyme inhibitors, and clinical trials.",
      summary: "Biotech fuses exact molecular code (64 DNA codons + SpCas9 PAM geometry) with enzyme kinetics and rigorous clinical-trial statistics.",
      steps: [
        { id: "bio-1", type: "LIVE LAB · WING IV", title: "Mutate HBB Codon 6 & Scan 5'-NGG-3' CRISPR Sites", why: "Distinguish Silent, Missense (Sickle-Cell), and Nonsense mutations + PAM − 3 bp cuts.", href: "/bio-observatory/" },
        { id: "bio-2", type: "APP DECODER", title: "Decode Casgevy Sickle-Cell CRISPR Specificity", why: "Calculate why a 20-nt guide uniquely targets 1 locus inside 3 billion base pairs.", href: "/stem-trilogy/real-world/?app=crispr-casgevy" },
        { id: "bio-3", type: "LIVE LAB · WING II", title: "Master Le Chatelier Chemical Equilibrium & Decay", why: "Understand thermodynamic reaction shifts and radioisotope medical tracers.", href: "/science-observatory/" },
        { id: "bio-4", type: "LIVE LAB · WING VI", title: "Expose Simpson's Paradox in Clinical Trials", why: "See why randomized 50/50 allocation prevents confounded hospital trial reversals.", href: "/stats-observatory/" },
        { id: "bio-5", type: "11×17 WALL POSTER", title: "Download Bio & Neuroscience 11×17 Wall Poster", why: "Instant desk reference for Hardy-Weinberg, Hodgkin-Huxley, Michaelis-Menten & CRISPR.", href: "/stem-trilogy/posters/NorthStar_Wing4_Bio_Neuro_11x17_Wall_Poster.pdf" },
        { id: "bio-6", type: "60s SPEEDRUN", title: "Clear Bio & Neuro 60-Second Speedrun", why: "Drill AP Biology & genetics exam traps with instant missed-question rationales.", href: "/stem-trilogy/speedrun/?wings=bio&seed=202612&dur=60" },
      ],
    },
    {
      id: "aerospace-phys",
      code: "TRACK 03",
      accent: "#f5c542",
      name: "Aerospace, Robotics & Physics Engineer",
      majors: "Aerospace · Mechanical · Electrical Engineering · Physics",
      wingsLabel: "PHYS & CHEM · MATH · CS",
      worksheetWings: "science,math,cs",
      speedrunWing: "science",
      courses: "AP Physics C (Mechanics & E&M), AP Calculus BC, Differential Equations, Control Systems",
      impact: "Launch orbital constellations, design optical fiber networks, and guide autonomous robots.",
      summary: "From RK4 orbital mechanics to Snell's Law optics and Fourier signal processing, engineering turns differential equations into hardware.",
      steps: [
        { id: "aero-1", type: "LIVE LAB · WING II", title: "Pilot RK4 Gravity Slingshots & Fiber-Optic TIR", why: "Verify v_esc = √2·v_orb and critical bounce angles θ_c = arcsin(n₂/n₁).", href: "/science-observatory/" },
        { id: "aero-2", type: "APP DECODER", title: "Decode Starlink Orbits & Undersea Fiber Cables", why: "Compute real satellite speeds and orbital periods from LEO to geostationary belt.", href: "/stem-trilogy/real-world/?app=starlink-orbits" },
        { id: "aero-3", type: "LIVE LAB · WING I", title: "Explore Fourier Epicycles & Lorenz Chaos", why: "See how mechanical resonances decompose into harmonics and why nonlinear systems diverge.", href: "/math-playground/" },
        { id: "aero-4", type: "LIVE LAB · WING III", title: "Build CPU Full-Adders & A* Autonomous Pathing", why: "Connect digital transistor logic to real-time autonomous navigation.", href: "/cs-observatory/" },
        { id: "aero-5", type: "11×17 WALL POSTER", title: "Download Physics & Chemistry 11×17 Wall Poster", why: "Keep orbital, E&M, optics, gas kinetic, and decay formulas at arm's reach.", href: "/stem-trilogy/posters/NorthStar_Wing2_Physics_Chem_11x17_Wall_Poster.pdf" },
        { id: "aero-6", type: "60s SPEEDRUN", title: "Beat the Physics & Chem 60s Chronometer", why: "Sharpen AP Physics C and chemistry speed before timed exams.", href: "/stem-trilogy/speedrun/?wings=science&seed=202612&dur=60" },
      ],
    },
    {
      id: "quant-fintech",
      code: "TRACK 04",
      accent: "#ff9f1c",
      name: "Quant, Economics & FinTech Analyst",
      majors: "Economics · Quantitative Finance · Actuarial Science",
      wingsLabel: "ECON & FIN · DATA & STATS · MATH",
      worksheetWings: "econ,stats,math",
      speedrunWing: "econ",
      courses: "AP Micro/Macroeconomics, Game Theory, Probability, Stochastic Calculus, Econometrics",
      impact: "Model market incentives, price risk honestly, audit retirement fee drag, and test causal policy.",
      summary: "Rigorous finance separates real edge from ruin using Nash equilibria, Kelly log-growth math, Fisher inflation, and causal statistics.",
      steps: [
        { id: "fin-1", type: "LIVE LAB · WING V", title: "Solve Mixed Nash, Tax DWL & Kelly Over-Betting Cliffs", why: "See why betting past 2·f* turns a winning edge into exponential decay.", href: "/econ-observatory/" },
        { id: "fin-2", type: "APP DECODER", title: "Decode 35-Year 401(k) Fee Drag & 5× Leverage Wipeouts", why: "Calculate exact dollars lost to 1.25% fees and −1/L liquidation cliffs.", href: "/stem-trilogy/real-world/?app=401k-fee-drag" },
        { id: "fin-3", type: "LIVE LAB · WING VI", title: "Spot p-Hacked Backtests & Bootstrap Skewed Returns", why: "Stop 20-indicator data-mining mirages with Bonferroni & robust medians.", href: "/stats-observatory/" },
        { id: "fin-4", type: "LIVE LAB · QUANT", title: "Calibrate Brier Scores in Paper Probability Lab", why: "Practice scoring probabilistic forecasts honestly (Educational Sim Only).", href: "/quant/" },
        { id: "fin-5", type: "11×17 WALL POSTER", title: "Download Econ & Finance 11×17 Wall Poster", why: "Pin Nash, Tax Incidence, Fisher Real Return, and Kelly Criterion on your wall.", href: "/stem-trilogy/posters/NorthStar_Wing5_Econ_Finance_11x17_Wall_Poster.pdf" },
        { id: "fin-6", type: "60s SPEEDRUN", title: "Dominate Econ & Finance 60s Speedrun", why: "Master AP Econ & risk-math calculations under clock pressure.", href: "/stem-trilogy/speedrun/?wings=econ&seed=202612&dur=60" },
      ],
    },
    {
      id: "game-graphics",
      code: "TRACK 05",
      accent: "#ff2a85",
      name: "3D Game, Pixar & Graphics Engineer",
      majors: "Computer Science · Computer Graphics · Applied Math",
      wingsLabel: "MATH · CS & AI · PHYSICS",
      worksheetWings: "math,cs,science",
      speedrunWing: "math",
      courses: "Linear Algebra, Multivariable Calc, Data Structures & Algorithms, Optics & Lighting",
      impact: "Build real-time 3D engines, ray-traced lighting, procedural audio, and smart NPC navigation.",
      summary: "Every 120 FPS frame on a GPU runs on linear-algebra transforms, Snell's Law refraction shaders, FFT audio synthesis, and A* NPC pathfinding.",
      steps: [
        { id: "gm-1", type: "LIVE LAB · WING I", title: "Warp 2D Space with Matrices & Fourier Sound Waves", why: "Feel exact rotation matrices, determinant area flips, and harmonic synthesis.", href: "/math-playground/" },
        { id: "gm-2", type: "APP DECODER", title: "Decode 3D GPU Matrix Transforms & Spotify FFT", why: "Connect determinant scaling (s², s³) directly to rendering and audio pipelines.", href: "/stem-trilogy/real-world/?app=game-matrices" },
        { id: "gm-3", type: "LIVE LAB · WING III", title: "Race A* NPC Pathfinding & O(n log n) Sorting", why: "Keep frame budgets locked at 8.3ms by avoiding O(n²) bottlenecks.", href: "/cs-observatory/" },
        { id: "gm-4", type: "LIVE LAB · WING II", title: "Simulate Prism Dispersion & Snell's Law Refraction", why: "Physical ray tracing uses the exact n₁·sin(θ₁) = n₂·sin(θ₂) glass equation.", href: "/science-observatory/" },
        { id: "gm-5", type: "11×17 WALL POSTER", title: "Download Advanced Math 11×17 Wall Poster", why: "Keep Calc, Matrix, Fourier, Gradient, and Taylor formulas visible during coding.", href: "/stem-trilogy/posters/NorthStar_Wing1_Math_11x17_Wall_Poster.pdf" },
        { id: "gm-6", type: "60s SPEEDRUN", title: "Crush Math & CS 60s Speedrun", why: "Lock instantaneous recall on transforms, calculus, and graph search.", href: "/stem-trilogy/speedrun/?wings=math&seed=202612&dur=60" },
      ],
    },
    {
      id: "data-scientist",
      code: "TRACK 06",
      accent: "#00e5ff",
      name: "Data Scientist & Product Experimentation Lead",
      majors: "Statistics · Data Science · Business Analytics",
      wingsLabel: "DATA & STATS · ECON · CS & AI",
      worksheetWings: "stats,econ,cs",
      speedrunWing: "stats",
      courses: "AP Statistics, Experimental Design, Causal Inference, Bayesian Modeling, Machine Learning",
      impact: "Design Netflix/tech A/B tests, uncover hidden confounders, and guide billion-user product launches.",
      summary: "Great data scientists protect teams from p-hacking, optional stopping, underpowered A/B tests, and Simpson's Paradox illusions.",
      steps: [
        { id: "ds-1", type: "LIVE LAB · WING VI", title: "Run p-Hacking FWER, A/B Power & Bayesian Posterior Labs", why: "See 1/MDE² sample scaling and exact Beta-Binomial updating live.", href: "/stats-observatory/" },
        { id: "ds-2", type: "APP DECODER", title: "Decode Netflix A/B Testing & Viral Headline Traps", why: "Calculate exact user budgets per arm and Bonferroni thresholds.", href: "/stem-trilogy/real-world/?app=netflix-ab-power" },
        { id: "ds-3", type: "LIVE LAB · WING V", title: "Model Market Elasticity & Strategic Incentives", why: "Combine causal inference with economic demand-curve behavior.", href: "/econ-observatory/" },
        { id: "ds-4", type: "LIVE LAB · WING III", title: "Compare Sorting Scale & Neural Decision Boundaries", why: "Understand algorithmic scaling and nonlinear ML classification.", href: "/cs-observatory/" },
        { id: "ds-5", type: "11×17 WALL POSTER", title: "Download Data Science & Stats 11×17 Wall Poster", why: "Pin FWER, 1/MDE², Simpson's Paradox, Bootstrap, and Bayes above your monitor.", href: "/stem-trilogy/posters/NorthStar_Wing6_Data_Stats_11x17_Wall_Poster.pdf" },
        { id: "ds-6", type: "60s SPEEDRUN", title: "Master Data & Stats 60-Second Speedrun", why: "Ace AP Stats & data-science interview questions under timed pressure.", href: "/stem-trilogy/speedrun/?wings=stats&seed=202612&dur=60" },
      ],
    },
    {
      id: "premed-neuro",
      code: "TRACK 07",
      accent: "#b76eff",
      name: "Pre-Med, Pharmacology & Neuroscience",
      majors: "Pre-Medicine · Neuroscience · Pharmacology",
      wingsLabel: "BIO & NEURO · PHYS & CHEM · STATS",
      worksheetWings: "bio,science,stats",
      speedrunWing: "bio",
      courses: "AP Biology, AP Chemistry, MCAT Physics/Biochem, Neurobiology, Medical Statistics",
      impact: "Understand nerve signaling, drug dosing kinetics, medical imaging physics, and diagnostic Bayes math.",
      summary: "Medicine depends on exact biophysics: voltage-gated Na⁺ channels, competitive enzyme inhibition, base-rate Bayes traps, and half-life dosing.",
      steps: [
        { id: "med-1", type: "LIVE LAB · WING IV", title: "Fire Hodgkin-Huxley Neurons & Dose Enzyme Inhibitors", why: "Watch Lidocaine Na⁺ blockade and Competitive vs Non-Competitive statins live.", href: "/bio-observatory/" },
        { id: "med-2", type: "APP DECODER", title: "Decode Dental Novocaine & ER Methanol Antidotes", why: "Connect −55 mV firing thresholds and Km_app shifts straight to clinical practice.", href: "/stem-trilogy/real-world/?app=lidocaine-neurons" },
        { id: "med-3", type: "LIVE LAB · WING I", title: "Beat the Medical Bayes Base-Rate Paradox", why: "Avoid misinterpreting 99%-accurate tests on rare diseases.", href: "/math-playground/" },
        { id: "med-4", type: "LIVE LAB · WING II", title: "Simulate Isotope Half-Life & Gas Kinetic Energy", why: "Master PET scan tracer decay curves and physiological thermodynamics.", href: "/science-observatory/" },
        { id: "med-5", type: "11×17 WALL POSTER", title: "Download Bio & Neuro 11×17 Wall Poster", why: "High-contrast MCAT/AP Bio visual summary of genetics, neuro, and biochemistry.", href: "/stem-trilogy/posters/NorthStar_Wing4_Bio_Neuro_11x17_Wall_Poster.pdf" },
        { id: "med-6", type: "TEACHER PRESS", title: "Print a 12-Question Bio + Stats Self-Exam", why: "Test yourself offline on paper with full worked rationales.", href: "/stem-trilogy/worksheets/?wings=bio,stats&count=12&seed=202612" },
      ],
    },
    {
      id: "cyber-systems",
      code: "TRACK 08",
      accent: "#10f5a8",
      name: "Cybersecurity & Systems Architect",
      majors: "Cybersecurity · Computer Engineering · Networks",
      wingsLabel: "CS & AI · MATH · ECON GAME THEORY",
      worksheetWings: "cs,math,econ",
      speedrunWing: "cs",
      courses: "Discrete Math, Number Theory, Computer Architecture, Algorithms, Security Game Theory",
      impact: "Secure banking protocols, design fault-tolerant networks, and out-think adversarial attackers.",
      summary: "Modern security unites prime-number RSA trapdoors, SHA bit avalanches, hardware logic gates, and game-theoretic defender strategies.",
      steps: [
        { id: "sec-1", type: "LIVE LAB · WING III", title: "Crack Toy RSA Primes, Test Avalanche Hashing & CPU Gates", why: "See exact modular inverses e·d ≡ 1 (mod φ(n)) and 50% hash bit flips.", href: "/cs-observatory/" },
        { id: "sec-2", type: "APP DECODER", title: "Decode HTTPS Banking Locks & Keyspace Explosion", why: "Compare 32-bit vs 128-bit brute-force walls interactively.", href: "/stem-trilogy/real-world/?app=https-rsa" },
        { id: "sec-3", type: "LIVE LAB · WING V", title: "Analyze Mixed-Strategy Security Games (Nash)", why: "Model attacker-defender randomization so adversaries cannot predict patrol patterns.", href: "/econ-observatory/" },
        { id: "sec-4", type: "LIVE LAB · WING II", title: "Inspect Fiber-Optic Total Internal Reflection Physics", why: "Understand the physical layer carrying encrypted optical internet traffic.", href: "/science-observatory/" },
        { id: "sec-5", type: "11×17 WALL POSTER", title: "Download CS, Algorithms & AI 11×17 Wall Poster", why: "Keep RSA math, Full-Adder Boolean logic, and Big-O complexity visible.", href: "/stem-trilogy/posters/NorthStar_Wing3_CS_AI_11x17_Wall_Poster.pdf" },
        { id: "sec-6", type: "60s SPEEDRUN", title: "Run the All-6-Wings 60-Second Speedrun", why: "Test cross-disciplinary speed across algorithms, math, and strategy.", href: "/stem-trilogy/speedrun/?wings=all&seed=202612&dur=60" },
      ],
    },
  ];

  let activeTrackId = TRACKS[0].id;
  let checkedMap = loadChecks();

  // DOM
  const careerList = document.getElementById("careerList");
  const progCountEl = document.getElementById("progCountEl");
  const progFillEl = document.getElementById("progFillEl");
  const progNoteEl = document.getElementById("progNoteEl");
  const progBar = document.querySelector(".pth-track");

  const rmTrackCode = document.getElementById("rmTrackCode");
  const rmWingsBadge = document.getElementById("rmWingsBadge");
  const rmTitle = document.getElementById("rmTitle");
  const rmSummary = document.getElementById("rmSummary");
  const rmCourses = document.getElementById("rmCourses");
  const rmImpact = document.getElementById("rmImpact");
  const stepList = document.getElementById("stepList");
  const rmSpeedrunBtn = document.getElementById("rmSpeedrunBtn");
  const rmWorksheetBtn = document.getElementById("rmWorksheetBtn");
  const copyRoadmapBtn = document.getElementById("copyRoadmapBtn");
  const resetTrackBtn = document.getElementById("resetTrackBtn");
  const pthStatus = document.getElementById("pthStatus");

  function setStatus(msg) {
    if (pthStatus) pthStatus.textContent = msg;
  }

  function loadChecks() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === "object" ? obj : {};
    } catch (_) {
      return {};
    }
  }

  function saveChecks() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(checkedMap));
    } catch (_) {}
  }

  function getTrack() {
    return TRACKS.find((t) => t.id === activeTrackId) || TRACKS[0];
  }

  function updateProgress(track) {
    const total = track.steps.length;
    const done = track.steps.filter((s) => Boolean(checkedMap[s.id])).length;
    const pct = Math.round((done / total) * 100);
    progCountEl.textContent = `${done} / ${total}`;
    progFillEl.style.width = `${pct}%`;
    if (progBar) progBar.setAttribute("aria-valuenow", String(pct));
    progNoteEl.textContent =
      done === total
        ? `Pathway complete! You cleared every milestone for ${track.name}.`
        : `${pct}% complete on ${track.name} — saved privately in localStorage.`;
  }

  function renderDial() {
    careerList.textContent = "";
    TRACKS.forEach((tr) => {
      const done = tr.steps.filter((s) => Boolean(checkedMap[s.id])).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "career-btn" + (tr.id === activeTrackId ? " is-active" : "");
      btn.style.setProperty("--track-accent", tr.accent);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", tr.id === activeTrackId ? "true" : "false");
      btn.setAttribute("data-track-id", tr.id);

      const top = document.createElement("div");
      top.className = "career-code";
      const c1 = document.createElement("span");
      c1.textContent = tr.code;
      const c2 = document.createElement("span");
      c2.textContent = `${done}/${tr.steps.length}`;
      top.append(c1, c2);

      const nm = document.createElement("span");
      nm.className = "career-name";
      nm.textContent = tr.name;

      const mj = document.createElement("span");
      mj.className = "career-majors";
      mj.textContent = tr.majors;

      btn.append(top, nm, mj);
      btn.addEventListener("click", () => {
        activeTrackId = tr.id;
        try {
          const u = new URL(window.location.href);
          u.searchParams.set("track", tr.id);
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        renderAll();
      });
      careerList.appendChild(btn);
    });
  }

  function renderStage() {
    const tr = getTrack();
    rmTrackCode.textContent = tr.code;
    rmTrackCode.style.borderColor = tr.accent;
    rmTrackCode.style.color = tr.accent;
    rmWingsBadge.textContent = tr.wingsLabel;
    rmTitle.textContent = tr.name;
    rmSummary.textContent = tr.summary;
    rmCourses.textContent = tr.courses;
    rmImpact.textContent = tr.impact;

    stepList.textContent = "";
    tr.steps.forEach((step) => {
      const isDone = Boolean(checkedMap[step.id]);
      const li = document.createElement("li");
      li.className = "step-row" + (isDone ? " is-done" : "");

      const lbl = document.createElement("label");
      lbl.className = "step-check-lbl";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isDone;
      cb.setAttribute("data-step-id", step.id);
      cb.addEventListener("change", () => {
        checkedMap[step.id] = cb.checked;
        saveChecks();
        renderAll();
        setStatus(cb.checked ? `Completed milestone: ${step.title}` : `Unchecked: ${step.title}`);
      });

      const txtWrap = document.createElement("span");
      const tp = document.createElement("span");
      tp.className = "step-type";
      tp.textContent = step.type;
      const tt = document.createElement("span");
      tt.className = "step-title";
      tt.textContent = step.title;
      const tw = document.createElement("span");
      tw.className = "step-why";
      tw.textContent = step.why;
      txtWrap.append(tp, tt, tw);

      lbl.append(cb, txtWrap);

      const link = document.createElement("a");
      link.className = "step-go";
      link.href = step.href;
      link.textContent = step.href.endsWith(".pdf") ? "Download PDF ↓" : "Open →";
      if (step.href.endsWith(".pdf")) link.setAttribute("download", "");

      li.append(lbl, link);
      stepList.appendChild(li);
    });

    rmSpeedrunBtn.href = `/stem-trilogy/speedrun/?wings=${tr.speedrunWing}&seed=202612&dur=60`;
    rmSpeedrunBtn.textContent = `Launch ${tr.name.split(" ")[0]} Speedrun →`;
    rmWorksheetBtn.href = `/stem-trilogy/worksheets/?wings=${tr.worksheetWings}&count=12&seed=202612`;
    rmWorksheetBtn.textContent = "Print Custom 12-Q Practice Quiz →";

    updateProgress(tr);
  }

  function renderAll() {
    renderDial();
    renderStage();
  }

  copyRoadmapBtn.addEventListener("click", () => {
    const tr = getTrack();
    const lines = [
      `# NorthStar STEM Career Roadmap — ${tr.name}`,
      `- **Majors:** ${tr.majors}`,
      `- **Core Courses:** ${tr.courses}`,
      `- **Portal:** https://northstarprime.net/stem-trilogy/pathways/?track=${tr.id}`,
      "",
      "## 6-Step Study Checklist",
      ...tr.steps.map((s) => `- [${checkedMap[s.id] ? "x" : " "}] **${s.title}** (${s.type}) — ${s.why} -> https://northstarprime.net${s.href}`),
    ];
    const md = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).catch(() => {});
    }
    setStatus(`Copied Markdown study roadmap for ${tr.name}!`);
  });

  resetTrackBtn.addEventListener("click", () => {
    const tr = getTrack();
    tr.steps.forEach((s) => { delete checkedMap[s.id]; });
    saveChecks();
    renderAll();
    setStatus(`Reset local checks for ${tr.name}.`);
  });

  const params = new URLSearchParams(window.location.search);
  const tParam = (params.get("track") || "").trim().toLowerCase();
  if (tParam && TRACKS.some((t) => t.id === tParam)) {
    activeTrackId = tParam;
  }

  window.NspCareerCompass = {
    TRACKS,
    getActiveTrack: getTrack,
  };

  renderAll();
})();
