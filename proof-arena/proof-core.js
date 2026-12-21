/* PRISM Proof & Derivation Arena Core Verification Engine
 * Formal step-order + axiom justification checker, Spot-the-Flaw fallacy bank,
 * and deterministic Classroom Proof Sprint generator.
 * Dual-exported for browser (window.NspProofCore) and Node unit tests (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.NspProofCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const PROOFS = [
    {
      id: "CALC_01",
      code: "CALC 01",
      short: "Derivative of x²",
      title: "First-Principles Derivative of f(x) = x²",
      theorem: "Prove: d/dx [x²] = 2x directly from the limit definition of a derivative.",
      strategy: "Expand the binomial (x + h)², cancel x² in the numerator, factor out h (valid because h ≠ 0 inside the limit), and only then evaluate h → 0.",
      rules: ["Limit Definition", "Binomial Expansion", "Cancel & Factor h ≠ 0", "Direct Limit Evaluation (h → 0)"],
      steps: [
        { sid: "s1", math: "f'(x) = lim_{h→0} [ (x + h)² − x² ] / h", rule: "Limit Definition" },
        { sid: "s2", math: "= lim_{h→0} [ x² + 2xh + h² − x² ] / h", rule: "Binomial Expansion" },
        { sid: "s3", math: "= lim_{h→0} [ h(2x + h) ] / h = lim_{h→0} (2x + h)", rule: "Cancel & Factor h ≠ 0" },
        { sid: "s4", math: "= 2x + 0 = 2x   ∎", rule: "Direct Limit Evaluation (h → 0)" }
      ],
      initialOrder: [2, 0, 3, 1]
    },
    {
      id: "CALC_02",
      code: "CALC 02",
      short: "Integration by Parts",
      title: "Derive Integration by Parts from the Product Rule",
      theorem: "Prove: ∫ u dv = u·v − ∫ v du for differentiable functions u(x), v(x).",
      strategy: "Start with the Product Rule for d/dx(uv), integrate both sides with respect to x, apply the Fundamental Theorem of Calculus to the left side, and isolate ∫ u dv.",
      rules: ["Product Rule", "Integrate Both Sides", "Fundamental Theorem of Calculus", "Algebraic Isolation"],
      steps: [
        { sid: "s1", math: "d/dx [u(x)·v(x)] = u'(x)·v(x) + u(x)·v'(x)", rule: "Product Rule" },
        { sid: "s2", math: "∫ d/dx [u·v] dx = ∫ v·u' dx + ∫ u·v' dx", rule: "Integrate Both Sides" },
        { sid: "s3", math: "u·v = ∫ v du + ∫ u dv", rule: "Fundamental Theorem of Calculus" },
        { sid: "s4", math: "∫ u dv = u·v − ∫ v du   ∎", rule: "Algebraic Isolation" }
      ],
      initialOrder: [1, 3, 0, 2]
    },
    {
      id: "LINALG_01",
      code: "LINALG 01",
      short: "det(A⁻¹) = 1/det(A)",
      title: "Determinant of an Invertible Matrix Inverse",
      theorem: "Prove: If A is invertible (A·A⁻¹ = I), then det(A) ≠ 0 and det(A⁻¹) = 1 / det(A).",
      strategy: "Begin with A·A⁻¹ = I, apply det() to both sides using multiplicativity det(AB) = det(A)det(B), substitute det(I) = 1, and divide safely by nonzero det(A).",
      rules: ["Definition of Matrix Inverse", "Multiplicativity of Determinant", "Identity Determinant det(I) = 1", "Nonzero Scalar Division"],
      steps: [
        { sid: "s1", math: "A · A⁻¹ = I", rule: "Definition of Matrix Inverse" },
        { sid: "s2", math: "det(A · A⁻¹) = det(A) · det(A⁻¹) = det(I)", rule: "Multiplicativity of Determinant" },
        { sid: "s3", math: "det(A) · det(A⁻¹) = 1  ⇒  det(A) ≠ 0", rule: "Identity Determinant det(I) = 1" },
        { sid: "s4", math: "det(A⁻¹) = 1 / det(A)   ∎", rule: "Nonzero Scalar Division" }
      ],
      initialOrder: [3, 1, 0, 2]
    },
    {
      id: "LINALG_02",
      code: "LINALG 02",
      short: "Symmetric Eigenvectors",
      title: "Orthogonality of Real Symmetric Eigenvectors",
      theorem: "Prove: If Aᵀ = A, Av₁ = λ₁v₁, Av₂ = λ₂v₂ with λ₁ ≠ λ₂, then v₁ · v₂ = 0.",
      strategy: "Compute λ₁(v₁ᵀv₂) = (Av₁)ᵀv₂, use (Av₁)ᵀ = v₁ᵀAᵀ and symmetry Aᵀ = A to move A onto v₂, subtract the two equal expressions, and divide by nonzero (λ₁ − λ₂).",
      rules: ["Eigenvalue Substitution", "Transpose & Symmetry (Aᵀ = A)", "Subtract Equal Forms", "Zero-Product Rule (λ₁ ≠ λ₂)"],
      steps: [
        { sid: "s1", math: "λ₁(v₁ᵀv₂) = (λ₁v₁)ᵀv₂ = (Av₁)ᵀv₂", rule: "Eigenvalue Substitution" },
        { sid: "s2", math: "= v₁ᵀAᵀv₂ = v₁ᵀ(Av₂) = λ₂(v₁ᵀv₂)", rule: "Transpose & Symmetry (Aᵀ = A)" },
        { sid: "s3", math: "(λ₁ − λ₂)(v₁ᵀv₂) = 0", rule: "Subtract Equal Forms" },
        { sid: "s4", math: "Since λ₁ ≠ λ₂,  v₁ᵀv₂ = v₁ · v₂ = 0   ∎", rule: "Zero-Product Rule (λ₁ ≠ λ₂)" }
      ],
      initialOrder: [1, 2, 0, 3]
    },
    {
      id: "PHYS_01",
      code: "PHYS 01",
      short: "Escape Velocity √(2GM/r)",
      title: "Derivation of Orbital Escape Velocity",
      theorem: "Prove: Minimum launch speed to escape planet mass M from radius r is v_esc = √(2GM/r).",
      strategy: "Set total mechanical energy E = K + U equal at launch (radius r) and at infinity (r → ∞, v_∞ = 0), cancel satellite mass m, and solve for v_esc.",
      rules: ["Conservation of Mechanical Energy", "Zero Energy Boundary at r → ∞", "Cancel Satellite Mass m", "Isolate v_esc"],
      steps: [
        { sid: "s1", math: "½ m v_esc² − G M m / r = ½ m v_∞² − G M m / ∞", rule: "Conservation of Mechanical Energy" },
        { sid: "s2", math: "½ m v_esc² − G M m / r = 0", rule: "Zero Energy Boundary at r → ∞" },
        { sid: "s3", math: "½ v_esc² = G M / r", rule: "Cancel Satellite Mass m" },
        { sid: "s4", math: "v_esc = √(2 G M / r)   ∎", rule: "Isolate v_esc" }
      ],
      initialOrder: [2, 3, 1, 0]
    },
    {
      id: "PHYS_02",
      code: "PHYS 02",
      short: "Work-Energy Theorem",
      title: "Work-Energy Theorem via Chain Rule",
      theorem: "Prove: W_net = ∫ F_net dx = ½mv_f² − ½mv_i² = ΔK.",
      strategy: "Substitute Newton's 2nd Law F = m(dv/dt), rewrite dv/dt = (dv/dx)(dx/dt) = v(dv/dx) via the Chain Rule, cancel dx to change limits to velocity, and integrate m v dv.",
      rules: ["Newton's 2nd Law (F = ma)", "Chain Rule (a = v dv/dx)", "Change of Variable to v", "Power-Rule Integration"],
      steps: [
        { sid: "s1", math: "W_net = ∫_{x_i}^{x_f} F_net dx = ∫_{x_i}^{x_f} m (dv/dt) dx", rule: "Newton's 2nd Law (F = ma)" },
        { sid: "s2", math: "= ∫_{x_i}^{x_f} m · v (dv/dx) dx", rule: "Chain Rule (a = v dv/dx)" },
        { sid: "s3", math: "= ∫_{v_i}^{v_f} m v dv", rule: "Change of Variable to v" },
        { sid: "s4", math: "= ½ m v_f² − ½ m v_i² = ΔK   ∎", rule: "Power-Rule Integration" }
      ],
      initialOrder: [3, 0, 2, 1]
    },
    {
      id: "DISC_01",
      code: "DISC 01",
      short: "Gauss Sum Induction",
      title: "Mathematical Induction for Σ k = n(n+1)/2",
      theorem: "Prove: For all integers n ≥ 1, 1 + 2 + … + n = n(n+1)/2.",
      strategy: "Verify base case n = 1, assume the formula holds for k (Inductive Hypothesis), add (k + 1) to both sides, and factor (k + 1) to obtain (k+1)(k+2)/2.",
      rules: ["Base Case (n = 1)", "Inductive Hypothesis (n = k)", "Add (k + 1) to Both Sides", "Factor (k + 1) to Close Induction"],
      steps: [
        { sid: "s1", math: "Base n = 1: LHS = 1, RHS = 1(2)/2 = 1  ✓", rule: "Base Case (n = 1)" },
        { sid: "s2", math: "Assume Σ_{i=1}^k i = k(k + 1) / 2 holds for some k ≥ 1", rule: "Inductive Hypothesis (n = k)" },
        { sid: "s3", math: "Σ_{i=1}^{k+1} i = k(k + 1)/2 + (k + 1)", rule: "Add (k + 1) to Both Sides" },
        { sid: "s4", math: "= (k + 1)(k + 2) / 2  ⇒  True ∀ n ≥ 1   ∎", rule: "Factor (k + 1) to Close Induction" }
      ],
      initialOrder: [1, 0, 3, 2]
    },
    {
      id: "DISC_02",
      code: "DISC 02",
      short: "Euclid Infinitely Many Primes",
      title: "Euclid's Proof by Contradiction of Infinite Primes",
      theorem: "Prove: There are infinitely many prime numbers.",
      strategy: "Assume for contradiction only finitely many primes p₁…p_k exist, construct N = p₁·p₂···p_k + 1, show none of p₁…p_k divides N (remainder 1), and deduce a new prime factor contradicts completeness.",
      rules: ["Assume Finite Prime List", "Construct N = (∏ p_i) + 1", "Remainder 1 Modulo Every p_i", "Fundamental Theorem of Arithmetic → Contradiction"],
      steps: [
        { sid: "s1", math: "Assume for contradiction only finitely many primes p₁, p₂, …, p_k exist.", rule: "Assume Finite Prime List" },
        { sid: "s2", math: "Define N = (p₁ · p₂ · … · p_k) + 1  (note N > 1).", rule: "Construct N = (∏ p_i) + 1" },
        { sid: "s3", math: "Dividing N by any p_i leaves remainder 1, so no p_i divides N.", rule: "Remainder 1 Modulo Every p_i" },
        { sid: "s4", math: "Yet N > 1 has a prime divisor q ∉ {p₁…p_k} — Contradiction!   ∎", rule: "Fundamental Theorem of Arithmetic → Contradiction" }
      ],
      initialOrder: [2, 0, 1, 3]
    }
  ];

  const FLAWS = [
    {
      id: "FLAW_01",
      title: "The Infamous '1 = 2' Proof",
      claim: "Claim: 1 = 2",
      badLine: 3,
      lines: [
        "Line 1: Let a = b (with a ≠ 0).",
        "Line 2: Multiply both sides by a:  a² = ab.",
        "Line 3: Subtract b² and factor:  (a − b)(a + b) = b(a − b).",
        "Line 4: Divide both sides by (a − b):  a + b = b.",
        "Line 5: Since a = b, substitute to get 2b = b, so 2 = 1."
      ],
      explain: "Line 4 commits hidden DIVISION BY ZERO! Because Line 1 set a = b, the factor (a − b) equals 0 — dividing by 0 destroys logical equivalence."
    },
    {
      id: "FLAW_02",
      title: "The '−1 = +1' Complex Root Trap",
      claim: "Claim: −1 = +1",
      badLine: 2,
      lines: [
        "Line 1: By definition of the imaginary unit, i = √(−1).",
        "Line 2: Therefore, −1 = i² = √(−1) · √(−1).",
        "Line 3: Combine under one radical:  √(−1) · √(−1) = √((−1)·(−1)).",
        "Line 4: Simplify inside the radical:  √((−1)·(−1)) = √(1) = +1.",
        "Line 5: Hence −1 = +1."
      ],
      explain: "Line 3 misapplies √a · √b = √(ab)! That real-number identity ONLY holds when at least one of a, b is nonnegative — it fails when both a < 0 and b < 0."
    },
    {
      id: "FLAW_03",
      title: "Negative Area Under Positive 1/x²",
      claim: "Claim: ∫_{-1}^{1} (1/x²) dx = −2",
      badLine: 1,
      lines: [
        "Line 1: Notice d/dx (−1/x) = +1/x² for x ≠ 0.",
        "Line 2: By the Fundamental Theorem of Calculus: ∫_{-1}^{1} x⁻² dx = [−1/x]_{-1}^{1}.",
        "Line 3: Evaluate endpoints: (−1/1) − (−1/(−1)) = −1 − 1 = −2.",
        "Line 4: Therefore a strictly positive curve has negative area −2!"
      ],
      explain: "Line 2 violates the continuity hypothesis of the Fundamental Theorem of Calculus! 1/x² blows up to +∞ at x = 0 inside [−1, 1] — splitting into improper integrals proves it diverges to +∞."
    },
    {
      id: "FLAW_04",
      title: "Matrix Binomial Square Illusion",
      claim: "Claim: For all n×n matrices A, B, (A + B)² = A² + 2AB + B²",
      badLine: 2,
      lines: [
        "Line 1: By definition of matrix square, (A + B)² = (A + B)(A + B).",
        "Line 2: Distribute matrix multiplication:  A² + AB + BA + B².",
        "Line 3: Combine like middle terms:  AB + BA = 2AB.",
        "Line 4: Therefore (A + B)² = A² + 2AB + B²."
      ],
      explain: "Line 3 falsely assumes matrix multiplication commutes! In general AB ≠ BA, so AB + BA CANNOT collapse to 2AB unless A and B specifically commute."
    }
  ];

  function verifyProof(proofId, userStepIds, userRules) {
    const pf = PROOFS.find(function (p) { return p.id === proofId; });
    if (!pf) return { valid: false, orderOk: false, rulesOk: false, stepChecks: [] };
    const stepChecks = pf.steps.map(function (expected, idx) {
      const idMatch = userStepIds[idx] === expected.sid;
      const ruleMatch = userRules[idx] === expected.rule;
      return { idx: idx, idMatch: idMatch, ruleMatch: ruleMatch, ok: idMatch && ruleMatch };
    });
    const orderOk = stepChecks.every(function (c) { return c.idMatch; });
    const rulesOk = stepChecks.every(function (c) { return c.ruleMatch; });
    return { valid: orderOk && rulesOk, orderOk: orderOk, rulesOk: rulesOk, stepChecks: stepChecks };
  }

  function checkFlaw(flawId, pickedLineIdx) {
    const fl = FLAWS.find(function (f) { return f.id === flawId; });
    if (!fl) return { caught: false, explain: "" };
    return { caught: Number(pickedLineIdx) === fl.badLine, badLine: fl.badLine, explain: fl.explain };
  }

  function mulberry32(seed) {
    let a = (Number(seed) || 202621) >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const SPRINT_BANK = [
    {
      topic: "PROOF BY CONTRADICTION",
      prompt: "In Euclid's proof of infinitely many primes, why can none of p₁…p_k divide N = (p₁·p₂···p_k) + 1?",
      choices: [
        "Every p_i leaves remainder 1 upon dividing N",
        "N is guaranteed to be a prime number itself",
        "N is always even",
        "Primes never divide numbers larger than their product"
      ],
      answerIdx: 0,
      explain: "N ≡ 1 (mod p_i) for every i. (Note: N itself need not be prime — e.g., 2·3·5·7·11·13 + 1 = 30031 = 59 × 509 — its prime factor is simply new!)"
    },
    {
      topic: "INDUCTION HYGIENE",
      prompt: "Why does the inductive step (P(k) ⇒ P(k+1)) ALONE fail to prove a statement for all n ≥ 1?",
      choices: [
        "Without a verified Base Case, the domino chain never starts (e.g. P(n): n = n + 1 has a valid inductive step!)",
        "Induction only works for even integers",
        "The base case must be tested at n = 100",
        "Inductive steps are never allowed to use algebra"
      ],
      answerIdx: 0,
      explain: "If k = k + 1, adding 1 gives k + 1 = k + 2 — a valid inductive step for a FALSE statement! The Base Case anchors truth."
    },
    {
      topic: "FTC CONTINUITY TRAP",
      prompt: "Why does applying [−1/x]_{-1}^{1} to ∫_{-1}^{1} (1/x²) dx yield the absurd negative value −2?",
      choices: [
        "1/x² has an infinite discontinuity at x = 0 inside [−1, 1], violating FTC's continuity condition",
        "The antiderivative of 1/x² is ln(x²)",
        "Definite integrals of even functions are always zero",
        "Negative lower limits always invert the sign"
      ],
      answerIdx: 0,
      explain: "FTC Part 2 requires f(x) to be continuous on the entire closed interval [a, b]. Splitting at x = 0 reveals divergence to +∞."
    },
    {
      topic: "MATRIX INVERTIBILITY",
      prompt: "From A · A⁻¹ = I, which determinant identity proves det(A) cannot be zero?",
      choices: [
        "det(A)·det(A⁻¹) = det(I) = 1, and 0 times any finite scalar can never equal 1",
        "det(A + A⁻¹) = det(A) + det(A⁻¹)",
        "det(A⁻¹) = −det(A)",
        "det(I) = 0 for every dimension"
      ],
      answerIdx: 0,
      explain: "Multiplicativity det(AB) = det(A)det(B) gives det(A)det(A⁻¹) = 1, immediately proving det(A) ≠ 0 and det(A⁻¹) = 1/det(A)."
    },
    {
      topic: "SYMMETRIC EIGENVECTORS",
      prompt: "In proving eigenvectors v₁, v₂ (with λ₁ ≠ λ₂) of a real symmetric matrix are orthogonal, where is symmetry Aᵀ = A used?",
      choices: [
        "To rewrite (Av₁)ᵀv₂ = v₁ᵀAᵀv₂ as v₁ᵀ(Av₂) so A shifts onto v₂",
        "To assume λ₁ = λ₂",
        "To claim every symmetric matrix equals I",
        "To cancel v₁ᵀ from both sides"
      ],
      answerIdx: 0,
      explain: "Symmetry Aᵀ = A lets A hop across the inner product from v₁ to v₂, producing (λ₁ − λ₂)(v₁ᵀv₂) = 0."
    },
    {
      topic: "ESCAPE VELOCITY ENERGY",
      prompt: "Why does orbital escape velocity v_esc = √(2GM/r) NOT depend on the rocket's mass m?",
      choices: [
        "Both kinetic energy ½mv² and gravitational potential −GMm/r scale linearly with m, so m cancels out",
        "Gravity disappears above 100 km",
        "Spacecraft mass becomes negative in orbit",
        "Potential energy depends on m² while kinetic depends on m"
      ],
      answerIdx: 0,
      explain: "In ½mv_esc² − GMm/r = 0, every term carries one factor of m (equivalence of inertial & gravitational mass), so m cancels cleanly."
    }
  ];

  function buildSprint(seed) {
    const rng = mulberry32(seed);
    const qs = SPRINT_BANK.map(function (q) {
      const tagged = q.choices.map(function (txt, idx) { return { txt: txt, ok: idx === q.answerIdx }; });
      for (let i = tagged.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = tagged[i]; tagged[i] = tagged[j]; tagged[j] = tmp;
      }
      return {
        topic: q.topic, prompt: q.prompt, explain: q.explain,
        choices: tagged.map(function (x) { return x.txt; }),
        answerIdx: tagged.findIndex(function (x) { return x.ok; })
      };
    });
    for (let i = qs.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = qs[i]; qs[i] = qs[j]; qs[j] = tmp;
    }
    return qs;
  }

  return { PROOFS, FLAWS, verifyProof, checkFlaw, buildSprint };
});
