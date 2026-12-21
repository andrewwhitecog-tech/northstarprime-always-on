/**
 * NorthStar Step-by-Step AP Exam Equation Solver & Proof Coach (/stem-trilogy/solver/)
 * 12 exact client-side STEM solvers across all 6 Wings, pure textContent DOM construction.
 */
(function () {
  "use strict";

  const WINGS = {
    math: { label: "Wing I · Math", color: "#ff2a85", lab: "/math-playground/" },
    science: { label: "Wing II · Phys & Chem", color: "#f5c542", lab: "/science-observatory/" },
    cs: { label: "Wing III · CS & AI", color: "#10f5a8", lab: "/cs-observatory/" },
    bio: { label: "Wing IV · Bio & Neuro", color: "#b76eff", lab: "/bio-observatory/" },
    econ: { label: "Wing V · Econ & Fin", color: "#ff9f1c", lab: "/econ-observatory/" },
    stats: { label: "Wing VI · Data & Stats", color: "#00e5ff", lab: "/stats-observatory/" },
  };

  function fmt(x, d) {
    if (!Number.isFinite(x)) return "undefined";
    return Number(x.toFixed(d === undefined ? 4 : d)).toString();
  }

  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function kellyZeroGrowth(p, b) {
    const q = 1 - p;
    const fStar = (b * p - q) / b;
    if (fStar <= 0) return 0;
    if (q === 0) return 1;
    let lo = fStar;
    let hi = 1 - 1e-12;
    for (let i = 0; i < 48; i++) {
      const mid = 0.5 * (lo + hi);
      const g = p * Math.log(1 + b * mid) + q * Math.log(1 - mid);
      if (g > 0) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function gcd(a, b) {
    let x = Math.abs(Math.trunc(a));
    let y = Math.abs(Math.trunc(b));
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function modInverse(e, phi) {
    let t = 0, newT = 1;
    let r = phi, newR = ((e % phi) + phi) % phi;
    while (newR !== 0) {
      const q = Math.floor(r / newR);
      [t, newT] = [newT, t - q * newT];
      [r, newR] = [newR, r - q * newR];
    }
    if (r > 1) return null;
    if (t < 0) t += phi;
    return t;
  }

  function logGamma(z) {
    const cof = [
      76.18009172947146, -86.50532032941677, 24.01409824083091,
      -1.231739572450155, 0.001208650973866179, -0.000005395239384953,
    ];
    let x = z, y = z;
    let tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) ser += cof[j] / ++y;
    return -tmp + Math.log((2.5066282746310005 * ser) / x);
  }

  function betacf(a, b, x) {
    const FPMIN = 1e-30;
    let qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - (qab * x) / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 120; m++) {
      const m2 = 2 * m;
      let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
      d = 1 + aa * d;
      if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c;
      if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      h *= d * c;
      aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
      d = 1 + aa * d;
      if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c;
      if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-11) break;
    }
    return h;
  }

  function betaCDF(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return (bt * betacf(a, b, x)) / a;
    return 1 - (bt * betacf(b, a, 1 - x)) / b;
  }

  function betaInvCDF(p, a, b) {
    let lo = 0, hi = 1;
    for (let i = 0; i < 48; i++) {
      const mid = 0.5 * (lo + hi);
      if (betaCDF(mid, a, b) < p) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  const SOLVERS = [
    {
      id: "tangent",
      wing: "math",
      course: "AP Calculus AB/BC",
      name: "Derivative Tangent Line",
      formula: "f(x) = a·x² + b·x + c   →   y = f'(x₀)·(x − x₀) + f(x₀)",
      trap: "Don't plug x₀ into f'(x) when you need the y-coordinate! Use f(x₀) for the anchor point and f'(x₀) ONLY for the slope m.",
      fields: [
        { key: "a", label: "a (x² coeff)", def: 2, step: 0.5 },
        { key: "b", label: "b (x coeff)", def: -3, step: 0.5 },
        { key: "c", label: "c (constant)", def: 5, step: 0.5 },
        { key: "x0", label: "Point x₀", def: 2, step: 0.5 },
      ],
      solve: ({ a, b, c, x0 }) => {
        const y0 = a * x0 * x0 + b * x0 + c;
        const m = 2 * a * x0 + b;
        const intercept = y0 - m * x0;
        const sign = intercept >= 0 ? `+ ${fmt(intercept, 3)}` : `− ${fmt(Math.abs(intercept), 3)}`;
        return {
          answer: `y = ${fmt(m, 3)}x ${sign}   (Slope m = ${fmt(m, 3)} at (${fmt(x0, 2)}, ${fmt(y0, 3)}))`,
          steps: [
            ["Step 1 · Find the Anchor Point (x₀, y₀)", `f(${fmt(x0, 2)}) = ${fmt(a, 2)}(${fmt(x0, 2)})² + (${fmt(b, 2)})(${fmt(x0, 2)}) + ${fmt(c, 2)} = ${fmt(y0, 4)}`, "Plug x₀ into the original curve f(x) to locate where the tangent touches."],
            ["Step 2 · Differentiate Using Power Rule", `f'(x) = 2(${fmt(a, 2)})x + (${fmt(b, 2)}) = ${fmt(2 * a, 3)}x + (${fmt(b, 3)})`, "Differentiate term-by-term; constant c drops to zero."],
            ["Step 3 · Evaluate Instantaneous Slope m", `m = f'(${fmt(x0, 2)}) = ${fmt(2 * a, 3)}(${fmt(x0, 2)}) + (${fmt(b, 3)}) = ${fmt(m, 4)}`, "Evaluate f'(x) at x₀ to lock the exact instantaneous slope."],
            ["Step 4 · Assemble Point-Slope → Slope-Intercept", `y − ${fmt(y0, 3)} = ${fmt(m, 3)}(x − ${fmt(x0, 2)})  ⇒  y = ${fmt(m, 3)}x ${sign}`, "Expand and simplify into y = mx + b form."],
          ],
        };
      },
    },
    {
      id: "matrix-inv",
      wing: "math",
      course: "Linear Algebra",
      name: "2×2 Matrix Determinant & Inverse",
      formula: "det(A) = ad − bc   |   A⁻¹ = (1 / det(A)) · [[d, −b], [−c, a]]",
      trap: "Remember to swap a & d AND flip the signs of b & c — and if det(A) = 0, the matrix collapses 2D space onto a line so NO inverse exists!",
      fields: [
        { key: "a", label: "a (row 1, col 1)", def: 4, step: 1 },
        { key: "b", label: "b (row 1, col 2)", def: 7, step: 1 },
        { key: "c", label: "c (row 2, col 1)", def: 2, step: 1 },
        { key: "d", label: "d (row 2, col 2)", def: 6, step: 1 },
      ],
      solve: ({ a, b, c, d }) => {
        const det = a * d - b * c;
        if (Math.abs(det) < 1e-12) {
          return {
            answer: "det(A) = 0 — SINGULAR MATRIX (No Inverse A⁻¹ Exists!)",
            steps: [
              ["Step 1 · Compute Diagonal Products", `a·d = (${fmt(a, 2)})(${fmt(d, 2)}) = ${fmt(a * d, 3)}  |  b·c = (${fmt(b, 2)})(${fmt(c, 2)}) = ${fmt(b * c, 3)}`, "Multiply main diagonal and off-diagonal entries."],
              ["Step 2 · Subtract for Determinant", `det(A) = ${fmt(a * d, 3)} − ${fmt(b * c, 3)} = 0`, "Zero determinant means the two column vectors are parallel."],
              ["Step 3 · Geometric Meaning", "Area scale factor |det(A)| = 0 (2D plane squished flat!)", "Because information is permanently flattened, no matrix can un-squish it."],
            ],
          };
        }
        const i11 = d / det, i12 = -b / det, i21 = -c / det, i22 = a / det;
        return {
          answer: `det(A) = ${fmt(det, 3)}   |   A⁻¹ = [[${fmt(i11, 3)}, ${fmt(i12, 3)}], [${fmt(i21, 3)}, ${fmt(i22, 3)}]]`,
          steps: [
            ["Step 1 · Compute Determinant det(A) = ad − bc", `det(A) = (${fmt(a, 2)})(${fmt(d, 2)}) − (${fmt(b, 2)})(${fmt(c, 2)}) = ${fmt(a * d, 3)} − ${fmt(b * c, 3)} = ${fmt(det, 4)}`, `Every 2D shape scales in area by |det(A)| = ${fmt(Math.abs(det), 3)}× (${det < 0 ? "orientation FLIPPED!" : "orientation preserved"}).`],
            ["Step 2 · Form Adjugate Matrix adj(A)", `adj(A) = [[${fmt(d, 2)}, ${fmt(-b, 2)}], [${fmt(-c, 2)}, ${fmt(a, 2)}]]`, "Swap main diagonal (a ↔ d) and negate off-diagonal (−b, −c)."],
            ["Step 3 · Divide Every Entry by det(A)", `A⁻¹ = (1 / ${fmt(det, 3)}) · adj(A) = [[${fmt(i11, 4)}, ${fmt(i12, 4)}], [${fmt(i21, 4)}, ${fmt(i22, 4)}]]`, "Exact inverse such that A · A⁻¹ = I (Identity matrix)."],
          ],
        };
      },
    },
    {
      id: "snell-tir",
      wing: "science",
      course: "AP Physics 2 / Optics",
      name: "Snell's Law & Fiber-Optic TIR",
      formula: "n₁·sin(θ₁) = n₂·sin(θ₂)   |   θ_c = arcsin(n₂ / n₁)",
      trap: "Always measure angles θ₁ and θ₂ from the NORMAL (perpendicular) line — never from the glass surface! And TIR is impossible if n₁ ≤ n₂.",
      fields: [
        { key: "n1", label: "Core Index n₁", def: 1.50, step: 0.02 },
        { key: "n2", label: "Cladding Index n₂", def: 1.40, step: 0.02 },
        { key: "th1", label: "Incident Angle θ₁ (°)", def: 72, step: 1 },
      ],
      solve: ({ n1, n2, th1 }) => {
        if (n1 <= 0 || n2 <= 0) {
          return { answer: "Refractive indices n₁ and n₂ must be positive (> 0).", steps: [] };
        }
        if (th1 < 0 || th1 >= 90) {
          return { answer: "Incident angle θ₁ must satisfy 0° ≤ θ₁ < 90° (measured from the normal).", steps: [] };
        }
        const rad1 = (th1 * Math.PI) / 180;
        const sin2 = (n1 * Math.sin(rad1)) / n2;
        const hasCrit = n1 > n2;
        const critDeg = hasCrit ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
        if (Math.abs(sin2) > 1) {
          return {
            answer: `TOTAL INTERNAL REFLECTION (100% Bounce!)  |  θ_c = ${fmt(critDeg, 2)}°`,
            steps: [
              ["Step 1 · Compute Critical Angle θ_c", `θ_c = arcsin(${fmt(n2, 3)} / ${fmt(n1, 3)}) = ${fmt(critDeg, 3)}°`, "Because n₁ > n₂, light entering steeper than θ_c cannot escape into cladding."],
              ["Step 2 · Apply Snell's Law", `sin(θ₂) = (${fmt(n1, 3)} · sin(${fmt(th1, 1)}°)) / ${fmt(n2, 3)} = ${fmt(sin2, 4)} > 1.0`, "No real angle has sin(θ₂) > 1 — refracted ray vanishes!"],
              ["Step 3 · Physical Outcome", `100% of laser light reflects internally at ${fmt(th1, 1)}°`, "Exact physics guiding internet data across undersea fiber-optic cables."],
            ],
          };
        }
        const th2 = (Math.asin(sin2) * 180) / Math.PI;
        return {
          answer: `Refracted Angle θ₂ = ${fmt(th2, 2)}°${hasCrit ? `   (Critical θ_c = ${fmt(critDeg, 2)}°)` : "   (No TIR since n₁ ≤ n₂)"}`,
          steps: [
            ["Step 1 · Evaluate n₁ · sin(θ₁)", `${fmt(n1, 3)} · sin(${fmt(th1, 1)}°) = ${fmt(n1 * Math.sin(rad1), 4)}`, "Convert degrees to radians before taking sine."],
            ["Step 2 · Solve for sin(θ₂)", `sin(θ₂) = ${fmt(n1 * Math.sin(rad1), 4)} / ${fmt(n2, 3)} = ${fmt(sin2, 4)}`, "Divide by second medium refractive index n₂."],
            ["Step 3 · Invert Sine for θ₂", `θ₂ = arcsin(${fmt(sin2, 4)}) = ${fmt(th2, 3)}°`, th2 > th1 ? "Light sped up and bent AWAY from the normal." : "Light slowed down and bent TOWARD the normal."],
          ],
        };
      },
    },
    {
      id: "halflife",
      wing: "science",
      course: "AP Chemistry / Nuclear",
      name: "Carbon-14 & Exponential Half-Life",
      formula: "N(t) = N₀ · (1/2)^(t / t_½)   ⇒   t = −t_½ · log₂(N / N₀)",
      trap: "Don't confuse natural log (ln) with base-2 log! If using ln, compute t = t_½ · ln(N / N₀) / ln(0.5).",
      fields: [
        { key: "thalf", label: "Half-Life t_½ (yrs)", def: 5730, step: 10 },
        { key: "pct", label: "Remaining Sample (%)", def: 25, step: 1 },
      ],
      solve: ({ thalf, pct }) => {
        if (thalf <= 0 || pct <= 0 || pct > 100) {
          return { answer: "Enter t_½ > 0 and Remaining % strictly between 0 and 100.", steps: [] };
        }
        const frac = pct / 100;
        const nHalf = -Math.log2(frac);
        const age = thalf * nHalf;
        const k = Math.LN2 / thalf;
        return {
          answer: `Elapsed Age t = ${Math.round(age).toLocaleString()} years   (${fmt(nHalf, 3)} half-lives)`,
          steps: [
            ["Step 1 · Convert Remaining % to Fraction N / N₀", `N / N₀ = ${fmt(pct, 2)}% = ${fmt(frac, 4)}`, "Fraction of original radioactive nuclei still undecayed today."],
            ["Step 2 · Count Elapsed Half-Lives via log₂", `n_half = −log₂(${fmt(frac, 4)}) = ln(${fmt(frac, 4)}) / ln(0.5) = ${fmt(nHalf, 4)}`, "Every full half-life cuts remaining atoms exactly in half."],
            ["Step 3 · Multiply by Half-Life t_½", `t = ${fmt(nHalf, 4)} × ${fmt(thalf, 1)} = ${fmt(age, 1)} years`, `First-order decay constant k = ln(2)/t_½ = ${k.toExponential(3)} yr⁻¹.`],
          ],
        };
      },
    },
    {
      id: "rsa-key",
      wing: "cs",
      course: "Number Theory / Cybersecurity",
      name: "Prime RSA Keygen & Private Key d",
      formula: "n = p·q   |   φ(n) = (p−1)(q−1)   |   e·d ≡ 1 (mod φ(n))",
      trap: "Public exponent e MUST be coprime to φ(n) — i.e., gcd(e, φ(n)) = 1! Never use n instead of φ(n) when finding the private inverse d.",
      fields: [
        { key: "p", label: "Prime p", def: 11, step: 1 },
        { key: "q", label: "Prime q", def: 17, step: 1 },
        { key: "e", label: "Public Exponent e", def: 7, step: 1 },
      ],
      solve: ({ p, q, e }) => {
        const pi = Math.trunc(p), qi = Math.trunc(q), ei = Math.trunc(e);
        if (!isPrime(pi) || !isPrime(qi) || pi === qi) {
          return { answer: "Choose two distinct prime numbers p and q (e.g., 11 and 17).", steps: [] };
        }
        const n = pi * qi;
        const phi = (pi - 1) * (qi - 1);
        if (ei <= 1 || ei >= phi) {
          return { answer: `Invalid e: choose an integer 1 < e < φ(n) = ${phi} that is coprime to φ(n).`, steps: [] };
        }
        const g = gcd(ei, phi);
        if (g !== 1) {
          return {
            answer: `Invalid e: gcd(${ei}, ${phi}) = ${g} ≠ 1 — Pick an e coprime to φ(n) = ${phi}!`,
            steps: [
              ["Step 1 · Modulus & Totient", `n = ${pi}×${qi} = ${n}  |  φ(n) = (${pi}−1)(${qi}−1) = ${phi}`, "Totient counts integers < n coprime to n."],
              ["Step 2 · Coprime Check Failed", `gcd(${ei}, ${phi}) = ${g} ≠ 1`, "No modular inverse exists when e and φ(n) share a common factor."],
            ],
          };
        }
        const d = modInverse(ei, phi);
        return {
          answer: `Public Key (e=${ei}, n=${n})  |  Private Key d = ${d}`,
          steps: [
            ["Step 1 · Compute Public Modulus n = p·q", `n = ${pi} × ${qi} = ${n}`, "Shared openly with the world; factoring huge n back into p, q is infeasible."],
            ["Step 2 · Compute Euler Totient φ(n)", `φ(n) = (${pi} − 1)(${qi} − 1) = ${pi - 1} × ${qi - 1} = ${phi}`, "Kept strictly secret using prime factors p and q."],
            ["Step 3 · Verify Coprime Condition", `gcd(${ei}, ${phi}) = 1 ✓`, "Confirms a unique decryption key d exists."],
            ["Step 4 · Solve Modular Inverse e·d ≡ 1 (mod φ(n))", `${ei} × ${d} = ${ei * d} ≡ ${(ei * d) % phi} (mod ${phi})`, `Exact private decryption key d = ${d}!`],
          ],
        };
      },
    },
    {
      id: "bigo-steps",
      wing: "cs",
      course: "AP CS A / Algorithms",
      name: "Big-O Step Explosion Comparator",
      formula: "Binary Search: ⌊log₂ N⌋ + 1  vs  MergeSort: N·log₂ N  vs  Bubble: N²",
      trap: "O(n log n) looks only slightly worse than O(n), while O(n²) looks close to O(n log n) — until N hits 100,000 and O(n²) becomes 6,000× slower!",
      fields: [
        { key: "n", label: "Dataset Size N", def: 100000, step: 1000 },
      ],
      solve: ({ n }) => {
        const N = Math.max(2, Math.trunc(n));
        const logN = Math.floor(Math.log2(N)) + 1;
        const nLogN = Math.round(N * Math.log2(N));
        const n2 = N * N;
        const ratio = n2 / nLogN;
        return {
          answer: `Binary: ${logN} steps  |  MergeSort: ${nLogN.toLocaleString()}  |  O(N²): ${n2.toExponential(2)} (${Math.round(ratio).toLocaleString()}× slower!)`,
          steps: [
            ["Step 1 · Binary Search O(log₂ N)", `⌊log₂(${N.toLocaleString()})⌋ + 1 = ${logN} worst-case comparisons`, "Each step slices the sorted search space cleanly in half."],
            ["Step 2 · MergeSort O(N log₂ N)", `${N.toLocaleString()} × ${fmt(Math.log2(N), 2)} ≈ ${nLogN.toLocaleString()} ops`, "Splits recursively into log₂ N levels doing linear work per level."],
            ["Step 3 · Quadratic Bubble/Insertion O(N²)", `(${N.toLocaleString()})² = ${n2.toExponential(3)} ops`, `O(N²) performs ${Math.round(ratio).toLocaleString()}× more operations than MergeSort at this size!`],
          ],
        };
      },
    },
    {
      id: "hwe-overdom",
      wing: "bio",
      course: "AP Biology / Evolution",
      name: "Heterozygote Advantage & HWE",
      formula: "p* = (w_Aa − w_aa) / ((w_Aa − w_AA) + (w_Aa − w_aa))",
      trap: "Heterozygote advantage (like Sickle-Cell in malaria regions) requires w_Aa strictly GREATER than BOTH w_AA and w_aa — otherwise one allele goes to 100% fixation!",
      fields: [
        { key: "wAA", label: "Fitness w_AA", def: 0.85, step: 0.05 },
        { key: "wAa", label: "Fitness w_Aa", def: 1.00, step: 0.05 },
        { key: "waa", label: "Fitness w_aa", def: 0.40, step: 0.05 },
      ],
      solve: ({ wAA, wAa, waa }) => {
        if (!(wAa > wAA && wAa > waa)) {
          const winner = wAA >= waa ? "Fixation of A (p → 1.0)" : "Fixation of a (p → 0.0)";
          return {
            answer: `No Balancing Polymorphism — ${winner}`,
            steps: [
              ["Step 1 · Check Overdominance Condition", `w_Aa (${fmt(wAa, 2)}) must exceed BOTH w_AA (${fmt(wAA, 2)}) and w_aa (${fmt(waa, 2)})`, "Heterozygotes do not hold strict fitness advantage here."],
              ["Step 2 · Evolutionary Fate", winner, "Directional selection drives the fitter homozygote toward fixation."],
            ],
          };
        }
        const s1 = wAa - wAA;
        const s2 = wAa - waa;
        const pStar = s2 / (s1 + s2);
        const qStar = 1 - pStar;
        return {
          answer: `Stable Equilibrium p* = ${fmt(pStar, 4)} (q* = ${fmt(qStar, 4)})  |  Genotypes: ${fmt(pStar * pStar * 100, 1)}% AA, ${fmt(2 * pStar * qStar * 100, 1)}% Aa, ${fmt(qStar * qStar * 100, 1)}% aa`,
          steps: [
            ["Step 1 · Compute Selection Penalties Against Homozygotes", `s₁ = w_Aa − w_AA = ${fmt(s1, 3)}   |   s₂ = w_Aa − w_aa = ${fmt(s2, 3)}`, "Measures how much fitness each homozygote loses relative to heterozygote Aa."],
            ["Step 2 · Solve Stable Polymorphic Frequency p*", `p* = s₂ / (s₁ + s₂) = ${fmt(s2, 3)} / ${fmt(s1 + s2, 3)} = ${fmt(pStar, 4)}`, "Neither allele fixes or vanishes — both remain permanently balanced!"],
            ["Step 3 · Compute Equilibrium Genotype Frequencies", `p² = ${fmt(pStar * pStar, 3)}, 2pq = ${fmt(2 * pStar * qStar, 3)}, q² = ${fmt(qStar * qStar, 3)}`, "Check sum: p² + 2pq + q² = 1.000 exactly."],
          ],
        };
      },
    },
    {
      id: "enzyme-mm",
      wing: "bio",
      course: "Biochemistry / AP Bio",
      name: "Michaelis-Menten Competitive Drug",
      formula: "K_m(app) = K_m·(1 + [I]/K_i)   |   v = V_max·[S] / (K_m(app) + [S])",
      trap: "Competitive inhibitors NEVER lower true V_max — they only raise apparent K_m, meaning high substrate [S] can still outcompete the drug!",
      fields: [
        { key: "vmax", label: "V_max (µM/s)", def: 100, step: 5 },
        { key: "km", label: "True K_m (µM)", def: 12, step: 1 },
        { key: "s", label: "Substrate [S] (µM)", def: 24, step: 2 },
        { key: "ik", label: "Drug Dose [I]/K_i", def: 2.5, step: 0.5 },
      ],
      solve: ({ vmax, km, s, ik }) => {
        if (vmax <= 0 || km <= 0 || s < 0 || ik < 0) {
          return { answer: "Enter positive V_max & K_m and non-negative [S], [I]/K_i.", steps: [] };
        }
        const v0 = (vmax * s) / (km + s);
        const kmApp = km * (1 + ik);
        const vi = (vmax * s) / (kmApp + s);
        const dropPct = v0 > 0 ? ((v0 - vi) / v0) * 100 : 0;
        return {
          answer: `Inhibited Rate v = ${fmt(vi, 2)} µM/s   (Down ${fmt(dropPct, 1)}% from ${fmt(v0, 2)}; K_m(app) = ${fmt(kmApp, 2)} µM)`,
          steps: [
            ["Step 1 · Baseline Uninhibited Speed v₀", `v₀ = (${fmt(vmax, 1)} × ${fmt(s, 1)}) / (${fmt(km, 1)} + ${fmt(s, 1)}) = ${fmt(v0, 2)} µM/s`, "Normal enzyme speed before adding the competitive inhibitor."],
            ["Step 2 · Compute Apparent K_m With Drug", `K_m(app) = ${fmt(km, 1)} × (1 + ${fmt(ik, 2)}) = ${fmt(kmApp, 2)} µM`, "Drug parks in active sites, forcing higher substrate to reach half-V_max."],
            ["Step 3 · Compute Inhibited Velocity v_I", `v_I = (${fmt(vmax, 1)} × ${fmt(s, 1)}) / (${fmt(kmApp, 2)} + ${fmt(s, 1)}) = ${fmt(vi, 2)} µM/s`, `Throughput slowed by ${fmt(dropPct, 1)}% while V_max stays fixed at ${fmt(vmax, 1)} µM/s.`],
          ],
        };
      },
    },
    {
      id: "fisher-real",
      wing: "econ",
      course: "AP Macroeconomics / Finance",
      name: "Exact Fisher Real Return & Halving",
      formula: "r_real = (1 + r_nom) / (1 + π) − 1   |   t_half = ln(2) / ln(1 + π)",
      trap: "Simple subtraction (r_nom − π) is only an approximation — when inflation is high, ALWAYS divide (1 + r_nom) by (1 + π) and subtract 1!",
      fields: [
        { key: "rnom", label: "Nominal Raise/Return (%)", def: 3.0, step: 0.5 },
        { key: "infl", label: "Annual Inflation π (%)", def: 5.0, step: 0.5 },
      ],
      solve: ({ rnom, infl }) => {
        const rn = rnom / 100;
        const pi = infl / 100;
        if (1 + pi <= 0) return { answer: "Inflation π must be greater than −100%.", steps: [] };
        const real = (1 + rn) / (1 + pi) - 1;
        const approx = rn - pi;
        const halfYrs = pi > 0 ? Math.LN2 / Math.log(1 + pi) : null;
        return {
          answer: `Exact Real Change = ${real >= 0 ? "+" : ""}${fmt(real * 100, 2)}%   ${halfYrs ? `|  Cash Halves in ${fmt(halfYrs, 1)} yrs` : ""}`,
          steps: [
            ["Step 1 · Convert Percentages to Growth Multipliers", `1 + r_nom = ${fmt(1 + rn, 4)}   |   1 + π = ${fmt(1 + pi, 4)}`, "Compare dollar growth factor against consumer price growth factor."],
            ["Step 2 · Apply Exact Fisher Ratio", `r_real = (${fmt(1 + rn, 4)} / ${fmt(1 + pi, 4)}) − 1 = ${fmt(real * 100, 3)}%`, `Naive subtraction gave ${fmt(approx * 100, 2)}% (off by ${fmt(Math.abs(real - approx) * 100, 2)} percentage points).`],
            ["Step 3 · Purchasing Power Halving Time", halfYrs ? `ln(2) / ln(${fmt(1 + pi, 4)}) = ${fmt(halfYrs, 2)} years (Rule of 72 ≈ ${fmt(72 / infl, 1)} yrs)` : "Zero/negative inflation does not halve idle cash.", "Shows how silently persistent inflation erodes uninvested cash."],
          ],
        };
      },
    },
    {
      id: "kelly-cliff",
      wing: "econ",
      course: "Probability / Risk Math",
      name: "Kelly Fraction & Leverage Wipeout",
      formula: "f* = (b·p − q) / b   |   r_wipeout = −1 / L   (Educational Sim Only)",
      trap: "Even with a positive edge (p > 50%), betting past the zero-growth threshold (~2·f* for small edges) drives expected log growth NEGATIVE — turning a winning game into geometric ruin!",
      fields: [
        { key: "pPct", label: "Win Probability p (%)", def: 60, step: 1 },
        { key: "b", label: "Net Payout Odds b", def: 1.0, step: 0.1 },
        { key: "lev", label: "Margin Leverage L (×)", def: 5, step: 1 },
      ],
      solve: ({ pPct, b, lev }) => {
        const p = pPct / 100;
        const q = 1 - p;
        if (p < 0 || p > 1 || b <= 0 || lev < 1) {
          return { answer: "Enter 0 ≤ p ≤ 100%, odds b > 0, and leverage L ≥ 1.", steps: [] };
        }
        const fStar = (b * p - q) / b;
        const fZero = kellyZeroGrowth(p, b);
        const wipe = -100 / lev;
        return {
          answer: fStar > 0 ? `Full Kelly f* = ${fmt(fStar * 100, 1)}% (Half-Kelly ${fmt(fStar * 50, 1)}%)  |  ${fmt(lev, 1)}× Wipeout at ${fmt(wipe, 1)}%` : `NO EDGE (f* = ${fmt(fStar * 100, 1)}% ≤ 0 → Bet 0%)  |  ${fmt(lev, 1)}× Wipeout at ${fmt(wipe, 1)}%`,
          steps: [
            ["Step 1 · Compute Edge Numerator (b·p − q)", `(${fmt(b, 2)})(${fmt(p, 3)}) − ${fmt(q, 3)} = ${fmt(b * p - q, 4)}`, "Positive numerator means positive expected value per unit risked."],
            ["Step 2 · Divide by Odds b for Exact Full Kelly", `f* = ${fmt(b * p - q, 4)} / ${fmt(b, 2)} = ${fmt(fStar * 100, 2)}%`, fStar > 0 ? `Exact zero-growth cliff is ${fmt(fZero * 100, 1)}% — betting above this turns long-run median growth negative!` : "Zero or negative edge: optimal bet size is strictly 0%."],
            ["Step 3 · Leverage Liquidation Threshold", `r_wipeout = −1 / ${fmt(lev, 1)} = ${fmt(wipe, 2)}%`, "Educational simulation only: a price drop of this size erases 100% of margin equity."],
          ],
        };
      },
    },
    {
      id: "bonferroni",
      wing: "stats",
      course: "AP Statistics / Experimental Design",
      name: "p-Hacking FWER & Bonferroni Cutoff",
      formula: "FWER = 1 − (1 − α)^m   |   α_Bonferroni = α / m",
      trap: "Don't multiply α by m for FWER (e.g. 20 × 0.05 = 100% is WRONG!) — use exact independent complement probability 1 − (1 − α)^m = 64.2%!",
      fields: [
        { key: "m", label: "Simultaneous Tests m", def: 20, step: 1 },
        { key: "alpha", label: "Per-Test Alpha α", def: 0.05, step: 0.01 },
      ],
      solve: ({ m, alpha }) => {
        const M = Math.max(1, Math.trunc(m));
        if (alpha <= 0 || alpha >= 1) return { answer: "Enter α strictly between 0 and 1 (e.g. 0.05).", steps: [] };
        const allClean = Math.pow(1 - alpha, M);
        const fwer = 1 - allClean;
        const bonf = alpha / M;
        return {
          answer: `False-Alarm Risk FWER = ${fmt(fwer * 100, 2)}%   |   Bonferroni Cutoff p < ${fmt(bonf, 5)}`,
          steps: [
            ["Step 1 · Probability ONE Null Test Avoids False Alarm", `1 − α = 1 − ${fmt(alpha, 3)} = ${fmt(1 - alpha, 4)}`, "Assuming zero real effect (H₀ true), one test stays clean with probability 1 − α."],
            ["Step 2 · Probability ALL m Independent Tests Stay Clean", `(1 − α)^m = (${fmt(1 - alpha, 4)})^${M} = ${fmt(allClean, 4)}`, "Multiply clean odds across all m simultaneous noise variables."],
            ["Step 3 · Subtract from 1 for Family-Wise Error Rate", `FWER = 1 − ${fmt(allClean, 4)} = ${fmt(fwer * 100, 2)}%`, "True probability of crowning at least ONE bogus 'statistically significant' fluke!"],
            ["Step 4 · Compute Bonferroni Correction", `α_adj = ${fmt(alpha, 3)} / ${M} = ${fmt(bonf, 5)}`, "Each test must clear this stricter threshold to keep family false alarms ≤ α."],
          ],
        };
      },
    },
    {
      id: "bayes-beta",
      wing: "stats",
      course: "Bayesian Statistics",
      name: "Exact Beta-Binomial Posterior & 95% CrI",
      formula: "Prior Beta(α₀, β₀) + k wins, f fails → Posterior Beta(α₀+k, β₀+f)",
      trap: "Don't add total trials n to β₀ — add ONLY failures (f = n − k)! And use exact regularized incomplete Beta quantiles rather than a Normal bell approximation when k or f is small.",
      fields: [
        { key: "a0", label: "Prior α₀", def: 10, step: 1 },
        { key: "b0", label: "Prior β₀", def: 10, step: 1 },
        { key: "k", label: "Observed Wins k", def: 30, step: 1 },
        { key: "f", label: "Observed Fails f", def: 10, step: 1 },
      ],
      solve: ({ a0, b0, k, f }) => {
        if (a0 <= 0 || b0 <= 0 || k < 0 || f < 0) {
          return { answer: "Enter positive prior α₀, β₀ > 0 and non-negative k, f ≥ 0.", steps: [] };
        }
        const a1 = a0 + k;
        const b1 = b0 + f;
        const priorMean = a0 / (a0 + b0);
        const postMean = a1 / (a1 + b1);
        const lo = betaInvCDF(0.025, a1, b1);
        const hi = betaInvCDF(0.975, a1, b1);
        return {
          answer: `Beta(${fmt(a1, 1)}, ${fmt(b1, 1)})  |  Mean ${fmt(postMean * 100, 2)}%  |  Exact 95% CrI [${fmt(lo * 100, 2)}%, ${fmt(hi * 100, 2)}%]`,
          steps: [
            ["Step 1 · Prior Baseline Mean", `E[θ_prior] = ${fmt(a0, 1)} / (${fmt(a0, 1)} + ${fmt(b0, 1)}) = ${fmt(priorMean * 100, 2)}%`, "Starting belief before observing new data."],
            ["Step 2 · Conjugate Beta-Binomial Update", `α₁ = ${fmt(a0, 1)} + ${fmt(k, 1)} = ${fmt(a1, 1)}   |   β₁ = ${fmt(b0, 1)} + ${fmt(f, 1)} = ${fmt(b1, 1)}`, "Add observed successes directly to α₀ and failures directly to β₀."],
            ["Step 3 · Posterior Expected Rate", `E[θ | data] = ${fmt(a1, 1)} / ${fmt(a1 + b1, 1)} = ${fmt(postMean * 100, 2)}%`, "Data smoothly pulls your prior toward the observed sample rate."],
            ["Step 4 · Exact Equal-Tail 95% Credible Interval", `I⁻¹(0.025; ${fmt(a1, 1)}, ${fmt(b1, 1)}) = ${fmt(lo, 5)}  to  I⁻¹(0.975) = ${fmt(hi, 5)}`, `Given your prior and data, there is a direct 95% probability θ lies in [${fmt(lo * 100, 2)}%, ${fmt(hi * 100, 2)}%].`],
          ],
        };
      },
    },
  ];

  let activeId = SOLVERS[0].id;
  let values = {};
  let lastResult = null;

  const probList = document.getElementById("probList");
  const dWingBadge = document.getElementById("dWingBadge");
  const dCourseBadge = document.getElementById("dCourseBadge");
  const dTitle = document.getElementById("dTitle");
  const dFormula = document.getElementById("dFormula");
  const paramInputs = document.getElementById("paramInputs");
  const dAnswerVal = document.getElementById("dAnswerVal");
  const stepsList = document.getElementById("stepsList");
  const dTrapText = document.getElementById("dTrapText");
  const dLabLink = document.getElementById("dLabLink");
  const copyWorkBtn = document.getElementById("copyWorkBtn");
  const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");
  const slvStatus = document.getElementById("slvStatus");

  function setStatus(msg) {
    if (slvStatus) slvStatus.textContent = msg;
  }

  function getSolver() {
    return SOLVERS.find((s) => s.id === activeId) || SOLVERS[0];
  }

  function resetValuesFor(solver) {
    values = {};
    solver.fields.forEach((f) => { values[f.key] = f.def; });
  }

  function renderSolution() {
    const s = getSolver();
    const res = s.solve(values);
    lastResult = res;
    dAnswerVal.textContent = res.answer;

    stepsList.textContent = "";
    res.steps.forEach(([head, math, plain]) => {
      const li = document.createElement("li");
      li.className = "step-card";
      const h = document.createElement("div");
      h.className = "step-head";
      h.textContent = head;
      const m = document.createElement("p");
      m.className = "step-math";
      m.textContent = math;
      const p = document.createElement("p");
      p.className = "step-plain";
      p.textContent = plain;
      li.append(h, m, p);
      stepsList.appendChild(li);
    });
  }

  function renderStage() {
    const s = getSolver();
    const w = WINGS[s.wing];
    dWingBadge.textContent = w.label;
    dWingBadge.style.borderColor = w.color;
    dWingBadge.style.color = w.color;
    dCourseBadge.textContent = s.course;
    dTitle.textContent = s.name;
    dFormula.textContent = s.formula;
    dTrapText.textContent = s.trap;
    dLabLink.href = w.lab;
    dLabLink.textContent = `Visualize Live in ${w.label} →`;

    paramInputs.textContent = "";
    s.fields.forEach((f) => {
      const wrap = document.createElement("div");
      wrap.className = "param-field";
      const lbl = document.createElement("label");
      lbl.htmlFor = `param-${f.key}`;
      lbl.textContent = f.label;
      const inp = document.createElement("input");
      inp.id = `param-${f.key}`;
      inp.type = "number";
      inp.step = String(f.step);
      inp.value = String(values[f.key]);
      inp.addEventListener("input", () => {
        const num = parseFloat(inp.value);
        if (Number.isFinite(num)) {
          values[f.key] = num;
          renderSolution();
        }
      });
      wrap.append(lbl, inp);
      paramInputs.appendChild(wrap);
    });

    renderSolution();
  }

  function renderRail() {
    probList.textContent = "";
    SOLVERS.forEach((s) => {
      const w = WINGS[s.wing];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prob-btn" + (s.id === activeId ? " is-active" : "");
      btn.style.setProperty("--p-accent", w.color);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", s.id === activeId ? "true" : "false");
      btn.setAttribute("data-solver-id", s.id);

      const wg = document.createElement("span");
      wg.className = "prob-wing";
      wg.textContent = `${w.label} · ${s.course}`;
      const nm = document.createElement("span");
      nm.className = "prob-name";
      nm.textContent = s.name;

      btn.append(wg, nm);
      btn.addEventListener("click", () => {
        activeId = s.id;
        resetValuesFor(s);
        try {
          const u = new URL(window.location.href);
          u.searchParams.set("solver", s.id);
          window.history.replaceState({}, "", u.toString());
        } catch (_) {}
        renderRail();
        renderStage();
      });
      probList.appendChild(btn);
    });
  }

  copyWorkBtn.addEventListener("click", () => {
    const s = getSolver();
    if (!lastResult) return;
    const lines = [
      `# ${s.name} (${s.course})`,
      `**Formula:** \`${s.formula}\``,
      `**Result:** ${lastResult.answer}`,
      "",
      ...lastResult.steps.map(([h, m, p]) => `### ${h}\n- \`${m}\`\n- ${p}`),
      "",
      `> **Common Exam Trap:** ${s.trap}`,
      "",
      "Generated free at https://northstarprime.net/stem-trilogy/solver/",
    ];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join("\n")).catch(() => {});
    }
    setStatus(`Copied worked step-by-step proof for ${s.name}!`);
  });

  resetDefaultsBtn.addEventListener("click", () => {
    const s = getSolver();
    resetValuesFor(s);
    renderStage();
    setStatus(`Reset ${s.name} to default textbook example.`);
  });

  const params = new URLSearchParams(window.location.search);
  const sParam = (params.get("solver") || "").trim().toLowerCase();
  if (sParam && SOLVERS.some((s) => s.id === sParam)) activeId = sParam;

  resetValuesFor(getSolver());
  window.NspEquationSolver = { SOLVERS, getActiveId: () => activeId };
  renderRail();
  renderStage();
})();
