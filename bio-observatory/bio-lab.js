/**
 * PRISM Biology, Genetics & Neuroscience Observatory — Interactive 60fps Canvas & Lab Controller
 * Connects bio-core.js to the Bioluminescent Optical Microscope Stage, Boss Quests,
 * Everyday Biotech Switchboard, and shared NspStemPassport.
 */
(function () {
  "use strict";

  const B = window.PrismBioCore;
  if (!B) return;

  const LAB_ORDER = ["dna", "hwe", "neuron", "enzyme", "crispr", "ecosystem"];

  const LAB_META = {
    dna: {
      code: "BIO 01 · MOLECULAR GENETICS",
      title: "DNA Transcription, Ribosome Codons & Point Mutations",
      hint: "Select any nucleotide index (3–23) and swap its base (A/C/G/T) to discover Silent, Missense (Sickle Cell Glu→Val), and Nonsense STOP mutations!",
      questTitle: "Boss Quest 01 · Code Degeneracy & Premature Stop",
      questDesc: "Discover BOTH a Silent (Synonymous) mutation AND a Nonsense (Premature STOP) mutation on the coding strand (outside codon 1).",
      plain: "RNA Polymerase reads the 3'→5' template strand to synthesize 5'→3' mRNA (matching the coding strand with U instead of T). Ribosomes read 3-letter codons from AUG until hitting UAA, UAG, or UGA. Because 61 codons map to only 20 amino acids, wobble-base swaps are often Silent — while a single letter swap to a STOP codon chops the protein in half!",
      world: "mRNA vaccines (codon-optimized spikes), Sickle-Cell Anemia (HBB Glu6Val: GAG→GTG), and Cystic Fibrosis nonsense-mutation therapeutics."
    },
    hwe: {
      code: "BIO 02 · POPULATION GENETICS",
      title: "Hardy-Weinberg Equilibrium & Natural Selection",
      hint: "Dial genotype fitnesses (wAA, wAa, waa) and starting allele p₀ to watch pure HWE invariance, directional fixation, or Heterozygote Advantage balancing equilibrium!",
      questTitle: "Boss Quest 02 · Balancing Selection Lock",
      questDesc: "Set Heterozygote Advantage (wAa > wAA and wAa > waa), start away from equilibrium (|p₀ − p*| ≥ 0.15), run ≥ 25 generations, and converge within 0.03 of p*!",
      plain: "Under ideal Hardy-Weinberg assumptions (infinite population, random mating, no selection/mutation/migration), allele frequencies p and q NEVER drift on their own. Add selection and evolution moves fast — unless heterozygotes (Aa) survive best, which locks BOTH alleles in stable coexistence at p* = (wAa−waa)/((wAa−wAA)+(wAa−waa)).",
      world: "Why the sickle-cell allele persists in malaria zones (heterozygote resistance), antibiotic resistance tracking, and endangered-species genetic diversity."
    },
    neuron: {
      code: "BIO 03 · NEUROPHYSIOLOGY (HODGKIN-HUXLEY)",
      title: "Action Potential Conductance & Refractory Window",
      hint: "Tune Stimulus Pulse 1, then activate Pulse 2 and slide its delay to watch voltage-gated Na⁺ & K⁺ conductances create the absolute refractory shield!",
      questTitle: "Boss Quest 03 · All-or-None & Refractory Master",
      questDesc: "Observe all 3 neural regimes in this session: (1) Subthreshold fail (0 spikes), (2) Single all-or-none spike (≥ +25 mV), AND (3) Recovered Double Spike (2 spikes via delayed Pulse 2)!",
      plain: "A neuron is a biological digital relay. Weak nudges below −55 mV fizzle out passively. Cross threshold and voltage-gated Na⁺ channels explode open, slamming voltage to +35 mV every single time (all-or-none!). Then Na⁺ channels lock shut (inactivation) while K⁺ rushes out, creating the hyperpolarized refractory period that keeps signals traveling one way.",
      world: "Local anesthetics like lidocaine (blocking Na⁺ channels), Multiple Sclerosis myelination speed, ECG heart pacing, and brain-computer interfaces."
    },
    enzyme: {
      code: "BIO 04 · BIOCHEMISTRY & PHARMACOLOGY",
      title: "Michaelis-Menten Enzyme Kinetics & Drug Inhibition",
      hint: "Compare Uninhibited, Competitive, and Non-Competitive inhibitors across substrate concentration [S] — watch apparent Km and Vmax shift live!",
      questTitle: "Boss Quest 04 · Outcompete the Active Site",
      questDesc: "With inhibitor strength [I]/Ki ≥ 2.0: (1) Prove a Competitive inhibitor can be overcome at high [S] (v ≥ 80% of Vmax), AND (2) Verify Non-Competitive stays capped (< 40% Vmax) at high [S]!",
      plain: "Enzymes are molecular speedboats with limited seats. A Competitive inhibitor fights the substrate for the active site — flood the vessel with enough substrate [S] and you still hit full Vmax (higher apparent Km). A Non-Competitive inhibitor binds elsewhere and disables a fraction of enzyme molecules permanently — no amount of substrate can restore full Vmax!",
      world: "Statins (competitive HMG-CoA reductase inhibitors lowering cholesterol), ethanol treating methanol poisoning, ibuprofen (COX), and cancer kinase inhibitors."
    },
    crispr: {
      code: "BIO 05 · GENE EDITING BIOTECH",
      title: "CRISPR-Cas9 (SpCas9) 5'-NGG-3' PAM & Guide Scanner",
      hint: "Tune your 20-nt guide RNA spacer to lock onto the target 5'-NGG-3' PAM site (0 mismatches, blunt cut 3 bp upstream) while avoiding off-target sites!",
      questTitle: "Boss Quest 05 · Zero-Mismatch Surgical Lock",
      questDesc: "Align a 20-nt sgRNA with 0 mismatches on a real 5'-NGG-3' PAM site (placing the Cas9 blunt cut 3 bp upstream of PAM) on either target locus!",
      plain: "SpCas9 doesn't randomly chop DNA. First it scans for the 3-letter molecular landing strip called a PAM (5'-NGG-3'). Only then does it unzip the 20-letter DNA sequence right upstream and test whether its guide RNA matches — especially the critical 8-letter 'seed region' right next to the PAM. Match confirmed? Cas9 slices a blunt double-strand break exactly 3 base pairs upstream of the PAM.",
      world: "Casgevy (first FDA-approved CRISPR therapy for Sickle-Cell Disease & Beta-Thalassemia), PCSK9 cholesterol gene editing, and drought-resilient crops."
    },
    ecosystem: {
      code: "BIO 06 · SYSTEMS ECOLOGY (RK4)",
      title: "Lotka-Volterra Predator-Prey Food Web Dynamics",
      hint: "Tune prey birth α, predation β, conversion δ, and predator mortality γ to watch coupled phase-lagged boom-bust waves and closed phase-space orbits!",
      questTitle: "Boss Quest 06 · Sustained Trophic Oscillation",
      questDesc: "Sustain a healthy coexisting predator-prey wave over t = 45 with ≥ 2 prey peaks, ≥ 2 phase-lagged predator peaks, amplitude ratio ≥ 1.5, and zero collapse (prey ≥ 2, pred ≥ 1.5)!",
      plain: "Lots of snowshoe hares feed a lynx boom. Soon too many lynx crash the hare population, which then starves the lynx — letting hares rebound again! Because predator growth depends on prey abundance, predator peaks ALWAYS lag behind prey peaks by roughly a quarter cycle. (Ideal Lotka-Volterra omits logistic carrying capacity K, giving neutral closed orbits.)",
      world: "Hudson Bay lynx–snowshoe hare records, Yellowstone wolf trophic cascades, marine fishery quotas, and biological pest control."
    }
  };

  const SWITCHBOARD_APPS = [
    {
      id: "mrna",
      tag: "MOLECULAR GENETICS · BIO 01",
      title: "mRNA Vaccines & Wobble Codon Optimization",
      summary: "Vaccine designers exploit the exact 64-codon degeneracy you test in BIO 01: swapping synonymous 'wobble' third letters boosts mRNA stability and ribosome speed without changing a single amino acid of the target antigen.",
      mech: "Mechanism: Same polypeptide sequence via synonymous codons (Silent substitutions) + N1-methylpseudouridine to reduce innate immune destruction before translation."
    },
    {
      id: "casgevy",
      tag: "CRISPR-CAS9 · BIO 05",
      title: "Casgevy Gene Therapy (Sickle-Cell Cure)",
      summary: "Clinicians guide SpCas9 with a 20-nt sgRNA adjacent to a canonical 5'-NGG-3' PAM in the BCL11A erythroid enhancer. Cutting 3 bp upstream reactivates fetal hemoglobin (HbF), preventing sickling.",
      mech: "Mechanism: 5'-NGG-3' PAM recognition → 20-nt R-loop seed verification → blunt DSB at PAM − 3 bp → NHEJ disruption of BCL11A enhancer."
    },
    {
      id: "anesthesia",
      tag: "NEUROPHYSIOLOGY · BIO 03",
      title: "Local Anesthetics & Voltage-Gated Na⁺ Blockers",
      summary: "Lidocaine and dental novocaine diffuse into pain-fiber axons and plug voltage-gated Na⁺ channels from the inside — raising the firing threshold until no all-or-none action potential can propagate to your brain.",
      mech: "Mechanism: Decreasing g_NaMax flattens the rapid depolarization upstroke (m³h conductance), keeping membrane voltage subthreshold even under strong noxious stimuli."
    },
    {
      id: "statins",
      tag: "ENZYME KINETICS · BIO 04",
      title: "Statins, Methanol Antidotes & Enzyme Drugs",
      summary: "More than half of modern pharmaceuticals are enzyme inhibitors. Statins competitively mimic HMG-CoA (raising apparent Km without lowering Vmax), while hospital ethanol outcompetes toxic methanol at alcohol dehydrogenase!",
      mech: "Mechanism: Competitive Km_app = Km(1 + [I]/Ki), Vmax unchanged; Non-competitive Vmax_app = Vmax/(1 + [I]/Ki), Km unchanged."
    },
    {
      id: "malaria",
      tag: "POPULATION GENETICS · BIO 02",
      title: "Sickle-Cell & Malaria: Balancing Selection in Action",
      summary: "Why hasn't natural selection eliminated the lethal homozygous sickle-cell allele? In malaria-endemic regions, Aa heterozygotes survive BOTH severe malaria and sickle crisis (wAa > wAA, waa) — locking both alleles into equilibrium p*.",
      mech: "Mechanism: Overdominance equilibrium p* = (wAa − waa) / ((wAa − wAA) + (wAa − waa)); neither allele fixes or vanishes."
    },
    {
      id: "yellowstone",
      tag: "SYSTEMS ECOLOGY · BIO 06",
      title: "Trophic Cascades & Predator-Prey Phase Lag",
      summary: "Reintroducing apex predators reshapes entire river valleys: predator and prey numbers oscillate out of phase rather than wiping each other out, stabilizing vegetation and watershed biodiversity.",
      mech: "Mechanism: dx/dt = αx − βxy, dy/dt = δxy − γy around equilibrium (x* = γ/δ, y* = α/β), with predator peaks lagging prey peaks by ~¼ period."
    }
  ];

  // State per lab
  const state = {
    activeLab: "dna",
    explainTab: "plain",
    cleared: {},
    dna: {
      presetId: "hbb_sickle",
      coding: B.DNA_PRESETS.hbb_sickle.coding,
      selectedNt: 19,
      seenSilent: false,
      seenNonsense: false,
    },
    hwe: {
      p0: 0.35,
      wAA: 1.0,
      wAa: 1.0,
      waa: 1.0,
      gens: 40,
    },
    neuron: {
      stimAmp: 14.0,
      pulse2Amp: 0.0,
      pulse2DelayMs: 12.0,
      naBlock: 0.0,
      seenSub: false,
      seenSingle: false,
      seenDouble: false,
    },
    enzyme: {
      vmax: 100,
      km: 12,
      mode: "competitive",
      inhibRatio: 2.5, // [I]/Ki
      substrate: 45,
      provedCompHigh: false,
      provedNonCompCap: false,
    },
    crispr: {
      locusId: "hbb_locus",
      guide: "GCTACGATCGATGCTAGCCC", // starts with 2 mismatches so student actively tunes/locks!
    },
    ecosystem: {
      x0: 31,
      y0: 16,
      alpha: 0.75,
      beta: 0.045,
      delta: 0.018,
      gamma: 0.55,
    },
  };

  // Load existing passport state for bio domain
  if (window.NspStemPassport) {
    const pData = window.NspStemPassport.load();
    if (Array.isArray(pData.bio)) {
      pData.bio.forEach((id) => { state.cleared[id] = true; });
    }
  }

  const canvas = document.getElementById("bio-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  if (!canvas || !ctx) return;

  const elCode = document.getElementById("bio-lab-code");
  const elTitle = document.getElementById("bio-lab-title");
  const elHint = document.getElementById("bio-lab-hint");
  const elControls = document.getElementById("bio-controls");
  const elTelemetry = document.getElementById("bio-telemetry");
  const elQuestBox = document.getElementById("bio-quest-box");
  const elQuestTitle = document.getElementById("bio-quest-title");
  const elQuestDesc = document.getElementById("bio-quest-desc");
  const elQuestStatus = document.getElementById("bio-quest-status");
  const elExplainBody = document.getElementById("bio-explain-body");
  const elFormula = document.getElementById("bio-formula-box");
  const elClearedCount = document.getElementById("bio-cleared-count");
  const elClearedRank = document.getElementById("bio-cleared-rank");

  function recordBioCleared(labId) {
    if (!state.cleared[labId]) {
      state.cleared[labId] = true;
      if (window.NspStemPassport) {
        window.NspStemPassport.recordCleared("bio", labId);
      }
      refreshProgressUI();
    }
  }

  function refreshProgressUI() {
    const count = LAB_ORDER.filter((id) => state.cleared[id]).length;
    if (elClearedCount) elClearedCount.textContent = `${count} / ${LAB_ORDER.length}`;
    if (elClearedRank) {
      elClearedRank.textContent =
        count === 6
          ? "Wing IV Master · All 6 Specimens Cleared!"
          : count >= 3
          ? "Biotech Research Fellow · Synced to Passport"
          : "Microscope Ready · Syncs to STEM Passport";
    }
    document.querySelectorAll("[data-done]").forEach((el) => {
      const id = el.getAttribute("data-done");
      el.textContent = state.cleared[id] ? "✓" : "";
    });
  }

  function setTelemetry(items) {
    elTelemetry.innerHTML = items
      .map(
        (it) =>
          `<div class="bio-tel-cell"><div class="bio-tel-label">${it.label}</div><div class="bio-tel-val">${it.val}</div></div>`
      )
      .join("");
  }

  function addSlider(parent, label, min, max, step, value, fmtFn, onChange) {
    const field = document.createElement("div");
    field.className = "bio-ctrl-field";
    const head = document.createElement("div");
    head.className = "bio-ctrl-head";
    const spanLbl = document.createElement("span");
    spanLbl.textContent = label;
    const spanVal = document.createElement("span");
    spanVal.className = "val";
    spanVal.textContent = fmtFn(value);
    head.appendChild(spanLbl);
    head.appendChild(spanVal);
    const inp = document.createElement("input");
    inp.type = "range";
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(value);
    inp.addEventListener("input", () => {
      const v = parseFloat(inp.value);
      spanVal.textContent = fmtFn(v);
      onChange(v);
      render();
    });
    field.appendChild(head);
    field.appendChild(inp);
    parent.appendChild(field);
  }

  function addButtons(parent, label, items, activeVal, onClick) {
    const field = document.createElement("div");
    field.className = "bio-ctrl-field";
    const head = document.createElement("div");
    head.className = "bio-ctrl-head";
    head.textContent = label;
    const row = document.createElement("div");
    row.className = "bio-btn-row";
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bio-chip-btn" + (it.val === activeVal ? " is-active" : "");
      btn.textContent = it.label;
      btn.addEventListener("click", () => {
        onClick(it.val);
        buildControls(state.activeLab);
        render();
      });
      row.appendChild(btn);
    });
    field.appendChild(head);
    field.appendChild(row);
    parent.appendChild(field);
  }

  function buildControls(labId) {
    elControls.innerHTML = "";
    if (labId === "dna") {
      addButtons(
        elControls,
        "Gene Exon Specimen",
        [
          { val: "hbb_sickle", label: "HBB Sickle-Cell" },
          { val: "insulin_signal", label: "Insulin Signal" },
          { val: "gfp_chromophore", label: "GFP Bioluminescent" },
        ],
        state.dna.presetId,
        (id) => {
          state.dna.presetId = id;
          state.dna.coding = B.DNA_PRESETS[id].coding;
          state.dna.selectedNt = id === "hbb_sickle" ? 19 : id === "insulin_signal" ? 10 : 8;
        }
      );
      addSlider(
        elControls,
        "Selected Coding Base Index (0–23)",
        0,
        state.dna.coding.length - 1,
        1,
        state.dna.selectedNt,
        (v) => `Pos ${v + 1} (Codon ${Math.floor(v / 3) + 1})`,
        (v) => { state.dna.selectedNt = Math.round(v); }
      );
      const curBase = state.dna.coding[state.dna.selectedNt];
      addButtons(
        elControls,
        `Mutate Base at Position ${state.dna.selectedNt + 1} (Current: ${curBase})`,
        ["A", "C", "G", "T"].map((b) => ({ val: b, label: b })),
        curBase,
        (b) => {
          const idx = state.dna.selectedNt;
          const wild = B.DNA_PRESETS[state.dna.presetId].coding;
          state.dna.coding = wild.slice(0, idx) + b + wild.slice(idx + 1);
        }
      );
      addButtons(
        elControls,
        "Quick Scientific Experiments",
        [
          { val: "wild", label: "Reset Wild-Type" },
          { val: "silent", label: "Wobble Silent" },
          { val: "sickle", label: "Sickle Glu→Val" },
          { val: "stop", label: "Premature STOP" },
        ],
        "",
        (act) => {
          const wild = B.DNA_PRESETS[state.dna.presetId].coding;
          if (act === "wild") {
            state.dna.coding = wild;
          } else if (act === "silent") {
            state.dna.presetId = "hbb_sickle";
            state.dna.selectedNt = 20;
            state.dna.coding = B.DNA_PRESETS.hbb_sickle.coding.slice(0, 20) + "A" + B.DNA_PRESETS.hbb_sickle.coding.slice(21);
          } else if (act === "sickle") {
            state.dna.presetId = "hbb_sickle";
            state.dna.selectedNt = 19;
            state.dna.coding = B.DNA_PRESETS.hbb_sickle.coding.slice(0, 19) + "T" + B.DNA_PRESETS.hbb_sickle.coding.slice(20);
          } else if (act === "stop") {
            state.dna.presetId = "hbb_sickle";
            state.dna.selectedNt = 18;
            state.dna.coding = B.DNA_PRESETS.hbb_sickle.coding.slice(0, 18) + "T" + B.DNA_PRESETS.hbb_sickle.coding.slice(19);
          }
        }
      );
    } else if (labId === "hwe") {
      addButtons(
        elControls,
        "Selection Regime Presets",
        [
          { val: "hwe", label: "Pure HWE (1/1/1)" },
          { val: "malaria", label: "Heterozygote Adv." },
          { val: "sweep", label: "Directional Sweep" },
        ],
        "",
        (p) => {
          if (p === "hwe") { state.hwe = { p0: 0.35, wAA: 1.0, wAa: 1.0, waa: 1.0, gens: 50 }; }
          else if (p === "malaria") { state.hwe = { p0: 0.25, wAA: 0.85, wAa: 1.0, waa: 0.40, gens: 60 }; }
          else { state.hwe = { p0: 0.15, wAA: 1.0, wAa: 0.85, waa: 0.55, gens: 60 }; }
        }
      );
      addSlider(elControls, "Initial Allele p₀ (A)", 0.05, 0.95, 0.01, state.hwe.p0, (v) => v.toFixed(2), (v) => { state.hwe.p0 = v; });
      addSlider(elControls, "Fitness w(AA)", 0.10, 1.00, 0.05, state.hwe.wAA, (v) => v.toFixed(2), (v) => { state.hwe.wAA = v; });
      addSlider(elControls, "Fitness w(Aa)", 0.10, 1.00, 0.05, state.hwe.wAa, (v) => v.toFixed(2), (v) => { state.hwe.wAa = v; });
      addSlider(elControls, "Fitness w(aa)", 0.10, 1.00, 0.05, state.hwe.waa, (v) => v.toFixed(2), (v) => { state.hwe.waa = v; });
      addSlider(elControls, "Generations", 10, 120, 5, state.hwe.gens, (v) => `${Math.round(v)} gen`, (v) => { state.hwe.gens = Math.round(v); });
    } else if (labId === "neuron") {
      addButtons(
        elControls,
        "Electrophysiology Presets",
        [
          { val: "sub", label: "Subthreshold (3 µA)" },
          { val: "single", label: "Single Spike (14 µA)" },
          { val: "blocked", label: "Refractory Block" },
          { val: "double", label: "Double Spike" },
        ],
        "",
        (p) => {
          if (p === "sub") { state.neuron.stimAmp = 3.0; state.neuron.pulse2Amp = 0; state.neuron.naBlock = 0; }
          else if (p === "single") { state.neuron.stimAmp = 14.0; state.neuron.pulse2Amp = 0; state.neuron.naBlock = 0; }
          else if (p === "blocked") { state.neuron.stimAmp = 15.0; state.neuron.pulse2Amp = 16.0; state.neuron.pulse2DelayMs = 3.5; state.neuron.naBlock = 0; }
          else { state.neuron.stimAmp = 15.0; state.neuron.pulse2Amp = 18.0; state.neuron.pulse2DelayMs = 14.0; state.neuron.naBlock = 0; }
        }
      );
      addSlider(elControls, "Pulse 1 Stimulus (µA/cm²)", 0, 30, 0.5, state.neuron.stimAmp, (v) => `${v.toFixed(1)} µA`, (v) => { state.neuron.stimAmp = v; });
      addSlider(elControls, "Pulse 2 Stimulus (µA/cm²)", 0, 30, 0.5, state.neuron.pulse2Amp, (v) => `${v.toFixed(1)} µA`, (v) => { state.neuron.pulse2Amp = v; });
      addSlider(elControls, "Pulse 2 Delay (ms)", 2.0, 20.0, 0.5, state.neuron.pulse2DelayMs, (v) => `${v.toFixed(1)} ms`, (v) => { state.neuron.pulse2DelayMs = v; });
      addSlider(elControls, "Lidocaine Na⁺ Block (%)", 0, 95, 5, Math.round(state.neuron.naBlock * 100), (v) => `${Math.round(v)}%`, (v) => { state.neuron.naBlock = v / 100; });
    } else if (labId === "enzyme") {
      addButtons(
        elControls,
        "Inhibitor Drug Mode",
        [
          { val: "none", label: "Uninhibited" },
          { val: "competitive", label: "Competitive (Statin)" },
          { val: "noncompetitive", label: "Non-Competitive" },
        ],
        state.enzyme.mode,
        (m) => { state.enzyme.mode = m; }
      );
      addSlider(elControls, "Substrate [S] (mM)", 1, 250, 1, state.enzyme.substrate, (v) => `${Math.round(v)} mM`, (v) => { state.enzyme.substrate = v; });
      addSlider(elControls, "Inhibitor Strength [I]/Ki", 0, 5.0, 0.25, state.enzyme.inhibRatio, (v) => `${v.toFixed(2)}×`, (v) => { state.enzyme.inhibRatio = v; });
      addSlider(elControls, "Base Km (mM)", 4, 35, 1, state.enzyme.km, (v) => `${Math.round(v)} mM`, (v) => { state.enzyme.km = v; });
    } else if (labId === "crispr") {
      addButtons(
        elControls,
        "Target Human Exon Locus",
        [
          { val: "hbb_locus", label: "HBB Locus (TGG PAM)" },
          { val: "pcsk9_locus", label: "PCSK9 Locus (CGG PAM)" },
        ],
        state.crispr.locusId,
        (id) => {
          state.crispr.locusId = id;
          const t = B.CRISPR_TARGETS[id].targetProtospacer;
          state.crispr.guide = t.slice(0, 18) + (t[18] === "A" ? "C" : "A") + (t[19] === "G" ? "T" : "G");
        }
      );
      const f = document.createElement("div");
      f.className = "bio-ctrl-field";
      const hd = document.createElement("div");
      hd.className = "bio-ctrl-head";
      hd.innerHTML = `<span>20-nt sgRNA Spacer (5'→3')</span><span class="val">${state.crispr.guide.length}/20 nt</span>`;
      const inp = document.createElement("input");
      inp.type = "text";
      inp.maxLength = 20;
      inp.value = state.crispr.guide;
      inp.setAttribute("aria-label", "20-nt CRISPR Guide RNA Spacer");
      inp.addEventListener("input", () => {
        state.crispr.guide = B.sanitizeDna(inp.value).slice(0, 20);
        inp.value = state.crispr.guide;
        render();
      });
      f.appendChild(hd);
      f.appendChild(inp);
      elControls.appendChild(f);

      addButtons(
        elControls,
        "Guide Engineering Actions",
        [
          { val: "lock", label: "Lock Exact 20/20 Guide" },
          { val: "seed_mut", label: "Test Seed Mismatch" },
          { val: "distal_mut", label: "Test Distal Mismatch" },
        ],
        "",
        (act) => {
          const t = B.CRISPR_TARGETS[state.crispr.locusId].targetProtospacer;
          const flip = (c) => (c === "A" ? "C" : "A");
          if (act === "lock") state.crispr.guide = t;
          else if (act === "seed_mut") state.crispr.guide = t.slice(0, 17) + flip(t[17]) + t.slice(18);
          else state.crispr.guide = flip(t[0]) + t.slice(1);
        }
      );
    } else if (labId === "ecosystem") {
      addButtons(
        elControls,
        "Ecosystem Presets",
        [
          { val: "lynx", label: "Lynx & Hare Wave" },
          { val: "wolf", label: "High-Amplitude Cascade" },
          { val: "calm", label: "Near Equilibrium" },
        ],
        "",
        (p) => {
          if (p === "lynx") state.ecosystem = { x0: 28, y0: 9, alpha: 0.75, beta: 0.045, delta: 0.018, gamma: 0.55 };
          else if (p === "wolf") state.ecosystem = { x0: 42, y0: 6, alpha: 0.90, beta: 0.050, delta: 0.020, gamma: 0.50 };
          else state.ecosystem = { x0: 31, y0: 16, alpha: 0.75, beta: 0.045, delta: 0.018, gamma: 0.55 };
        }
      );
      addSlider(elControls, "Prey Growth α", 0.2, 1.4, 0.05, state.ecosystem.alpha, (v) => v.toFixed(2), (v) => { state.ecosystem.alpha = v; });
      addSlider(elControls, "Predation Rate β", 0.015, 0.09, 0.005, state.ecosystem.beta, (v) => v.toFixed(3), (v) => { state.ecosystem.beta = v; });
      addSlider(elControls, "Predator Death γ", 0.2, 1.1, 0.05, state.ecosystem.gamma, (v) => v.toFixed(2), (v) => { state.ecosystem.gamma = v; });
      addSlider(elControls, "Initial Prey x₀", 8, 60, 1, state.ecosystem.x0, (v) => `${Math.round(v)}`, (v) => { state.ecosystem.x0 = v; });
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(280, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function drawBackdrop(w, h) {
    ctx.fillStyle = "#030a0c";
    ctx.fillRect(0, 0, w, h);
    // Subtle bioluminescent reticle grid
    ctx.strokeStyle = "rgba(16, 245, 168, 0.09)";
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = step; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  }

  function renderDNA(w, h) {
    const preset = B.DNA_PRESETS[state.dna.presetId];
    const wild = preset.coding;
    const coding = state.dna.coding;
    const tpl = B.complementTemplate(coding);
    const mrna = B.transcribeCodingToMrna(coding);
    let mutIdx = state.dna.selectedNt;
    if (coding[mutIdx] === wild[mutIdx]) {
      for (let i = 0; i < coding.length; i++) {
        if (coding[i] !== wild[i]) { mutIdx = i; break; }
      }
    }
    const cls = B.classifyPointMutation(wild, coding, mutIdx);

    if (cls.type === "silent" && mutIdx >= 3) state.dna.seenSilent = true;
    if (cls.type === "nonsense" && mutIdx >= 3) state.dna.seenNonsense = true;
    const questOk = state.dna.seenSilent && state.dna.seenNonsense;

    const baseColors = { A: "#10F5A8", T: "#FF2A85", U: "#FF6B2B", C: "#00E5FF", G: "#F5C542" };
    const padX = 28;
    const cellW = (w - padX * 2) / coding.length;
    const yCoding = 78;
    const yTpl = 132;
    const yMrna = 205;
    const yPep = 296;

    // Strand Labels
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#F5C542";
    ctx.fillText("5' → 3' CODING STRAND (DNA)", padX, yCoding - 24);
    ctx.fillStyle = "#A855F7";
    ctx.fillText("3' → 5' TEMPLATE STRAND (READ BY RNA POL II)", padX, yTpl + 32);
    ctx.fillStyle = "#00E5FF";
    ctx.fillText("5' → 3' mRNA TRANSCRIPT (CODON TRIPLETS)", padX, yMrna - 22);
    ctx.fillStyle = "#10F5A8";
    ctx.fillText("POLYPEPTIDE CHAIN (RIBOSOME TRANSLATION)", padX, yPep - 28);

    // Draw nucleotides
    for (let i = 0; i < coding.length; i++) {
      const cx = padX + (i + 0.5) * cellW;
      const isSel = i === state.dna.selectedNt;
      const isMut = coding[i] !== wild[i];

      if (isSel) {
        ctx.fillStyle = "rgba(245, 197, 66, 0.16)";
        ctx.fillRect(padX + i * cellW, yCoding - 16, cellW, yMrna - yCoding + 38);
      }

      // Hydrogen bond rung
      ctx.strokeStyle = isMut ? "#FF2A85" : "rgba(184, 247, 224, 0.28)";
      ctx.lineWidth = isMut ? 2.4 : 1.2;
      ctx.beginPath(); ctx.moveTo(cx, yCoding + 12); ctx.lineTo(cx, yTpl - 12); ctx.stroke();

      // Coding base pill
      ctx.fillStyle = isMut ? "#FF2A85" : baseColors[coding[i]];
      ctx.beginPath(); ctx.arc(cx, yCoding, Math.min(11, cellW * 0.42), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#04090A";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(coding[i], cx, yCoding + 0.5);

      // Template base pill
      ctx.fillStyle = "#10162b";
      ctx.strokeStyle = baseColors[tpl[i]];
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, yTpl, Math.min(10, cellW * 0.39), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = baseColors[tpl[i]];
      ctx.fillText(tpl[i], cx, yTpl + 0.5);

      // mRNA base
      ctx.fillStyle = baseColors[mrna[i]];
      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.fillText(mrna[i], cx, yMrna);
    }

    // Draw translated amino acid beads
    const tr = cls.mutRes;
    const codonW = cellW * 3;
    tr.codons.forEach((c, idx) => {
      const x0 = padX + c.ntStart * cellW;
      const midX = x0 + codonW / 2;

      // Codon bracket under mRNA
      ctx.strokeStyle = idx % 2 === 0 ? "rgba(0, 229, 255, 0.55)" : "rgba(168, 85, 247, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x0 + 2, yMrna - 14, codonW - 4, 28);

      // Polypeptide bead
      const radius = Math.min(26, codonW * 0.36);
      ctx.save();
      if (!c.translated) ctx.globalAlpha = 0.25;
      if (idx > 0 && c.translated && c.aa !== "STOP") {
        ctx.strokeStyle = "#F5C542";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(midX - codonW + radius, yPep);
        ctx.lineTo(midX - radius, yPep);
        ctx.stroke();
      }
      ctx.fillStyle = c.aa === "STOP" ? "#FF2A85" : "#071a1d";
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(midX, yPep, radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4FFF9";
      ctx.font = "700 12px 'Space Grotesk', sans-serif";
      ctx.fillText(c.aa, midX, yPep - 3);
      ctx.fillStyle = c.color;
      ctx.font = "700 9px 'JetBrains Mono', monospace";
      ctx.fillText(c.group.toUpperCase(), midX, yPep + 11);
      ctx.restore();
    });

    // Bottom Mutation Verdict Banner
    ctx.textAlign = "left";
    ctx.fillStyle = cls.type === "nonsense" ? "rgba(255,42,133,0.18)" : cls.type === "silent" ? "rgba(16,245,168,0.16)" : "rgba(168,85,247,0.18)";
    ctx.fillRect(padX, h - 78, w - padX * 2, 54);
    ctx.strokeStyle = cls.type === "nonsense" ? "#FF2A85" : cls.type === "silent" ? "#10F5A8" : "#F5C542";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padX, h - 78, w - padX * 2, 54);
    ctx.fillStyle = "#F5C542";
    ctx.font = "700 13px 'Cinzel', serif";
    ctx.fillText(cls.label.toUpperCase(), padX + 14, h - 58);
    ctx.fillStyle = "#F4FFF9";
    ctx.font = "500 12px 'Space Grotesk', sans-serif";
    ctx.fillText(cls.detail, padX + 14, h - 38);

    setTelemetry([
      { label: "Mutation Class", val: cls.type.toUpperCase() },
      { label: "Polypeptide Len", val: `${tr.lengthAA} aa` },
      { label: "Silent Found", val: state.dna.seenSilent ? "YES ✓" : "PENDING" },
      { label: "Nonsense Found", val: state.dna.seenNonsense ? "YES ✓" : "PENDING" },
    ]);

    return {
      questOk,
      questProgress: `Silent: ${state.dna.seenSilent ? "✓" : "0/1"} · Nonsense STOP: ${state.dna.seenNonsense ? "✓" : "0/1"}`,
      formula: `Coding 5'→3': ${coding}\nmRNA   5'→3': ${mrna}\nPeptide:      ${tr.peptide.join("-") || "(no start)"}`,
    };
  }

  function renderHWE(w, h) {
    const s = state.hwe;
    const sim = B.simulateSelection(s.p0, s.wAA, s.wAa, s.waa, s.gens);
    const padL = 56, padR = 26, padT = 36, padB = 54;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const mapX = (g) => padL + (g / s.gens) * pw;
    const mapY = (v) => padT + (1 - v) * ph;

    // Axes
    ctx.strokeStyle = "rgba(245, 197, 66, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph);
    ctx.stroke();

    // Theoretical p* line if balancing
    if (sim.regime === "balancing" && Number.isFinite(sim.pStar)) {
      const py = mapY(sim.pStar);
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = "#F5C542";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(padL + pw, py); ctx.stroke();
      ctx.fillStyle = "#F5C542";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.fillText(`Equilibrium p* = ${sim.pStar.toFixed(3)}`, padL + 10, py - 8);
      ctx.restore();
    }

    function drawLine(getter, color, width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      sim.history.forEach((pt, idx) => {
        const x = mapX(pt.gen);
        const y = mapY(getter(pt));
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    drawLine((pt) => pt.fAA, "rgba(0, 229, 255, 0.55)", 2);
    drawLine((pt) => pt.fAa, "rgba(168, 85, 247, 0.72)", 2.2);
    drawLine((pt) => pt.faa, "rgba(255, 42, 133, 0.55)", 2);
    drawLine((pt) => pt.p, "#10F5A8", 3.4);

    // Legend
    const leg = [
      { lbl: "Allele p (A)", c: "#10F5A8" },
      { lbl: "f(AA) = p²", c: "#00E5FF" },
      { lbl: "f(Aa) = 2pq", c: "#A855F7" },
      { lbl: "f(aa) = q²", c: "#FF2A85" },
    ];
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    leg.forEach((it, idx) => {
      const lx = padL + idx * 145;
      ctx.fillStyle = it.c;
      ctx.fillRect(lx, 12, 14, 4);
      ctx.fillStyle = "#F4FFF9";
      ctx.fillText(it.lbl, lx + 20, 18);
    });

    ctx.fillStyle = "#B8F7E0";
    ctx.fillText("1.0", 22, padT + 4);
    ctx.fillText("0.5", 22, padT + ph / 2 + 4);
    ctx.fillText("0.0", 22, padT + ph + 4);
    ctx.fillText(`Generation 0 → ${s.gens} (Ideal infinite-population selection recursion)`, padL, h - 16);

    const questOk =
      sim.regime === "balancing" &&
      s.gens >= 25 &&
      Number.isFinite(sim.pStar) &&
      Math.abs(s.p0 - sim.pStar) >= 0.15 &&
      Math.abs(sim.final.p - sim.pStar) <= 0.03 &&
      sim.final.p > 0.15 &&
      sim.final.p < 0.85;

    setTelemetry([
      { label: "Regime", val: sim.regime.replace("_", " ").toUpperCase() },
      { label: "Final p / q", val: `${sim.final.p.toFixed(3)} / ${sim.final.q.toFixed(3)}` },
      { label: "Heterozygote 2pq", val: `${(sim.final.fAa * 100).toFixed(1)}%` },
      { label: "Mean Fitness w̄", val: sim.final.wBar.toFixed(3) },
    ]);

    return {
      questOk,
      questProgress: sim.regime === "balancing"
        ? `p = ${sim.final.p.toFixed(3)} vs p* = ${sim.pStar.toFixed(3)} (|p₀−p*|=${Math.abs(s.p0 - sim.pStar).toFixed(2)}, gen=${s.gens})`
        : "Set w(Aa) strictly higher than BOTH w(AA) and w(aa) for Balancing Selection!",
      formula: `p' = (p²·wAA + pq·wAa) / w̄\nStart p₀=${s.p0.toFixed(2)} → End p=${sim.final.p.toFixed(3)}, q=${sim.final.q.toFixed(3)}\nGenotypes: AA=${sim.final.fAA.toFixed(3)}, Aa=${sim.final.fAa.toFixed(3)}, aa=${sim.final.faa.toFixed(3)}`,
    };
  }

  function renderNeuron(w, h) {
    const s = state.neuron;
    const sim = B.simulateActionPotential({
      stimAmp: s.stimAmp,
      pulse2Amp: s.pulse2Amp,
      pulse2DelayMs: s.pulse2DelayMs,
      naBlock: s.naBlock,
      durationMs: 28,
    });

    if (sim.spikeCount === 0 && s.stimAmp > 0) state.neuron.seenSub = true;
    if (sim.spikeCount === 1 && sim.peakV >= 25) state.neuron.seenSingle = true;
    if (sim.spikeCount >= 2) state.neuron.seenDouble = true;

    const padL = 56, padR = 24, padT = 34, padB = 48;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const vMin = -90, vMax = 55;
    const mapX = (t) => padL + (t / 28) * pw;
    const mapY = (v) => padT + ((vMax - v) / (vMax - vMin)) * ph;

    // Reference lines: 0 mV, -55 mV threshold, -65 mV rest
    [
      { v: 0, lbl: "0 mV", c: "rgba(255,255,255,0.22)" },
      { v: -55, lbl: "Threshold −55 mV", c: "rgba(245,197,66,0.65)" },
      { v: -65, lbl: "Rest −65 mV", c: "rgba(0,229,255,0.45)" },
    ].forEach((ref) => {
      const y = mapY(ref.v);
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = ref.c;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
      ctx.fillStyle = ref.c;
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.fillText(ref.lbl, padL + 6, y - 5);
      ctx.restore();
    });

    // Stimulus pulse bars along bottom
    ctx.fillStyle = "rgba(245, 197, 66, 0.28)";
    ctx.fillRect(mapX(3.0), padT + ph - 14, mapX(4.2) - mapX(3.0), 14);
    if (s.pulse2Amp > 0) {
      ctx.fillStyle = "rgba(168, 85, 247, 0.38)";
      const t2 = 3.0 + s.pulse2DelayMs;
      ctx.fillRect(mapX(t2), padT + ph - 14, mapX(t2 + 1.2) - mapX(t2), 14);
    }

    // Conductance curves gNa (cyan) and gK (magenta) scaled into lower band
    ctx.strokeStyle = "rgba(0, 229, 255, 0.55)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    sim.trace.forEach((pt, idx) => {
      const x = mapX(pt.t);
      const y = padT + ph - (pt.gNa / 45) * (ph * 0.42);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 42, 133, 0.65)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    sim.trace.forEach((pt, idx) => {
      const x = mapX(pt.t);
      const y = padT + ph - (pt.gK / 45) * (ph * 0.42);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Membrane potential V(t)
    ctx.strokeStyle = "#10F5A8";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "#10F5A8";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    sim.trace.forEach((pt, idx) => {
      const x = mapX(pt.t);
      const y = mapY(pt.V);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Legend
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#10F5A8"; ctx.fillText("━━ Membrane V(t) mV", padL, 18);
    ctx.fillStyle = "#00E5FF"; ctx.fillText("━━ Na⁺ gNa (Influx)", padL + 170, 18);
    ctx.fillStyle = "#FF2A85"; ctx.fillText("━━ K⁺ gK (Efflux)", padL + 335, 18);
    ctx.fillStyle = "#B8F7E0"; ctx.fillText("Time 0 → 28 ms", padL, h - 14);

    const questOk = state.neuron.seenSub && state.neuron.seenSingle && state.neuron.seenDouble;
    setTelemetry([
      { label: "Spikes Fired", val: `${sim.spikeCount}` },
      { label: "Peak Voltage", val: `${sim.peakV.toFixed(1)} mV` },
      { label: "Undershoot Min", val: `${sim.minV.toFixed(1)} mV` },
      { label: "Na⁺ Channels", val: `${Math.round((1 - s.naBlock) * 100)}% Open` },
    ]);

    return {
      questOk,
      questProgress: `Subthreshold: ${state.neuron.seenSub ? "✓" : "0/1"} · Single Spike: ${state.neuron.seenSingle ? "✓" : "0/1"} · Double Spike: ${state.neuron.seenDouble ? "✓" : "0/1"}`,
      formula: `Cm·dV/dt = I_ext − gNa·m³h(V−ENa) − gK·n⁴(V−EK) − gL(V−EL)\nSpikes: ${sim.spikeCount}  |  Peak: ${sim.peakV.toFixed(1)} mV  |  Undershoot: ${sim.minV.toFixed(1)} mV`,
    };
  }

  function renderEnzyme(w, h) {
    const s = state.enzyme;
    const res = B.michaelisMentenVelocity(s.substrate, s.vmax, s.km, s.mode, s.inhibRatio * 10, 10);

    if (s.mode === "competitive" && s.inhibRatio >= 2.0 && res.fractionOfVmax >= 0.80) {
      state.enzyme.provedCompHigh = true;
    }
    if (s.mode === "noncompetitive" && s.inhibRatio >= 2.0 && s.substrate >= 180 && res.fractionOfVmax < 0.40) {
      state.enzyme.provedNonCompCap = true;
    }

    const padL = 58, padR = 26, padT = 36, padB = 50;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const maxS = 250;
    const mapX = (x) => padL + (x / maxS) * pw;
    const mapY = (v) => padT + (1 - v / (s.vmax * 1.1)) * ph;

    // Axes
    ctx.strokeStyle = "rgba(245,197,66,0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    // Vmax & VmaxApp dashed lines
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = "rgba(0, 229, 255, 0.55)";
    ctx.beginPath(); ctx.moveTo(padL, mapY(s.vmax)); ctx.lineTo(padL + pw, mapY(s.vmax)); ctx.stroke();
    ctx.fillStyle = "#00E5FF";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(`Vmax = ${s.vmax}`, padL + 8, mapY(s.vmax) - 6);

    if (s.mode === "noncompetitive") {
      ctx.strokeStyle = "#FF2A85";
      ctx.beginPath(); ctx.moveTo(padL, mapY(res.vmaxApp)); ctx.lineTo(padL + pw, mapY(res.vmaxApp)); ctx.stroke();
      ctx.fillStyle = "#FF2A85";
      ctx.fillText(`Vmax_app = ${res.vmaxApp.toFixed(1)} (Capped!)`, padL + 8, mapY(res.vmaxApp) - 6);
    }
    ctx.restore();

    // Uninhibited reference curve
    ctx.strokeStyle = "rgba(0, 229, 255, 0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= maxS; x += 2) {
      const v = (s.vmax * x) / (s.km + x);
      const px = mapX(x), py = mapY(v);
      if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Active inhibited curve
    ctx.strokeStyle = s.mode === "noncompetitive" ? "#FF2A85" : "#10F5A8";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let x = 0; x <= maxS; x += 2) {
      const v = (res.vmaxApp * x) / (res.kmApp + x);
      const px = mapX(x), py = mapY(v);
      if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Current [S] marker
    const curX = mapX(s.substrate);
    const curY = mapY(res.v);
    ctx.fillStyle = "#F5C542";
    ctx.beginPath(); ctx.arc(curX, curY, 7, 0, Math.PI * 2); ctx.fill();
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(`v = ${res.v.toFixed(1)} (${Math.round(res.fractionOfVmax * 100)}% Vmax)`, Math.min(w - 190, curX + 12), curY - 10);

    ctx.fillStyle = "#B8F7E0";
    ctx.fillText("Substrate Concentration [S] (0 → 250 mM)", padL, h - 14);

    const questOk = state.enzyme.provedCompHigh && state.enzyme.provedNonCompCap;
    setTelemetry([
      { label: "Velocity v", val: `${res.v.toFixed(1)} (${Math.round(res.fractionOfVmax * 100)}%)` },
      { label: "Vmax (Apparent)", val: `${res.vmaxApp.toFixed(1)}` },
      { label: "Km (Apparent)", val: `${res.kmApp.toFixed(1)} mM` },
      { label: "Factor α=1+[I]/Ki", val: `${res.alpha.toFixed(2)}×` },
    ]);

    return {
      questOk,
      questProgress: `Competitive ≥80% Vmax: ${state.enzyme.provedCompHigh ? "✓" : "PENDING"} · Non-Comp <40% at [S]≥180: ${state.enzyme.provedNonCompCap ? "✓" : "PENDING"}`,
      formula: `v([S]) = (Vmax_app · [S]) / (Km_app + [S])\nMode: ${s.mode.toUpperCase()}  |  Vmax_app=${res.vmaxApp.toFixed(1)}, Km_app=${res.kmApp.toFixed(1)} mM\nLineweaver-Burk: y-int = ${res.yInterceptLB.toFixed(4)}, x-int = ${res.xInterceptLB.toFixed(4)}`,
    };
  }

  function renderCRISPR(w, h) {
    const locus = B.CRISPR_TARGETS[state.crispr.locusId];
    const scan = B.scanCrisprTargets(locus.dna, state.crispr.guide);
    const best = scan.bestSite;

    // Top Locus Strip showing all 5'-NGG-3' PAM locations
    const padX = 24;
    const cellW = (w - padX * 2) / scan.dna.length;
    const yLocus = 84;

    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#F5C542";
    ctx.fillText(`${locus.name} — 5'→3' DNA SCAN FOR SpCas9 5'-NGG-3' PAMs`, padX, 34);

    for (let i = 0; i < scan.dna.length; i++) {
      const x = padX + i * cellW;
      const isTargetProtospacer = best && i >= best.protospacerStart && i < best.pamIndex;
      const isBestPam = best && i >= best.pamIndex && i < best.pamIndex + 3;

      ctx.fillStyle = isBestPam ? "#F5C542" : isTargetProtospacer ? "rgba(16,245,168,0.22)" : "rgba(168,85,247,0.12)";
      ctx.fillRect(x, yLocus - 16, Math.max(2, cellW - 1), 32);

      ctx.fillStyle = isBestPam ? "#04090A" : "#F4FFF9";
      ctx.font = "700 9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(scan.dna[i], x + cellW / 2, yLocus + 3);
    }

    // Highlight every detected NGG PAM marker below locus
    scan.sites.forEach((st) => {
      const px = padX + (st.pamIndex + 1.5) * cellW;
      ctx.fillStyle = st.mismatches === 0 ? "#10F5A8" : st.mismatches <= 2 ? "#FF2A85" : "#00E5FF";
      ctx.beginPath(); ctx.arc(px, yLocus + 28, 5, 0, Math.PI * 2); ctx.fill();
    });

    // Zoomed Alignment Stage for Best PAM Site
    ctx.textAlign = "left";
    const yZoom = 208;
    if (best) {
      ctx.fillStyle = "#00E5FF";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.fillText(`ZOOMED R-LOOP ALIGNMENT @ PAM "${best.pam}" (bp ${best.pamIndex + 1}) — BLUNT DSB CUT 3 bp UPSTREAM (bp ${best.cutIndex + 1})`, padX, yZoom - 42);

      const zoomSlots = 23; // 20 spacer + 3 PAM
      const zW = (w - padX * 2) / zoomSlots;

      // Highlight 8-bp Seed Region (slots 12..19)
      ctx.fillStyle = "rgba(168, 85, 247, 0.16)";
      ctx.fillRect(padX + 12 * zW, yZoom - 16, 8 * zW, 92);
      ctx.fillStyle = "#A855F7";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.fillText("8-bp PAM-PROXIMAL SEED", padX + 12 * zW + 4, yZoom + 90);

      for (let j = 0; j < 23; j++) {
        const cx = padX + (j + 0.5) * zW;
        const isPam = j >= 20;
        const dnaBase = isPam ? best.pam[j - 20] : best.protospacer[j];
        const gBase = isPam ? "·" : (scan.guide[j] || "-");
        const match = !isPam && gBase === dnaBase;

        // DNA base
        ctx.fillStyle = isPam ? "#F5C542" : "#0b2427";
        ctx.strokeStyle = isPam ? "#F5C542" : match ? "#10F5A8" : "#FF2A85";
        ctx.lineWidth = 1.6;
        ctx.fillRect(padX + j * zW + 2, yZoom, zW - 4, 26);
        ctx.strokeRect(padX + j * zW + 2, yZoom, zW - 4, 26);
        ctx.fillStyle = isPam ? "#04090A" : "#F4FFF9";
        ctx.textAlign = "center";
        ctx.font = "700 12px 'JetBrains Mono', monospace";
        ctx.fillText(dnaBase, cx, yZoom + 17);

        // sgRNA base below
        if (!isPam) {
          ctx.fillStyle = match ? "#10F5A8" : "#FF2A85";
          ctx.fillText(match ? "|" : "✕", cx, yZoom + 40);
          ctx.fillStyle = match ? "#10F5A8" : "#FF2A85";
          ctx.fillText(gBase, cx, yZoom + 58);
        } else if (j === 21) {
          ctx.fillStyle = "#F5C542";
          ctx.fillText("PAM", cx, yZoom + 52);
        }
      }

      // Cas9 Blunt Cut Scissor Line exactly between slot 16 and 17 (3 bp upstream of PAM!)
      const cutX = padX + 17 * zW;
      ctx.strokeStyle = "#FF2A85";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(cutX, yZoom - 14); ctx.lineTo(cutX, yZoom + 72); ctx.stroke();
      ctx.fillStyle = "#FF2A85";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText("✂ DSB (−3 bp)", cutX, yZoom - 18);
    }

    // Off-target summary strip at bottom
    ctx.textAlign = "left";
    ctx.fillStyle = "#B8F7E0";
    ctx.font = "600 12px 'Space Grotesk', sans-serif";
    ctx.fillText(
      `Detected ${scan.sites.length} canonical 5'-NGG-3' PAM sites on locus · High-risk off-target sites (1–3 mismatches): ${scan.highRiskOffTargets.length}`,
      padX,
      h - 24
    );

    const questOk = scan.onTargetLocked;
    setTelemetry([
      { label: "Best PAM Site", val: best ? `${best.pam} @ bp ${best.pamIndex + 1}` : "NONE" },
      { label: "Mismatches", val: best ? `${best.mismatches} (Seed: ${best.seedMismatches})` : "—" },
      { label: "Cleavage Score", val: best ? `${(best.cleavageScore * 100).toFixed(0)}%` : "0%" },
      { label: "DSB Cut Position", val: best ? `bp ${best.cutIndex + 1} (PAM−3)` : "—" },
    ]);

    return {
      questOk,
      questProgress: questOk
        ? `LOCKED 20/20 on ${best.pam} PAM (blunt DSB @ bp ${best.cutIndex + 1})!`
        : `Reduce mismatches from ${best ? best.mismatches : 20} → 0 (or click 'Lock Exact 20/20 Guide' to inspect)!`,
      formula: `SpCas9 Rule: 20-nt sgRNA + 5'-NGG-3' PAM → blunt DSB at PAM − 3 bp\nTarget: ${locus.targetProtospacer}\nGuide:  ${scan.guide.padEnd(20, "-")}`,
    };
  }

  function renderEcosystem(w, h) {
    const s = state.ecosystem;
    const sim = B.simulateLotkaVolterra({ ...s, tMax: 45 });

    // Split canvas: Left = Time-Series Waves (62%), Right = Phase-Space Closed Orbit (38%)
    const splitX = Math.round(w * 0.62);
    const padL = 48, padT = 36, padB = 46;
    const tw = splitX - padL - 20;
    const th = h - padT - padB;
    const maxPop = Math.max(40, sim.maxX * 1.12, sim.maxY * 1.12);

    const mapT = (t) => padL + (t / 45) * tw;
    const mapP = (p) => padT + (1 - p / maxPop) * th;

    // Left axes
    ctx.strokeStyle = "rgba(245,197,66,0.6)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + th); ctx.lineTo(padL + tw, padT + th); ctx.stroke();

    // Prey curve (emerald)
    ctx.strokeStyle = "#10F5A8";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    sim.series.forEach((pt, idx) => {
      const x = mapT(pt.t), y = mapP(pt.x);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Predator curve (magenta)
    ctx.strokeStyle = "#FF2A85";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    sim.series.forEach((pt, idx) => {
      const x = mapT(pt.t), y = mapP(pt.y);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#10F5A8"; ctx.fillText("━━ Prey x(t)", padL, 18);
    ctx.fillStyle = "#FF2A85"; ctx.fillText("━━ Predator y(t)", padL + 110, 18);
    ctx.fillStyle = "#B8F7E0"; ctx.fillText("Time t = 0 → 45 (Phase-Lagged Cycles)", padL, h - 14);

    // Right Phase-Space Orbit (Prey x vs Predator y)
    const ox0 = splitX + 26;
    const ow = w - ox0 - 20;
    const oh = th;
    const maxX = Math.max(sim.maxX * 1.15, sim.eqX * 1.5);
    const maxY = Math.max(sim.maxY * 1.15, sim.eqY * 1.5);
    const mapOX = (x) => ox0 + (x / maxX) * ow;
    const mapOY = (y) => padT + (1 - y / maxY) * oh;

    ctx.strokeStyle = "rgba(0,229,255,0.45)";
    ctx.strokeRect(ox0, padT, ow, oh);
    ctx.fillStyle = "#F5C542";
    ctx.fillText("PHASE ORBIT (x vs y)", ox0, 18);

    ctx.strokeStyle = "#00E5FF";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    sim.series.forEach((pt, idx) => {
      const x = mapOX(pt.x), y = mapOY(pt.y);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Equilibrium center (x*, y*)
    ctx.fillStyle = "#F5C542";
    ctx.beginPath(); ctx.arc(mapOX(sim.eqX), mapOY(sim.eqY), 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(`(x*,y*)`, mapOX(sim.eqX) + 8, mapOY(sim.eqY) + 4);

    const questOk = sim.vibrantCycle;
    setTelemetry([
      { label: "Equilibrium (x*,y*)", val: `(${sim.eqX.toFixed(1)}, ${sim.eqY.toFixed(1)})` },
      { label: "Prey / Pred Peaks", val: `${sim.preyPeaks.length} / ${sim.predPeaks.length}` },
      { label: "Min Prey / Pred", val: `${sim.minX.toFixed(1)} / ${sim.minY.toFixed(1)}` },
      { label: "RK4 Invariant Drift", val: `${sim.invariantDrift.toExponential(1)}` },
    ]);

    return {
      questOk,
      questProgress: questOk
        ? `Vibrant Coexistence (${sim.preyPeaks.length} prey / ${sim.predPeaks.length} predator cycles, invariant drift ${sim.invariantDrift.toExponential(1)})!`
        : "Tune α, β, γ, x₀ so both populations oscillate cleanly (≥2 peaks each) without collapsing!",
      formula: `dx/dt = αx − βxy,   dy/dt = δxy − γy\nFixed Point: x* = γ/δ = ${sim.eqX.toFixed(1)},  y* = α/β = ${sim.eqY.toFixed(1)}\nNote: Ideal model omits carrying capacity K (closed neutral orbits).`,
    };
  }

  function render() {
    const { w, h } = resizeCanvas();
    drawBackdrop(w, h);
    const lab = state.activeLab;
    const meta = LAB_META[lab];

    elCode.textContent = meta.code;
    elTitle.textContent = meta.title;
    elHint.textContent = meta.hint;
    elQuestTitle.textContent = meta.questTitle;
    elQuestDesc.textContent = meta.questDesc;

    let out;
    if (lab === "dna") out = renderDNA(w, h);
    else if (lab === "hwe") out = renderHWE(w, h);
    else if (lab === "neuron") out = renderNeuron(w, h);
    else if (lab === "enzyme") out = renderEnzyme(w, h);
    else if (lab === "crispr") out = renderCRISPR(w, h);
    else out = renderEcosystem(w, h);

    if (out.questOk) recordBioCleared(lab);
    const isDone = Boolean(state.cleared[lab]);
    elQuestBox.classList.toggle("is-cleared", isDone);
    elQuestStatus.textContent = isDone ? `✓ CLEARED · ${out.questProgress}` : out.questProgress;

    if (state.explainTab === "plain") elExplainBody.textContent = meta.plain;
    else if (state.explainTab === "math") elExplainBody.textContent = "Live biological equations updating instantaneously with your parameters:";
    else elExplainBody.textContent = meta.world;
    elFormula.textContent = out.formula;
  }

  // Specimen Slide Tray Tabs
  document.querySelectorAll(".bio-slide-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-lab");
      if (!LAB_META[id]) return;
      state.activeLab = id;
      document.querySelectorAll(".bio-slide-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      buildControls(id);
      render();
    });
  });

  // Explanation Tabs
  document.querySelectorAll("[data-explain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.explainTab = btn.getAttribute("data-explain");
      document.querySelectorAll("[data-explain]").forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  // Everyday Biotech Switchboard
  const swList = document.getElementById("bio-sw-list");
  const swDetail = document.getElementById("bio-sw-detail");
  if (swList && swDetail) {
    let activeSw = SWITCHBOARD_APPS[0].id;
    function renderSwitchboard() {
      swList.innerHTML = "";
      SWITCHBOARD_APPS.forEach((app) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "bio-sw-btn" + (app.id === activeSw ? " is-active" : "");
        b.innerHTML = `<span>${app.title}</span><span>→</span>`;
        b.addEventListener("click", () => {
          activeSw = app.id;
          renderSwitchboard();
        });
        swList.appendChild(b);
      });
      const cur = SWITCHBOARD_APPS.find((a) => a.id === activeSw) || SWITCHBOARD_APPS[0];
      swDetail.innerHTML = `
        <div class="bio-sw-tag">${cur.tag}</div>
        <h3>${cur.title}</h3>
        <p>${cur.summary}</p>
        <div class="bio-sw-mech">${cur.mech}</div>
      `;
    }
    renderSwitchboard();
  }

  // Direct canvas click-to-select nucleotide in BIO 01
  canvas.addEventListener("click", (ev) => {
    if (state.activeLab !== "dna") return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const padX = 28;
    const cellW = (rect.width - padX * 2) / state.dna.coding.length;
    const idx = Math.floor((x - padX) / cellW);
    if (idx >= 0 && idx < state.dna.coding.length) {
      state.dna.selectedNt = idx;
      buildControls("dna");
      render();
    }
  });

  window.addEventListener("resize", render);
  refreshProgressUI();
  buildControls(state.activeLab);
  render();
})();
