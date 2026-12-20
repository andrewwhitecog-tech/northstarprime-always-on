/**
 * PRISM CS, Algorithms & AI Observatory — Pure Computational Kernel (cs-core.js)
 * Zero DOM dependencies; exports cleanly to both browser (window.PrismCSCore) and Node tests.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PrismCSCore = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. A* & DIJKSTRA GRID PATHFINDING ENGINE
   * ------------------------------------------------------------------------*/
  function runGridSearch(rows, cols, wallsSet, start, goal, useHeuristic) {
    const key = (r, c) => `${r},${c}`;
    const startK = key(start.r, start.c);
    const goalK = key(goal.r, goal.c);
    const gScore = new Map([[startK, 0]]);
    const cameFrom = new Map();
    const visitedOrder = [];
    const closed = new Set();
    const open = [{ r: start.r, c: start.c, f: 0, g: 0 }];

    const hFn = (r, c) => (useHeuristic ? Math.abs(r - goal.r) + Math.abs(c - goal.c) : 0);
    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ];

    let found = false;
    while (open.length > 0) {
      let bestIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f || (open[i].f === open[bestIdx].f && open[i].g > open[bestIdx].g)) {
          bestIdx = i;
        }
      }
      const cur = open.splice(bestIdx, 1)[0];
      const ck = key(cur.r, cur.c);
      if (closed.has(ck)) continue;
      closed.add(ck);
      visitedOrder.push({ r: cur.r, c: cur.c });

      if (ck === goalK) {
        found = true;
        break;
      }

      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const nk = key(nr, nc);
        if (wallsSet.has(nk) || closed.has(nk)) continue;
        const tentG = cur.g + 1;
        if (tentG < (gScore.has(nk) ? gScore.get(nk) : Infinity)) {
          gScore.set(nk, tentG);
          cameFrom.set(nk, { r: cur.r, c: cur.c });
          open.push({ r: nr, c: nc, g: tentG, f: tentG + hFn(nr, nc) });
        }
      }
    }

    const path = [];
    if (found) {
      let cur = { r: goal.r, c: goal.c };
      while (cur) {
        path.push(cur);
        cur = cameFrom.get(key(cur.r, cur.c));
      }
      path.reverse();
    }
    return {
      found,
      visitedOrder,
      visitedCount: visitedOrder.length,
      path,
      pathLength: found ? path.length - 1 : -1,
    };
  }

  /* --------------------------------------------------------------------------
   * 2. SORTING ALGORITHM TRACE GENERATOR (QuickSort, MergeSort, InsertionSort)
   * ------------------------------------------------------------------------*/
  function generateSortTrace(inputArr, algo) {
    const arr = inputArr.slice();
    const steps = [];
    let comparisons = 0;
    let swaps = 0;

    function record(a, b, kind) {
      steps.push({ arr: arr.slice(), a, b, kind, comparisons, swaps });
    }

    if (algo === "insertion") {
      for (let i = 1; i < arr.length; i++) {
        let j = i;
        while (j > 0) {
          comparisons++;
          record(j - 1, j, "cmp");
          if (arr[j - 1] > arr[j]) {
            const tmp = arr[j - 1];
            arr[j - 1] = arr[j];
            arr[j] = tmp;
            swaps++;
            record(j - 1, j, "swap");
            j--;
          } else {
            break;
          }
        }
      }
    } else if (algo === "merge") {
      function mergeSort(l, r) {
        if (r - l <= 1) return;
        const m = (l + r) >> 1;
        mergeSort(l, m);
        mergeSort(m, r);
        const merged = [];
        let i = l, j = m;
        while (i < m && j < r) {
          comparisons++;
          record(i, j, "cmp");
          if (arr[i] <= arr[j]) merged.push(arr[i++]);
          else merged.push(arr[j++]);
        }
        while (i < m) merged.push(arr[i++]);
        while (j < r) merged.push(arr[j++]);
        for (let k = 0; k < merged.length; k++) {
          arr[l + k] = merged[k];
          swaps++;
          record(l + k, l + k, "write");
        }
      }
      mergeSort(0, arr.length);
    } else {
      // quicksort default
      function qs(lo, hi) {
        if (lo >= hi) return;
        const pivot = arr[hi];
        let i = lo;
        for (let j = lo; j < hi; j++) {
          comparisons++;
          record(j, hi, "cmp");
          if (arr[j] < pivot) {
            if (i !== j) {
              const tmp = arr[i];
              arr[i] = arr[j];
              arr[j] = tmp;
              swaps++;
              record(i, j, "swap");
            }
            i++;
          }
        }
        if (i !== hi) {
          const tmp = arr[i];
          arr[i] = arr[hi];
          arr[hi] = tmp;
          swaps++;
          record(i, hi, "swap");
        }
        qs(lo, i - 1);
        qs(i + 1, hi);
      }
      qs(0, arr.length - 1);
    }
    record(-1, -1, "done");
    return { sorted: arr, steps, comparisons, swaps };
  }

  /* --------------------------------------------------------------------------
   * 3. 2-4-1 NEURAL NETWORK (MLP) WITH REAL BACKPROPAGATION
   * ------------------------------------------------------------------------*/
  function seededRng(seed) {
    let s = (seed >>> 0) || 42;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function createMLP(hiddenSize, seed) {
    const H = hiddenSize || 5;
    const rng = seededRng(seed || 2026);
    const w1 = [];
    const b1 = [];
    for (let h = 0; h < H; h++) {
      w1.push([(rng() * 2 - 1) * 1.8, (rng() * 2 - 1) * 1.8]);
      b1.push((rng() * 2 - 1) * 0.5);
    }
    const w2 = [];
    for (let h = 0; h < H; h++) w2.push((rng() * 2 - 1) * 1.4);
    const b2 = 0;
    return { H, w1, b1, w2, b2, epoch: 0 };
  }

  function sigmoid(z) {
    return 1 / (1 + Math.exp(-Math.max(-25, Math.min(25, z))));
  }

  function forwardMLP(net, x1, x2) {
    const hOut = new Array(net.H);
    for (let h = 0; h < net.H; h++) {
      const z = net.w1[h][0] * x1 + net.w1[h][1] * x2 + net.b1[h];
      hOut[h] = Math.tanh(z);
    }
    let outZ = net.b2;
    for (let h = 0; h < net.H; h++) outZ += net.w2[h] * hOut[h];
    const yHat = sigmoid(outZ);
    return { hOut, yHat };
  }

  function trainMLPEpoch(net, dataset, lr) {
    const rate = lr || 0.25;
    const N = dataset.length;
    const dw1 = Array.from({ length: net.H }, () => [0, 0]);
    const db1 = new Array(net.H).fill(0);
    const dw2 = new Array(net.H).fill(0);
    let db2 = 0;
    let lossSum = 0;
    let correct = 0;

    for (let i = 0; i < N; i++) {
      const pt = dataset[i];
      const { hOut, yHat } = forwardMLP(net, pt.x, pt.y);
      const eps = 1e-7;
      lossSum += -(pt.label * Math.log(Math.max(eps, yHat)) + (1 - pt.label) * Math.log(Math.max(eps, 1 - yHat)));
      if ((yHat >= 0.5 ? 1 : 0) === pt.label) correct++;

      // Binary cross-entropy + sigmoid derivative simplifies cleanly to (yHat - y)
      const dOut = yHat - pt.label;
      db2 += dOut;
      for (let h = 0; h < net.H; h++) {
        dw2[h] += dOut * hOut[h];
        const dH = dOut * net.w2[h] * (1 - hOut[h] * hOut[h]); // tanh' = 1 - h^2
        dw1[h][0] += dH * pt.x;
        dw1[h][1] += dH * pt.y;
        db1[h] += dH;
      }
    }

    net.b2 -= (rate * db2) / N;
    for (let h = 0; h < net.H; h++) {
      net.w2[h] -= (rate * dw2[h]) / N;
      net.w1[h][0] -= (rate * dw1[h][0]) / N;
      net.w1[h][1] -= (rate * dw1[h][1]) / N;
      net.b1[h] -= (rate * db1[h]) / N;
    }
    net.epoch += 1;
    return { loss: lossSum / N, accuracy: correct / N, epoch: net.epoch };
  }

  function makeDataset(kind) {
    const pts = [];
    const rng = seededRng(kind === "circle" ? 77 : 99);
    if (kind === "circle") {
      for (let i = 0; i < 48; i++) {
        const ang = (i / 48) * Math.PI * 2 + rng() * 0.2;
        const inner = i % 2 === 0;
        const rad = inner ? 0.18 + rng() * 0.24 : 0.68 + rng() * 0.24;
        pts.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad, label: inner ? 1 : 0 });
      }
    } else {
      // XOR quadrants
      const corners = [
        { cx: -0.6, cy: -0.6, label: 0 },
        { cx: 0.6, cy: 0.6, label: 0 },
        { cx: -0.6, cy: 0.6, label: 1 },
        { cx: 0.6, cy: -0.6, label: 1 },
      ];
      for (const c of corners) {
        for (let k = 0; k < 10; k++) {
          pts.push({ x: c.cx + (rng() - 0.5) * 0.45, y: c.cy + (rng() - 0.5) * 0.45, label: c.label });
        }
      }
    }
    return pts;
  }

  /* --------------------------------------------------------------------------
   * 4. PUBLIC-KEY RSA CRYPTOGRAPHY & AVALANCHE HASHING
   * ------------------------------------------------------------------------*/
  function gcd(a, b) {
    let x = Math.abs(a), y = Math.abs(b);
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  }

  function modInverse(e, phi) {
    let t = 0, newT = 1;
    let r = phi, newR = e;
    while (newR !== 0) {
      const q = Math.floor(r / newR);
      [t, newT] = [newT, t - q * newT];
      [r, newR] = [newR, r - q * newR];
    }
    if (r > 1) return null;
    if (t < 0) t += phi;
    return t;
  }

  function modPow(base, exp, mod) {
    if (mod === 1) return 0;
    let res = 1n;
    let b = BigInt(base) % BigInt(mod);
    let e = BigInt(exp);
    const m = BigInt(mod);
    while (e > 0n) {
      if (e & 1n) res = (res * b) % m;
      e >>= 1n;
      b = (b * b) % m;
    }
    return Number(res);
  }

  function rsaKeypair(p, q, preferredE) {
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    let e = preferredE || 17;
    if (e >= phi || gcd(e, phi) !== 1) {
      for (const cand of [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]) {
        if (cand < phi && gcd(cand, phi) === 1) {
          e = cand;
          break;
        }
      }
    }
    const d = modInverse(e, phi);
    return { p, q, n, phi, e, d };
  }

  function fnv1a32(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    // Mix avalanche finalizer
    h ^= h >>> 16;
    h = Math.imul(h, 0x7feb352d) >>> 0;
    h ^= h >>> 15;
    h = Math.imul(h, 0x846ca68b) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }

  function hammingDistance32(a, b) {
    let x = (a ^ b) >>> 0;
    let bits = 0;
    while (x) {
      bits += x & 1;
      x >>>= 1;
    }
    return bits;
  }

  /* --------------------------------------------------------------------------
   * 5. BIG-O COMPLEXITY SCALING ENGINE
   * ------------------------------------------------------------------------*/
  function complexityOps(n) {
    const N = Math.max(1, n);
    return {
      n: N,
      const1: 1,
      logN: Math.max(1, Math.log2(N)),
      linear: N,
      nLogN: N * Math.max(1, Math.log2(N)),
      quadratic: N * N,
      exponential: Math.pow(2, Math.min(N, 50)),
    };
  }

  /* --------------------------------------------------------------------------
   * 6. BOOLEAN LOGIC GATE & FULL-ADDER CIRCUIT EVALUATOR
   * ------------------------------------------------------------------------*/
  function evalFullAdder(a, b, cin) {
    const A = a ? 1 : 0;
    const B = b ? 1 : 0;
    const C = cin ? 1 : 0;
    const xor1 = A ^ B;
    const and1 = A & B;
    const sum = xor1 ^ C;
    const and2 = xor1 & C;
    const cout = and1 | and2;
    return { A, B, Cin: C, xor1, and1, and2, sum, cout, decimal: (cout << 1) | sum };
  }

  return {
    runGridSearch,
    generateSortTrace,
    createMLP,
    forwardMLP,
    trainMLPEpoch,
    makeDataset,
    gcd,
    modInverse,
    modPow,
    rsaKeypair,
    fnv1a32,
    hammingDistance32,
    complexityOps,
    evalFullAdder,
  };
});
