/**
 * PRISM CS, Algorithms & AI Observatory — Interactive Canvas Engine & Trace Loom (loom.js)
 * Silent interactive canvas engine. Always resolves state[labKey] dynamically in control handlers.
 */
(function () {
  "use strict";

  const C = window.PrismCSCore;
  if (!C) return;

  const canvas = document.getElementById("csCanvas");
  const ctx = canvas.getContext("2d");
  const titleEl = document.getElementById("stageTitle");
  const subEl = document.getElementById("stageSub");
  const badgeEl = document.getElementById("stageBadge");
  const tipEl = document.getElementById("canvasTip");
  const teleEl = document.getElementById("telemetryRow");
  const traceEl = document.getElementById("traceCode");
  const controlsEl = document.getElementById("controlsRack");
  const questBoxEl = document.getElementById("questBox");
  const questTagEl = document.getElementById("questBoxTag");
  const questStatusEl = document.getElementById("questBoxStatus");
  const questDescEl = document.getElementById("questBoxDesc");
  const questBadgeEl = document.getElementById("csQuestBadge");
  const appsListEl = document.getElementById("appsList");
  const appDossierEl = document.getElementById("appDossier");
  const tabBtns = Array.from(document.querySelectorAll(".bus-tab[data-lab]"));

  const COL = {
    void: "#04060c",
    emerald: "#00ff9d",
    gold: "#ffd166",
    amber: "#ff9f43",
    cyan: "#00f0ff",
    magenta: "#ff2e88",
    violet: "#9d4edd",
    cobalt: "#2b6bff",
    white: "#ffffff",
  };

  let activeLab = "path";
  const clearedQuests = new Set();
  const state = {};

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(260, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function markCleared(key) {
    if (!clearedQuests.has(key)) {
      clearedQuests.add(key);
      const btn = tabBtns.find((b) => b.dataset.lab === key);
      if (btn) btn.classList.add("solved");
      questBadgeEl.textContent = `Field Challenges Cleared: ${clearedQuests.size} / 6`;
    }
  }

  /* ==========================================================================
   * 6 LIVE CS & AI LABS
   * ========================================================================*/
  const LABS = {
    path: {
      title: "Engine 01 · A* vs Dijkstra Pathfinding Maze Racer",
      sub: "Paint walls onto the grid and compare how A* uses Manhattan heuristic h(n) to reach the exact same shortest path while exploring far fewer cells than Dijkstra.",
      badge: "f(n) = g(n) + h(n)",
      tip: "Click or drag cells to toggle obsidian walls (Start=Emerald, Goal=Gold)",
      questDesc: "Run A* with an obstacle barrier and achieve an optimal shortest path while exploring at least 25% fewer nodes than Dijkstra!",
      sliders: [{ key: "speed", label: "Animation Step Speed", min: 1, max: 12, step: 1, val: 5, unit: "×" }],
      init() {
        const walls = new Set();
        for (let r = 2; r <= 11; r++) walls.add(`${r},8`);
        for (let c = 8; c <= 14; c++) walls.add(`2,${c}`);
        for (let r = 5; r <= 13; r++) walls.add(`${r},16`);
        state.path = {
          rows: 15,
          cols: 24,
          start: { r: 7, c: 2 },
          goal: { r: 7, c: 21 },
          walls,
          mode: "astar",
          speed: 5,
          stepIdx: 0,
          resAstar: null,
          resDijk: null,
          paintVal: true,
          userActed: false,
        };
        this.recompute();
      },
      recompute() {
        const s = state.path;
        s.resAstar = C.runGridSearch(s.rows, s.cols, s.walls, s.start, s.goal, true);
        s.resDijk = C.runGridSearch(s.rows, s.cols, s.walls, s.start, s.goal, false);
        s.stepIdx = 0;
      },
      onSlider() {
        state.path.userActed = true;
      },
      buttons: [
        { label: "Mode: A* Heuristic", run() { state.path.userActed = true; state.path.mode = "astar"; state.path.stepIdx = 0; } },
        { label: "Mode: Dijkstra Flood", run() { state.path.userActed = true; state.path.mode = "dijkstra"; state.path.stepIdx = 0; } },
        { label: "Load Spiral Wall", run() { LABS.path.init(); state.path.userActed = true; } },
        { label: "Clear All Walls", run() { state.path.userActed = true; state.path.walls.clear(); LABS.path.recompute(); } },
      ],
      onPointerDown(mx, my, w, h) {
        const s = state.path;
        const c = Math.floor((mx / w) * s.cols);
        const r = Math.floor((my / h) * s.rows);
        if ((r === s.start.r && c === s.start.c) || (r === s.goal.r && c === s.goal.c)) return;
        const k = `${r},${c}`;
        s.userActed = true;
        s.paintVal = !s.walls.has(k);
        if (s.paintVal) s.walls.add(k);
        else s.walls.delete(k);
        this.recompute();
      },
      onPointerMove(mx, my, w, h, down) {
        if (!down) return;
        const s = state.path;
        const c = Math.floor((mx / w) * s.cols);
        const r = Math.floor((my / h) * s.rows);
        if (r < 0 || r >= s.rows || c < 0 || c >= s.cols) return;
        if ((r === s.start.r && c === s.start.c) || (r === s.goal.r && c === s.goal.c)) return;
        const k = `${r},${c}`;
        if (s.paintVal) s.walls.add(k);
        else s.walls.delete(k);
        this.recompute();
      },
      step() {
        const s = state.path;
        const active = s.mode === "astar" ? s.resAstar : s.resDijk;
        if (active && s.stepIdx < active.visitedOrder.length) {
          s.stepIdx = Math.min(active.visitedOrder.length, s.stepIdx + Math.max(1, Math.round(s.speed * 0.5)));
        }
      },
      render(w, h) {
        const s = state.path;
        const active = s.mode === "astar" ? s.resAstar : s.resDijk;
        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        const cw = w / s.cols;
        const ch = h / s.rows;

        // Visited frontier
        for (let i = 0; i < Math.min(s.stepIdx, active.visitedOrder.length); i++) {
          const cell = active.visitedOrder[i];
          ctx.fillStyle = s.mode === "astar" ? "rgba(0, 240, 255, 0.28)" : "rgba(157, 78, 221, 0.32)";
          ctx.fillRect(cell.c * cw + 1, cell.r * ch + 1, cw - 2, ch - 2);
        }

        // Walls
        ctx.fillStyle = "#1c1736";
        ctx.strokeStyle = COL.gold;
        for (const wk of s.walls) {
          const [r, c] = wk.split(",").map(Number);
          ctx.fillRect(c * cw + 1, r * ch + 1, cw - 2, ch - 2);
          ctx.strokeRect(c * cw + 1.5, r * ch + 1.5, cw - 3, ch - 3);
        }

        // Shortest path once animation completes
        if (active.found && s.stepIdx >= active.visitedOrder.length) {
          ctx.beginPath();
          active.path.forEach((pt, idx) => {
            const px = (pt.c + 0.5) * cw;
            const py = (pt.r + 0.5) * ch;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.strokeStyle = COL.emerald;
          ctx.lineWidth = 4.5;
          ctx.stroke();
        }

        // Grid hairlines
        ctx.strokeStyle = "rgba(0, 255, 157, 0.1)";
        ctx.lineWidth = 1;
        for (let c = 0; c <= s.cols; c++) { ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, h); ctx.stroke(); }
        for (let r = 0; r <= s.rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * ch); ctx.lineTo(w, r * ch); ctx.stroke(); }

        // Start & Goal markers
        ctx.fillStyle = COL.emerald;
        ctx.fillRect(s.start.c * cw + 3, s.start.r * ch + 3, cw - 6, ch - 6);
        ctx.fillStyle = COL.gold;
        ctx.fillRect(s.goal.c * cw + 3, s.goal.r * ch + 3, cw - 6, ch - 6);

        const savedPct = s.resDijk.visitedCount > 0 ? Math.round((1 - s.resAstar.visitedCount / s.resDijk.visitedCount) * 100) : 0;
        const cleared = Boolean(s.userActed) && s.mode === "astar" && s.resAstar.found && savedPct >= 25 && s.stepIdx >= s.resAstar.visitedOrder.length;
        return {
          trace:
            `// ${s.mode === "astar" ? "A* Search (Manhattan h)" : "Dijkstra (h = 0)"}\n` +
            `while openSet not empty:\n` +
            `  u = pop_min(f = g + ${s.mode === "astar" ? "|dr|+|dc|" : "0"})\n` +
            `  if u == GOAL: return path\n` +
            `// A* visited: ${s.resAstar.visitedCount} | Dijkstra: ${s.resDijk.visitedCount}\n` +
            `// Work saved by A*: ${savedPct}%`,
          tele: [
            { k: "Active Engine", v: s.mode === "astar" ? "A* Search" : "Dijkstra" },
            { k: "Shortest Path", v: active.found ? `${active.pathLength} hops` : "BLOCKED" },
            { k: "A* vs Dijkstra", v: `${s.resAstar.visitedCount} vs ${s.resDijk.visitedCount}` },
            { k: "A* Efficiency", v: `${savedPct}% fewer nodes` },
          ],
          cleared,
        };
      },
    },

    sort: {
      title: "Engine 02 · Sorting Algorithm Symphony",
      sub: "Compare Divide-and-Conquer (QuickSort & MergeSort) against InsertionSort step-by-step — including how last-pivot QuickSort degrades to quadratic n(n-1)/2 comparisons on sorted input while MergeSort stays O(n log n).",
      badge: "QuickSort · MergeSort · Insertion",
      tip: "Sorted input is QuickSort's O(n²) worst case (and InsertionSort's O(n) best case); Reversed input shows InsertionSort's O(n²) worst case",
      questDesc: "Start a QuickSort or MergeSort pass on n >= 24 items, record the actual comparison count, and compare typical O(n log n) growth against worst-case O(n²) behavior (try 'Sorted (QuickSort Worst)' or 'Reversed (Insertion Worst)').",
      sliders: [
        { key: "size", label: "Array Size (n)", min: 14, max: 44, step: 2, val: 28, unit: " items" },
        { key: "speed", label: "Playback Speed", min: 1, max: 12, step: 1, val: 4, unit: "×" },
      ],
      init() {
        state.sort = { size: 28, speed: 4, algo: "quick", base: [], trace: null, frame: 0, running: false, userStarted: false };
        this.shuffle(false);
      },
      shuffle(autoPlay = true) {
        const s = state.sort;
        const arr = [];
        let seed = 918273 + s.size * 31;
        for (let i = 0; i < s.size; i++) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          arr.push(12 + (seed % 88));
        }
        s.base = arr;
        this.runAlgo(s.algo, autoPlay);
      },
      runAlgo(algo, autoPlay = true) {
        const s = state.sort;
        s.algo = algo;
        s.trace = C.generateSortTrace(s.base, algo);
        s.frame = 0;
        if (autoPlay) {
          s.running = true;
          s.userStarted = true;
        }
      },
      loadSorted() {
        const s = state.sort;
        s.base = Array.from({ length: s.size }, (_, i) => Math.round(12 + ((i + 1) / s.size) * 84));
        this.runAlgo(s.algo, true);
      },
      loadReversed() {
        const s = state.sort;
        s.base = Array.from({ length: s.size }, (_, i) => Math.round(12 + ((s.size - i) / s.size) * 84));
        this.runAlgo(s.algo, true);
      },
      onSlider(key) {
        if (key === "size") this.shuffle(true);
        else { state.sort.running = true; state.sort.userStarted = true; }
      },
      buttons: [
        { label: "Run QuickSort (Last-Pivot)", run() { LABS.sort.runAlgo("quick", true); } },
        { label: "Run MergeSort O(n log n)", run() { LABS.sort.runAlgo("merge", true); } },
        { label: "Run InsertionSort", run() { LABS.sort.runAlgo("insertion", true); } },
        { label: "Sorted (QuickSort Worst)", run() { LABS.sort.loadSorted(); } },
        { label: "Reversed (Insertion Worst)", run() { LABS.sort.loadReversed(); } },
        { label: "Shuffle & Run", run() { LABS.sort.shuffle(true); } },
      ],
      step() {
        const s = state.sort;
        if (s.running && s.trace && s.frame < s.trace.steps.length - 1) {
          s.frame = Math.min(s.trace.steps.length - 1, s.frame + Math.max(1, Math.round(s.speed * 0.6)));
        }
      },
      render(w, h) {
        const s = state.sort;
        const cur = s.trace.steps[Math.min(s.frame, s.trace.steps.length - 1)];
        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        const n = cur.arr.length;
        const pad = 18;
        const bw = (w - pad * 2) / n;
        for (let i = 0; i < n; i++) {
          const val = cur.arr[i];
          const bh = (val / 102) * (h - 56);
          const x = pad + i * bw;
          const y = h - 22 - bh;
          let fill = COL.cyan;
          if (cur.kind === "done") fill = COL.emerald;
          else if (i === cur.a || i === cur.b) fill = cur.kind === "swap" ? COL.magenta : COL.gold;
          ctx.fillStyle = fill;
          ctx.fillRect(x + 1, y, Math.max(2, bw - 2.5), bh);
        }

        const done = cur.kind === "done";
        const cleared = Boolean(s.userStarted) && done && (s.algo === "quick" || s.algo === "merge") && s.size >= 24;
        return {
          trace:
            `// Algorithm: ${s.algo.toUpperCase()}SORT (n=${s.size})\n` +
            `step ${s.frame + 1} / ${s.trace.steps.length}\n` +
            `op: ${cur.kind}  indices=[${cur.a}, ${cur.b}]\n` +
            `comparisons = ${cur.comparisons}\n` +
            `swaps/writes = ${cur.swaps}` +
            (!s.running && !done ? `\n// Paused — press a Run or Shuffle button to animate` : ""),
          tele: [
            { k: "Algorithm", v: s.algo.toUpperCase() },
            { k: "Comparisons", v: String(cur.comparisons) },
            { k: "Swaps / Writes", v: String(cur.swaps) },
            { k: "Status", v: done ? "SORTED ✓" : (!s.running ? "READY (CLICK RUN)" : `${Math.round(((s.frame + 1) / s.trace.steps.length) * 100)}%`) },
          ],
          cleared,
        };
      },
    },

    nn: {
      title: "Engine 03 · Live Neural Network & Backpropagation Sandbox",
      sub: "Watch a real 2-6-1 Multi-Layer Perceptron bend non-linear decision boundaries across XOR & Concentric Circles using exact gradient descent.",
      badge: "2-6-1 MLP · tanh + σ · Backprop",
      tip: "Click inside the coordinate field to drop a new training sample point",
      questDesc: "Train the neural network on XOR or Circle until training accuracy reaches >= 95% and binary cross-entropy loss drops below 0.25!",
      sliders: [{ key: "lr", label: "Learning Rate (η)", min: 0.1, max: 1.0, step: 0.05, val: 0.55, unit: "" }],
      init() {
        state.nn = {
          kind: "xor",
          lr: 0.55,
          training: false,
          userStarted: false,
          maxEpoch: 600,
          dataset: C.makeDataset("xor"),
          net: C.createMLP(6, 2026),
          lastStats: { loss: 0.69, accuracy: 0.5, epoch: 0 },
        };
      },
      extendBudget(extra = 400) {
        const s = state.nn;
        s.maxEpoch = Math.max(s.maxEpoch, s.net.epoch + extra);
      },
      reset(kind, autoTrain = true) {
        const s = state.nn;
        s.kind = kind || s.kind;
        s.dataset = C.makeDataset(s.kind);
        s.net = C.createMLP(6, 2026 + Math.floor(Math.random() * 50));
        s.lastStats = { loss: 0.69, accuracy: 0.5, epoch: 0 };
        s.maxEpoch = 600;
        s.training = Boolean(autoTrain);
        if (autoTrain) s.userStarted = true;
      },
      onSlider() {
        const s = state.nn;
        s.userStarted = true;
        this.extendBudget(400);
        s.training = true;
      },
      onPointerDown(mx, my, w, h) {
        const s = state.nn;
        const nx = (mx / w) * 2.2 - 1.1;
        const ny = -((my / h) * 2.2 - 1.1);
        const lbl = s.kind === "circle" ? (Math.hypot(nx, ny) < 0.55 ? 1 : 0) : (nx * ny < 0 ? 1 : 0);
        s.dataset.push({ x: nx, y: ny, label: lbl });
        s.userStarted = true;
        this.extendBudget(400);
        s.training = true;
      },
      buttons: [
        { label: "Dataset: XOR", run() { LABS.nn.reset("xor", true); } },
        { label: "Dataset: Circle", run() { LABS.nn.reset("circle", true); } },
        { label: "Pause / Train", run() {
          const s = state.nn;
          s.userStarted = true;
          if (!s.training || s.net.epoch >= s.maxEpoch) {
            LABS.nn.extendBudget(400);
            s.training = true;
          } else {
            s.training = false;
          }
        } },
        { label: "Re-Init Weights", run() { LABS.nn.reset(state.nn.kind, true); } },
      ],
      step() {
        const s = state.nn;
        if (s.training && s.net.epoch < s.maxEpoch) {
          for (let k = 0; k < 3 && s.net.epoch < s.maxEpoch; k++) {
            s.lastStats = C.trainMLPEpoch(s.net, s.dataset, s.lr);
          }
        }
      },
      render(w, h) {
        const s = state.nn;
        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        // Decision boundary heatmap
        const cell = 14;
        for (let py = 0; py < h; py += cell) {
          for (let px = 0; px < w; px += cell) {
            const x1 = ((px + cell * 0.5) / w) * 2.2 - 1.1;
            const x2 = -(((py + cell * 0.5) / h) * 2.2 - 1.1);
            const p = C.forwardMLP(s.net, x1, x2).yHat;
            const r = Math.round(p * 12 + (1 - p) * 200);
            const g = Math.round(p * 220 + (1 - p) * 32);
            const b = Math.round(p * 140 + (1 - p) * 125);
            ctx.fillStyle = `rgba(${r},${g},${b},0.42)`;
            ctx.fillRect(px, py, cell, cell);
          }
        }

        // Data points
        for (const pt of s.dataset) {
          const px = ((pt.x + 1.1) / 2.2) * w;
          const py = ((1.1 - pt.y) / 2.2) * h;
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = pt.label === 1 ? COL.emerald : COL.magenta;
          ctx.fill();
          ctx.strokeStyle = COL.white;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        const accPct = Math.round(s.lastStats.accuracy * 100);
        return {
          trace:
            `// 2-6-1 MLP Forward + Backprop\n` +
            `h = tanh(W1 * x + b1)\n` +
            `y_hat = sigmoid(W2 * h + b2)\n` +
            `dL/dz = (y_hat - y)  [BCE grad]\n` +
            `W -= ${s.lr.toFixed(2)} * gradW\n` +
            `Epoch ${s.lastStats.epoch} | Loss=${s.lastStats.loss.toFixed(3)}`,
          tele: [
            { k: "Epoch", v: String(s.lastStats.epoch) },
            { k: "Accuracy", v: `${accPct}%` },
            { k: "BCE Loss", v: s.lastStats.loss.toFixed(3) },
            { k: "Dataset", v: s.kind.toUpperCase() },
          ],
          cleared: Boolean(s.userStarted) && s.lastStats.accuracy >= 0.95 && s.lastStats.loss < 0.25,
        };
      },
    },

    crypto: {
      title: "Engine 04 · Public-Key RSA & Avalanche Hash Vault",
      sub: "Generate real prime RSA keys (n = p·q), encrypt secret numbers with modular exponentiation m^e mod n, and test how a 1-letter edit flips ~50% of hash bits.",
      badge: "c = m^e mod n  |  m = c^d mod n",
      tip: "Adjust secret message m or prime pair below to watch RSA + 32-bit hash avalanche live",
      questDesc: "Encrypt a secret message m > 20 with RSA (p=61, q=53), verify exact round-trip decryption, and observe >= 12/32 hash bits flip on a 1-char edit.",
      sliders: [
        { key: "msg", label: "Secret Integer Message (m)", min: 5, max: 250, step: 1, val: 65, unit: "" },
        { key: "primeIdx", label: "Prime Key Pair Preset", min: 0, max: 2, step: 1, val: 2, unit: "" },
      ],
      init() {
        state.crypto = {
          msg: 65,
          primeIdx: 2,
          pairs: [
            { p: 17, q: 19, e: 5 },
            { p: 29, q: 37, e: 17 },
            { p: 61, q: 53, e: 17 },
          ],
          hashA: "NorthStar2026",
          hashB: "NorthStar2027",
        };
      },
      buttons: [
        { label: "Message m=65 ('A')", run() { state.crypto.msg = 65; syncInputs(); } },
        { label: "Message m=142", run() { state.crypto.msg = 142; syncInputs(); } },
        { label: "Flip 1 Hash Char", run() { state.crypto.hashB = state.crypto.hashB.endsWith("7") ? "NorthStar2028" : "NorthStar2027"; } },
      ],
      step() {},
      render(w, h) {
        const s = state.crypto;
        const pair = s.pairs[Math.round(s.primeIdx)] || s.pairs[2];
        const kp = C.rsaKeypair(pair.p, pair.q, pair.e);
        const m = Math.min(kp.n - 2, Math.max(2, Math.round(s.msg)));
        const cipher = C.modPow(m, kp.e, kp.n);
        const decrypted = C.modPow(cipher, kp.d, kp.n);

        const h1 = C.fnv1a32(s.hashA);
        const h2 = C.fnv1a32(s.hashB);
        const flipped = C.hammingDistance32(h1, h2);

        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        const narrow = w < 520;
        const stages = [
          { title: "PLAINTEXT (m)", shortTitle: "PLAINTEXT", val: `m = ${m}`, col: COL.emerald },
          { title: `CIPHER (m^${kp.e} mod ${kp.n})`, shortTitle: `CIPHER m^${kp.e} mod ${kp.n}`, val: `c = ${cipher}`, col: COL.magenta },
          { title: `DECRYPTED (c^${kp.d} mod ${kp.n})`, shortTitle: `DECRYPTED c^${kp.d} mod ${kp.n}`, val: `m' = ${decrypted}`, col: COL.cyan },
        ];
        if (narrow) {
          // Stacked full-width RSA rows so zero text ever overlaps on 320-390px phones
          const padX = 12;
          const rw = w - padX * 2;
          stages.forEach((st, i) => {
            const ry = 14 + i * 44;
            ctx.fillStyle = "#0a0e1a";
            ctx.strokeStyle = st.col;
            ctx.lineWidth = 1.8;
            ctx.fillRect(padX, ry, rw, 36);
            ctx.strokeRect(padX, ry, rw, 36);
            ctx.fillStyle = st.col;
            ctx.font = "bold 10px monospace";
            ctx.textAlign = "left";
            ctx.fillText(st.shortTitle, padX + 8, ry + 22, rw * 0.58);
            ctx.fillStyle = COL.white;
            ctx.font = "bold 14px monospace";
            ctx.textAlign = "right";
            ctx.fillText(st.val, padX + rw - 8, ry + 23, rw * 0.36);
          });
        } else {
          const boxY = 44;
          const boxH = 84;
          const bw = (w - 96) / 3;
          stages.forEach((st, i) => {
            const x = 24 + i * (bw + 24);
            ctx.fillStyle = "#0a0e1a";
            ctx.strokeStyle = st.col;
            ctx.lineWidth = 2.2;
            ctx.fillRect(x, boxY, bw, boxH);
            ctx.strokeRect(x, boxY, bw, boxH);
            ctx.fillStyle = st.col;
            ctx.font = "bold 11px monospace";
            ctx.textAlign = "center";
            ctx.fillText(st.title, x + bw / 2, boxY + 26, bw - 12);
            ctx.fillStyle = COL.white;
            ctx.font = "bold 22px monospace";
            ctx.fillText(st.val, x + bw / 2, boxY + 62, bw - 12);
            if (i < 2) {
              ctx.fillStyle = COL.gold;
              ctx.font = "bold 18px monospace";
              ctx.fillText("→", x + bw + 12, boxY + 48);
            }
          });
        }

        // Bottom half: 32-Bit Hash Avalanche Matrix
        const padX = narrow ? 12 : 24;
        const by = narrow ? 168 : 185;
        ctx.textAlign = "left";
        ctx.font = narrow ? "bold 10.5px monospace" : "bold 12px monospace";
        ctx.fillStyle = COL.gold;
        ctx.fillText(`HASH A ("${s.hashA}") = 0x${h1.toString(16).padStart(8, "0").toUpperCase()}`, padX, by, w - padX * 2);
        ctx.fillStyle = COL.cyan;
        ctx.fillText(`HASH B ("${s.hashB}") = 0x${h2.toString(16).padStart(8, "0").toUpperCase()}`, padX, by + (narrow ? 62 : 76), w - padX * 2);

        const bitW = (w - padX * 2) / 32;
        const bitGap = narrow ? 1.2 : 3;
        const bitH = narrow ? 22 : 28;
        for (let b = 0; b < 32; b++) {
          const bit1 = (h1 >>> (31 - b)) & 1;
          const bit2 = (h2 >>> (31 - b)) & 1;
          const diff = bit1 !== bit2;
          ctx.fillStyle = bit1 ? COL.emerald : "#161a2e";
          ctx.fillRect(padX + b * bitW + 0.5, by + 10, Math.max(2, bitW - bitGap), bitH);
          ctx.fillStyle = diff ? COL.magenta : bit2 ? COL.cyan : "#161a2e";
          ctx.fillRect(padX + b * bitW + 0.5, by + (narrow ? 72 : 88), Math.max(2, bitW - bitGap), bitH);
        }
        ctx.fillStyle = COL.magenta;
        ctx.font = narrow ? "bold 10.5px monospace" : "bold 13px monospace";
        const avalMsg = narrow
          ? `AVALANCHE: ${flipped}/32 BITS (${Math.round((flipped / 32) * 100)}%) FLIPPED`
          : `AVALANCHE EFFECT: ${flipped} / 32 BITS FLIPPED (${Math.round((flipped / 32) * 100)}%) FROM 1 CHARACTER CHANGE`;
        ctx.fillText(avalMsg, padX, by + (narrow ? 120 : 148), w - padX * 2);

        return {
          trace:
            `// RSA Key Generation\n` +
            `p = ${kp.p}, q = ${kp.q}\n` +
            `n = p*q = ${kp.n}  (Public Mod)\n` +
            `phi(n) = (p-1)(q-1) = ${kp.phi}\n` +
            `Public (e=${kp.e}) | Private (d=${kp.d})\n` +
            `Check: (e*d) mod phi = ${(kp.e * kp.d) % kp.phi}`,
          tele: [
            { k: "Public Key (e,n)", v: `(${kp.e}, ${kp.n})` },
            { k: "Private Key (d)", v: `d = ${kp.d}` },
            { k: "Round-Trip", v: decrypted === m ? `${m}→${cipher}→${decrypted} ✓` : "ERR" },
            { k: "Bit Avalanche", v: `${flipped}/32 (${Math.round((flipped / 32) * 100)}%)` },
          ],
          cleared: kp.p === 61 && m > 20 && decrypted === m && flipped >= 12,
        };
      },
    },

    bigo: {
      title: "Engine 05 · Big-O Complexity Race Track",
      sub: "Slide input size n from 4 to 26 and watch illustrative growth (n², 2ⁿ…) show why O(n log n) crushes O(n²) while O(2^n) explodes into astronomical wall-clock times.",
      badge: "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n)",
      tip: "Compare illustrative growth values (1, log₂ n, n, n log₂ n, n², 2ⁿ) across 6 complexity classes as n grows",
      questDesc: "Set input size n between 20 and 22 so O(2^n) crosses 1,000,000 while O(n log n) stays under 100!",
      sliders: [{ key: "n", label: "Input Size (n)", min: 4, max: 26, step: 1, val: 12, unit: " items" }],
      init() {
        state.bigo = { n: 12 };
      },
      buttons: [
        { label: "Small (n=8)", run() { state.bigo.n = 8; syncInputs(); } },
        { label: "Medium (n=16)", run() { state.bigo.n = 16; syncInputs(); } },
        { label: "Explosion (n=22)", run() { state.bigo.n = 22; syncInputs(); } },
      ],
      step() {},
      render(w, h) {
        const n = Math.round(state.bigo.n);
        const ops = C.complexityOps(n);
        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        const narrow = w < 480;
        const padL = narrow ? 94 : 135;
        const padR = narrow ? 12 : 26;
        const chartW = Math.max(80, w - padL - padR);
        const rows = [
          { lbl: narrow ? "O(1)" : "O(1) Hash Map", val: ops.const1, col: COL.emerald },
          { lbl: narrow ? "O(log n)" : "O(log n) Binary", val: ops.logN, col: COL.cyan },
          { lbl: narrow ? "O(n)" : "O(n) Scan", val: ops.linear, col: COL.cobalt },
          { lbl: narrow ? "O(n log n)" : "O(n log n) Sort", val: ops.nLogN, col: COL.gold },
          { lbl: narrow ? "O(n²)" : "O(n²) Nested", val: ops.quadratic, col: COL.amber },
          { lbl: narrow ? "O(2ⁿ)" : "O(2^n) Brute", val: ops.exponential, col: COL.magenta },
        ];
        const maxLog = Math.log10(Math.max(10, ops.exponential));
        const rowH = (h - 50) / rows.length;

        ctx.font = narrow ? "bold 10.5px monospace" : "bold 11px monospace";
        ctx.fillStyle = COL.gold;
        ctx.textAlign = "left";
        ctx.fillText(narrow ? `ILLUSTRATIVE GROWTH AT n = ${n}` : `LOG-SCALE ILLUSTRATIVE GROWTH AT n = ${n}`, narrow ? 12 : 18, 22, w - 24);

        rows.forEach((r, idx) => {
          const y = 36 + idx * rowH;
          const frac = Math.max(0.03, Math.log10(Math.max(1.2, r.val)) / Math.max(1, maxLog));
          ctx.fillStyle = COL.white;
          ctx.font = narrow ? "bold 10.5px monospace" : "bold 12px monospace";
          ctx.textAlign = "left";
          ctx.fillText(r.lbl, narrow ? 10 : 16, y + rowH * 0.54, padL - 14);

          ctx.fillStyle = "rgba(255,255,255,0.06)";
          ctx.fillRect(padL, y + 6, chartW, rowH - 16);
          ctx.fillStyle = r.col;
          ctx.fillRect(padL, y + 6, Math.max(8, frac * chartW), rowH - 16);

          ctx.fillStyle = COL.white;
          ctx.textAlign = "right";
          ctx.fillText(`${Math.round(r.val).toLocaleString()}`, padL + chartW - 6, y + rowH * 0.54, chartW - 10);
        });

        return {
          trace:
            `// Illustrative Growth at n = ${n}\n` +
            `log₂(n)     ≈ ${ops.logN.toFixed(1)}\n` +
            `n·log₂(n)   ≈ ${Math.round(ops.nLogN).toLocaleString()}\n` +
            `n²          = ${ops.quadratic.toLocaleString()}\n` +
            `2^n         = ${Math.round(ops.exponential).toLocaleString()}\n` +
            `Ratio 2^n / (n log n) = ${Math.round(ops.exponential / ops.nLogN).toLocaleString()}×`,
          tele: [
            { k: "Input n", v: String(n) },
            { k: "n log₂ n", v: `${Math.round(ops.nLogN)}` },
            { k: "n²", v: `${ops.quadratic.toLocaleString()}` },
            { k: "2^n", v: `${Math.round(ops.exponential).toLocaleString()}` },
          ],
          cleared: n >= 20 && ops.exponential >= 1000000 && ops.nLogN < 100,
        };
      },
    },

    logic: {
      title: "Engine 06 · CPU Full-Adder Boolean Logic Circuit",
      sub: "Flip input bits A, B, and Carry-In (Cin) to watch glowing 1-bit signals race through XOR, AND, and OR gates to compute binary addition inside every processor ALU.",
      badge: "SUM = A ⊕ B ⊕ Cin  |  Cout = (A·B) + (Cin·(A⊕B))",
      tip: "Click the A, B, or Cin input switches on the left side of the circuit or use the buttons",
      questDesc: "Set all three input bits to 1 (A=1, B=1, Cin=1) so the CPU Full-Adder outputs Binary 11 (Decimal 3: SUM=1, CARRY=1)!",
      sliders: [],
      init() {
        state.logic = { A: 1, B: 0, Cin: 1 };
      },
      onPointerDown(mx, my, w, h) {
        if (mx < w * 0.22) {
          if (my < h * 0.36) state.logic.A ^= 1;
          else if (my < h * 0.66) state.logic.B ^= 1;
          else state.logic.Cin ^= 1;
        }
      },
      buttons: [
        { label: "Toggle A", run() { state.logic.A ^= 1; } },
        { label: "Toggle B", run() { state.logic.B ^= 1; } },
        { label: "Toggle Cin", run() { state.logic.Cin ^= 1; } },
        { label: "Set 1 + 1 + 1 = 3", run() { state.logic.A = 1; state.logic.B = 1; state.logic.Cin = 1; } },
      ],
      step() {},
      render(w, h) {
        const s = state.logic;
        const r = C.evalFullAdder(s.A, s.B, s.Cin);
        ctx.fillStyle = COL.void;
        ctx.fillRect(0, 0, w, h);

        const wire = (x1, y1, x2, y2, hi) => {
          ctx.strokeStyle = hi ? COL.emerald : "rgba(255, 255, 255, 0.22)";
          ctx.lineWidth = hi ? 3.5 : 2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo((x1 + x2) / 2, y1);
          ctx.lineTo((x1 + x2) / 2, y2);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        };

        const gate = (x, y, label, val) => {
          ctx.fillStyle = val ? "rgba(0, 255, 157, 0.18)" : "#0b0f1c";
          ctx.strokeStyle = val ? COL.emerald : COL.gold;
          ctx.lineWidth = 2.2;
          ctx.fillRect(x - 38, y - 24, 76, 48);
          ctx.strokeRect(x - 38, y - 24, 76, 48);
          ctx.fillStyle = COL.white;
          ctx.font = "bold 12px monospace";
          ctx.textAlign = "center";
          ctx.fillText(label, x, y - 2);
          ctx.fillStyle = val ? COL.emerald : COL.amber;
          ctx.fillText(`OUT=${val}`, x, y + 15);
        };

        const xIn = w * 0.11;
        const xG1 = w * 0.36;
        const xG2 = w * 0.63;
        const xOut = w * 0.88;
        const yA = h * 0.22, yB = h * 0.48, yC = h * 0.78;

        // Wires
        wire(xIn + 24, yA, xG1 - 38, yA + 16, r.A);
        wire(xIn + 24, yB, xG1 - 38, yA + 34, r.B);
        wire(xIn + 24, yA, xG1 - 38, yB + 28, r.A);
        wire(xIn + 24, yB, xG1 - 38, yB + 46, r.B);
        wire(xG1 + 38, yA + 25, xG2 - 38, yA + 25, r.xor1);
        wire(xIn + 24, yC, xG2 - 38, yA + 42, r.Cin);
        wire(xG1 + 38, yA + 25, xG2 - 38, yB + 22, r.xor1);
        wire(xIn + 24, yC, xG2 - 38, yB + 42, r.Cin);
        wire(xG1 + 38, yB + 36, xOut - 42, yC - 10, r.and1);
        wire(xG2 + 38, yB + 32, xOut - 42, yC - 26, r.and2);
        wire(xG2 + 38, yA + 32, xOut - 42, yA + 32, r.sum);

        // Input Switches
        [
          { lbl: "A", val: r.A, y: yA },
          { lbl: "B", val: r.B, y: yB },
          { lbl: "Cin", val: r.Cin, y: yC },
        ].forEach((sw) => {
          ctx.fillStyle = sw.val ? COL.emerald : "#141828";
          ctx.strokeStyle = COL.gold;
          ctx.lineWidth = 2;
          ctx.fillRect(xIn - 24, sw.y - 20, 48, 40);
          ctx.strokeRect(xIn - 24, sw.y - 20, 48, 40);
          ctx.fillStyle = sw.val ? COL.void : COL.white;
          ctx.font = "bold 13px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`${sw.lbl}=${sw.val}`, xIn, sw.y + 5);
        });

        // Gates
        gate(xG1, yA + 25, "XOR₁", r.xor1);
        gate(xG1, yB + 36, "AND₁", r.and1);
        gate(xG2, yA + 32, "XOR₂", r.sum);
        gate(xG2, yB + 32, "AND₂", r.and2);
        gate(xOut, yC - 18, "OR (Cout)", r.cout);
        gate(xOut, yA + 32, "SUM", r.sum);

        return {
          trace:
            `// 1-Bit CPU Full-Adder\n` +
            `Inputs: A=${r.A}, B=${r.B}, Cin=${r.Cin}\n` +
            `XOR1 = A ^ B = ${r.xor1}\n` +
            `SUM  = XOR1 ^ Cin = ${r.sum}\n` +
            `Cout = (A&B) | (Cin&XOR1) = ${r.cout}\n` +
            `Binary Out: ${r.cout}${r.sum}₂ = Decimal ${r.decimal}`,
          tele: [
            { k: "Binary Inputs", v: `${r.A} + ${r.B} + ${r.Cin}` },
            { k: "SUM Bit", v: String(r.sum) },
            { k: "CARRY Out", v: String(r.cout) },
            { k: "Result", v: `${r.cout}${r.sum}₂ (Dec ${r.decimal})` },
          ],
          cleared: r.A === 1 && r.B === 1 && r.Cin === 1 && r.decimal === 3,
        };
      },
    },
  };

  /* ==========================================================================
   * EVERYDAY APPS SWITCHBOARD
   * ========================================================================*/
  const APPS = [
    {
      id: "maps",
      name: "Google Maps, Waze & Game NPCs",
      tag: "Engine 01 · A* Search",
      plain: "When you ask Maps for the fastest route home, it cannot test every single street in North America. A* guides the search straight toward your destination using straight-line distance as a compass.",
      engine: "f(n) = g(n) + h(n) keeps the shortest-path guarantee of Dijkstra while skipping dead-end branches away from the goal.",
      tryIt: "Jump to Engine 01 in A* mode and draw a wall barrier to see A* cut 40%+ off Dijkstra's work.",
      apply() { selectLab("path"); state.path.mode = "astar"; state.path.stepIdx = 0; },
    },
    {
      id: "feeds",
      name: "Spotify Playlists, Search & Leaderboards",
      tag: "Engine 02 · O(n log n) Sort",
      plain: "Every time an app sorts millions of songs, prices, or leaderboard scores in milliseconds, it relies on Divide-and-Conquer (QuickSort / TimSort / MergeSort) instead of slow pair-by-pair swapping.",
      engine: "Splitting a list in half over and over turns 1,000,000² = 1 trillion steps into just ~20 million steps — 50,000× faster.",
      tryIt: "Jump to Engine 02 and compare QuickSort vs InsertionSort on 28 items.",
      apply() { selectLab("sort"); LABS.sort.runAlgo("quick"); },
    },
    {
      id: "ai",
      name: "FaceID, ChatGPT & Voice Assistants",
      tag: "Engine 03 · Neural Backprop",
      plain: "Modern AI learns by measuring how wrong its prediction was (Loss), computing calculus gradients backward through every neuron layer, and nudging weights slightly closer to truth.",
      engine: "Even a tiny 6-neuron hidden layer with tanh bends flat lines into curved XOR & circle boundaries impossible for a single linear rule.",
      tryIt: "Jump to Engine 03 and switch between XOR and Circle datasets to watch live learning.",
      apply() { selectLab("nn"); LABS.nn.reset("circle"); },
    },
    {
      id: "https",
      name: "HTTPS Browser Padlock & Apple Pay",
      tag: "Engine 04 · RSA & Hashing",
      plain: "Public-key math lets your browser lock credit card numbers using a public key everyone can see — yet only the bank's secret prime factors p and q can unlock it.",
      engine: "Multiplying two giant primes is instant; factoring n = p·q back into primes takes longer than the age of the universe.",
      tryIt: "Jump to Engine 04 to test live RSA round-trip decryption and 32-bit hash avalanche.",
      apply() { selectLab("crypto"); state.crypto.msg = 142; syncInputs(); },
    },
    {
      id: "lag",
      name: "Why Bad Code Freezes at Scale",
      tag: "Engine 05 · Big-O Complexity",
      plain: "An app that runs instantaneously with 10 test users can completely freeze with 10,000 users if an engineer accidentally wrote a nested O(n²) or brute-force O(2^n) loop.",
      engine: "Big-O ignores hardware speed and predicts how fast operations explode when real-world data grows.",
      tryIt: "Jump to Engine 05 at n=22 to see O(2^n) surpass 4 million ops while O(n log n) is only 98.",
      apply() { selectLab("bigo"); state.bigo.n = 22; syncInputs(); },
    },
    {
      id: "cpu",
      name: "Inside Every Phone & Gaming CPU",
      tag: "Engine 06 · Boolean ALU",
      plain: "Every video game, song, and AI prompt on Earth boils down to billions of microscopic 0/1 voltage switches wired into XOR, AND, and OR gates that add binary numbers billions of times per second.",
      engine: "Chaining 64 Full-Adder units side-by-side creates a 64-bit ripple-carry adder inside a CPU.",
      tryIt: "Jump to Engine 06 and flip A=1, B=1, Cin=1 to compute 1+1+1 = 11₂ (Decimal 3).",
      apply() { selectLab("logic"); state.logic.A = 1; state.logic.B = 1; state.logic.Cin = 1; },
    },
  ];

  let activeAppId = APPS[0].id;
  function renderApps() {
    appsListEl.innerHTML = "";
    APPS.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "app-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(a.id === activeAppId));
      btn.innerHTML = `<div><strong>${a.name}</strong><span>${a.tag}</span></div><span aria-hidden="true">→</span>`;
      btn.addEventListener("click", () => {
        activeAppId = a.id;
        renderApps();
      });
      appsListEl.appendChild(btn);
    });
    const cur = APPS.find((x) => x.id === activeAppId) || APPS[0];
    appDossierEl.innerHTML = `
      <div>
        <div class="vault-tag">${cur.tag} · PLAIN-ENGLISH TRANSLATION</div>
        <h3>${cur.name}</h3>
        <div class="app-plain"><p>${cur.plain}</p></div>
        <div class="app-cols" style="margin-top:0.85rem">
          <div class="app-box"><h4>Under the Hood</h4><p>${cur.engine}</p></div>
          <div class="app-box"><h4>Try It Live</h4><p>${cur.tryIt}</p></div>
        </div>
      </div>
      <div><button type="button" class="btn-emerald" id="loadAppBtn">Load "${cur.name}" in Live Workbench ↑</button></div>
    `;
    document.getElementById("loadAppBtn").addEventListener("click", () => {
      cur.apply();
      document.getElementById("circuit-loom").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function syncInputs() {
    const lab = LABS[activeLab];
    const cur = state[activeLab];
    (lab.sliders || []).forEach((sl) => {
      const inp = document.getElementById(`cs-slider-${sl.key}`);
      const lbl = document.getElementById(`cs-val-${sl.key}`);
      if (inp && cur[sl.key] != null) inp.value = String(cur[sl.key]);
      if (lbl && cur[sl.key] != null) lbl.textContent = `${Number(cur[sl.key]).toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}`;
    });
  }

  function selectLab(labKey) {
    if (!LABS[labKey]) return;
    activeLab = labKey;
    const lab = LABS[labKey];
    if (!state[labKey]) lab.init();

    tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lab === labKey)));
    titleEl.textContent = lab.title;
    subEl.textContent = lab.sub;
    badgeEl.textContent = lab.badge;
    tipEl.textContent = lab.tip;
    questDescEl.textContent = lab.questDesc;

    controlsEl.innerHTML = "";
    const curInit = state[labKey];
    (lab.sliders || []).forEach((sl) => {
      const wrap = document.createElement("div");
      wrap.className = "slider-row";
      const valNum = Number(curInit[sl.key] != null ? curInit[sl.key] : sl.val);
      wrap.innerHTML = `
        <div class="slider-head">
          <label for="cs-slider-${sl.key}">${sl.label}</label>
          <span class="slider-num" id="cs-val-${sl.key}">${valNum.toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}</span>
        </div>
        <input class="loom-range" type="range" id="cs-slider-${sl.key}" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${valNum}">
      `;
      const inp = wrap.querySelector("input");
      inp.addEventListener("input", () => {
        // Resolve live state object dynamically so resets never orphan sliders
        const cur = state[labKey];
        cur[sl.key] = Number(inp.value);
        document.getElementById(`cs-val-${sl.key}`).textContent = `${cur[sl.key].toFixed(sl.step < 1 ? 2 : 0)}${sl.unit}`;
        if (lab.onSlider) lab.onSlider(sl.key);
      });
      controlsEl.appendChild(wrap);
    });

    const btnGrid = document.createElement("div");
    btnGrid.className = "action-grid";
    (lab.buttons || []).forEach((bDef) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "loom-btn";
      btn.textContent = bDef.label;
      btn.addEventListener("click", () => bDef.run(btn));
      btnGrid.appendChild(btn);
    });
    controlsEl.appendChild(btnGrid);
  }

  let pointerDown = false;
  function getPt(ev) {
    const r = canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top, w: r.width, h: r.height };
  }
  canvas.addEventListener("pointerdown", (ev) => {
    pointerDown = true;
    const pt = getPt(ev);
    if (LABS[activeLab].onPointerDown) LABS[activeLab].onPointerDown(pt.x, pt.y, pt.w, pt.h);
  });
  canvas.addEventListener("pointermove", (ev) => {
    const pt = getPt(ev);
    if (LABS[activeLab].onPointerMove) LABS[activeLab].onPointerMove(pt.x, pt.y, pt.w, pt.h, pointerDown);
  });
  window.addEventListener("pointerup", () => { pointerDown = false; });

  tabBtns.forEach((b) => b.addEventListener("click", () => selectLab(b.dataset.lab)));

  let lastTele = "";
  let lastTrace = "";
  function tick() {
    const { w, h } = resizeCanvas();
    const lab = LABS[activeLab];
    if (lab.step) lab.step();
    const out = lab.render(w, h);
    if (out) {
      if (out.trace && out.trace !== lastTrace) {
        traceEl.textContent = out.trace;
        lastTrace = out.trace;
      }
      if (out.tele) {
        const html = out.tele.map((t) => `<span class="note-item"><span class="note-label">${t.k}:</span> <strong class="note-val">${t.v}</strong></span>`).join("");
        if (html !== lastTele) {
          teleEl.innerHTML = html;
          lastTele = html;
        }
      }
      if (out.cleared) markCleared(activeLab);
    }
    const done = clearedQuests.has(activeLab);
    questBoxEl.classList.toggle("cleared", done);
    questTagEl.textContent = done ? "★ Field Challenge Cleared" : "Live Field Challenge";
    questStatusEl.textContent = done ? "Verified ★" : "In Progress";
    window.requestAnimationFrame(tick);
  }

  Object.keys(LABS).forEach((k) => LABS[k].init());
  selectLab("path");
  renderApps();
  window.requestAnimationFrame(tick);
})();
