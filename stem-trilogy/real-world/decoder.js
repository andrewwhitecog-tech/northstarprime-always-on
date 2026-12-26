/**
 * NorthStar Everyday STEM App Decoder — 18 Real-World Apps + Live Micro-Calculators
 * Pure textContent DOM updates (zero XSS from URL params), $0 client-side math.
 */
(function () {
  "use strict";

  const WING_META = {
    math: { label: "Wing I · Math", color: "#8F2233", url: "/education/", labBtn: "Launch 10 Math Labs →" },
    science: { label: "Wing II · Physics & Chem", color: "#8D6213", url: "/education/", labBtn: "Launch 6 Science Engines →" },
    cs: { label: "Wing III · CS & AI", color: "#1F6B48", url: "/education/", labBtn: "Launch 6 CS & AI Engines →" },
    bio: { label: "Wing IV · Bio & Neuro", color: "#59337A", url: "/education/", labBtn: "Launch 6 Bio & Neuro Labs →" },
    econ: { label: "Wing V · Econ & Finance", color: "#9E5C11", url: "/education/", labBtn: "Launch 6 Econ & Fin Labs →" },
    stats: { label: "Wing VI · Data & Stats", color: "#135E56", url: "/education/", labBtn: "Launch 6 Data & Stats Labs →" },
  };

  const APPS = [
    // WING I: MATH
    {
      id: "spotify-fft",
      code: "APP 01 · AUDIO",
      wing: "math",
      course: "AP Calc BC / Fourier Analysis",
      name: "Spotify, Shazam & Noise-Cancelling Headphones",
      tagline: "How your phone isolates one song inside a noisy cafe in 2 seconds.",
      shortEq: "X(f) = ∫ x(t) · e^(−i2πft) dt",
      plain1: "Sound hitting your mic is one messy squiggle mixing voices, clinking cups, and guitar chords. The Fast Fourier Transform (FFT) splits that single squiggle into pure musical frequencies — like un-mixing a smoothie back into strawberries, bananas, and ice.",
      plain2: "Shazam grabs the brightest frequency peaks (a constellation fingerprint) to match the track in milliseconds, while active noise-cancelling headphones invert the low-frequency cabin hum so the two waves cancel out.",
      equation: "X(f) = ∫ x(t) · e^(−i 2π f t) dt   |   Sample Rate ≥ 2·f_max (Nyquist)",
      symbols: [
        ["x(t)", "Raw air-pressure sound wave recorded over time t"],
        ["X(f)", "Strength of each pure pitch frequency f (Hz)"],
        ["2·f_max", "Nyquist limit: sample at least 2× the highest pitch so audio never aliases"],
      ],
      calc: {
        title: "Live Nyquist Audio Sampling Calculator",
        label: "Highest Audible Pitch f_max",
        min: 4, max: 24, step: 1, def: 20, unit: " kHz",
        compute: (v) => {
          const sr = v * 2;
          return {
            val: `Min Sample Rate: ${sr.toFixed(1)} kHz`,
            note: v <= 4
              ? `Telephone/narrowband voice (${sr.toFixed(0)} kHz) trims high overtones to save call bandwidth.`
              : sr <= 44.1
              ? `Needs ${sr.toFixed(1)} kHz — fits cleanly inside the 44.1 kHz CD/Spotify standard!`
              : `Needs ${sr.toFixed(1)} kHz — exceeds 44.1 kHz CD/Spotify, requiring 48 kHz or 96 kHz studio audio!`,
          };
        },
      },
    },
    {
      id: "game-matrices",
      code: "APP 02 · 3D GRAPHICS",
      wing: "math",
      course: "Linear Algebra / Matrices",
      name: "3D Video Games, Pixar & AR Face Filters",
      tagline: "How one matrix multiply rotates 5 million triangles 120 times per second.",
      shortEq: "v' = R(θ) · S · v   |   Area' = |det(A)| · Area",
      plain1: "Every character, tree, and shadow in Fortnite or a Pixar film is stored as a list of (x, y, z) corner points. Moving the camera or tilting a spaceship doesn't redraw the world — your GPU multiplies every point by one compact transformation matrix.",
      plain2: "The determinant det(A) tells the graphics engine instantly how much a shape stretched, squished, or flipped inside-out (when det < 0, triangles turn backwards!).",
      equation: "[x', y']ᵀ = [[cos θ, −sin θ], [sin θ, cos θ]] · [x, y]ᵀ",
      symbols: [
        ["θ", "Camera or object rotation angle in degrees"],
        ["det(A)", "Exact area/volume scale factor (0 collapses 3D to a flat plane!)"],
        ["GPU", "Runs millions of tiny matrix multiplies in parallel every frame"],
      ],
      calc: {
        title: "Live Matrix Scale & Determinant Area Warp",
        label: "Uniform Scale Factor s",
        min: 0.5, max: 4.0, step: 0.25, def: 2.0, unit: "×",
        compute: (v) => ({
          val: `2D Area: ${(v * v).toFixed(2)}×  |  3D Vol: ${(v * v * v).toFixed(2)}×`,
          note: `Scaling every axis by ${v.toFixed(2)}× scales 2D screen pixels by s² = ${(v * v).toFixed(2)}× and 3D mesh volume by s³ = ${(v * v * v).toFixed(2)}×!`,
        }),
      },
    },
    {
      id: "weather-chaos",
      code: "APP 03 · FORECASTING",
      wing: "math",
      course: "Multivariable Calc / DiffEq",
      name: "7-Day Weather Forecasts & Neural Gradient Descent",
      tagline: "Why 3-day forecasts are razor-sharp while 14-day forecasts diverge wildly.",
      shortEq: "θ_new = θ − η·∇L(θ)   |   |δ(t)| ≈ |δ₀|·e^(λt)",
      plain1: "The atmosphere follows deterministic fluid equations, yet tiny measurement errors (0.01°C off a buoy) multiply exponentially every day — that's the Lorenz Butterfly Effect (positive Lyapunov exponent λ > 0).",
      plain2: "Meanwhile, training modern AI and weather models uses Multivariable Gradient Descent: computing the slope vector ∇L and taking steady downhill steps (−η∇L) until prediction error hits bottom.",
      equation: "|δ(t)| ≈ |δ₀| · e^(λ t)   (Chaos Error Growth over t Days)",
      symbols: [
        ["δ₀", "Tiny initial thermometer or radar measurement error"],
        ["λ", "Lyapunov chaos rate (~0.45/day in mid-latitude weather)"],
        ["∇L", "Gradient pointing steepest uphill; optimization steps along −∇L"],
      ],
      calc: {
        title: "Live Lorenz Forecast Error Amplifier",
        label: "Forecast Horizon t",
        min: 1, max: 14, step: 1, def: 5, unit: " days",
        compute: (v) => {
          const amp = Math.exp(0.45 * v);
          return {
            val: `Error Amplified: ${amp.toFixed(1)}×`,
            note: v <= 4 ? "High confidence window — tiny sensor errors stay tightly bounded." : v <= 8 ? "Medium range — ensemble simulations begin splitting into multiple storm tracks." : "Chaos wall crossed (>50× error blowup) — only climate averages remain reliable!",
          };
        },
      },
    },

    // WING II: PHYSICS & CHEM
    {
      id: "fiber-wifi",
      code: "APP 04 · OPTICS",
      wing: "science",
      course: "AP Physics 2 / Optics",
      name: "Fiber-Optic Internet & Submarine Ocean Cables",
      tagline: "How laser pulses carry YouTube & Zoom across oceans inside hair-thin glass.",
      shortEq: "n₁·sin(θ₁) = n₂·sin(θ₂)   |   θ_c = arcsin(n₂/n₁)",
      plain1: "Undersea fiber cables bend around continents without leaking light by wrapping a high-index glass core (n₁ ≈ 1.50) inside slightly lower-index glass cladding (n₂ ≈ 1.40).",
      plain2: "Whenever laser light hits the core wall steeper than the critical angle θ_c, 100% of the light bounces back inside (Total Internal Reflection) — zero mirrors needed!",
      equation: "θ_c = arcsin(n₂ / n₁)   (Total Internal Reflection when θ > θ_c)",
      symbols: [
        ["n₁", "Refractive index of inner glass core (slower light)"],
        ["n₂", "Refractive index of outer cladding (must be < n₁)"],
        ["θ_c", "Critical bounce angle trapping light inside the fiber"],
      ],
      calc: {
        title: "Live Fiber-Optic Critical Angle Tuner",
        label: "Core Glass Index n₁ (Cladding n₂ = 1.40)",
        min: 1.42, max: 1.80, step: 0.02, def: 1.50, unit: "",
        compute: (v) => {
          const deg = (Math.asin(1.40 / v) * 180) / Math.PI;
          return {
            val: `Critical Angle θ_c = ${deg.toFixed(1)}°`,
            note: `Any laser ray striking the glass wall at > ${deg.toFixed(1)}° reflects 100% internally — tighter cable bends stay lossless!`,
          };
        },
      },
    },
    {
      id: "starlink-orbits",
      code: "APP 05 · ASTROPHYSICS",
      wing: "science",
      course: "AP Physics C / Mechanics",
      name: "Starlink Satellites, GPS & NASA Gravity Slingshots",
      tagline: "Why satellites stay in orbit without engines — from 550 km Starlink to 36,000 km GEO.",
      shortEq: "v_orb = √(GM / r)   |   v_esc = √2 · v_orb",
      plain1: "Orbiting satellites aren't floating in zero gravity — at ISS altitude (400 km), Earth's gravity is still ~89% as strong as on your couch! Satellites simply travel sideways so fast (~7.7 km/s) that Earth curves away underneath them as fast as they fall.",
      plain2: "Boost speed by just √2 (41.4% faster) and a spacecraft breaks free of Earth forever (escape velocity) to reach Mars or Jupiter.",
      equation: "v_orb = √(GM / (R_earth + h))   |   v_esc = √2 · v_orb",
      symbols: [
        ["GM", "Earth's gravitational parameter (398,600 km³/s²)"],
        ["h", "Satellite altitude above sea level (km)"],
        ["√2", "Exact 1.414× jump from circular orbit to complete escape"],
      ],
      calc: {
        title: "Live Satellite Orbital Speed & Period Calculator",
        label: "Orbit Altitude h Above Earth",
        min: 300, max: 36000, step: 50, def: 550, unit: " km",
        compute: (v) => {
          const r = 6371 + v;
          const vorb = Math.sqrt(398600 / r);
          const periodMin = (2 * Math.PI * r) / vorb / 60;
          return {
            val: `v = ${vorb.toFixed(2)} km/s  |  Orbit: ${periodMin >= 180 ? (periodMin / 60).toFixed(1) + " hrs" : periodMin.toFixed(0) + " min"}`,
            note: v < 2000
              ? "Low Earth Orbit (ISS ~400 km / Starlink ~550 km): fast 90–127 min laps & low internet latency!"
              : v >= 35500
              ? "Near-Geostationary belt (~35,786 km, 23.9 hr sidereal period): stays over one spot on Earth!"
              : `Medium Earth Orbit (${(periodMin / 60).toFixed(1)} hr laps; GPS sits near 20,200 km with 12-hour orbits).`,
          };
        },
      },
    },
    {
      id: "carbon-dating",
      code: "APP 06 · CHEMISTRY",
      wing: "science",
      course: "AP Chemistry / Kinetics",
      name: "Carbon-14 Fossil Clocks & Medical Imaging Tracers",
      tagline: "How museums date a 12,000-year-old wooden artifact to within decades.",
      shortEq: "N(t) = N₀ · (1/2)^(t / t_½)",
      plain1: "Every living plant and animal absorbs trace radioactive Carbon-14 alongside regular Carbon-12. The instant an organism dies, it stops taking in new Carbon-14, and the existing atoms tick away with an exact 5,730-year half-life.",
      plain2: "By measuring the remaining fraction N/N₀, archaeologists invert the exponential decay law to read the artifact's exact age — the same math hospitals use to schedule PET scan isotope doses safely.",
      equation: "Age t = −t_½ · log₂(N / N₀)   (Carbon-14 t_½ = 5,730 years)",
      symbols: [
        ["N / N₀", "Fraction of original Carbon-14 still remaining today"],
        ["t_½", "Half-life: time for exactly 50% of unstable nuclei to decay"],
        ["log₂", "Counts how many half-lives have elapsed"],
      ],
      calc: {
        title: "Live Carbon-14 Artifact Age Decoder",
        label: "Remaining Carbon-14 Percentage",
        min: 5, max: 95, step: 5, def: 25, unit: "%",
        compute: (v) => {
          const age = -5730 * Math.log2(v / 100);
          return {
            val: `Estimated Age: ${Math.round(age).toLocaleString()} years`,
            note: `${v}% remaining corresponds to ${(-Math.log2(v / 100)).toFixed(2)} half-lives elapsed since the organism stopped absorbing carbon.`,
          };
        },
      },
    },

    // WING III: CS & AI
    {
      id: "google-maps-astar",
      code: "APP 07 · ALGORITHMS",
      wing: "cs",
      course: "AP CS A / Graph Algorithms",
      name: "Google Maps, Waze & Uber Fastest Route Finder",
      tagline: "Why your GPS calculates a cross-country route in 0.1 seconds without checking every road.",
      shortEq: "f(n) = g(n) + h(n)   (A* Guided Search)",
      plain1: "A road map is a giant graph of intersections (nodes) and drive-time streets (weighted edges). Naive Dijkstra explores blindly in all directions — checking roads going north even when your destination is south.",
      plain2: "A* Search adds a compass heuristic h(n) (straight-line distance to your destination) so the algorithm aims straight toward your goal, checking 70–95% fewer intersections while still guaranteeing the exact shortest path!",
      equation: "f(n) = g(n) [driven so far] + h(n) [straight-line estimate left]",
      symbols: [
        ["g(n)", "Exact travel time already spent from start to intersection n"],
        ["h(n)", "Admissible compass lower-bound distance to destination"],
        ["f(n)", "Priority score — lowest total estimated trip opens next"],
      ],
      calc: {
        title: "Live Road Network Search Speedup Estimator",
        label: "City Intersections on Map (Grid N×N)",
        min: 20, max: 200, step: 10, def: 80, unit: "×N",
        compute: (v) => {
          const nodes = v * v;
          const astar = Math.round(nodes * 0.16);
          return {
            val: `Dijkstra: ~${Math.round(nodes * 0.72).toLocaleString()} vs A*: ~${astar.toLocaleString()} nodes`,
            note: `On a ${nodes.toLocaleString()}-node city grid, A*'s heuristic compass skips ~78% of dead-end streets while guaranteeing the exact optimal route!`,
          };
        },
      },
    },
    {
      id: "neural-backprop",
      code: "APP 08 · AI & ML",
      wing: "cs",
      course: "Machine Learning / Calculus Chain Rule",
      name: "Face ID, TikTok Feeds & Modern AI Neural Networks",
      tagline: "How a neural net learns curved boundaries using the Calculus Chain Rule.",
      shortEq: "∂L/∂w = (∂L/∂ŷ)·(∂ŷ/∂z)·(∂z/∂w)",
      plain1: "A single straight line can never separate messy real-world patterns (like cats vs dogs, or even a simple XOR checkerboard). Stacking hidden neurons with nonlinear bends (ReLU/tanh) folds space so curved patterns become cleanly separable.",
      plain2: "Every time the AI guesses wrong, Backpropagation runs the Calculus Chain Rule backwards from the error to nudge millions of weights slightly in the direction that lowers loss.",
      equation: "w_new = w_old − η · (∂Loss / ∂w)   (Chain-Rule Weight Update)",
      symbols: [
        ["w", "Connection weight between two artificial neurons"],
        ["η", "Learning rate — too small stalls, too huge explodes!"],
        ["∂L/∂w", "Exact blame assigned to weight w for the prediction error"],
      ],
      calc: {
        title: "Live Learning-Rate Convergence Step Check",
        label: "Learning Rate η (on quadratic bowl L = w²)",
        min: 0.05, max: 1.2, step: 0.05, def: 0.2, unit: "",
        compute: (v) => {
          const factor = Math.abs(1 - 2 * v);
          if (Math.abs(v - 0.5) < 1e-6) {
            return {
              val: "Exact 1-Step Landing (0% Error!)",
              note: "For L = w², η = 0.5 jumps straight to the exact minimum w = 0 in a single step!",
            };
          }
          if (Math.abs(v - 1.0) < 1e-6) {
            return {
              val: "OSCILLATES! (100% Error — Flips Sign Forever)",
              note: "At η = 1.0, |1 − 2η| = 1: error stays the exact same size and bounces +w ↔ −w without ever settling!",
            };
          }
          return {
            val: factor < 1
              ? `Error Shrinks to ${(factor * 100).toFixed(0)}% per step`
              : `DIVERGES! (${(factor * 100).toFixed(0)}% Error Growth per Step)`,
            note: v < 0.15
              ? "Very safe, slow crawl toward the minimum."
              : v < 0.5
              ? "Sweet spot — smooth, rapid monotone convergence!"
              : v < 1.0
              ? `Overshoots back and forth across the valley, shrinking to ${(factor * 100).toFixed(0)}% each step.`
              : "Learning rate too high (η > 1.0) — gradient descent explodes out of the bowl!",
          };
        },
      },
    },
    {
      id: "https-rsa",
      code: "APP 09 · SECURITY",
      wing: "cs",
      course: "Number Theory / Cybersecurity",
      name: "HTTPS Padlocks, Online Banking & Password Hashing",
      tagline: "Why multiplying two huge primes takes 1 millisecond, but reversing it takes centuries.",
      shortEq: "c = m^e mod n   |   m = c^d mod n   (n = p·q)",
      plain1: "Every time you see the padlock on a banking site, your browser uses Public-Key Cryptography: anyone can lock a box with the public key (e, n), yet only the server holding the secret prime factors p and q can compute the unlock key d.",
      plain2: "Meanwhile, password databases store cryptographic hashes — changing ONE single character triggers an ~50% bit avalanche so hackers can never guess how close they are.",
      equation: "φ(n) = (p − 1)(q − 1)   |   e · d ≡ 1 (mod φ(n))",
      symbols: [
        ["p, q", "Two secret prime numbers (hundreds of digits in real HTTPS)"],
        ["n = p·q", "Public modulus shared openly with the whole internet"],
        ["d", "Private modular inverse key — impossible to find without p & q"],
      ],
      calc: {
        title: "Live Brute-Force Keyspace Explosion",
        label: "Symmetric Key Length (Bits)",
        min: 16, max: 128, step: 16, def: 64, unit: " bits",
        compute: (v) => {
          const exp10 = (v * Math.log10(2)).toFixed(1);
          let note;
          if (v <= 32) note = "Crackable on a single laptop in under 1 second!";
          else if (v <= 64) note = "Weak by modern standards — crackable by large dedicated server clusters.";
          else if (v <= 80) note = "~10²⁴ keys — beyond casual attacks, but below modern 128-bit banking standards.";
          else if (v <= 96) note = "~10²⁹ keys — strong, though modern AES banking uses 128 or 256 bits.";
          else if (v <= 112) note = "~10³⁴ keys — massive 112-bit security margin (legacy 3DES tier).";
          else note = "AES-128 standard (~3.4×10³⁸ keys) — even a billion supercomputers would outlive the Sun!";
          return {
            val: `2^${v} ≈ 10^${exp10} Possible Keys`,
            note,
          };
        },
      },
    },

    // WING IV: BIO & NEURO
    {
      id: "crispr-casgevy",
      code: "APP 10 · GENETICS",
      wing: "bio",
      course: "AP Biology / Molecular Genetics",
      name: "Casgevy CRISPR Therapy for Sickle-Cell Disease",
      tagline: "How swapping ONE DNA letter causes sickle-cell — and how programmable scissors target it.",
      shortEq: "GAG (Glu) → GTG (Val)   |   SpCas9 Cut = PAM − 3 bp",
      plain1: "Each hemoglobin beta-globin chain is 147 amino acids long (4 chains form the full protein), yet changing just ONE DNA base (A → T in codon 6) swaps charged Glutamate for sticky Valine, distorting red blood cells into sickles.",
      plain2: "FDA-approved Casgevy programs the SpCas9 enzyme with a 20-letter RNA GPS guide next to a 5'-NGG-3' PAM anchor, slicing cleanly 3 base pairs upstream to turn healthy fetal hemoglobin back ON!",
      equation: "64 mRNA Codons → 20 Amino Acids + 3 STOP (UAA, UAG, UGA)",
      symbols: [
        ["PAM", "5'-NGG-3' molecular license plate SpCas9 requires before cutting"],
        ["DSB −3 bp", "Exact double-strand break position 3 bases upstream of PAM"],
        ["Missense", "Single-letter change swapping one amino acid for another"],
      ],
      calc: {
        title: "Live Genome Target Specificity Probability",
        label: "CRISPR Guide RNA Length L",
        min: 8, max: 22, step: 2, def: 20, unit: " nt",
        compute: (v) => {
          const expectedHits = 3e9 / Math.pow(4, v);
          let note;
          if (v <= 12) note = `At ${v} nt (~${Math.round(expectedHits).toLocaleString()} random matches in 3B human bp), far too short — would slice thousands of wrong sites!`;
          else if (v === 14) note = `At 14 nt (~${Math.round(expectedHits)} expected random matches in 3B bp), still too short for unique genome targeting!`;
          else if (v === 16) note = `At 16 nt (4¹⁶ ≈ 4.3B combos), a ~${(expectedHits * 100).toFixed(1)}% random-match chance remains — shorter than standard 20-nt guides!`;
          else if (v === 18) note = `At 18 nt (4¹⁸ ≈ 68.7B combos), random match probability drops to ${(expectedHits * 100).toFixed(2)}% across 3 billion bp.`;
          else note = `At ${v} nt (4^${v} ≈ ${(Math.pow(4, v) / 1e12).toFixed(1)} trillion combos), uniquely pinpoints one target inside 3 billion human bp!`;
          return {
            val: expectedHits >= 1 ? `~${Math.round(expectedHits).toLocaleString()} Random Matches in Human DNA!` : `Random Off-Target Hit Chance: ${(expectedHits * 100).toFixed(4)}%`,
            note,
          };
        },
      },
    },
    {
      id: "lidocaine-neurons",
      code: "APP 11 · NEUROSCIENCE",
      wing: "bio",
      course: "Neurobiology / Hodgkin-Huxley",
      name: "Dental Novocaine & All-or-None Nerve Firing",
      tagline: "Why pain signals fire like digital dominoes — and how local anesthetics mute them.",
      shortEq: "C·dV/dt = I_stim − I_Na(m³h) − I_K(n⁴) − I_L",
      plain1: "Your nerves don't send faint whispers or loud shouts by changing voltage height — they fire identical +40 mV all-or-none spikes once stimulation crosses the −55 mV threshold, driven by voltage-gated Sodium (Na⁺) channels snapping open.",
      plain2: "Lidocaine and dental novocaine diffuse into pain axons and plug those Na⁺ gates from the inside. Even with intense drilling, the neuron can't cross threshold — zero spikes reach your brain!",
      equation: "I_Na = g_Na · m³ · h · (V − E_Na)   (Resting −65 mV → Peak +40 mV)",
      symbols: [
        ["g_Na", "Available Sodium channel conductance (blocked by Lidocaine)"],
        ["−55 mV", "All-or-none firing threshold — below it, zero spike travels"],
        ["Refractory", "Brief cooldown forcing signals to travel strictly one-way"],
      ],
      calc: {
        title: "Live Local Anesthetic Na⁺ Blockade Simulator",
        label: "Lidocaine Na⁺ Channel Blockade",
        min: 0, max: 90, step: 10, def: 60, unit: "%",
        compute: (v) => ({
          val: v < 40 ? "ACTION POTENTIAL FIRES (+35 mV)" : v < 60 ? "WEAKENED SPIKE (Threshold Raised)" : "SILENCED — PAIN BLOCKED (−62 mV)",
          note: v >= 60 ? "Effective Na⁺ conductance dropped below the regenerative threshold — pain fibers stay quiet!" : "Enough unblocked Na⁺ channels remain to trigger an all-or-none spike.",
        }),
      },
    },
    {
      id: "statin-enzymes",
      code: "APP 12 · BIOCHEMISTRY",
      wing: "bio",
      course: "AP Bio / Enzyme Kinetics",
      name: "Cholesterol Statins & ER Methanol Antidotes",
      tagline: "How more than half of modern medicines slow down target enzymes on purpose.",
      shortEq: "v = (V_max · [S]) / (K_m(1 + [I]/K_i) + [S])",
      plain1: "Enzymes are biological assembly-line machines whose speed saturates at a top ceiling V_max. A Competitive Inhibitor looks almost identical to the normal fuel [S] and parks in the active slot so real fuel has to wait in line.",
      plain2: "Statins competitively block cholesterol synthesis, while hospital ER doctors treat toxic methanol poisoning using competitive ethanol/fomepizole — crowding methanol out of alcohol dehydrogenase before it turns into blinding acid!",
      equation: "K_m(app) = K_m · (1 + [I] / K_i)   (Competitive: V_max Unchanged!)",
      symbols: [
        ["V_max", "Maximum enzyme speed when every active site is saturated"],
        ["K_m", "Substrate concentration needed to reach half of V_max"],
        ["[I] / K_i", "Drug dose relative to binding tightness — higher dose = stronger block"],
      ],
      calc: {
        title: "Live Competitive Drug Inhibition Speed Check",
        label: "Drug Dose Ratio [I] / K_i (at [S] = K_m)",
        min: 0, max: 10, step: 0.5, def: 3, unit: "× K_i",
        compute: (v) => {
          const ratePct = (1 / (1 + (1 + v))) * 100;
          return {
            val: `Enzyme Rate: ${ratePct.toFixed(1)}% of V_max (Down from 50%)`,
            note: `Apparent K_m rose ${(1 + v).toFixed(1)}× — cutting enzyme throughput by ${((1 - ratePct / 50) * 100).toFixed(0)}% while remaining reversible at high substrate!`,
          };
        },
      },
    },

    // WING V: ECON & FINANCE
    {
      id: "airline-nash",
      code: "APP 13 · GAME THEORY",
      wing: "econ",
      course: "AP Micro / Game Theory",
      name: "Airline Price Wars, Streaming Ads & Penalty Kicks",
      tagline: "Why two rational competitors both slash prices even when both lose money.",
      shortEq: "u_i(s_i*, s_−i*) ≥ u_i(s_i, s_−i*)   (Nash Equilibrium)",
      plain1: "In a Prisoner's Dilemma, holding prices steady earns both airlines more profit — yet whichever airline quietly undercuts steals the other's passengers. Because cutting is better no matter what the rival does, both cut and get trapped at lower profits.",
      plain2: "In zero-sum showdowns like soccer penalty kicks (or poker bluffs), there's no pure winner — optimal play is a Mixed Strategy (p*, q*) calibrated to make your opponent completely indifferent!",
      equation: "Pure Nash = Mutual Best Response  |  Mixed p* Makes Rival Indifferent",
      symbols: [
        ["s_i*", "Best strategy given what rivals are actually playing"],
        ["Dilemma", "Nash equilibrium exists where BOTH sides would prefer another outcome"],
        ["p*, q*", "Unpredictable randomization probabilities preventing exploitation"],
      ],
      calc: {
        title: "Live Soccer Penalty Kick Mixed-Nash Solver",
        label: "Unblocked Left-Shot Success (Right = 70%, Blocked = 20%)",
        min: 60, max: 95, step: 5, def: 80, unit: "%",
        compute: (v) => {
          // Fixed constants shown to learner: Right unblocked = 70%, Blocked (either side) = 20%
          const pLeft = (70 - 20) / ((v - 20) + (70 - 20));
          const pRight = 1 - pLeft;
          const note = v < 70
            ? `With Left (${v}%) weaker than Right (70%) and 20% when blocked, the goalie guards Right more — so Nash puts ${(pLeft * 100).toFixed(1)}% of kicks Left!`
            : v === 70
            ? "Symmetric kicker (Left = Right = 70%, blocked = 20%): exact 50/50 Nash mix keeps the keeper guessing!"
            : `Counter-intuitive Game Theory: as Left (${v}%) beats Right (70%), the keeper guards Left more — shifting ${(pRight * 100).toFixed(1)}% of your kicks to Right!`;
          return {
            val: `Optimal Mix: Kick Left ${(pLeft * 100).toFixed(1)}% | Kick Right ${(pRight * 100).toFixed(1)}%`,
            note,
          };
        },
      },
    },
    {
      id: "401k-fee-drag",
      code: "APP 14 · PERSONAL FINANCE",
      wing: "econ",
      course: "Personal Finance / Exponential Compounding",
      name: "401(k) Index Funds vs 1.25% Active Mutual Fund Fees",
      tagline: "How a 1%–1.25% annual fee quietly eats 20%–25% of your 35-year retirement nest egg.",
      shortEq: "A(t) = P·(1 + r − f)^t   |   r_real = (1+r)/(1+π) − 1",
      plain1: "A 1.25% expense ratio sounds tiny compared to a 7% return — until you realize fees compound AGAINST you every single year for 35 years, eating not just the fee dollars but all the future growth those dollars would have earned.",
      plain2: "Always adjust for inflation using the exact Fisher Equation too: earning 7% nominal when inflation is 3% leaves you 3.88% real purchasing-power growth, not 4%.",
      equation: "Fee Drag = Final(0.05% Index) − Final(f% Active) over 35 Years",
      symbols: [
        ["f", "Annual fund expense ratio subtracted every single year"],
        ["r_real", "True purchasing-power growth after consumer inflation π"],
        ["t", "Compounding horizon in years (time magnifies tiny fee gaps!)"],
      ],
      calc: {
        title: "Live 35-Year Retirement Fee Drag Calculator ($500/mo @ 7%)",
        label: "Annual Fund Fee (Expense Ratio f)",
        min: 0.05, max: 1.75, step: 0.1, def: 1.25, unit: "%",
        compute: (v) => {
          const fv = (rate) => {
            const m = rate / 12;
            return 500 * ((Math.pow(1 + m, 420) - 1) / m);
          };
          const indexFv = fv(0.07 - 0.0005);
          const feeFv = fv(0.07 - v / 100);
          const lost = indexFv - feeFv;
          return {
            val: `Lost to Fees: $${Math.round(lost).toLocaleString()} (${((lost / indexFv) * 100).toFixed(1)}%)`,
            note: `Educational Simulation Only: Low-fee 0.05% path reaches $${Math.round(indexFv).toLocaleString()} vs $${Math.round(feeFv).toLocaleString()} at ${v.toFixed(2)}% fee.`,
          };
        },
      },
    },
    {
      id: "kelly-leverage",
      code: "APP 15 · RISK MATH",
      wing: "econ",
      course: "Probability / Financial Risk Math",
      name: "Margin Calls, 5× Leverage & Over-Betting Ruin Cliffs",
      tagline: "Why you can bet on a 60% winning coin — and still go broke by sizing too big.",
      shortEq: "f* = (b·p − q) / b   |   r_wipeout = −1 / L",
      plain1: "Losses hurt asymmetrically in multiplicative compounding: a −50% drop takes a +100% gain just to get back to even! Even with a genuine 60% winning edge, betting more than double the Kelly Criterion (2·f*) drives long-run median wealth toward zero.",
      plain2: "Borrowed margin leverage L works the exact same way: at 5× leverage, a mere −20% dip (−1/L) wipes out 100% of your equity and triggers forced liquidation before the rebound ever arrives.",
      equation: "r_wipeout = −1 / L   (Educational Risk Simulation Only)",
      symbols: [
        ["L", "Leverage multiple (1× = cash, 5× = 4× borrowed margin)"],
        ["r_wipeout", "Exact price decline that zeroes out 100% of equity"],
        ["f*", "Full Kelly fraction maximizing geometric wealth growth"],
      ],
      calc: {
        title: "Live Leverage Liquidation Threshold Calculator",
        label: "Margin Leverage Multiple L",
        min: 1, max: 20, step: 1, def: 5, unit: "×",
        compute: (v) => ({
          val: v === 1 ? "1× Cash: Zero Margin Call Risk" : `100% Wipeout at −${(100 / v).toFixed(1)}% Price Dip`,
          note: v === 1 ? "Unleveraged cash can never be forcibly liquidated by a temporary drawdown." : `At ${v}× leverage, a routine −${(100 / v).toFixed(1)}% swing erases 100% of equity before any recovery! (Educational simulation only.)`,
        }),
      },
    },

    // WING VI: DATA & STATS
    {
      id: "phacking-headlines",
      code: "APP 16 · MEDIA LITERACY",
      wing: "stats",
      course: "AP Statistics / Hypothesis Testing",
      name: "Viral 'Miracle Food' Headlines & p-Hacking Traps",
      tagline: "How testing 20 random things guarantees a fake 'statistically significant' headline.",
      shortEq: "FWER = 1 − (1 − α)^m   |   α_Bonf = α / m",
      plain1: "A p < 0.05 cutoff means a 5% false-alarm chance on ONE planned test. But if someone tests 20 different jellybean colors (or 20 stock indicators) on pure noise and only publishes the one lucky hit, the chance of at least one false alarm rockets to 64.2%!",
      plain2: "Scientists stop p-hacking by pre-registering hypotheses and applying Bonferroni correction (dividing α by m) so lucky noise can't masquerade as a breakthrough.",
      equation: "P(≥ 1 False Positive in m Null Tests) = 1 − (1 − 0.05)^m",
      symbols: [
        ["m", "Number of simultaneous hypotheses tested on the same data"],
        ["α", "Single-test false-alarm threshold (usually 0.05 = 5%)"],
        ["α / m", "Bonferroni threshold holding overall false-alarm rate ≤ 5%"],
      ],
      calc: {
        title: "Live p-Hacking False-Alarm Explosion Calculator",
        label: "Independent Noise Variables Tested (m)",
        min: 1, max: 50, step: 1, def: 20, unit: " tests",
        compute: (v) => {
          const fwer = (1 - Math.pow(0.95, v)) * 100;
          const bonf = 0.05 / v;
          return {
            val: `False Alarm Risk: ${fwer.toFixed(1)}%  |  Bonferroni α = ${bonf.toFixed(4)}`,
            note: v === 1 ? "Single pre-registered test keeps Type I error strictly at 5.0%." : `Testing ${v} noise variables without correction gives a ${fwer.toFixed(1)}% chance of publishing a totally bogus 'discovery'!`,
          };
        },
      },
    },
    {
      id: "netflix-ab-power",
      code: "APP 17 · PRODUCT DATA",
      wing: "stats",
      course: "AP Statistics / Experimental Design",
      name: "Netflix Thumbnails & E-Commerce A/B Testing Power",
      tagline: "Why detecting a tiny +1% click lift needs 100× more users than a +10% lift.",
      shortEq: "n ≈ 2·(z_α/2 + z_β)² · p(1−p) / MDE²",
      plain1: "Every button color, thumbnail, and checkout tweak on major apps is tested via randomized A/B experiments. Because random noise shrinks slowly as 1/√n, cutting the target lift (MDE) in HALF forces you to recruit 4× as many users!",
      plain2: "Running an underpowered test doesn't just miss real wins — it also makes any lucky 'winner' wildly exaggerate the real effect size (Winner's Curse).",
      equation: "Required Users per Arm n ∝ 1 / (MDE)²   (at 80% Power, α = 0.05)",
      symbols: [
        ["MDE", "Minimum Detectable Effect (percentage-point lift you want to spot)"],
        ["Power", "Probability (usually 80%) of catching a real lift when it exists"],
        ["1 / MDE²", "Inverse-square scaling law driving huge sample budgets"],
      ],
      calc: {
        title: "Live A/B Test Sample Size Calculator (10% Baseline, 80% Power)",
        label: "Target Lift (MDE in Percentage Points)",
        min: 0.5, max: 6.0, step: 0.5, def: 2.0, unit: " pp",
        compute: (v) => {
          const p0 = 0.10;
          const p1 = p0 + v / 100;
          const pbar = (p0 + p1) / 2;
          const d = p1 - p0;
          const n = Math.ceil(Math.pow(1.96 * Math.sqrt(2 * pbar * (1 - pbar)) + 0.8416 * Math.sqrt(p0 * (1 - p0) + p1 * (1 - p1)), 2) / (d * d));
          return {
            val: `Need ${n.toLocaleString()} Users PER Arm (${(n * 2).toLocaleString()} Total)`,
            note: `Halving MDE quadruples required traffic — that's why small startups test bold redesigns while giant platforms test tiny 0.5 pp tweaks!`,
          };
        },
      },
    },
    {
      id: "simpsons-paradox",
      code: "APP 18 · CAUSAL SCIENCE",
      wing: "stats",
      course: "Causal Inference / Bayesian Stats",
      name: "Hospital Ranking Reversals & Spurious News Charts",
      tagline: "How the BETTER hospital can have a LOWER overall survival rate — and why correlation ≠ cause.",
      shortEq: "r_(XY·Z) = (r_XY − r_XZ·r_YZ) / √((1−r_XZ²)(1−r_YZ²))",
      plain1: "In Simpson's Paradox, Hospital B beats Hospital A on BOTH mild patients AND severe patients — yet looks worse overall simply because ambulances send almost all critical trauma cases to Hospital B!",
      plain2: "Similarly, ice cream sales and swimming drownings correlate at r = +0.84 purely because Summer Heat (Z) drives both. Controlling for Z collapses partial correlation r_(XY·Z) straight to zero!",
      equation: "Partial r_(XY·Z) → 0 when Confounder Z Drives Both X and Y",
      symbols: [
        ["Z", "Hidden confounder (Summer Heat or Patient Severity) biasing raw stats"],
        ["r_XY", "Raw misleading correlation before adjusting for Z"],
        ["RCT", "Randomized allocation breaks Z → Treatment arrows completely"],
      ],
      calc: {
        title: "Live Confounder Fork Partial-Correlation Checker",
        label: "Confounder Strength (r_XZ = r_YZ = c, Raw r_XY = c²)",
        min: 0.2, max: 0.95, step: 0.05, def: 0.9, unit: "",
        compute: (v) => {
          const raw = v * v;
          return {
            val: `Fake Raw r_XY = +${raw.toFixed(2)}  →  True Partial r_(XY·Z) = 0.00`,
            note: `Even with ZERO direct cause between X and Y, a shared confounder of strength ${v.toFixed(2)} manufactures a scary-looking +${raw.toFixed(2)} headline correlation!`,
          };
        },
      },
    },
  ];

  let activeFilter = "all";
  let searchQuery = "";
  let selectedId = APPS[0].id;

  // DOM
  const searchInput = document.getElementById("appSearchInput");
  const visibleCountEl = document.getElementById("visibleCountEl");
  const dialCounter = document.getElementById("dialCounter");
  const dialList = document.getElementById("dialList");
  const filterBtns = Array.from(document.querySelectorAll("[data-wing-filter]"));

  const stageWingBadge = document.getElementById("stageWingBadge");
  const stageCourseBadge = document.getElementById("stageCourseBadge");
  const stageAppCode = document.getElementById("stageAppCode");
  const stageTitle = document.getElementById("stageTitle");
  const stageTagline = document.getElementById("stageTagline");
  const stagePlain1 = document.getElementById("stagePlain1");
  const stagePlain2 = document.getElementById("stagePlain2");
  const stageEquation = document.getElementById("stageEquation");
  const stageSymbols = document.getElementById("stageSymbols");

  const microTitle = document.getElementById("microTitle");
  const microParamLabel = document.getElementById("microParamLabel");
  const microParamVal = document.getElementById("microParamVal");
  function initVernierMicroSlider(el) {
    let min = parseFloat(el.dataset.min || "1");
    let max = parseFloat(el.dataset.max || "10");
    let step = parseFloat(el.dataset.step || "1");
    let cur = parseFloat(el.dataset.value || "5");
    const fill = el.querySelector(".vernier-fill");
    const knob = el.querySelector(".vernier-knob");
    const render = () => {
      const span = max - min || 1;
      const pct = Math.max(0, Math.min(100, ((cur - min) / span) * 100));
      if (fill) fill.style.width = pct.toFixed(2) + "%";
      if (knob) knob.style.left = pct.toFixed(2) + "%";
      el.setAttribute("aria-valuemin", String(min));
      el.setAttribute("aria-valuemax", String(max));
      el.setAttribute("aria-valuenow", String(cur));
    };
    Object.defineProperties(el, {
      min: { get() { return String(min); }, set(v) { const n = parseFloat(v); if (!Number.isNaN(n)) { min = n; render(); } } },
      max: { get() { return String(max); }, set(v) { const n = parseFloat(v); if (!Number.isNaN(n)) { max = n; render(); } } },
      step: { get() { return String(step); }, set(v) { const n = parseFloat(v); if (!Number.isNaN(n) && n > 0) step = n; } },
      value: { get() { return String(cur); }, set(v) { const n = parseFloat(v); if (!Number.isNaN(n)) { cur = Math.max(min, Math.min(max, n)); render(); } } }
    });
    const setFromX = (cx) => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const frac = Math.max(0, Math.min(1, (cx - r.left) / r.width));
      const raw = min + frac * (max - min);
      cur = Math.max(min, Math.min(max, Math.round((raw - min) / step) * step + min));
      render();
      el.dispatchEvent(new Event("input", { bubbles: true }));
    };
    let dragging = false;
    el.addEventListener("pointerdown", (e) => { dragging = true; try { el.setPointerCapture(e.pointerId); } catch (_) {} setFromX(e.clientX); });
    el.addEventListener("pointermove", (e) => { if (dragging) setFromX(e.clientX); });
    el.addEventListener("pointerup", () => { dragging = false; });
    el.addEventListener("pointercancel", () => { dragging = false; });
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); cur = Math.min(max, cur + step); render(); el.dispatchEvent(new Event("input", { bubbles: true })); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); cur = Math.max(min, cur - step); render(); el.dispatchEvent(new Event("input", { bubbles: true })); }
    });
    render();
    return el;
  }
  const microSlider = initVernierMicroSlider(document.getElementById("microSlider"));
  const microResultVal = document.getElementById("microResultVal");
  const microResultNote = document.getElementById("microResultNote");

  const launchLabBtn = document.getElementById("launchLabBtn");
  const launchQuizBtn = document.getElementById("launchQuizBtn");

  function getFilteredApps() {
    const q = searchQuery.trim().toLowerCase();
    return APPS.filter((app) => {
      if (activeFilter !== "all" && app.wing !== activeFilter) return false;
      if (!q) return true;
      const blob = [app.name, app.tagline, app.course, app.plain1, app.plain2, app.equation, app.code, WING_META[app.wing].label]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }

  function updateMicroReadout(app) {
    const val = parseFloat(microSlider.value);
    const fmt = Number.isInteger(app.calc.step) ? String(Math.round(val)) : val.toFixed(2).replace(/0$/, "");
    microParamVal.textContent = fmt + app.calc.unit;
    const res = app.calc.compute(val);
    microResultVal.textContent = res.val;
    microResultNote.textContent = res.note;
  }

  function renderStage(app) {
    const meta = WING_META[app.wing];
    stageWingBadge.textContent = meta.label;
    stageWingBadge.style.borderColor = meta.color;
    stageWingBadge.style.color = meta.color;
    stageCourseBadge.textContent = app.course;
    stageAppCode.textContent = app.code;
    stageTitle.textContent = app.name;
    stageTagline.textContent = app.tagline;
    stagePlain1.textContent = app.plain1;
    stagePlain2.textContent = app.plain2;
    stageEquation.textContent = app.equation;

    stageSymbols.textContent = "";
    app.symbols.forEach(([sym, desc]) => {
      const li = document.createElement("li");
      const code = document.createElement("code");
      code.textContent = sym;
      const span = document.createElement("span");
      span.textContent = desc;
      li.appendChild(code);
      li.appendChild(span);
      stageSymbols.appendChild(li);
    });

    microTitle.textContent = "3. " + app.calc.title;
    microParamLabel.textContent = app.calc.label;
    microSlider.min = String(app.calc.min);
    microSlider.max = String(app.calc.max);
    microSlider.step = String(app.calc.step);
    microSlider.value = String(app.calc.def);
    updateMicroReadout(app);

    launchLabBtn.href = meta.url;
    launchLabBtn.textContent = meta.labBtn;
    launchQuizBtn.href = "/education/";
    launchQuizBtn.textContent = `Print ${meta.label} Worksheet →`;

    try {
      const u = new URL(window.location.href);
      u.searchParams.set("app", app.id);
      if (activeFilter !== "all") u.searchParams.set("wing", activeFilter);
      else u.searchParams.delete("wing");
      window.history.replaceState({}, "", u.toString());
    } catch (_) {}
  }

  function renderDial() {
    const list = getFilteredApps();
    visibleCountEl.textContent = `${list.length} of ${APPS.length} Apps Ready`;
    dialCounter.textContent = `${list.length} Apps`;

    if (list.length && !list.some((a) => a.id === selectedId)) {
      selectedId = list[0].id;
    }

    dialList.textContent = "";
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "dial-empty";
      empty.textContent = "No everyday apps matched that search — try Spotify, GPS, CRISPR, 401(k), or Netflix!";
      dialList.appendChild(empty);
      return;
    }

    list.forEach((app) => {
      const meta = WING_META[app.wing];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dial-item" + (app.id === selectedId ? " is-selected" : "");
      btn.style.setProperty("--wing-color", meta.color);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", app.id === selectedId ? "true" : "false");
      btn.setAttribute("data-app-id", app.id);

      const top = document.createElement("div");
      top.className = "dial-item-top";
      const codeSpan = document.createElement("span");
      codeSpan.textContent = app.code;
      const wingSpan = document.createElement("span");
      wingSpan.textContent = meta.label;
      top.appendChild(codeSpan);
      top.appendChild(wingSpan);

      const name = document.createElement("span");
      name.className = "dial-item-name";
      name.textContent = app.name;

      const eq = document.createElement("span");
      eq.className = "dial-item-eq";
      eq.textContent = app.shortEq;

      btn.appendChild(top);
      btn.appendChild(name);
      btn.appendChild(eq);
      btn.addEventListener("click", () => {
        selectedId = app.id;
        renderDial();
        renderStage(app);
      });
      dialList.appendChild(btn);
    });

    const cur = list.find((a) => a.id === selectedId) || list[0];
    if (cur) renderStage(cur);
  }

  // Hydrate optional ?wing=...&app=...
  const params = new URLSearchParams(window.location.search);
  const wParam = (params.get("wing") || "").trim().toLowerCase();
  if (wParam && WING_META[wParam]) activeFilter = wParam;
  const aParam = (params.get("app") || "").trim().toLowerCase();
  if (aParam && APPS.some((a) => a.id === aParam)) {
    selectedId = aParam;
    const targetApp = APPS.find((a) => a.id === aParam);
    if (activeFilter !== "all" && targetApp && targetApp.wing !== activeFilter) {
      activeFilter = "all";
    }
  }

  filterBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-wing-filter") === activeFilter);
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-wing-filter") || "all";
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDial();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value || "";
    renderDial();
  });

  microSlider.addEventListener("input", () => {
    const cur = APPS.find((a) => a.id === selectedId);
    if (cur) updateMicroReadout(cur);
  });

  window.NspAppDecoder = {
    APPS,
    getSelectedId: () => selectedId,
  };

  renderDial();
})();
