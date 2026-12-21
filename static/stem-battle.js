/**
 * NorthStar PRISM STEM — Deterministic Seeded Classroom Boss Battle Arena (?battle=SEED)
 * + Print-Friendly Teacher Answer Key Drawer
 *
 * Mounts automatically into <section id="classroom-arena" data-battle-domain="science|cs|bio">
 * Uses deterministic mulberry32 PRNG so every student entering the same ?battle=SEED gets
 * the exact same 6-question tournament round in the exact same order.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.NspStemBattle = api;
    if (typeof document !== "undefined") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => api.autoMount());
      } else {
        api.autoMount();
      }
    }
  }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function hashSeed(seedVal) {
    const str = String(seedVal || "777888").trim().toUpperCase();
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    let t = a >>> 0;
    return function () {
      t = (t + 0x6d2b79f5) >>> 0;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  const QUESTION_BANK = {
    math: {
      title: "AP & College Mathematics Classroom Boss Battle",
      subtitle: "AP Calculus AB/BC, Linear Algebra, DiffEq, Probability & Quantum Math — Share one Seed URL for synchronous class rounds.",
      accent: "#FF2A85",
      questions: [
        {
          id: "math-01",
          topic: "Fundamental Theorem of Calculus",
          prompt: "If F(x) = ∫[0 to x] cos(t²) dt, what is the exact derivative F'(x)?",
          choices: [
            "sin(x²)",
            "cos(x²)",
            "−2x·sin(x²)",
            "cos(x²) / (2x)"
          ],
          answer: 1,
          rationale: "By Part 1 of the Fundamental Theorem of Calculus, differentiating an integral with upper limit x recovers the integrand evaluated at x: F'(x) = cos(x²)."
        },
        {
          id: "math-02",
          topic: "Riemann Sum Convergence",
          prompt: "As the number of equal subintervals n → ∞ for a continuous function f(x) on [a, b], what happens to the Midpoint Riemann Sum approximation?",
          choices: [
            "It diverges to infinity",
            "It converges to the exact signed area ∫[a to b] f(x) dx",
            "It converges to the derivative f'(b) − f'(a)",
            "It depends strictly on whether n is even or odd"
          ],
          answer: 1,
          rationale: "For any continuous function on a closed interval [a, b], left, right, and midpoint Riemann sums all converge to the exact definite integral as Δx = (b−a)/n → 0."
        },
        {
          id: "math-03",
          topic: "Determinant & Rank Collapse",
          prompt: "Geometrically, what does a 2×2 matrix A with determinant det(A) = 0 and at least one nonzero column do to the 2D plane?",
          choices: [
            "Rotates the plane smoothly by 90°",
            "Squashes all of 2D space flat onto a 1D line (Rank-1 collinearity, zero signed area)",
            "Doubles every vector's length",
            "Reflects space across the y-axis while preserving area"
          ],
          answer: 1,
          rationale: "The absolute value |det(A)| is the area scaling factor of the unit square; det(A) = 0 with nonzero columns means î and ĵ land on the same 1D line (Rank 1, non-invertible)."
        },
        {
          id: "math-04",
          topic: "Eigenvectors Explained",
          prompt: "A nonzero vector v is an eigenvector of matrix A with real eigenvalue λ = 3 when:",
          choices: [
            "A rotates v by 3 radians",
            "A·v = 3·v — the vector stays on its exact original line and simply scales by 3×",
            "det(A) equals 3",
            "v is strictly orthogonal to every column of A"
          ],
          answer: 1,
          rationale: "Eigenvectors are the special invariant directions that a linear transformation stretches or flips (A·v = λ·v) without rotating off their span."
        },
        {
          id: "math-05",
          topic: "Euler's Identity & Fourier",
          prompt: "In the complex plane, multiplying any complex number z by e^(i·θ) = cos(θ) + i·sin(θ) geometrically performs what operation?",
          choices: [
            "Scales |z| by e^θ without rotating",
            "Rotates z counterclockwise by angle θ radians while preserving its length |z|",
            "Shifts z right by θ units",
            "Projects z onto the real axis"
          ],
          answer: 1,
          rationale: "Because |e^(iθ)| = √(cos²θ + sin²θ) = 1, multiplying by e^(iθ) adds θ to the angle (pure rotation), which is why spinning complex circles build Fourier epicycles."
        },
        {
          id: "math-06",
          topic: "Gradient Descent Direction",
          prompt: "For a smooth 3D loss surface f(x, y), the gradient vector ∇f = (∂f/∂x, ∂f/∂y) always points in which direction?",
          choices: [
            "Straight downhill toward the global minimum",
            "Tangent to the level contour curve",
            "Straight uphill along the direction of steepest ascent (so optimization steps along −∇f)",
            "Always parallel to the x-axis"
          ],
          answer: 2,
          rationale: "Directional derivative D_u f = ∇f · u is maximized when u aligns with +∇f (steepest ascent) and minimized along −∇f (steepest descent)."
        },
        {
          id: "math-07",
          topic: "Taylor Series Radius of Convergence",
          prompt: "The Maclaurin series for ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... converges only inside what interval around center a = 0?",
          choices: [
            "All real numbers (−∞, ∞)",
            "(−1, 1] — it explodes beyond radius R = 1 because of the vertical asymptote at x = −1",
            "[0, ∞) only",
            "(−π, π)"
          ],
          answer: 1,
          rationale: "The distance from center a = 0 to the singularity at x = −1 sets the radius of convergence R = 1 (converging conditionally at x = 1 and diverging at x = −1)."
        },
        {
          id: "math-08",
          topic: "Central Limit Theorem (Galton Board)",
          prompt: "Dropping 500 independent orbs through a 12-row fair Galton pegboard produces a histogram closely matching a Normal Bell Curve with mean μ = n·p and standard deviation σ =:",
          choices: [
            "n·p",
            "√(n·p·(1 − p))",
            "n·(1 − p)",
            "p / √n"
          ],
          answer: 1,
          rationale: "Each orb's final bin is a Binomial(n, p) sum of n independent coin flips with variance np(1−p), so σ = √(np(1−p)), approaching Normal(μ, σ) by the CLT."
        },
        {
          id: "math-09",
          topic: "Bayes Base-Rate Paradox",
          prompt: "A rare disease affects 1% of people. A test has 95% sensitivity (true positive rate) and 5% false-positive rate. If a random person tests positive, roughly what is P(Disease | +)?",
          choices: [
            "~95%",
            "~16% — because 5% false alarms across the 99% healthy population outnumber true positives 5-to-1!",
            "~50%",
            "~1%"
          ],
          answer: 1,
          rationale: "Out of 1,000 people: ~9.5 true positives vs ~49.5 false positives → P(Disease | +) = 9.5 / (9.5 + 49.5) ≈ 16.1%."
        },
        {
          id: "math-10",
          topic: "Differential Equations & Bifurcation",
          prompt: "In a 2D spiral system with stability parameter τ, crossing τ from negative (τ < 0) to positive (τ > 0) turns an attracting spiral sink into:",
          choices: [
            "A strictly faster sink",
            "An unstable repelling spiral source (a qualitative stability flip / bifurcation)",
            "A constant zero vector field everywhere",
            "A straight horizontal line"
          ],
          answer: 1,
          rationale: "The real part of the complex eigenvalues flips sign from Re(λ) < 0 (exponentially decaying inward) to Re(λ) > 0 (exponentially spiraling outward)."
        },
        {
          id: "math-11",
          topic: "Quantum Hadamard Superposition",
          prompt: "Applying the quantum Hadamard gate H to basis state |0⟩ produces (|0⟩ + |1⟩)/√2. Measuring this qubit in the computational basis yields:",
          choices: [
            "100% probability of |0⟩",
            "50% probability of |0⟩ and 50% probability of |1⟩ (equator of the Bloch sphere)",
            "75% |0⟩ and 25% |1⟩",
            "A classical value of 0.5"
          ],
          answer: 1,
          rationale: "Born's Rule squares amplitude magnitudes: |1/√2|² = 1/2 = 50% for both |0⟩ and |1⟩."
        },
        {
          id: "math-12",
          topic: "Double-Slit Destructive Interference",
          prompt: "Two coherent waves of equal amplitude arrive at the center screen with a relative phase shift of φ = π radians (180°). What happens to the combined intensity?",
          choices: [
            "Intensity doubles",
            "Intensity quadruples",
            "Complete destructive interference — amplitudes cancel cleanly to zero (dark fringe)",
            "Frequency doubles"
          ],
          answer: 2,
          rationale: "At φ = π, cos(π/2) = 0 (or e^(i·0) + e^(iπ) = 1 − 1 = 0), producing a completely dark interference fringe."
        }
      ]
    },

    science: {
      title: "Physics & Chemistry Classroom Boss Battle",
      subtitle: "AP Physics 1/2/C & AP Chemistry — Share one Seed URL so the entire class races the exact same 6 questions.",
      accent: "#00E5FF",
      questions: [
        {
          id: "sci-01",
          topic: "Orbital Mechanics",
          prompt: "A satellite moves in an elliptical orbit around Earth. At perigee (closest approach), how do its orbital speed and specific angular momentum compare to apogee?",
          choices: [
            "Speed is faster; angular momentum is conserved (equal)",
            "Both speed and angular momentum are larger at perigee",
            "Speed is slower; angular momentum is conserved",
            "Both speed and angular momentum are smaller at perigee"
          ],
          answer: 0,
          rationale: "Gravity is a central force (zero torque about Earth's center), so angular momentum L = mvr sin(θ) stays constant; smaller radius r at perigee therefore requires higher orbital speed v (Kepler's 2nd Law)."
        },
        {
          id: "sci-02",
          topic: "Electrostatics & Faraday Cage",
          prompt: "In electrostatic equilibrium, where is the electric field strictly zero inside a hollow metallic conductor (assuming NO charge is placed inside the cavity)?",
          choices: [
            "Only on the outer surface of the metal",
            "Inside the conducting metal AND throughout the charge-free hollow cavity",
            "Only at the exact geometric center of the cavity",
            "Nowhere unless grounded to Earth"
          ],
          answer: 1,
          rationale: "Free charges rearrange on the outer surface until E = 0 inside the conductor material; by Gauss's Law with zero enclosed charge inside an empty cavity, E = 0 everywhere inside the cavity too."
        },
        {
          id: "sci-03",
          topic: "Snell's Law & Fiber Optics",
          prompt: "Total Internal Reflection (TIR) inside a glass fiber-optic core (n₁ = 1.50) surrounded by cladding (n₂ = 1.40) can ONLY occur when light travels:",
          choices: [
            "From lower index (cladding) into higher index (core) at any angle",
            "From higher index (core) toward lower index (cladding) at an angle exceeding the critical angle θc = arcsin(n₂/n₁)",
            "Perpendicular (0°) to the core-cladding boundary",
            "At wavelengths strictly longer than infrared"
          ],
          answer: 1,
          rationale: "TIR requires n₁ > n₂ and incident angle θ₁ > θc = arcsin(n₂/n₁), forcing 100% reflection back into the fiber core."
        },
        {
          id: "sci-04",
          topic: "Ideal Gas & Kinetic Theory",
          prompt: "A sealed rigid car tire cools from 300 K to 270 K on a winter night (fixed volume V and moles n). What happens to its absolute pressure P and average molecular translational kinetic energy?",
          choices: [
            "Both drop by 10% because P ∝ T and KE_avg = (3/2)k_B T",
            "Pressure stays constant while kinetic energy drops by 10%",
            "Pressure drops by 50% while kinetic energy stays constant",
            "Both increase by 10% because gas molecules pack closer"
          ],
          answer: 0,
          rationale: "At fixed V and n, PV = nRT gives P ∝ T (Kelvin), and kinetic theory gives KE_avg = (3/2)k_B T — so a 10% drop in Kelvin temperature reduces both by 10%."
        },
        {
          id: "sci-05",
          topic: "Le Chatelier Equilibrium",
          prompt: "Consider the gas-phase equilibrium A(g) + B(g) ⇌ C(g) + D(g) (2 moles gas on each side). Compressing the reactor volume at constant temperature causes the equilibrium position to:",
          choices: [
            "Shift strongly toward products (right)",
            "Shift strongly toward reactants (left)",
            "Remain unchanged (Δn_gas = 0, so Q still equals K)",
            "Double the equilibrium constant K"
          ],
          answer: 2,
          rationale: "Volume compression increases all gas partial pressures by the same factor; when moles of gas are equal on both sides (2 vs 2), the factor cancels out of Q, producing zero net shift (and K depends only on temperature)."
        },
        {
          id: "sci-06",
          topic: "Exothermic Equilibrium",
          prompt: "In an exothermic reaction (ΔH < 0) at equilibrium, raising the temperature causes the equilibrium constant K to:",
          choices: [
            "Increase, favoring products",
            "Decrease, shifting the reaction toward reactants",
            "Stay strictly constant while only speeding up the reaction",
            "Drop instantly to zero"
          ],
          answer: 1,
          rationale: "Treating heat as a product in an exothermic reaction, raising temperature shifts equilibrium toward reactants and decreases K (van 't Hoff equation)."
        },
        {
          id: "sci-07",
          topic: "Radiocarbon Dating",
          prompt: "An ancient wooden artifact retains 25% of its original Carbon-14 (t½ ≈ 5,730 yr). What is its uncalibrated radiocarbon age, and why do archaeologists also apply IntCal calibration?",
          choices: [
            "2,865 yr; to correct for Earth's gravity",
            "11,460 yr (2 half-lives); because atmospheric ¹⁴C/¹²C ratios varied over millennia",
            "22,920 yr (4 half-lives); because the half-life changes with temperature",
            "5,730 yr (1 half-life); no calibration is ever needed"
          ],
          answer: 1,
          rationale: "25% = (1/2)² corresponds to 2 half-lives = 11,460 uncalibrated radiocarbon years; tree-ring/coral IntCal curves convert radiocarbon years to true calendar years by accounting for historical atmospheric ¹⁴C fluctuations."
        },
        {
          id: "sci-08",
          topic: "Escape Velocity",
          prompt: "Escape velocity from a planet's surface is v_esc = √(2GM/R). If a second planet has the same radius R but 4× the mass M, its escape velocity is:",
          choices: [
            "4× larger",
            "2× larger",
            "1.41× larger",
            "Unchanged"
          ],
          answer: 1,
          rationale: "Because v_esc scales with √M, quadrupling mass M multiplies escape velocity by √4 = 2."
        },
        {
          id: "sci-09",
          topic: "Maxwell-Boltzmann Speeds",
          prompt: "At the exact same temperature T = 300 K, how does the root-mean-square (rms) speed of Helium (4 g/mol) compare to Neon (20 g/mol) or Oxygen O₂ (32 g/mol)?",
          choices: [
            "All gases at 300 K have the exact same molecular speed",
            "Lighter Helium moves significantly faster because v_rms = √(3RT/M)",
            "Heavier O₂ moves faster because it carries more momentum",
            "Molecular speed depends only on pressure, not molar mass"
          ],
          answer: 1,
          rationale: "At equal temperature, all ideal gases share the same average translational kinetic energy ½mv² = (3/2)k_B T, so lighter molecules (smaller M) must travel faster: v_rms ∝ 1/√M."
        },
        {
          id: "sci-10",
          topic: "Catalysts & Equilibrium",
          prompt: "Adding a catalyst to a reversible chemical reaction at equilibrium:",
          choices: [
            "Shifts equilibrium toward products by lowering ΔH",
            "Lowers activation energy Ea equally for forward and reverse paths, reaching equilibrium faster without changing K",
            "Increases only the forward rate constant k_f",
            "Raises the equilibrium yield permanently"
          ],
          answer: 1,
          rationale: "A catalyst provides a lower-Ea pathway for BOTH forward and reverse reactions equally, leaving ΔG° and the equilibrium constant K completely unchanged."
        },
        {
          id: "sci-11",
          topic: "Coulomb Inverse-Square Law",
          prompt: "Two point charges are moved to 3× their original separation distance. What happens to the magnitude of the electrostatic force between them?",
          choices: [
            "It drops to 1/3",
            "It drops to 1/9",
            "It drops to 1/6",
            "It triples"
          ],
          answer: 1,
          rationale: "Coulomb's Law F = k|q₁q₂|/r² is an inverse-square law, so tripling r multiplies force by 1/3² = 1/9."
        },
        {
          id: "sci-12",
          topic: "Wave Refraction",
          prompt: "When a light ray enters water (n = 1.33) from air (n = 1.00), which wave property remains strictly constant across the boundary?",
          choices: [
            "Wavelength λ",
            "Wave speed v",
            "Frequency f",
            "Angle relative to the normal"
          ],
          answer: 2,
          rationale: "Wave frequency f is set by the source and stays constant across media; entering higher-n water slows speed v = c/n and shortens wavelength λ = v/f proportionally."
        }
      ]
    },

    cs: {
      title: "CS, Algorithms & AI Classroom Boss Battle",
      subtitle: "AP CS A / Data Structures / Intro ML — Share one Seed URL so every student tackles the exact same 6 problems.",
      accent: "#A855F7",
      questions: [
        {
          id: "cs-01",
          topic: "A* Search Optimality",
          prompt: "What condition on its heuristic h(n) guarantees that A* search finds the exact shortest (optimal) path in a graph with non-negative edge weights?",
          choices: [
            "h(n) must always overestimate the true remaining distance",
            "h(n) must be admissible — never overestimating the true remaining cost to the goal",
            "h(n) must equal zero on every node",
            "h(n) must be randomized on every step"
          ],
          answer: 1,
          rationale: "An admissible heuristic satisfies 0 ≤ h(n) ≤ h*(n), ensuring A* never skips a cheaper true path while still exploring far fewer nodes than blind Dijkstra."
        },
        {
          id: "cs-02",
          topic: "QuickSort Worst-Case",
          prompt: "Lomuto QuickSort (picking the last element as pivot) runs on an ALREADY SORTED array of n items. What is its comparison complexity?",
          choices: [
            "O(n) linear best-case",
            "O(n log n) guaranteed",
            "O(n²) quadratic worst-case (n(n−1)/2 comparisons!)",
            "O(log n)"
          ],
          answer: 2,
          rationale: "Choosing the last element of an already sorted array splits into sizes (n−1) and 0 every step, causing n(n−1)/2 = Θ(n²) comparisons (276 comparisons for n=24!), unlike MergeSort's guaranteed O(n log n)."
        },
        {
          id: "cs-03",
          topic: "MergeSort Stability & Guarantee",
          prompt: "Why do mission-critical systems often prefer MergeSort (or TimSort) over naive QuickSort when worst-case latency matters?",
          choices: [
            "MergeSort runs in O(n) time on all inputs",
            "MergeSort guarantees O(n log n) comparisons even on adversarial or already-sorted inputs and is stable",
            "MergeSort uses zero extra memory in every implementation",
            "MergeSort never compares elements"
          ],
          answer: 1,
          rationale: "MergeSort splits the array strictly in half at every level regardless of input ordering, guaranteeing O(n log n) worst-case time while preserving the relative order of equal keys."
        },
        {
          id: "cs-04",
          topic: "Neural Nets & XOR",
          prompt: "Why can a single-layer perceptron (one linear boundary w·x + b = 0) NEVER solve the 2D XOR classification problem?",
          choices: [
            "XOR has too many data points",
            "XOR is not linearly separable — no single straight line can divide (0,0),(1,1) from (0,1),(1,0)",
            "Perceptrons cannot use negative weights",
            "XOR requires at least 1,000 hidden layers"
          ],
          answer: 1,
          rationale: "XOR places positive and negative classes on opposite corners of a square; at least one nonlinear hidden layer (such as our 2→6→1 tanh MLP) is required to bend the feature space."
        },
        {
          id: "cs-05",
          topic: "Backpropagation Engine",
          prompt: "What fundamental calculus theorem powers backpropagation when computing ∂Loss/∂W₁ for hidden weights inside a neural network?",
          choices: [
            "Rolle's Theorem",
            "The Multivariable Chain Rule",
            "The Fundamental Theorem of Arithmetic",
            "L'Hôpital's Rule"
          ],
          answer: 1,
          rationale: "Backpropagation recursively applies the multivariable Chain Rule from the output loss backwards through each layer's activation derivative to compute exact weight gradients."
        },
        {
          id: "cs-06",
          topic: "RSA Public-Key Math",
          prompt: "In RSA encryption with primes p and q (modulus n = p·q), how are the public exponent e and private exponent d mathematically linked?",
          choices: [
            "e + d = n",
            "e · d ≡ 1 (mod φ(n)), where φ(n) = (p−1)(q−1)",
            "e · d = p + q",
            "d = n / e"
          ],
          answer: 1,
          rationale: "Euler's theorem guarantees (m^e)^d ≡ m^(ed) ≡ m (mod n) precisely when d is the modular multiplicative inverse of e modulo φ(n) = (p−1)(q−1)."
        },
        {
          id: "cs-07",
          topic: "Cryptographic Hash Avalanche",
          prompt: "What does the 'Avalanche Effect' mean for a cryptographic hash function like SHA-256?",
          choices: [
            "Longer inputs produce exponentially longer hash digests",
            "Flipping a single bit in the input flips roughly 50% of the output bits unpredictably",
            "Two similar passwords produce nearly identical hashes",
            "Hashes can be reversed quickly with the right key"
          ],
          answer: 1,
          rationale: "Strong cryptographic hashes map arbitrary inputs to fixed-size digests where a 1-bit input tweak diffuses across ~50% of output bits, preventing differential guessing."
        },
        {
          id: "cs-08",
          topic: "Big-O Growth Explosion",
          prompt: "Suppose an O(2ⁿ) exponential algorithm takes 1 millisecond for n = 20. Roughly how long does it take for n = 30 (just 10 more items)?",
          choices: [
            "1.5 milliseconds",
            "10 milliseconds",
            "~1.024 seconds (2¹⁰ = 1,024× slower!)",
            "100 milliseconds"
          ],
          answer: 2,
          rationale: "Each +1 in n doubles runtime for O(2ⁿ), so increasing n by 10 multiplies time by 2¹⁰ = 1,024×."
        },
        {
          id: "cs-09",
          topic: "Binary Search Complexity",
          prompt: "Searching a sorted array of 1,000,000 items with Binary Search requires at most approximately how many comparisons?",
          choices: [
            "~20 comparisons (⌈log₂ 1,000,000⌉)",
            "~1,000 comparisons",
            "~500,000 comparisons",
            "~100 comparisons"
          ],
          answer: 0,
          rationale: "Because 2²⁰ = 1,048,576, halving the search space each step narrows 1,000,000 elements down to 1 in at most 20 comparisons."
        },
        {
          id: "cs-10",
          topic: "Digital Logic: Full-Adder",
          prompt: "In a 1-bit binary Full-Adder with inputs A, B, and Carry-In (Cin), what Boolean expression produces the Sum bit S?",
          choices: [
            "A AND B AND Cin",
            "A XOR B XOR Cin",
            "A OR B OR Cin",
            "NOT (A AND B)"
          ],
          answer: 1,
          rationale: "Sum bit S = 1 when an odd number of inputs (1 or 3) are 1, which is exactly A ⊕ B ⊕ Cin; Carry-Out Cout = (A∧B) ∨ (Cin∧(A⊕B))."
        },
        {
          id: "cs-11",
          topic: "Dijkstra vs Negative Weights",
          prompt: "Why can standard Dijkstra's algorithm fail to find the shortest path if a graph contains NEGATIVE edge weights?",
          choices: [
            "Priority queues cannot store negative integers",
            "Once Dijkstra pops and finalizes a vertex, it assumes no later path can become shorter — which negative edges violate",
            "Dijkstra only works on trees",
            "Negative edges cause infinite loops only in A*"
          ],
          answer: 1,
          rationale: "Dijkstra's greedy finality proof relies on path lengths never decreasing when adding edges; negative edges break that invariant (requiring Bellman-Ford instead)."
        },
        {
          id: "cs-12",
          topic: "Hash Table Lookup",
          prompt: "What is the expected average-case lookup time of a well-sized hash table, and what is its worst-case if every key collides into one bucket?",
          choices: [
            "O(1) average, O(n) worst-case",
            "O(log n) average, O(1) worst-case",
            "O(n) average, O(n²) worst-case",
            "O(1) both average and worst-case always"
          ],
          answer: 0,
          rationale: "Uniform hashing gives O(1) expected lookup, but adversarial or poor hashing that chains all n keys into one bucket degrades lookup to an O(n) linear scan."
        }
      ]
    },

    bio: {
      title: "Biology, Genetics & Neuroscience Boss Battle",
      subtitle: "AP Biology, Molecular Genetics & Neurophysiology — Share one Seed URL for synchronous classroom rounds.",
      accent: "#10F5A8",
      questions: [
        {
          id: "bio-01",
          topic: "Transcription Polarity",
          prompt: "RNA Polymerase II reads the template DNA strand in which direction, and synthesizes the new mRNA strand in which direction?",
          choices: [
            "Reads 5'→3'; builds mRNA 5'→3'",
            "Reads 3'→5'; builds mRNA 5'→3'",
            "Reads 5'→3'; builds mRNA 3'→5'",
            "Reads 3'→5'; builds mRNA 3'→5'"
          ],
          answer: 1,
          rationale: "All nucleic acid polymerases add nucleotides exclusively to the free 3'-OH end (5'→3' synthesis), reading the antiparallel template strand 3'→5'."
        },
        {
          id: "bio-02",
          topic: "Genetic Code Mutations",
          prompt: "In human beta-globin (HBB), mutating codon GAG (Glu) → GAA (Glu) vs GAG → TAG (STOP) produces which pair of mutation classes?",
          choices: [
            "Missense and Silent",
            "Silent (Synonymous) and Nonsense (Premature STOP)",
            "Frameshift and Conservative Missense",
            "Both are Nonsense mutations"
          ],
          answer: 1,
          rationale: "GAG→GAA still encodes Glutamic acid (Silent wobble degeneracy), whereas GAG→UAG creates a premature termination codon (Nonsense truncation)."
        },
        {
          id: "bio-03",
          topic: "Sickle-Cell Molecular Cause",
          prompt: "Why does the single-letter Sickle-Cell mutation (GAG → GTG, Glu6Val) cause hemoglobin molecules to polymerize inside red blood cells?",
          choices: [
            "It inserts a premature stop codon at residue 6",
            "It replaces a polar, negatively charged Glutamic acid with a hydrophobic nonpolar Valine on the protein surface",
            "It deletes the entire beta-globin promoter",
            "It prevents iron from binding heme"
          ],
          answer: 1,
          rationale: "Exposing hydrophobic Valine on the exterior of deoxygenated HbS creates a sticky hydrophobic patch that aggregates into rigid fibers."
        },
        {
          id: "bio-04",
          topic: "Hardy-Weinberg Carriers",
          prompt: "In a large population in Hardy-Weinberg equilibrium, 4% of individuals express an autosomal recessive trait (aa). What percentage are heterozygous carriers (Aa)?",
          choices: [
            "16%",
            "32%",
            "48%",
            "64%"
          ],
          answer: 1,
          rationale: "q² = 0.04 → q = 0.20, so p = 1 − 0.20 = 0.80. Heterozygote frequency 2pq = 2(0.80)(0.20) = 0.32 (32%)."
        },
        {
          id: "bio-05",
          topic: "Heterozygote Advantage",
          prompt: "When heterozygotes have strictly higher fitness than both homozygotes (wAA = 0.85, wAa = 1.00, waa = 0.40), natural selection drives allele frequency p to:",
          choices: [
            "Fixation at p = 1.0",
            "Extinction at p = 0.0",
            "A stable polymorphic equilibrium p* = (1.00−0.40)/((1.00−0.85)+(1.00−0.40)) = 0.80",
            "Random oscillation between 0 and 1"
          ],
          answer: 2,
          rationale: "Balancing selection (overdominance) preserves BOTH alleles at exact interior equilibrium p* = s₂/(s₁ + s₂) = 0.60 / 0.75 = 0.80."
        },
        {
          id: "bio-06",
          topic: "Action Potential Ion Channels",
          prompt: "During a neuronal action potential, what directly causes the rapid depolarizing upstroke to ~+36 mV, and what directly drives repolarization?",
          choices: [
            "K+ influx drives depolarization; Na+ efflux drives repolarization",
            "Voltage-gated Na+ influx drives depolarization; Na+ inactivation + voltage-gated K+ efflux drive repolarization",
            "The Na+/K+ ATPase pump creates the millisecond spike directly",
            "Cl− influx drives depolarization"
          ],
          answer: 1,
          rationale: "Crossing −55 mV triggers positive-feedback Na+ influx (m³h); inactivation of Na+ channels (h-gate) paired with delayed K+ efflux (n⁴) repolarizes and briefly hyperpolarizes the membrane."
        },
        {
          id: "bio-07",
          topic: "Refractory Period Function",
          prompt: "What prevents an action potential from turning around and propagating backward toward the cell body?",
          choices: [
            "Myelin sheaths block backward voltage",
            "The Absolute Refractory Period — voltage-gated Na+ channels just behind the spike are temporarily inactivated",
            "Synaptic vesicles absorb backward current",
            "Axons only conduct electricity in one direction physically like copper diodes"
          ],
          answer: 1,
          rationale: "Inactivated Na+ channels immediately behind the wavefront cannot reopen until repolarized, enforcing unidirectional action potential propagation."
        },
        {
          id: "bio-08",
          topic: "Competitive Enzyme Inhibition",
          prompt: "How does a Competitive Inhibitor (such as a statin or ethanol competing against methanol) alter apparent Km and Vmax?",
          choices: [
            "Increases apparent Km; Vmax remains UNCHANGED (overcome at high [S])",
            "Decreases apparent Vmax; Km remains unchanged",
            "Decreases both Km and Vmax",
            "Increases Vmax permanently"
          ],
          answer: 0,
          rationale: "Competitive inhibitors bind reversibly to the active site, raising Km_app = Km(1 + [I]/Ki); saturating [S] outcompetes the inhibitor so full Vmax is still reached."
        },
        {
          id: "bio-09",
          topic: "Non-Competitive Inhibition",
          prompt: "A pure Non-Competitive Inhibitor with [I]/Ki = 2.0 is added to an enzyme with Vmax = 120 and Km = 10 mM. What are its new apparent Vmax and Km?",
          choices: [
            "Vmax_app = 120, Km_app = 30 mM",
            "Vmax_app = 40, Km_app = 10 mM",
            "Vmax_app = 60, Km_app = 20 mM",
            "Vmax_app = 360, Km_app = 10 mM"
          ],
          answer: 1,
          rationale: "Pure non-competitive inhibition divides Vmax by α = 1 + [I]/Ki = 3 (120/3 = 40) while leaving substrate affinity Km unchanged at 10 mM."
        },
        {
          id: "bio-10",
          topic: "CRISPR SpCas9 Geometry",
          prompt: "What PAM sequence does SpCas9 require on the non-target DNA strand, and where does it create its blunt double-strand break?",
          choices: [
            "5'-AAA-3' PAM; cuts 10 bp downstream",
            "5'-NGG-3' PAM; cuts exactly 3 bp upstream (5' side) of the PAM",
            "5'-AUG-3' PAM; cuts inside the PAM",
            "No PAM is required; Cas9 cuts anywhere the 20-nt guide matches"
          ],
          answer: 1,
          rationale: "SpCas9 requires canonical 5'-NGG-3' PAM docking before R-loop formation and cleaves both strands 3 bp upstream of the PAM."
        },
        {
          id: "bio-11",
          topic: "CRISPR Seed Region",
          prompt: "Where is the most mismatch-sensitive 'seed region' of a 20-nt SpCas9 guide RNA located?",
          choices: [
            "At the far 5' distal end (18–20 bp away from the PAM)",
            "In the 8–10 nucleotides immediately upstream (proximal) of the 5'-NGG-3' PAM",
            "Inside the Cas9 tracrRNA hairpin only",
            "Every nucleotide position has identical mismatch tolerance"
          ],
          answer: 1,
          rationale: "R-loop unwinding initiates right at the PAM, so mismatches in the 8–10 bp PAM-proximal seed sequence strongly disrupt cleavage."
        },
        {
          id: "bio-12",
          topic: "Lotka-Volterra Phase Lag",
          prompt: "In ideal Lotka-Volterra predator-prey dynamics (dx/dt = αx − βxy, dy/dt = δxy − γy), why do predator population peaks occur AFTER prey peaks?",
          choices: [
            "Predators reproduce faster than prey",
            "As prey decline from their peak, prey abundance still exceeds γ/δ for a quarter cycle, keeping dy/dt > 0",
            "Predators migrate in only during winter",
            "The equations actually force prey and predators to peak at the exact same instant"
          ],
          answer: 1,
          rationale: "Predator growth dy/dt = y(δx − γ) remains positive whenever prey x > x* = γ/δ, so predator numbers keep rising past the prey peak until prey drop below x*."
        }
      ]
    },

    econ: {
      title: "Economics, Game Theory & Finance Boss Battle",
      subtitle: "AP Micro/Macro, Game Theory & Quantitative Literacy — Share one Seed URL for synchronous class rounds (Educational Sim Only).",
      accent: "#F5C542",
      questions: [
        {
          id: "ec-01",
          topic: "Nash Equilibrium Definition",
          prompt: "Which statement accurately defines a Pure-Strategy Nash Equilibrium in a 2-player game?",
          choices: [
            "The outcome that maximizes the sum of both players' payoffs",
            "A strategy profile where NO single player can improve their payoff by unilaterally changing only their own move",
            "Any outcome where both players choose identical actions",
            "An outcome that only exists in zero-sum games"
          ],
          answer: 1,
          rationale: "Nash Equilibrium is a unilateral no-regret condition: holding the opponent's move fixed, neither player can gain by switching — even when mutual cooperation would have paid more (as in Prisoner's Dilemma)."
        },
        {
          id: "ec-02",
          topic: "Mixed-Strategy Nash",
          prompt: "In Matching Pennies (or soccer penalty kicks), how does Player A determine their optimal mixed probability p*?",
          choices: [
            "By choosing the move with the highest single cell payoff",
            "By picking p* to make Player B completely indifferent between B's pure strategies",
            "By always playing 75% / 25%",
            "By copying whatever Player B played last round"
          ],
          answer: 1,
          rationale: "Under the indifference principle, Player A mixes with probability p* precisely so Player B gains zero advantage from exploiting either side."
        },
        {
          id: "ec-03",
          topic: "Economic Tax Incidence",
          prompt: "A $2 per-gallon gasoline tax is collected legally from gas station owners. Because short-run gasoline demand is much steeper (more inelastic) than supply, who bears most of the economic burden?",
          choices: [
            "Sellers bear 100% because they send the tax check to the government",
            "Buyers bear the majority of the economic burden (Buyer Share = b_d / (b_d + b_s))",
            "Burden is always split strictly 50/50 by law",
            "Neither side pays because supply shifts disappear"
          ],
          answer: 1,
          rationale: "Statutory collection does not decide economic incidence: the less elastic (less flexible) side of the market absorbs the greater share of the tax wedge."
        },
        {
          id: "ec-04",
          topic: "Deadweight Loss Scaling",
          prompt: "In a linear supply-and-demand market, doubling a per-unit excise tax T causes Deadweight Loss (DWL = ½·T·(Q* − Q_t)) to:",
          choices: [
            "Stay unchanged",
            "Double (2×)",
            "Quadruple (4×) because DWL scales quadratically with T²",
            "Cut in half"
          ],
          answer: 2,
          rationale: "Both the tax wedge height T and the lost quantity (Q* − Q_t) double, multiplying the triangular DWL area by 2 × 2 = 4×."
        },
        {
          id: "ec-05",
          topic: "Welfare Accounting Identity",
          prompt: "When a per-unit excise tax T is imposed on a competitive market (with Q_t > 0), what equals the original free-market total surplus (CS_free + PS_free)?",
          choices: [
            "CS_tax + PS_tax alone",
            "CS_tax + PS_tax + Tax Revenue + Deadweight Loss",
            "Tax Revenue minus Deadweight Loss",
            "Only Consumer Surplus"
          ],
          answer: 1,
          rationale: "Total free-market surplus partitions cleanly into post-tax Consumer Surplus, post-tax Producer Surplus, Government Tax Revenue, and Deadweight Loss."
        },
        {
          id: "ec-06",
          topic: "Expense Ratio Fee Drag",
          prompt: "Why can a 1.25% annual fund fee reduce a 35-year retirement portfolio by roughly 25% compared to a 0.03% low-cost index fund?",
          choices: [
            "Funds charge 25% up front on day one",
            "Annual fees compound negatively every year, removing both the fee AND decades of future compounding on those lost dollars",
            "Index funds ignore inflation",
            "Monthly contributions stop after year 10"
          ],
          answer: 1,
          rationale: "Reducing net annual return from 7.97% to 6.75% over 35 years compounds exponentially into a ~24–25% reduction in final wealth."
        },
        {
          id: "ec-07",
          topic: "Exact Fisher Equation",
          prompt: "If a savings bond pays i = 5% nominal interest during a year of π = 10% inflation, what is its exact real interest rate r_real = (1 + i)/(1 + π) − 1?",
          choices: [
            "+5.00%",
            "−4.55% (a loss in real purchasing power)",
            "−15.00%",
            "0.00%"
          ],
          answer: 1,
          rationale: "(1.05 / 1.10) − 1 = −0.04545 (−4.55%); whenever inflation exceeds nominal yield, real purchasing power shrinks."
        },
        {
          id: "ec-08",
          topic: "Purchasing Power Halving",
          prompt: "Using the Rule of 72 (and exact ln(2)/ln(1+π)), roughly how long does 6% annual inflation take to cut the purchasing power of idle cash in HALF?",
          choices: [
            "~6 years",
            "~12 years (exact 11.9 years)",
            "~36 years",
            "~72 years"
          ],
          answer: 1,
          rationale: "Rule of 72 gives 72 / 6 = 12 years; exact formula ln(2)/ln(1.06) = 11.90 years."
        },
        {
          id: "ec-09",
          topic: "Kelly Criterion Sizing",
          prompt: "For an even-money (b = 1.0) repeated wager with a 60% win probability (p = 0.60, q = 0.40), what is the exact Full Kelly fraction f* = (bp − q)/b?",
          choices: [
            "10% of bankroll",
            "20% of bankroll",
            "60% of bankroll",
            "100% of bankroll"
          ],
          answer: 1,
          rationale: "f* = (1.0 × 0.60 − 0.40) / 1.0 = 0.20 (20% of bankroll maximizes expected logarithmic growth)."
        },
        {
          id: "ec-10",
          topic: "Over-Betting Ruin Cliff",
          prompt: "In repeated multiplicative betting on a POSITIVE-EV edge, what happens when a player consistently bets far above 2 × f* (double Full Kelly)?",
          choices: [
            "Median bankroll grows twice as fast as Full Kelly",
            "Expected logarithmic growth g(f) turns NEGATIVE, driving long-run median wealth toward zero despite positive EV",
            "Variance drops to zero",
            "Losses can never exceed 50%"
          ],
          answer: 1,
          rationale: "Because geometric drawdowns compound asymmetrically (a −50% drop needs +100% to recover), betting past the zero-crossing of g(f) turns a winning edge into exponential decay."
        },
        {
          id: "ec-11",
          topic: "Leverage Wipeout Threshold",
          prompt: "Ignoring borrowing fees, what exact percentage price decline wipes out 100% of equity in a 5× leveraged margin position (r_liq = −1/L)?",
          choices: [
            "−5%",
            "−20%",
            "−50%",
            "−80%"
          ],
          answer: 1,
          rationale: "Equity E_t = E_0(1 + 5·r_t) hits $0 at r_t = −1/5 = −20% — triggering forced liquidation before any later recovery."
        },
        {
          id: "ec-12",
          topic: "Real Wage Illusion",
          prompt: "You receive a 3% nominal salary raise during a year when consumer prices (CPI) rise 5%. How did your real purchasing power change?",
          choices: [
            "Increased by +3.0%",
            "Increased by +8.0%",
            "Decreased by −1.90% ((1.03/1.05) − 1)",
            "Stayed strictly unchanged"
          ],
          answer: 2,
          rationale: "Dividing nominal wage growth (1.03) by price growth (1.05) gives 0.9810, a −1.90% real pay cut."
        }
      ]
    },

    stats: {
      title: "Data Science, Statistics & Causal Inference Boss Battle",
      subtitle: "AP Statistics, Experimental Design & Causal Literacy — Share one Seed URL for synchronous classroom rounds.",
      accent: "#00E5FF",
      questions: [
        {
          id: "st-01",
          topic: "p-Value Definition",
          prompt: "What is the exact scientific meaning of a p-value = 0.03 in a hypothesis test?",
          choices: [
            "There is a 3% probability that the null hypothesis H₀ is true",
            "Assuming H₀ is true, there is a 3% probability of observing data at least this extreme by chance",
            "There is a 97% chance the study will replicate",
            "The effect size is guaranteed to be practically huge"
          ],
          answer: 1,
          rationale: "A p-value is P(data at least this extreme | H₀ true) — never P(H₀ true | data)!"
        },
        {
          id: "st-02",
          topic: "p-Hacking FWER Explosion",
          prompt: "A lab tests m = 20 independent pure-noise variables (zero real effect) at α = 0.05 without correction. What is the probability of getting at least ONE false 'significant' result?",
          choices: [
            "Still exactly 5.0%",
            "10.0%",
            "64.2% (1 − 0.95²⁰)",
            "100%"
          ],
          answer: 2,
          rationale: "Each null test avoids a false alarm with probability 0.95, so all 20 avoid false alarms with probability 0.95²⁰ = 0.3585, leaving FWER = 64.15%."
        },
        {
          id: "st-03",
          topic: "Bonferroni Correction",
          prompt: "To hold overall Family-Wise Error Rate ≤ 5% across m = 25 simultaneous hypothesis tests using Bonferroni correction, each individual test must clear:",
          choices: [
            "p < 0.05",
            "p < 0.002 (0.05 / 25)",
            "p < 0.025",
            "p < 0.25"
          ],
          answer: 1,
          rationale: "Bonferroni divides family α by the number of tests m: α_adj = 0.05 / 25 = 0.002."
        },
        {
          id: "st-04",
          topic: "Statistical Power & MDE",
          prompt: "Suppose an A/B test needs n = 2,000 users per arm to detect a +10% conversion lift at 80% power. Roughly how many users per arm are needed to detect a +5% lift (half as big) at the same 80% power?",
          choices: [
            "~2,000 users (unchanged)",
            "~4,000 users (2×)",
            "~8,000 users (4×, because n scales with 1/MDE²)",
            "~1,000 users (half)"
          ],
          answer: 2,
          rationale: "Standard error shrinks as 1/√n, so halving the target effect size requires roughly 2² = 4× as many samples per arm."
        },
        {
          id: "st-05",
          topic: "Simpson's Paradox",
          prompt: "How can Treatment B achieve a higher recovery rate than Treatment A in BOTH mild patients AND severe patients, yet have a LOWER overall pooled recovery rate?",
          choices: [
            "Arithmetic rounding error only",
            "Confounding allocation: Treatment B was assigned mostly to severe cases while Treatment A was assigned mostly to mild cases",
            "Pooled averages always reverse subgroup winners",
            "Because severe cases have higher recovery rates than mild cases"
          ],
          answer: 1,
          rationale: "Severity confounds both treatment assignment and recovery rate; unequal case mixes distort the pooled average, which randomized 50/50 allocation fixes."
        },
        {
          id: "st-06",
          topic: "Mean vs Robust Median",
          prompt: "Adding one $420,000 executive salary to a startup dataset of nineteen $50k–$110k salaries affects the Mean and Median by:",
          choices: [
            "Pulling both Mean and Median up equally",
            "Pulling the Mean sharply higher and widening its Bootstrap CI, while leaving the Median nearly unchanged",
            "Lowering the Mean and raising the Median",
            "Eliminating skewness completely"
          ],
          answer: 1,
          rationale: "The Mean is sensitive to extreme outlier magnitude, while the rank-based Median stays anchored near the 50th percentile."
        },
        {
          id: "st-07",
          topic: "Nonparametric Bootstrap",
          prompt: "How does a single nonparametric Bootstrap replicate resample an observed dataset of size n?",
          choices: [
            "Drops half the observations at random",
            "Draws n observations WITH replacement from the observed sample",
            "Fits a strict Gaussian curve first and deletes outliers",
            "Always sorts data without duplicates"
          ],
          answer: 1,
          rationale: "Sampling size n WITH replacement mimics drawing repeated samples from the empirical distribution, mapping uncertainty for any statistic."
        },
        {
          id: "st-08",
          topic: "Hidden Confounder Fork",
          prompt: "Ice cream sales (X) and swimming drownings (Y) correlate at r = +0.84 purely because Summer Heat (Z) drives both. What happens to the partial correlation r_(XY·Z) once you control for temperature Z?",
          choices: [
            "It rises to +1.00",
            "It stays at +0.84",
            "It collapses toward 0 because no direct X → Y causal link exists",
            "It flips to −0.84"
          ],
          answer: 2,
          rationale: "Partial correlation removes the linear variance explained by confounder Z from both X and Y, collapsing spurious fork correlation to ~0."
        },
        {
          id: "st-09",
          topic: "Beta-Binomial Bayesian Update",
          prompt: "You start with a Beta(10, 10) prior (mean 50%) and observe 30 successes in 40 trials (10 failures). What is your exact conjugate posterior distribution?",
          choices: [
            "Beta(30, 10)",
            "Beta(40, 20) — posterior mean 66.7%",
            "Beta(20, 40)",
            "Beta(10, 40)"
          ],
          answer: 1,
          rationale: "Conjugate Beta-Binomial updating adds successes to α₀ (10+30=40) and failures to β₀ (10+10=20), yielding Beta(40, 20) with mean 40/60 = 66.7%."
        },
        {
          id: "st-10",
          topic: "Credible vs Confidence Interval",
          prompt: "Which interval directly supports the statement 'Given our prior and observed data, there is a 95% probability that θ lies inside [L, U]'?",
          choices: [
            "A Frequentist 95% Confidence Interval",
            "A Bayesian 95% Credible Interval (CrI)",
            "A single sample p-value",
            "A Bonferroni-adjusted alpha"
          ],
          answer: 1,
          rationale: "A Bayesian 95% Credible Interval integrates 95% of posterior probability mass over θ directly; a Frequentist CI describes long-run coverage across repeated experiments."
        },
        {
          id: "st-11",
          topic: "Statistical vs Practical Significance",
          prompt: "An online platform tests a button color on n = 1,000,000 users and finds a +0.04% lift with p = 0.002. What is the right data-science conclusion?",
          choices: [
            "Tiny p-value guarantees the effect is huge and transformative",
            "The lift is statistically distinguishable from zero due to huge n, but may be practically negligible compared to engineering cost",
            "The test was underpowered",
            "p = 0.002 proves zero confounding"
          ],
          answer: 1,
          rationale: "Huge sample sizes shrink standard errors so even tiny trivial differences become statistically significant — always inspect effect size and CI!"
        },
        {
          id: "st-12",
          topic: "Optional Stopping (Peeking)",
          prompt: "If an analyst checks a fixed-horizon A/B test every morning for 30 days and immediately ships as soon as p < 0.05 appears, what happens to the true false-positive rate?",
          choices: [
            "It stays strictly at 5%",
            "It drops below 1%",
            "It inflates dramatically above 5% due to multiple comparisons across time",
            "It guarantees 100% statistical power"
          ],
          answer: 2,
          rationale: "Repeated peeking without sequential correction gives noise dozens of chances to cross the 0.05 boundary, inflating Type I error."
        }
      ]
    }
  };

  function generateRound(domain, seed, count) {
    const bank = QUESTION_BANK[domain];
    if (!bank) throw new Error("Unknown battle domain: " + domain);
    const n = Math.min(count || 6, bank.questions.length);
    const rng = mulberry32(hashSeed(domain + "::" + String(seed || "777888")));
    const pool = bank.questions.slice();
    // Deterministic Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return {
      domain,
      seed: String(seed || "777888").trim(),
      title: bank.title,
      subtitle: bank.subtitle,
      accent: bank.accent,
      questions: pool.slice(0, n),
    };
  }

  function injectStyles() {
    if (document.getElementById("nsp-stem-battle-css")) return;
    const style = document.createElement("style");
    style.id = "nsp-stem-battle-css";
    style.textContent = `
      .nsp-battle-wrap {
        margin: 38px 0 26px;
        padding: 26px;
        border-radius: 22px;
        border: 2px solid #F5C542;
        background:
          linear-gradient(135deg, rgba(6, 12, 26, 0.96), rgba(22, 8, 36, 0.96)),
          url("/static/vorath_kit/painted_ai_oracle_console.webp") center/cover no-repeat;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.72), inset 0 0 36px rgba(168, 85, 247, 0.14);
        color: #F4FFF9;
        font-family: "Space Grotesk", system-ui, sans-serif;
      }
      .nsp-battle-head {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        padding-bottom: 16px;
        margin-bottom: 18px;
        border-bottom: 1.5px solid rgba(245, 197, 66, 0.4);
      }
      .nsp-battle-kicker {
        font-family: "JetBrains Mono", monospace;
        font-size: 0.74rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #10F5A8;
        font-weight: 700;
        margin-bottom: 4px;
      }
      .nsp-battle-head h2 {
        margin: 0 0 6px;
        font-family: "Cinzel", Georgia, serif;
        font-size: clamp(1.3rem, 2.3vw, 1.85rem);
        color: #F5C542;
      }
      .nsp-battle-head p {
        margin: 0;
        color: #C7ECFF;
        font-size: 0.92rem;
      }
      .nsp-battle-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      .nsp-battle-seed-input {
        width: 122px;
        padding: 9px 11px;
        border-radius: 10px;
        border: 1.5px solid #00E5FF;
        background: #040914;
        color: #F5C542;
        font-family: "JetBrains Mono", monospace;
        font-weight: 700;
        font-size: 0.92rem;
        letter-spacing: 0.08em;
      }
      .nsp-battle-btn {
        padding: 9px 14px;
        border-radius: 10px;
        border: 1.5px solid #F5C542;
        background: linear-gradient(135deg, #0d2238, #240e44);
        color: #FFFFFF;
        font-weight: 700;
        font-size: 0.84rem;
        cursor: pointer;
        transition: transform 0.14s ease, box-shadow 0.14s ease;
      }
      .nsp-battle-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 0 16px rgba(0, 229, 255, 0.45);
        border-color: #00E5FF;
      }
      .nsp-battle-btn-accent {
        background: linear-gradient(135deg, #10F5A8, #00C4FF);
        color: #040914;
        border-color: #FFFFFF;
      }
      .nsp-battle-hud {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 18px;
      }
      .nsp-battle-stat {
        padding: 10px 12px;
        border-left: 3px solid #00E5FF;
        background: rgba(4, 10, 22, 0.86);
        border-radius: 0 10px 10px 0;
      }
      .nsp-battle-stat-lbl {
        font-family: "JetBrains Mono", monospace;
        font-size: 0.68rem;
        color: #10F5A8;
        text-transform: uppercase;
      }
      .nsp-battle-stat-val {
        font-family: "JetBrains Mono", monospace;
        font-size: 1.02rem;
        font-weight: 700;
        color: #FFFFFF;
      }
      .nsp-battle-stage {
        padding: 20px 22px;
        border-radius: 16px;
        border: 1.5px solid rgba(0, 229, 255, 0.52);
        background: rgba(4, 10, 22, 0.92);
      }
      .nsp-battle-qmeta {
        font-family: "JetBrains Mono", monospace;
        font-size: 0.76rem;
        color: #F5C542;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        margin-bottom: 8px;
      }
      .nsp-battle-qprompt {
        font-size: 1.08rem;
        font-weight: 700;
        color: #FFFFFF;
        margin: 0 0 16px;
        line-height: 1.45;
      }
      .nsp-battle-choices {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .nsp-battle-choice {
        text-align: left;
        padding: 13px 15px;
        border-radius: 12px;
        border: 1.5px solid rgba(168, 85, 247, 0.55);
        background: rgba(11, 16, 36, 0.95);
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .nsp-battle-choice:hover:not(:disabled) {
        border-color: #F5C542;
        background: rgba(24, 16, 56, 0.98);
      }
      .nsp-battle-choice.is-correct {
        border-color: #10F5A8;
        background: rgba(10, 56, 40, 0.95);
        color: #10F5A8;
      }
      .nsp-battle-choice.is-wrong {
        border-color: #FF2A85;
        background: rgba(58, 10, 32, 0.95);
        color: #FF94C2;
      }
      .nsp-battle-feedback {
        margin-top: 14px;
        padding: 13px 15px;
        border-radius: 12px;
        border-left: 4px solid #F5C542;
        background: rgba(12, 20, 42, 0.95);
        font-size: 0.9rem;
        color: #E3F6FF;
        display: none;
      }
      .nsp-battle-feedback.is-shown { display: block; }
      .nsp-battle-next-row {
        margin-top: 12px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }
      .nsp-teacher-drawer {
        margin-top: 18px;
        padding: 18px 20px;
        border-radius: 14px;
        border: 1.5px solid #10F5A8;
        background: rgba(4, 16, 20, 0.96);
        display: none;
      }
      .nsp-teacher-drawer.is-open { display: block; }
      .nsp-teacher-drawer h3 {
        margin: 0 0 10px;
        font-family: "Cinzel", Georgia, serif;
        color: #F5C542;
        font-size: 1.12rem;
      }
      .nsp-teacher-list {
        margin: 0;
        padding-left: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .nsp-teacher-list li {
        font-size: 0.88rem;
        color: #E3F6FF;
      }
      .nsp-teacher-ans {
        color: #10F5A8;
        font-weight: 700;
      }
      @media (max-width: 720px) {
        .nsp-battle-hud { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .nsp-battle-choices { grid-template-columns: 1fr; }
        .nsp-battle-wrap { padding: 16px; }
      }
    `;
    document.head.appendChild(style);
  }

  function mountArena(container) {
    const domain = container.getAttribute("data-battle-domain");
    if (!domain || !QUESTION_BANK[domain]) return;
    injectStyles();

    const params = new URLSearchParams(window.location.search);
    const urlSeed = params.get("battle");
    let currentSeed = (urlSeed && urlSeed.trim()) ? urlSeed.trim().slice(0, 16) : "777888";
    let round = generateRound(domain, currentSeed, 6);
    let qIdx = 0;
    let score = 0;
    let streak = 0;
    let answered = false;
    let pickedChoice = null;
    let keyOpen = false;

    function shareUrl() {
      const u = new URL(window.location.href);
      u.searchParams.set("battle", currentSeed);
      u.hash = "classroom-arena";
      return u.toString();
    }

    function renderArena() {
      const done = qIdx >= round.questions.length;
      const curQ = !done ? round.questions[qIdx] : null;
      const letters = ["A", "B", "C", "D"];
      const wasCorrect = Boolean(answered && curQ && pickedChoice === curQ.answer);

      container.innerHTML = `
        <div class="nsp-battle-wrap">
          <div class="nsp-battle-head">
            <div>
              <div class="nsp-battle-kicker">SYNCHRONOUS CLASSROOM TOURNAMENT · DETERMINISTIC SEED (?battle=${round.seed})</div>
              <h2>${round.title}</h2>
              <p>${round.subtitle}</p>
            </div>
            <div class="nsp-battle-controls">
              <input class="nsp-battle-seed-input" type="text" value="${round.seed}" aria-label="Classroom Battle Seed" maxlength="16" />
              <button type="button" class="nsp-battle-btn" data-act="load">Load Seed</button>
              <button type="button" class="nsp-battle-btn" data-act="roll">Roll New Seed</button>
              <button type="button" class="nsp-battle-btn nsp-battle-btn-accent" data-act="copy">Copy Class Link</button>
              <button type="button" class="nsp-battle-btn" data-act="key">${keyOpen ? "Hide Teacher Key" : "Teacher Answer Key"}</button>
            </div>
          </div>

          <div class="nsp-battle-hud">
            <div class="nsp-battle-stat"><div class="nsp-battle-stat-lbl">Active Seed</div><div class="nsp-battle-stat-val">${round.seed}</div></div>
            <div class="nsp-battle-stat"><div class="nsp-battle-stat-lbl">Question</div><div class="nsp-battle-stat-val">${Math.min(qIdx + 1, round.questions.length)} / ${round.questions.length}</div></div>
            <div class="nsp-battle-stat"><div class="nsp-battle-stat-lbl">Score</div><div class="nsp-battle-stat-val">${score} / ${round.questions.length}</div></div>
            <div class="nsp-battle-stat"><div class="nsp-battle-stat-lbl">Hot Streak</div><div class="nsp-battle-stat-val">${streak}×</div></div>
          </div>

          <div class="nsp-battle-stage">
            ${
              done
                ? `
                  <div class="nsp-battle-qmeta">TOURNAMENT COMPLETE · SEED ${round.seed}</div>
                  <p class="nsp-battle-qprompt">Final Classroom Score: ${score} / ${round.questions.length} (${Math.round((score / round.questions.length) * 100)}%)!</p>
                  <div class="nsp-battle-next-row">
                    <button type="button" class="nsp-battle-btn nsp-battle-btn-accent" data-act="replay">Replay Seed ${round.seed}</button>
                    <button type="button" class="nsp-battle-btn" data-act="roll">Roll Fresh Classroom Seed</button>
                  </div>
                `
                : `
                  <div class="nsp-battle-qmeta">QUESTION ${qIdx + 1} OF ${round.questions.length} · ${curQ.topic}</div>
                  <p class="nsp-battle-qprompt" data-testid="battle-qprompt">${curQ.prompt}</p>
                  <div class="nsp-battle-choices">
                    ${curQ.choices
                      .map((ch, idx) => {
                        let cls = "nsp-battle-choice";
                        if (answered) {
                          if (idx === curQ.answer) cls += " is-correct";
                          else if (idx === pickedChoice) cls += " is-wrong";
                        }
                        return `<button type="button" class="${cls}" data-choice="${idx}" ${answered ? "disabled" : ""}><strong>${letters[idx]}.</strong> ${ch}</button>`;
                      })
                      .join("")}
                  </div>
                  <div class="nsp-battle-feedback ${answered ? "is-shown" : ""}" data-feedback>${
                    answered ? `<strong>${wasCorrect ? "✓ CORRECT!" : "✕ NOT QUITE."}</strong> ${curQ.rationale}` : ""
                  }</div>
                  <div class="nsp-battle-next-row" data-next-wrap style="display:${answered ? "flex" : "none"};">
                    <button type="button" class="nsp-battle-btn nsp-battle-btn-accent" data-act="next">${qIdx + 1 < round.questions.length ? "Next Question →" : "See Final Score →"}</button>
                  </div>
                `
            }
          </div>

          <div class="nsp-teacher-drawer ${keyOpen ? "is-open" : ""}" data-teacher-drawer>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
              <h3>Printable Teacher Answer Key — Seed ${round.seed} (${domain.toUpperCase()})</h3>
              <button type="button" class="nsp-battle-btn" data-act="print">Print Answer Key</button>
            </div>
            <ol class="nsp-teacher-list">
              ${round.questions
                .map(
                  (q) =>
                    `<li><strong>[${q.topic}]</strong> ${q.prompt}<br/><span class="nsp-teacher-ans">Answer: ${letters[q.answer]}. ${q.choices[q.answer]}</span> — ${q.rationale}</li>`
                )
                .join("")}
            </ol>
          </div>
        </div>
      `;

      const inp = container.querySelector(".nsp-battle-seed-input");
      container.querySelectorAll("[data-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.getAttribute("data-act");
          if (act === "load") {
            currentSeed = (inp.value || "777888").trim().slice(0, 16) || "777888";
            round = generateRound(domain, currentSeed, 6);
            qIdx = 0; score = 0; streak = 0; answered = false; pickedChoice = null;
            try { window.history.replaceState({}, "", shareUrl()); } catch (_) {}
            renderArena();
          } else if (act === "roll") {
            currentSeed = String(Math.floor(100000 + Math.random() * 900000));
            round = generateRound(domain, currentSeed, 6);
            qIdx = 0; score = 0; streak = 0; answered = false; pickedChoice = null;
            try { window.history.replaceState({}, "", shareUrl()); } catch (_) {}
            renderArena();
          } else if (act === "copy") {
            const url = shareUrl();
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).catch(() => {});
            }
            btn.textContent = "Copied Link ✓";
            setTimeout(() => { btn.textContent = "Copy Class Link"; }, 1600);
          } else if (act === "key") {
            keyOpen = !keyOpen;
            renderArena();
          } else if (act === "print") {
            window.print();
          } else if (act === "replay") {
            qIdx = 0; score = 0; streak = 0; answered = false; pickedChoice = null;
            renderArena();
          } else if (act === "next") {
            qIdx++;
            answered = false;
            pickedChoice = null;
            renderArena();
          }
        });
      });

      container.querySelectorAll("[data-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered || !curQ) return;
          answered = true;
          pickedChoice = parseInt(btn.getAttribute("data-choice"), 10);
          const correct = pickedChoice === curQ.answer;
          if (correct) { score++; streak++; } else { streak = 0; }
          renderArena();
        });
      });
    }

    renderArena();
  }

  function autoMount() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-battle-domain]").forEach(mountArena);
  }

  function generateMixedRound(domains, seed, count) {
    const canonicalOrder = Object.keys(QUESTION_BANK);
    const requested = Array.isArray(domains) && domains.length ? domains : canonicalOrder;
    const seen = new Set();
    const domList = canonicalOrder.filter((d) => {
      if (!QUESTION_BANK[d]) return false;
      if (!requested.includes(d) || seen.has(d)) return false;
      seen.add(d);
      return true;
    });
    if (!domList.length) throw new Error("No valid battle domains provided");
    const pool = [];
    domList.forEach((d) => {
      QUESTION_BANK[d].questions.forEach((q) => {
        pool.push({ ...q, domain: d, domainTitle: QUESTION_BANK[d].title });
      });
    });
    const parsed = Number.isFinite(Number(count)) ? Math.floor(Number(count)) : 12;
    const n = Math.max(1, Math.min(parsed > 0 ? parsed : 12, pool.length));
    const cleanSeed = String(seed || "202612").trim().slice(0, 24) || "202612";
    const rng = mulberry32(hashSeed(domList.join(",") + "::" + cleanSeed));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return {
      domains: domList,
      seed: cleanSeed,
      questions: pool.slice(0, n),
    };
  }

  return {
    QUESTION_BANK,
    hashSeed,
    mulberry32,
    generateRound,
    generateMixedRound,
    mountArena,
    autoMount,
  };
});
