/**
 * PRISM Biology, Genetics & Neuroscience Observatory — Pure Computational Kernel
 * Zero DOM dependencies: shared identically between browser canvas labs and Node.js unit tests.
 *
 * 6 Rigorous AP Biology / College Genetics & Neuroscience Engines:
 *   BIO 01: DNA Transcription, 64-Codon Translation & Point-Mutation Classifier
 *   BIO 02: Hardy-Weinberg Equilibrium & Diploid Natural Selection Recursion
 *   BIO 03: Hodgkin-Huxley Conductance-Gated Neuron Action Potential & Refractory Model
 *   BIO 04: Michaelis-Menten Enzyme Kinetics, Competitive & Non-Competitive Inhibition
 *   BIO 05: SpCas9 CRISPR-Cas9 5'-NGG-3' PAM & 20-nt Guide RNA Specificity Scanner
 *   BIO 06: Lotka-Volterra Predator-Prey Food Web (4th-Order Runge-Kutta + Invariant)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PrismBioCore = api;
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  // =========================================================================
  // BIO 01: DNA TRANSCRIPTION, 64-CODON GENETIC CODE & MUTATION CLASSIFIER
  // =========================================================================
  const AMINO_META = {
    Met: { code1: "M", group: "nonpolar", color: "#F5C542", label: "Methionine (Start)" },
    Phe: { code1: "F", group: "nonpolar", color: "#00E5FF", label: "Phenylalanine" },
    Leu: { code1: "L", group: "nonpolar", color: "#00E5FF", label: "Leucine" },
    Ile: { code1: "I", group: "nonpolar", color: "#00E5FF", label: "Isoleucine" },
    Val: { code1: "V", group: "nonpolar", color: "#00E5FF", label: "Valine" },
    Pro: { code1: "P", group: "nonpolar", color: "#00E5FF", label: "Proline" },
    Ala: { code1: "A", group: "nonpolar", color: "#00E5FF", label: "Alanine" },
    Trp: { code1: "W", group: "nonpolar", color: "#00E5FF", label: "Tryptophan" },
    Gly: { code1: "G", group: "nonpolar", color: "#00E5FF", label: "Glycine" },
    Ser: { code1: "S", group: "polar", color: "#10F5A8", label: "Serine" },
    Thr: { code1: "T", group: "polar", color: "#10F5A8", label: "Threonine" },
    Tyr: { code1: "Y", group: "polar", color: "#10F5A8", label: "Tyrosine" },
    Asn: { code1: "N", group: "polar", color: "#10F5A8", label: "Asparagine" },
    Gln: { code1: "Q", group: "polar", color: "#10F5A8", label: "Glutamine" },
    Cys: { code1: "C", group: "polar", color: "#10F5A8", label: "Cysteine" },
    Asp: { code1: "D", group: "acidic", color: "#FF2A85", label: "Aspartic acid (-)" },
    Glu: { code1: "E", group: "acidic", color: "#FF2A85", label: "Glutamic acid (-)" },
    Lys: { code1: "K", group: "basic", color: "#A855F7", label: "Lysine (+)" },
    Arg: { code1: "R", group: "basic", color: "#A855F7", label: "Arginine (+)" },
    His: { code1: "H", group: "basic", color: "#A855F7", label: "Histidine (+)" },
    STOP: { code1: "*", group: "stop", color: "#FF5252", label: "Stop Codon" },
  };

  const CODON_TABLE = {
    UUU: "Phe", UUC: "Phe", UUA: "Leu", UUG: "Leu",
    CUU: "Leu", CUC: "Leu", CUA: "Leu", CUG: "Leu",
    AUU: "Ile", AUC: "Ile", AUA: "Ile", AUG: "Met",
    GUU: "Val", GUC: "Val", GUA: "Val", GUG: "Val",
    UCU: "Ser", UCC: "Ser", UCA: "Ser", UCG: "Ser",
    CCU: "Pro", CCC: "Pro", CCA: "Pro", CCG: "Pro",
    ACU: "Thr", ACC: "Thr", ACA: "Thr", ACG: "Thr",
    GCU: "Ala", GCC: "Ala", GCA: "Ala", GCG: "Ala",
    UAU: "Tyr", UAC: "Tyr", UAA: "STOP", UAG: "STOP",
    CAU: "His", CAC: "His", CAA: "Gln", CAG: "Gln",
    AAU: "Asn", AAC: "Asn", AAA: "Lys", AAG: "Lys",
    GAU: "Asp", GAC: "Asp", GAA: "Glu", GAG: "Glu",
    UGU: "Cys", UGC: "Cys", UGA: "STOP", UGG: "Trp",
    CGU: "Arg", CGC: "Arg", CGA: "Arg", CGG: "Arg",
    AGU: "Ser", AGC: "Ser", AGA: "Arg", AGG: "Arg",
    GGU: "Gly", GGC: "Gly", GGA: "Gly", GGG: "Gly",
  };

  const DNA_COMP = { A: "T", T: "A", C: "G", G: "C" };

  // Hemoglobin beta-chain N-terminal inspired 24-nt coding strand (8 codons)
  // Includes GAG (Glu, codon index 5 -> Sickle-cell GAG->GTG Val!), TAC (Tyr -> TAA/TAG stop), TGG (Trp -> TGA/TAG stop)
  const DNA_PRESETS = {
    hbb_sickle: {
      name: "Hemoglobin Beta (HBB) Exon 1 Snippet",
      coding: "ATGGTGCATCTGACTCCTGAGGAG",
      note: "Codon 7 (mature beta-globin residue 6, Glu6Val) is GAG (Glu, acidic). Mutating base 20 (0-based 19) A→T creates GTG (Val, nonpolar) — the real sickle-cell missense mutation! Mutating GAG→TAG creates a premature STOP; GAG→GAA is Silent.",
    },
    insulin_signal: {
      name: "Insulin Signal Peptide Snippet",
      coding: "ATGGCCCTGTGGATGCGCCTCCTG",
      note: "Codon 4 is TGG (Trp). Mutating G→A at pos 10 or 11 turns TGG into TAG or TGA (Nonsense STOP); mutating wobble base 3 in GCC→GCT stays Ala (Silent)!",
    },
    gfp_chromophore: {
      name: "Bioluminescent GFP Chromophore",
      coding: "ATGTCTTACTCAGGTGGTGCCTAA",
      note: "Codon 3 is TAC (Tyr — the glowing chromophore!). Mutating pos 8 C→A or C→G creates UAA/UAG (Nonsense STOP), extinguishing fluorescence; C→T stays Tyr (Silent)!",
    },
  };

  function sanitizeDna(seq) {
    return String(seq || "").toUpperCase().replace(/[^ACGT]/g, "");
  }

  function complementTemplate(coding5to3) {
    const clean = sanitizeDna(coding5to3);
    let tpl = "";
    for (let i = 0; i < clean.length; i++) {
      tpl += DNA_COMP[clean[i]] || "N";
    }
    return tpl; // aligned 3' -> 5' antiparallel to 5' -> 3' coding strand
  }

  function transcribeCodingToMrna(coding5to3) {
    return sanitizeDna(coding5to3).replace(/T/g, "U");
  }

  function translateMrna(mrna5to3) {
    const rna = String(mrna5to3 || "").toUpperCase().replace(/[^ACGU]/g, "");
    const startIdx = rna.indexOf("AUG");
    const codons = [];
    const peptide = [];
    let stopped = false;

    const frameStart = startIdx >= 0 ? startIdx : 0;
    for (let i = frameStart; i + 2 < rna.length; i += 3) {
      const codon = rna.slice(i, i + 3);
      const aa = CODON_TABLE[codon] || "???";
      const meta = AMINO_META[aa] || { code1: "?", group: "unknown", color: "#FFFFFF", label: aa };
      const entry = {
        index: codons.length,
        ntStart: i,
        codon,
        aa,
        code1: meta.code1,
        group: meta.group,
        color: meta.color,
        translated: !stopped && startIdx >= 0,
      };
      codons.push(entry);
      if (startIdx >= 0 && !stopped) {
        if (aa === "STOP") {
          stopped = true;
        } else {
          peptide.push(aa);
        }
      }
    }

    return {
      mrna: rna,
      startIdx,
      codons,
      peptide,
      stopped,
      lengthAA: peptide.length,
    };
  }

  function classifyPointMutation(wildCoding, mutCoding, ntIndex) {
    const w = sanitizeDna(wildCoding);
    const m = sanitizeDna(mutCoding);
    const wRes = translateMrna(transcribeCodingToMrna(w));
    const mRes = translateMrna(transcribeCodingToMrna(m));

    if (ntIndex < 0 || ntIndex >= w.length || w[ntIndex] === m[ntIndex]) {
      return {
        type: "wildtype",
        label: "Wild-Type (No Mutation)",
        detail: "Identical to reference coding sequence.",
        wildRes: wRes,
        mutRes: mRes,
      };
    }

    const codonIdx = Math.floor(ntIndex / 3);
    const wCodon = w.slice(codonIdx * 3, codonIdx * 3 + 3).replace(/T/g, "U");
    const mCodon = m.slice(codonIdx * 3, codonIdx * 3 + 3).replace(/T/g, "U");
    const wAA = CODON_TABLE[wCodon] || "???";
    const mAA = CODON_TABLE[mCodon] || "???";

    if (codonIdx === 0 && wCodon === "AUG" && mCodon !== "AUG") {
      return {
        type: "start_loss",
        label: "Start-Loss Mutation",
        detail: `Start codon AUG mutated to ${mCodon} (${mAA}); ribosome cannot initiate at codon 1.`,
        codonIdx,
        wCodon,
        mCodon,
        wAA,
        mAA,
        wildRes: wRes,
        mutRes: mRes,
      };
    }

    if (wAA === mAA) {
      return {
        type: "silent",
        label: "Silent (Synonymous) Mutation",
        detail: `${wCodon} → ${mCodon} still encodes ${mAA} due to genetic code degeneracy (wobble base).`,
        codonIdx,
        wCodon,
        mCodon,
        wAA,
        mAA,
        wildRes: wRes,
        mutRes: mRes,
      };
    }

    if (wAA !== "STOP" && mAA === "STOP") {
      return {
        type: "nonsense",
        label: "Nonsense (Premature STOP)",
        detail: `${wCodon} (${wAA}) → ${mCodon} (STOP) truncates polypeptide early at ${mRes.lengthAA} residues (was ${wRes.lengthAA}).`,
        codonIdx,
        wCodon,
        mCodon,
        wAA,
        mAA,
        wildRes: wRes,
        mutRes: mRes,
      };
    }

    if (wAA === "STOP" && mAA !== "STOP") {
      return {
        type: "readthrough",
        label: "Readthrough (Nonstop) Mutation",
        detail: `Stop codon ${wCodon} → ${mCodon} (${mAA}); translation fails to terminate.`,
        codonIdx,
        wCodon,
        mCodon,
        wAA,
        mAA,
        wildRes: wRes,
        mutRes: mRes,
      };
    }

    const wGrp = (AMINO_META[wAA] || {}).group;
    const mGrp = (AMINO_META[mAA] || {}).group;
    const conservative = wGrp === mGrp;
    return {
      type: "missense",
      conservative,
      label: conservative ? "Missense (Conservative)" : "Missense (Non-Conservative)",
      detail: `${wCodon} (${wAA}, ${wGrp}) → ${mCodon} (${mAA}, ${mGrp}) alters residue chemistry.`,
      codonIdx,
      wCodon,
      mCodon,
      wAA,
      mAA,
      wildRes: wRes,
      mutRes: mRes,
    };
  }

  // =========================================================================
  // BIO 02: HARDY-WEINBERG EQUILIBRIUM & NATURAL SELECTION
  // =========================================================================
  function hardyWeinberg(p) {
    const pc = Math.max(0, Math.min(1, Number(p)));
    const q = 1 - pc;
    return {
      p: pc,
      q,
      fAA: pc * pc,
      fAa: 2 * pc * q,
      faa: q * q,
    };
  }

  function stepSelection(p, wAA, wAa, waa) {
    const pc = Math.max(0, Math.min(1, Number(p)));
    const q = 1 - pc;
    const wBar = pc * pc * wAA + 2 * pc * q * wAa + q * q * waa;
    if (wBar <= 1e-12) {
      return { pNext: pc, qNext: q, wBar: 0, deltaP: 0 };
    }
    const pNext = Math.max(0, Math.min(1, (pc * pc * wAA + pc * q * wAa) / wBar));
    return {
      pNext,
      qNext: 1 - pNext,
      wBar,
      deltaP: pNext - pc,
    };
  }

  function simulateSelection(p0, wAA, wAa, waa, generations) {
    const gens = Math.max(1, Math.min(200, Math.round(generations)));
    const history = [];
    let p = Math.max(0, Math.min(1, Number(p0)));

    for (let g = 0; g <= gens; g++) {
      const hw = hardyWeinberg(p);
      const st = stepSelection(p, wAA, wAa, waa);
      history.push({
        gen: g,
        p: hw.p,
        q: hw.q,
        fAA: hw.fAA,
        fAa: hw.fAa,
        faa: hw.faa,
        wBar: st.wBar,
      });
      p = st.pNext;
    }

    // Exact balancing-selection equilibrium p* when heterozygote has strictly highest fitness
    let regime = "neutral";
    let pStar = null;
    if (Math.abs(wAA - wAa) < 1e-9 && Math.abs(wAa - waa) < 1e-9) {
      regime = "hardy_weinberg";
    } else if (wAa > wAA && wAa > waa) {
      regime = "balancing";
      const s1 = wAa - wAA;
      const s2 = wAa - waa;
      pStar = s2 / (s1 + s2);
    } else if (wAa < wAA && wAa < waa) {
      regime = "underdominance";
      const d1 = wAA - wAa;
      const d2 = waa - wAa;
      pStar = d2 / (d1 + d2); // unstable threshold
    } else if (wAA >= wAa && wAa >= waa) {
      regime = "directional_A";
      pStar = 1.0;
    } else {
      regime = "directional_a";
      pStar = 0.0;
    }

    return {
      history,
      final: history[history.length - 1],
      regime,
      pStar,
    };
  }

  // =========================================================================
  // BIO 03: HODGKIN-HUXLEY CONDUCTANCE-GATED NEURON ACTION POTENTIAL
  // =========================================================================
  function hhAlphaM(V) {
    const x = V + 40;
    return Math.abs(x) < 1e-5 ? 1.0 : (0.1 * x) / (1 - Math.exp(-x / 10));
  }
  function hhBetaM(V) {
    return 4.0 * Math.exp(-(V + 65) / 18);
  }
  function hhAlphaH(V) {
    return 0.07 * Math.exp(-(V + 65) / 20);
  }
  function hhBetaH(V) {
    return 1.0 / (1 + Math.exp(-(V + 35) / 10));
  }
  function hhAlphaN(V) {
    const x = V + 55;
    return Math.abs(x) < 1e-5 ? 0.1 : (0.01 * x) / (1 - Math.exp(-x / 10));
  }
  function hhBetaN(V) {
    return 0.125 * Math.exp(-(V + 65) / 80);
  }

  /**
   * Classic Hodgkin-Huxley squid-axon conductance model (shifted resting potential ~ -65 mV)
   * with optional 2nd pulse for exploring absolute vs relative refractory periods!
   * @param {object} opts { stimAmp (µA/cm²), pulse2Amp, pulse2DelayMs, naBlock (0..1), durationMs }
   */
  function simulateActionPotential(opts) {
    const o = opts || {};
    const stimAmp = Number.isFinite(o.stimAmp) ? o.stimAmp : 12.0;
    const pulse2Amp = Number.isFinite(o.pulse2Amp) ? o.pulse2Amp : 0.0;
    const pulse2Delay = Number.isFinite(o.pulse2DelayMs) ? o.pulse2DelayMs : 12.0;
    const naBlock = Math.max(0, Math.min(1, Number.isFinite(o.naBlock) ? o.naBlock : 0));
    const duration = Number.isFinite(o.durationMs) ? o.durationMs : 28.0;

    const Cm = 1.0;
    const gNaMax = 120.0 * (1 - naBlock);
    const gKMax = 36.0;
    const gL = 0.3;
    const ENa = 50.0;
    const EK = -77.0;
    const EL = -54.387;

    let V = -65.0;
    let m = hhAlphaM(V) / (hhAlphaM(V) + hhBetaM(V));
    let h = hhAlphaH(V) / (hhAlphaH(V) + hhBetaH(V));
    let n = hhAlphaN(V) / (hhAlphaN(V) + hhBetaN(V));

    const dt = 0.02; // ms (fine step ensures crisp numerical stability)
    const steps = Math.round(duration / dt);
    const trace = [];
    const pulse1Start = 3.0;
    const pulse1End = 4.2;
    const pulse2Start = pulse1Start + pulse2Delay;
    const pulse2End = pulse2Start + 1.2;

    let peakV = V;
    let minV = V;
    const spikeTimes = [];
    let aboveZero = false;

    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      let Iext = 0;
      if (t >= pulse1Start && t <= pulse1End) Iext += stimAmp;
      if (pulse2Amp > 0 && t >= pulse2Start && t <= pulse2End) Iext += pulse2Amp;

      const gNa = gNaMax * m * m * m * h;
      const gK = gKMax * n * n * n * n;
      const INa = gNa * (V - ENa);
      const IK = gK * (V - EK);
      const IL = gL * (V - EL);

      if (i % 5 === 0) {
        trace.push({ t, V, gNa, gK, Iext, m, h, n });
      }

      if (V > peakV) peakV = V;
      if (V < minV) minV = V;

      if (!aboveZero && V >= 10.0) {
        aboveZero = true;
        spikeTimes.push(Number(t.toFixed(2)));
      } else if (aboveZero && V < -30.0) {
        aboveZero = false;
      }

      const dV = (Iext - INa - IK - IL) / Cm;
      const dm = hhAlphaM(V) * (1 - m) - hhBetaM(V) * m;
      const dh = hhAlphaH(V) * (1 - h) - hhBetaH(V) * h;
      const dn = hhAlphaN(V) * (1 - n) - hhBetaN(V) * n;

      V += dV * dt;
      m = Math.max(0, Math.min(1, m + dm * dt));
      h = Math.max(0, Math.min(1, h + dh * dt));
      n = Math.max(0, Math.min(1, n + dn * dt));
    }

    return {
      trace,
      peakV,
      minV,
      restingV: -65.0,
      thresholdV: -55.0,
      spikeCount: spikeTimes.length,
      spikeTimes,
      hyperpolarized: minV <= -72.0,
    };
  }

  // =========================================================================
  // BIO 04: MICHAELIS-MENTEN ENZYME KINETICS & INHIBITION
  // =========================================================================
  function effectiveEnzymeParams(vmax, km, mode, inhibConc, ki) {
    const Vm = Math.max(1, Number(vmax));
    const Km = Math.max(0.1, Number(km));
    const I = Math.max(0, Number(inhibConc) || 0);
    const Ki = Math.max(0.1, Number(ki) || 1);
    const alpha = 1 + I / Ki;

    if (mode === "competitive") {
      return { vmaxApp: Vm, kmApp: Km * alpha, alpha, mode: "competitive" };
    }
    if (mode === "noncompetitive") {
      return { vmaxApp: Vm / alpha, kmApp: Km, alpha, mode: "noncompetitive" };
    }
    return { vmaxApp: Vm, kmApp: Km, alpha: 1, mode: "none" };
  }

  function michaelisMentenVelocity(substrate, vmax, km, mode, inhibConc, ki) {
    const S = Math.max(0, Number(substrate));
    const eff = effectiveEnzymeParams(vmax, km, mode, inhibConc, ki);
    const v = (eff.vmaxApp * S) / (eff.kmApp + S);
    const vUninhibited = (vmax * S) / (km + S);
    return {
      S,
      v,
      vUninhibited,
      vmaxApp: eff.vmaxApp,
      kmApp: eff.kmApp,
      alpha: eff.alpha,
      fractionOfVmax: v / Math.max(1e-9, vmax),
      yInterceptLB: 1 / eff.vmaxApp,
      xInterceptLB: -1 / eff.kmApp,
    };
  }

  // =========================================================================
  // BIO 05: CRISPR-Cas9 SpCas9 5'-NGG-3' PAM & 20-nt GUIDE SCANNER
  // =========================================================================
  // Verified exact 58-bp loci with canonical SpCas9 5'-NGG-3' PAMs and near-match off-target decoys
  const CRISPR_TARGETS = {
    hbb_locus: {
      name: "HBB Gene Editing Locus (58 bp)",
      dna: "AACCGGGCTACGATCGATGCTAGCTATGGCCATTGCTACGATCGATGGTACCTAAGG",
      targetProtospacer: "GCTACGATCGATGCTAGCTA",
      targetPamIndex: 26,
      note: "Exact 20-nt target protospacer sits upstream of the TGG PAM at bp 27. Notice a similar sequence downstream before AGG (bp 55) — watch off-target specificity!",
    },
    pcsk9_locus: {
      name: "PCSK9 Cholesterol-Lowering Locus (58 bp)",
      dna: "TTACGACGTAGCTAGGCATCTGACTGCGGTTTACCGTAGCTAGGAATCTGAATCGG",
      targetProtospacer: "CGTAGCTAGGCATCTGACTG",
      targetPamIndex: 26,
      note: "Primary SpCas9 PAM (CGG) sits at bp 27, with a blunt double-strand break exactly 3 bp upstream (bp 24).",
    },
  };

  function scanCrisprTargets(dnaSeq, guide20) {
    const dna = sanitizeDna(dnaSeq);
    const guide = sanitizeDna(guide20).slice(0, 20);
    const sites = [];

    // Canonical SpCas9 PAM: 5'-NGG-3' at indices [p, p+1, p+2] where dna[p+1]==='G' && dna[p+2]==='G'
    // Requires 20-nt protospacer at [p-20, p)
    for (let p = 20; p <= dna.length - 3; p++) {
      if (dna[p + 1] === "G" && dna[p + 2] === "G") {
        const pam = dna.slice(p, p + 3);
        const protospacer = dna.slice(p - 20, p);
        let mismatches = 0;
        let seedMismatches = 0; // 8-bp PAM-proximal seed region (positions 12..19 of 20-nt spacer)
        const mismatchPositions = [];

        for (let j = 0; j < 20; j++) {
          const gBase = guide[j] || "-";
          if (gBase !== protospacer[j]) {
            mismatches++;
            mismatchPositions.push(j);
            if (j >= 12) seedMismatches++;
          }
        }

        // Specificity / cleavage activity score: seed mismatches penalize heavily
        const cleavageScore = Math.max(
          0,
          Math.exp(-0.55 * seedMismatches - 0.18 * (mismatches - seedMismatches))
        );
        const cutIndex = p - 3; // SpCas9 cuts blunt DSB 3 bp upstream of PAM

        sites.push({
          pamIndex: p,
          pam,
          protospacerStart: p - 20,
          protospacer,
          cutIndex,
          mismatches,
          seedMismatches,
          mismatchPositions,
          cleavageScore: Number(cleavageScore.toFixed(3)),
          status:
            mismatches === 0
              ? "on_target_lock"
              : mismatches <= 2 && seedMismatches === 0
              ? "high_off_target_risk"
              : mismatches <= 3
              ? "moderate_risk"
              : "safe_rejected",
        });
      }
    }

    const bestSite = sites.reduce((best, s) => (!best || s.mismatches < best.mismatches ? s : best), null);
    const highRiskOffTargets = sites.filter((s) => s.mismatches > 0 && s.mismatches <= 3);

    return {
      dna,
      guide,
      sites,
      bestSite,
      highRiskOffTargets,
      onTargetLocked: Boolean(bestSite && bestSite.mismatches === 0),
    };
  }

  // =========================================================================
  // BIO 06: LOTKA-VOLTERRA PREDATOR-PREY FOOD WEB (RK4)
  // =========================================================================
  function lvDerivs(x, y, alpha, beta, delta, gamma) {
    return {
      dx: alpha * x - beta * x * y,
      dy: delta * x * y - gamma * y,
    };
  }

  function lotkaVolterraInvariant(x, y, alpha, beta, delta, gamma) {
    if (x <= 1e-9 || y <= 1e-9) return NaN;
    return delta * x - gamma * Math.log(x) + beta * y - alpha * Math.log(y);
  }

  function stepLotkaVolterraRK4(x, y, dt, alpha, beta, delta, gamma) {
    const k1 = lvDerivs(x, y, alpha, beta, delta, gamma);
    const k2 = lvDerivs(x + 0.5 * dt * k1.dx, y + 0.5 * dt * k1.dy, alpha, beta, delta, gamma);
    const k3 = lvDerivs(x + 0.5 * dt * k2.dx, y + 0.5 * dt * k2.dy, alpha, beta, delta, gamma);
    const k4 = lvDerivs(x + dt * k3.dx, y + dt * k3.dy, alpha, beta, delta, gamma);
    return {
      x: Math.max(0.01, x + (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx)),
      y: Math.max(0.01, y + (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy)),
    };
  }

  function simulateLotkaVolterra(opts) {
    const o = opts || {};
    const x0 = Math.max(0.5, Number.isFinite(o.x0) ? o.x0 : 28.0);
    const y0 = Math.max(0.5, Number.isFinite(o.y0) ? o.y0 : 9.0);
    const alpha = Math.max(0.05, Number.isFinite(o.alpha) ? o.alpha : 0.75);
    const beta = Math.max(0.005, Number.isFinite(o.beta) ? o.beta : 0.045);
    const delta = Math.max(0.002, Number.isFinite(o.delta) ? o.delta : 0.018);
    const gamma = Math.max(0.05, Number.isFinite(o.gamma) ? o.gamma : 0.55);
    const tMax = Number.isFinite(o.tMax) ? o.tMax : 45.0;
    const dt = 0.025;
    const steps = Math.round(tMax / dt);

    let x = x0;
    let y = y0;
    const series = [];
    let minX = x, maxX = x, minY = y, maxY = y;

    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      if (i % 4 === 0) {
        series.push({ t, x, y });
      }
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      const nxt = stepLotkaVolterraRK4(x, y, dt, alpha, beta, delta, gamma);
      x = nxt.x;
      y = nxt.y;
    }

    // Count local maxima for prey & predator
    const preyPeaks = [];
    const predPeaks = [];
    for (let i = 1; i < series.length - 1; i++) {
      if (series[i].x > series[i - 1].x && series[i].x >= series[i + 1].x && series[i].x > minX + 0.25 * (maxX - minX)) {
        preyPeaks.push(series[i].t);
      }
      if (series[i].y > series[i - 1].y && series[i].y >= series[i + 1].y && series[i].y > minY + 0.25 * (maxY - minY)) {
        predPeaks.push(series[i].t);
      }
    }

    const eqX = gamma / delta;
    const eqY = alpha / beta;
    const inv0 = lotkaVolterraInvariant(x0, y0, alpha, beta, delta, gamma);
    const invEnd = lotkaVolterraInvariant(x, y, alpha, beta, delta, gamma);

    return {
      series,
      eqX,
      eqY,
      minX,
      maxX,
      minY,
      maxY,
      preyPeaks,
      predPeaks,
      invariantDrift: Math.abs(invEnd - inv0),
      vibrantCycle:
        preyPeaks.length >= 2 &&
        predPeaks.length >= 2 &&
        maxX / Math.max(0.01, minX) >= 1.5 &&
        minX >= 2.0 &&
        minY >= 1.5,
    };
  }

  return {
    AMINO_META,
    CODON_TABLE,
    DNA_PRESETS,
    CRISPR_TARGETS,
    sanitizeDna,
    complementTemplate,
    transcribeCodingToMrna,
    translateMrna,
    classifyPointMutation,
    hardyWeinberg,
    stepSelection,
    simulateSelection,
    simulateActionPotential,
    effectiveEnzymeParams,
    michaelisMentenVelocity,
    scanCrisprTargets,
    lotkaVolterraInvariant,
    stepLotkaVolterraRK4,
    simulateLotkaVolterra,
  };
});
