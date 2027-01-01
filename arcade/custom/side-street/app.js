/* Side Street. The town and the walker are drawn by the code below; the sounds are files. */
(() => {
'use strict';
const C = window.SideStreet, pack = window.SideStreetPuzzles, $ = id => document.getElementById(id), KEY = 'nsp-side-street-v1';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dice = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t);

/* ---------------------------------------------------------------- sound */
// Recorded files only, played by the arcade's own player. Where each one comes from: /static/games/hq/side-street/AUDIO_SOURCES.md
const SOUND = {
  base: '/static/games/hq/side-street/', master: .9, muteKey: 'nsp-side-street-muted',
  files: { step: ['step_1', 'step_2', 'step_3'], lamp: ['lamp'], stop: ['stop'], back: ['back_1', 'back_2'], no: ['no'], ask: ['ask'], home: ['home'], wind: ['wind'] },
  vol: { step: .5, lamp: .15, stop: .42, back: .4, no: .35, ask: .32, home: .6, wind: .3 }, loops: { wind: true }
};
const LAMPS = [.75, .8409, .8909, 1, 1.1225, 1.1892]; // one bell, a few pitches, so a walk is never one note
const cues = (kind, n = 0) => kind === 'step' ? [['step'], ['lamp', { rate: LAMPS[[0, 2, 1, 3, 2, 4, 3, 5][n % 8]] }]] : kind === 'stop' ? [['step'], ['stop']] : kind === 'win' ? [['step'], ['home']] : [[kind]];
window.SideStreetSound = { SOUND, cues };
let player = null;
const ready = () => player ||= window.HQAudio ? window.HQAudio(SOUND) : null;
function sound(kind, n) {
  if (window.__soundLog) window.__soundLog.push({ kind, n, at: performance.now() / 1000 });
  if (!saved.settings.sound || document.hidden || !ready()) return;
  player.resume(); player.loop('wind', 1);
  for (const [key, how] of cues(kind, n)) player.play(key, how);
}

/* ----------------------------------------------------------------- town */
const canvas = $('town'), pen = canvas.getContext('2d');
let W = 0, H = 0, ratio = 1, P = 100, bx = 0, by = 0, dark = null, bright = null, blocks = [], lampGlow = null, flakes = [], shown = { path: [0], at: 0 }, wonAt = -1;
const sheet = () => { const c = document.createElement('canvas'); c.width = Math.round(W * ratio); c.height = Math.round(H * ratio); const g = c.getContext('2d'); g.scale(ratio, ratio); return [c, g]; };
const spot = v => { const n = pack[index].size; return [bx + (v % n + .5) * P, by + (Math.floor(v / n) + .5) * P]; };
const shape = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
const fall = (g, x0, y0, x1, y1, ...stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => q.addColorStop(i / (stops.length - 1), s)); return q; };
const pool = (g, x, y, r, color, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${color},${a})`); q.addColorStop(.35, `rgba(${color},${a * .42})`); q.addColorStop(1, `rgba(${color},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };

const WALLS = [['#5b4a72', '#3a2f55'], ['#6b4a55', '#472f42'], ['#3f5677', '#283a5a'], ['#6d5c50', '#483b40'], ['#4b6467', '#2f4450']];
const ROOFS = [['#4b3a63', '#2c2247'], ['#713f47', '#43243a'], ['#2f4f73', '#1c2f50'], ['#386064', '#1e3a46'], ['#5a4a7e', '#33295a']];
function windowAt(g, l, x, y, w, h, rnd, arched) {
  const outline = q => { q.beginPath(); if (arched) { q.moveTo(x, y + h); q.lineTo(x, y + w / 2); q.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); q.lineTo(x + w, y + h); q.closePath(); } else q.rect(x, y, w, h); };
  outline(g); g.fillStyle = '#121838'; g.fill(); g.strokeStyle = '#a5957e'; g.lineWidth = Math.max(.8, w * .1); g.stroke();
  g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h * .52); g.lineTo(x + w, y + h * .52); g.lineWidth = Math.max(.6, w * .06); g.stroke();
  g.fillStyle = '#e9efff'; g.fillRect(x - w * .14, y + h, w * 1.28, Math.max(1.2, h * .12));
  outline(l); l.fillStyle = fall(l, x, y, x, y + h, ['#ffe9a8', '#ffd98a', '#fff1c4'][rnd() * 3 | 0], '#ffae48'); l.fill();
  if (rnd() < .35) { l.fillStyle = 'rgba(120,50,30,.55)'; l.fillRect(x, y + (arched ? w * .4 : 0), w * .22, h * .7); l.fillRect(x + w * .78, y + (arched ? w * .4 : 0), w * .22, h * .7); }
  l.strokeStyle = '#7a4a1c'; l.lineWidth = Math.max(.6, w * .07); l.beginPath(); l.moveTo(x + w / 2, y); l.lineTo(x + w / 2, y + h); l.moveTo(x, y + h * .52); l.lineTo(x + w, y + h * .52); l.stroke();
  l.save(); l.globalCompositeOperation = 'lighter'; pool(l, x + w / 2, y + h / 2, w * 2.1, '255,170,70', .34); l.restore();
}
function house(g, l, x, y, w, d, rnd, red) {
  const wall = red ? ['#87505a', '#5a3348'] : WALLS[rnd() * WALLS.length | 0], roof = red ? ['#8c2f36', '#54182c'] : ROOFS[rnd() * ROOFS.length | 0], fh = d * (.37 + rnd() * .07), eaves = y + d - fh, ridge = y + d * (.05 + rnd() * .06), over = w * .045, inset = w * (rnd() < .4 ? .03 : .2);
  g.fillStyle = 'rgba(8,10,40,.42)'; shape(g, [[x + w * .04, y + d], [x + w * 1.0, y + d], [x + w * 1.13, y + d * 1.07], [x + w * .16, y + d * 1.07]]); g.fill();
  g.fillStyle = fall(g, x, eaves, x, y + d, ...wall); g.fillRect(x, eaves, w, fh);
  g.strokeStyle = 'rgba(28,18,40,.5)'; g.lineWidth = Math.max(1, w * .022); g.beginPath(); for (const k of [.012, .988]) { g.moveTo(x + w * k, eaves); g.lineTo(x + w * k, y + d); } g.moveTo(x, y + d - 1); g.lineTo(x + w, y + d - 1); g.stroke();
  // roof, tile courses, snow
  const R = [[x - over, eaves + d * .03], [x + inset, ridge], [x + w - inset, ridge], [x + w + over, eaves + d * .03]];
  shape(g, R); g.fillStyle = fall(g, x, ridge, x, eaves, ...roof); g.fill(); g.save(); g.clip();
  g.strokeStyle = 'rgba(10,8,35,.34)'; g.lineWidth = Math.max(.6, d * .008); for (let i = 1; i < 9; i++) { const yy = ridge + (eaves - ridge) * i / 9; g.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x - over + (w + over * 2) * k / 12; g.quadraticCurveTo(xx - w / 24, yy + d * .014, xx, yy); } g.stroke(); }
  const drift = .5 + rnd() * .2; g.beginPath(); g.moveTo(x - over * 2, ridge - 2); g.lineTo(x + w + over * 2, ridge - 2); const low = ridge + (eaves - ridge) * drift; g.lineTo(x + w + over * 2, low); for (let k = 8; k >= 0; k--) g.quadraticCurveTo(x + w * (k + .5) / 8, low + (rnd() - .2) * d * .13, x + w * k / 8, low + (rnd() - .5) * d * .05); g.closePath();
  g.fillStyle = fall(g, x, ridge, x, low + d * .08, '#e8eeff', '#a9b8ea'); g.fill();
  g.fillStyle = 'rgba(20,22,70,.2)'; g.fillRect(x + w * .5, ridge - 2, w, d); g.restore();
  g.strokeStyle = '#f3f6ff'; g.lineWidth = Math.max(1.4, d * .035); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - over * .8, eaves + d * .03); g.lineTo(x + w + over * .8, eaves + d * .03); g.stroke();
  // chimney
  const cx = x + w * (.24 + rnd() * .46), cw = w * .1, ct = ridge - d * .09; g.fillStyle = '#5a3b48'; g.fillRect(cx, ct, cw, d * .2); g.fillStyle = '#3e2838'; g.fillRect(cx + cw * .6, ct, cw * .4, d * .2); g.fillStyle = '#f2f5ff'; g.beginPath(); g.ellipse(cx + cw / 2, ct, cw * .72, d * .026, 0, 0, TAU); g.fill();
  // windows and door
  const slots = w > d * .75 ? 4 : 3, ww = w / slots * .44, wh = fh * .5, dk = red ? 1 : rnd() * slots | 0;
  for (let i = 0; i < slots; i++) {
    const sx = x + w * (i + .5) / slots - ww / 2;
    if (i === dk) { const dh = fh * .66; g.fillStyle = red ? '#e0322b' : ['#6e2430', '#1f5a58', '#735018'][rnd() * 3 | 0]; g.beginPath(); g.moveTo(sx, y + d); g.lineTo(sx, y + d - dh + ww / 2); g.arc(sx + ww / 2, y + d - dh + ww / 2, ww / 2, Math.PI, 0); g.lineTo(sx + ww, y + d); g.fill(); g.strokeStyle = '#d9c7a4'; g.lineWidth = Math.max(.8, ww * .1); g.stroke(); g.fillStyle = '#ffd77e'; g.beginPath(); g.arc(sx + ww * .78, y + d - dh * .4, Math.max(.8, ww * .08), 0, TAU); g.fill(); if (red) { g.strokeStyle = '#2f7d4c'; g.lineWidth = ww * .17; g.beginPath(); g.arc(sx + ww / 2, y + d - dh * .66, ww * .24, 0, TAU); g.stroke(); } }
    else windowAt(g, l, sx, eaves + fh * .22, ww, wh, rnd, rnd() < .5);
  }
  if (w > d * .55) windowAt(g, l, x + w * .5 - ww * .4, ridge + (eaves - ridge) * .62, ww * .8, wh * .62, rnd, true);
  l.save(); l.globalCompositeOperation = 'lighter'; const q = l.createLinearGradient(0, y + d, 0, y + d * 1.3); q.addColorStop(0, 'rgba(255,180,90,.42)'); q.addColorStop(1, 'rgba(255,180,90,0)'); l.fillStyle = q; shape(l, [[x + w * .08, y + d], [x + w * .92, y + d], [x + w * 1.05, y + d * 1.3], [x - w * .05, y + d * 1.3]]); l.fill(); l.restore();
}
function pine(g, l, x, y, s, rnd) {
  g.fillStyle = 'rgba(8,10,40,.4)'; g.beginPath(); g.ellipse(x + s * .12, y, s * .4, s * .1, 0, 0, TAU); g.fill();
  for (let i = 0; i < 4; i++) { const yy = y - s * (.08 + i * .26), r = s * (.42 - i * .085); shape(g, [[x - r, yy], [x, yy - s * .44], [x + r, yy]]); g.fillStyle = fall(g, x - r, 0, x + r, 0, '#2d6a68', '#163b4b'); g.fill(); shape(g, [[x - r * .62, yy - s * .15], [x, yy - s * .44], [x + r * .5, yy - s * .19], [x + r * .1, yy - s * .13], [x - r * .2, yy - s * .19]]); g.fillStyle = '#dbe5ff'; g.fill(); }
  const hues = ['255,120,90', '255,215,110', '120,230,190', '150,170,255']; for (let i = 0; i < 11; i++) { const k = i / 11, a = i * 2.2, r = s * (.36 * (1 - k)); const px = x + Math.sin(a) * r, py = y - s * (.12 + k * .95), h = hues[i % 4]; l.fillStyle = `rgb(${h})`; l.beginPath(); l.arc(px, py, Math.max(1.1, s * .027), 0, TAU); l.fill(); l.save(); l.globalCompositeOperation = 'lighter'; pool(l, px, py, s * .15, h, .5); l.restore(); }
}
function medal(g, x, y, r, enamel, draw) { // fired enamel set in gold
  g.fillStyle = 'rgba(6,8,34,.5)'; g.beginPath(); g.ellipse(x + r * .1, y + r * .16, r * 1.08, r * 1.04, 0, 0, TAU); g.fill();
  g.fillStyle = fall(g, x - r, y - r, x + r, y + r, '#fff0bd', '#c98f35', '#ffe2a0', '#8c5a1b'); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  const q = g.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r * .9); q.addColorStop(0, enamel[0]); q.addColorStop(1, enamel[1]); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * .83, 0, TAU); g.fill();
  g.strokeStyle = '#fdf3dc'; g.lineWidth = r * .055; g.beginPath(); g.arc(x, y, r * .7, 0, TAU); g.stroke(); draw();
  g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(x - r * .16, y - r * .46, r * .46, r * .2, -.25, 0, TAU); g.fill();
}
function medals(g) {
  const p = pack[index];
  p.stops.forEach((v, i) => { const [x, y] = spot(v); medal(g, x, y, P * .2, ['#4d86f0', '#143a92'], () => { g.fillStyle = '#fff8e4'; g.font = `700 ${P * .25}px "Palatino Linotype",Palatino,Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(i + 1); g.fillText(i + 1, x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); }); });
  { const [x, y] = spot(p.start); medal(g, x, y, P * .17, ['#3aa58c', '#0f5148'], () => { g.fillStyle = '#fff0c4'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * TAU / 16, r = P * (i % 4 === 0 ? .108 : i % 2 ? .03 : .06); g[i ? 'lineTo' : 'moveTo'](x + Math.sin(a) * r, y - Math.cos(a) * r); } g.fill(); }); }
}
function paintTown() {
  const p = pack[index], n = p.size, side = n * P; let g, l; [dark, g] = sheet(); [bright, l] = sheet(); blocks = [];
  g.fillStyle = fall(g, 0, 0, W * .3, H, '#3a4784', '#2d376f', '#273062'); g.fillRect(0, 0, W, H);
  const grain = dice(5); for (let i = 0; i < W * H / 420; i++) { g.fillStyle = grain() < .5 ? 'rgba(205,218,255,.10)' : 'rgba(10,14,50,.13)'; const s = 1 + grain() * 2.6; g.beginPath(); g.ellipse(grain() * W, grain() * H, s * 1.5, s * .7, 0, 0, TAU); g.fill(); }
  // swept streets between crossings
  const edges = []; for (let v = 0; v < n * n; v++) { if (v % n < n - 1) edges.push([v, v + 1]); if (v < n * (n - 1)) edges.push([v, v + n]); }
  g.lineCap = 'round'; for (const [w, c] of [[.4, 'rgba(12,16,58,.30)'], [.34, '#7484c4'], [.27, '#8b9bd6']]) { g.strokeStyle = c; g.lineWidth = P * w; g.beginPath(); for (const [a, b] of edges) { const [x, y] = spot(a), [u, v] = spot(b); g.moveTo(x, y); g.lineTo(u, v); } g.stroke(); }
  const stones = dice(11); g.lineWidth = Math.max(.7, P * .006); for (const [a, b] of edges) { const [x, y] = spot(a), [u, v] = spot(b); for (let i = 0; i < 26; i++) { const k = stones(), o = (stones() - .5) * P * .24, px = x + (u - x) * k + (v - y ? o : 0), py = y + (v - y) * k + (u - x ? o : 0); g.strokeStyle = stones() < .5 ? 'rgba(48,58,122,.38)' : 'rgba(232,239,255,.34)'; g.beginPath(); g.arc(px, py, P * .021, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }
  for (let v = 0; v < n * n; v++) { const [x, y] = spot(v); g.fillStyle = '#9dacdf'; g.beginPath(); g.arc(x, y, P * .19, 0, TAU); g.fill(); g.strokeStyle = 'rgba(52,62,128,.36)'; g.lineWidth = P * .009; for (const r of [.075, .13, .18]) { g.beginPath(); g.arc(x, y, P * r, 0, TAU); g.stroke(); } }
  for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) { g.fillStyle = '#5a69ad'; g.beginPath(); g.roundRect(bx + (c - .345) * P + P * .0, by + (r - .345) * P, P * .69, P * .69, P * .07); g.fill(); }
  // houses: rows run past the board to the edge of the page
  const homeBlock = (() => { const c = p.end % n, r = Math.floor(p.end / n); return `${c === n - 1 ? c : c + 1},${r}`; })();
  for (let r = Math.floor(-by / P) - 1; by + r * P < H + P; r++) for (let c = Math.floor(-bx / P) - 1; bx + c * P < W + P; c++) {
    const rnd = dice(index * 7919 + (r + 40) * 131 + (c + 40) * 17), s = P * .63, x = bx + c * P - s / 2, y = by + r * P - s / 2; // blocks sit on the corners between four crossings
    if (rnd() < .15) { const k = 2 + (rnd() * 2 | 0); for (let i = 0; i < k; i++) pine(g, l, x + s * (i + .5) / k, y + s * (.72 + rnd() * .25), s * (.5 + rnd() * .18), rnd); }
    else if (rnd() < .55) { house(g, l, x, y, s * .47, s, rnd); house(g, l, x + s * .53, y + s * .04, s * .47, s * .96, rnd); }
    else house(g, l, x, y, s, s, rnd);
    blocks.push({ c, r, x: x - s * .16, y: y - s * .16, w: s * 1.32, h: s * 1.42, lit: 0, edge: (c < 0 || r < 0 || c > n || r > n) ? .3 : 1, first: c >= 0 && r >= 0 && c <= n && r <= n && rnd() < .1 ? .8 : 0 });
  }
  // snowed-in crossings: a drift, a trestle and a red lamp
  for (const v of p.blocked) { const [x, y] = spot(v), q = P; g.fillStyle = 'rgba(10,14,55,.35)'; g.beginPath(); g.ellipse(x + q * .02, y + q * .13, q * .29, q * .12, 0, 0, TAU); g.fill(); g.fillStyle = fall(g, x, y - q * .16, x, y + q * .18, '#f4f7ff', '#a3b2e6'); g.beginPath(); g.moveTo(x - q * .28, y + q * .14); g.bezierCurveTo(x - q * .26, y - q * .1, x - q * .12, y - q * .08, x - q * .06, y - q * .13); g.bezierCurveTo(x + q * .05, y - q * .22, x + q * .13, y - q * .04, x + q * .2, y - q * .03); g.bezierCurveTo(x + q * .3, y, x + q * .28, y + q * .1, x + q * .28, y + q * .14); g.closePath(); g.fill();
    g.strokeStyle = '#4a3040'; g.lineWidth = q * .025; g.beginPath(); for (const k of [-1, 1]) { g.moveTo(x + k * q * .14, y - q * .04); g.lineTo(x + k * q * .19, y + q * .17); g.moveTo(x + k * q * .14, y - q * .04); g.lineTo(x + k * q * .09, y + q * .17); } g.stroke();
    g.save(); g.beginPath(); g.rect(x - q * .22, y - q * .035, q * .44, q * .085); g.fillStyle = '#fbf3e3'; g.fill(); g.clip(); g.fillStyle = '#c9332c'; for (let i = -4; i < 6; i++) { shape(g, [[x + i * q * .088, y - q * .04], [x + i * q * .088 + q * .044, y - q * .04], [x + i * q * .088, y + q * .055], [x + i * q * .088 - q * .044, y + q * .055]]); g.fill(); } g.restore();
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y - q * .038, q * .22, q * .018, 0, 0, TAU); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; pool(g, x, y - q * .085, q * .17, '255,60,40', .75); g.restore(); g.fillStyle = '#ff7a5a'; g.beginPath(); g.arc(x, y - q * .085, q * .026, 0, TAU); g.fill(); }
  medals(g);
  { const [x, y] = spot(p.end), s = P * .42; g.save(); g.globalCompositeOperation = 'lighter'; pool(g, x, y, P * .52, '255,120,70', .5); g.restore(); house(g, g, x - s / 2, y - s * .62, s, s, dice(3), true); }
  // night closes in away from the walk
  { const veil = (x0, x1) => { g.fillStyle = fall(g, x0, 0, x1, 0, 'rgba(8,11,38,.8)', 'rgba(8,11,38,.72)', 'rgba(8,11,38,0)'); g.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), H); }; if (bx > 200) { veil(0, bx - P * .25); veil(W, bx + side + P * .25); } else { g.fillStyle = fall(g, 0, 0, 0, by, 'rgba(8,11,38,.8)', 'rgba(8,11,38,.7)', 'rgba(8,11,38,0)'); g.fillRect(0, 0, W, by); const y = by + side; g.fillStyle = fall(g, 0, y, 0, y + P * 1.2, 'rgba(8,11,38,0)', 'rgba(8,11,38,.8)'); g.fillRect(0, y, W, H); } }
  const steps = 16; for (let i = 0; i < steps; i++) { const o = P * (.02 + i * .075); g.fillStyle = 'rgba(7,9,32,.076)'; g.beginPath(); g.rect(0, 0, W, H); g.roundRect(bx - o, by - o, side + o * 2, side + o * 2, P * .3 + o); g.fill('evenodd'); }
  // lamp posts, unlit; anodized titanium stems
  for (let v = 0; v < n * n; v++) if (!p.blocked.includes(v)) post(g, v, 0);
  lampGlow = document.createElement('canvas'); lampGlow.width = lampGlow.height = 256; const q = lampGlow.getContext('2d'); pool(q, 128, 128, 128, '255,190,96', 1);
  const f = dice(23); flakes = Array.from({ length: Math.min(230, W * H / 7500 | 0) }, () => ({ x: f(), y: f(), z: .35 + f() * .65, s: f() * TAU }));
}
const lamp = v => { const [x, y] = spot(v); return [x + P * .235, y - P * .2]; };
function post(g, v, on) {
  const [x, y] = lamp(v), s = P; g.save(); g.lineCap = 'round';
  g.strokeStyle = 'rgba(8,10,45,.45)'; g.lineWidth = s * .02; g.beginPath(); g.moveTo(x, y + s * .12); g.lineTo(x + s * .1, y + s * .15); g.stroke();
  g.strokeStyle = fall(g, x, y - s * .12, x, y + s * .12, '#6fd8d0', '#5b7be8', '#b06be0', '#f08a7a', '#f1c65c'); g.lineWidth = s * .021; g.beginPath(); g.moveTo(x, y + s * .12); g.lineTo(x, y - s * .1); g.stroke();
  const top = y - s * .2; shape(g, [[x - s * .032, y - s * .1], [x + s * .032, y - s * .1], [x + s * .05, top], [x - s * .05, top]]); g.fillStyle = on ? `rgba(255,${200 + 40 * on | 0},${110 + 60 * on | 0},${on})` : '#26305f'; g.fill(); g.strokeStyle = '#d8b26a'; g.lineWidth = s * .01; g.stroke();
  shape(g, [[x - s * .06, top], [x, top - s * .05], [x + s * .06, top]]); g.fillStyle = '#eef3ff'; g.fill(); g.restore();
}
function walker(g, x, y, phase, dir, moving) {
  const s = P * .42, bob = moving ? Math.abs(Math.sin(phase)) * s * .06 : 0, k = moving ? Math.sin(phase) : 0, f = dir < 0 ? -1 : 1; g.save(); g.translate(x, y + s * .3); g.fillStyle = 'rgba(8,10,45,.45)'; g.beginPath(); g.ellipse(s * .05, 0, s * .25, s * .08, 0, 0, TAU); g.fill(); g.scale(f, 1); g.translate(0, -bob);
  g.lineCap = 'round'; g.strokeStyle = '#1b1430'; g.lineWidth = s * .1; g.beginPath(); g.moveTo(-s * .06, -s * .26); g.lineTo(-s * .07 + k * s * .11, -s * .02); g.moveTo(s * .06, -s * .26); g.lineTo(s * .07 - k * s * .11, -s * .02); g.stroke();
  g.fillStyle = fall(g, -s * .2, 0, s * .22, 0, '#e85d3c', '#a02238'); g.beginPath(); g.moveTo(-s * .1, -s * .66); g.quadraticCurveTo(-s * .26, -s * .3, -s * .23, -s * .18); g.lineTo(s * .22, -s * .18); g.quadraticCurveTo(s * .24, -s * .34, s * .1, -s * .66); g.closePath(); g.fill();
  g.strokeStyle = '#7e1a30'; g.lineWidth = s * .09; g.beginPath(); g.moveTo(s * .07, -s * .54); g.lineTo(s * .27, -s * .42); g.stroke();
  g.fillStyle = '#f2c7a0'; g.beginPath(); g.arc(s * .015, -s * .77, s * .125, 0, TAU); g.fill();
  g.fillStyle = '#ffd76f'; g.beginPath(); g.ellipse(0, -s * .64, s * .15, s * .06, 0, 0, TAU); g.fill(); g.strokeStyle = '#ffd76f'; g.lineWidth = s * .075; g.beginPath(); g.moveTo(-s * .1, -s * .63); g.quadraticCurveTo(-s * .26, -s * (.62 + k * .03), -s * .36, -s * (.52 - k * .07)); g.stroke();
  g.fillStyle = '#28427e'; g.beginPath(); g.arc(s * .005, -s * .82, s * .14, Math.PI * 1.02, -.02); g.fill(); g.fillStyle = '#e9efff'; g.beginPath(); g.ellipse(0, -s * .815, s * .155, s * .035, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(-s * .01, -s * .98, s * .05, 0, TAU); g.fill();
  g.strokeStyle = '#8b6430'; g.lineWidth = s * .035; g.beginPath(); g.moveTo(s * .27, -s * .42); g.lineTo(s * .33, -s * .5); g.stroke(); g.fillStyle = '#ffe9a6'; g.beginPath(); g.arc(s * .33, -s * .38, s * .07, 0, TAU); g.fill(); g.strokeStyle = '#8b6430'; g.lineWidth = s * .02; g.stroke(); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; const r = P * .15; g.globalAlpha = .8; g.drawImage(lampGlow, x + f * s * .33 - r, y - s * .08 - r, r * 2, r * 2); g.restore();
}
let last = 0, clock = 0, facing = 1, sleeping = false;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; clock += dt; if (!sleeping) requestAnimationFrame(frame); if (!dark) return;
  const n = pack[index].size, goal = state().path.length - 1; let moving = false;
  if (Math.abs(goal - shown.at) > .001) { moving = true; const v = dt / (Math.abs(goal - shown.at) > 1.5 ? .17 : .42); shown.at = still ? goal : goal > shown.at ? Math.min(goal, shown.at + v) : Math.max(goal, shown.at - v); }
  if (!moving && shown.path.length !== goal + 1) shown.path = [...state().path];
  const lit = new Map(), full = shown.path; for (let i = 0; i <= full.length - 1; i++) lit.set(full[i], clamp((shown.at - i + .28) / .28));
  const won = C.inspect(pack[index], state().path).won && !moving; if (won && wonAt < 0) wonAt = clock; if (!won) wonAt = -1;
  pen.setTransform(1, 0, 0, 1, 0, 0); pen.drawImage(dark, 0, 0); pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  // windows wake up around every lamp you light; at home the whole town does
  const [ex, ey] = spot(pack[index].end); for (const b of blocks) {
    let want = b.first; for (const [dc, dr] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) { const c = b.c + dc, r = b.r + dr; if (c >= 0 && r >= 0 && c < n && r < n) want = Math.max(want, lit.get(r * n + c) || 0); }
    if (won) want = Math.max(want, clamp((clock - wonAt) * 2.1 - Math.hypot(b.x + b.w / 2 - ex, b.y + b.h / 2 - ey) / P * .42) * b.edge);
    b.lit += (want - b.lit) * (still ? 1 : Math.min(1, dt * 5)); if (b.lit < .01) continue;
    const x = Math.max(0, b.x), y = Math.max(0, b.y), w = Math.min(W, b.x + b.w) - x, h = Math.min(H, b.y + b.h) - y; if (w <= 1 || h <= 1) continue; pen.globalAlpha = b.lit; pen.drawImage(bright, x * ratio, y * ratio, w * ratio, h * ratio, x, y, w, h);
  }
  pen.globalAlpha = 1;
  const whole = Math.floor(shown.at), part = shown.at - whole, A = spot(full[Math.min(whole, full.length - 1)]), B = spot(full[Math.min(whole + 1, full.length - 1)]), wx = A[0] + (B[0] - A[0]) * part, wy = A[1] + (B[1] - A[1]) * part;
  // warm ground, trail and footprints
  pen.save(); pen.globalCompositeOperation = 'lighter'; for (const [v, a] of lit) { if (!a) continue; const [x, y] = spot(v), r = P * .62; pen.globalAlpha = a * .26; pen.drawImage(lampGlow, x - r, y - r, r * 2, r * 2); } pen.restore();
  pen.lineCap = pen.lineJoin = 'round'; if (shown.at > 0) { pen.beginPath(); full.forEach((v, i) => { if (i > whole) return; const [x, y] = spot(v); i ? pen.lineTo(x, y) : pen.moveTo(x, y); }); pen.lineTo(wx, wy); pen.strokeStyle = 'rgba(255,205,120,.42)'; pen.lineWidth = P * .13; pen.stroke(); }
  pen.fillStyle = 'rgba(82,52,84,.62)'; for (let i = 0; i < full.length - 1; i++) { const [x, y] = spot(full[i]), [u, v] = spot(full[i + 1]), dx = (u - x) / P, dy = (v - y) / P; for (let k = 0; k < 7; k++) { const at = (k + .5) / 7; if (i + at > shown.at) break; if (at < .22 || at > .8) continue; const o = (k % 2 ? 1 : -1) * P * .033; pen.beginPath(); pen.ellipse(x + (u - x) * at - dy * o, y + (v - y) * at + dx * o, P * .024, P * .013, Math.atan2(dy, dx), 0, TAU); pen.fill(); } }
  for (const [v, a] of lit) if (a) { post(pen, v, a); const [x, y] = lamp(v), r = P * (.23 + .01 * Math.sin(clock * 5 + v)); pen.save(); pen.globalCompositeOperation = 'lighter'; pen.globalAlpha = a * .75; pen.drawImage(lampGlow, x - r, y - P * .15 - r, r * 2, r * 2); pen.restore(); }
  medals(pen);
  if (hintCell !== null) { const [x, y] = spot(hintCell); pen.strokeStyle = `rgba(255,236,170,${.65 + .3 * Math.sin(clock * 5)})`; pen.lineWidth = P * .035; pen.beginPath(); pen.arc(x, y, P * (.25 + .015 * Math.sin(clock * 5)), 0, TAU); pen.stroke(); }
  if (moving && B[0] !== A[0]) facing = Math.sign(B[0] - A[0]) * (goal < shown.at ? -1 : 1);
  if (!won || clock - wonAt < .15) walker(pen, wx, wy, shown.at * Math.PI * 3, facing, moving); else { const r = P * .7; pen.save(); pen.globalCompositeOperation = 'lighter'; pen.globalAlpha = .4; pen.drawImage(lampGlow, ex - r, ey - r, r * 2, r * 2); pen.restore(); for (let i = 0; i < 5; i++) { const k = (clock * .22 + i / 5) % 1; pen.fillStyle = `rgba(225,230,255,${.26 * (1 - k)})`; pen.beginPath(); pen.arc(ex + P * (.05 + k * .12 + Math.sin(k * 5 + i) * .03), ey - P * (.28 + k * .5), P * (.03 + k * .075), 0, TAU); pen.fill(); } }
  pen.fillStyle = '#f5f8ff'; for (const f of flakes) { if (!still) { f.y += dt * .055 * f.z; f.x += Math.sin(clock * .6 + f.s) * dt * .006; if (f.y > 1.02) f.y = -.02; } pen.globalAlpha = .28 + f.z * .5; pen.beginPath(); pen.arc((f.x + 1) % 1 * W, f.y * H, .8 + f.z * 1.9, 0, TAU); pen.fill(); } pen.globalAlpha = 1;
}
let sized = '';
function measure() {
  const s = $('stage').getBoundingClientRect(), b = $('board').getBoundingClientRect(); if (!s.width || !b.width) return;
  const key = [s.width, s.height, b.left - s.left, b.top - s.top, b.width, index, devicePixelRatio].map(v => Math.round(v * 10)).join(); if (key === sized) return; sized = key;
  W = s.width; H = s.height; ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(9e6 / (W * H))); canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio); P = b.width / pack[index].size; bx = b.left - s.left; by = b.top - s.top; paintTown();
}

/* ----------------------------------------------------------------- play */
let saved, storageOK = true; try { saved = C.restore(localStorage.getItem(KEY), pack); } catch (_) { saved = C.blank(); storageOK = false; }
let index = 0, mode = 'practice', hintCell = null, focusCell = null;
const today = () => new Date().toISOString().slice(0, 10), puzzle = () => pack[index];
const state = () => saved.boards[puzzle().id] || (saved.boards[puzzle().id] = { revision: puzzle().revision, path: [puzzle().start], hints: 0, revealed: false, completed: false });
const coordinate = cell => `row ${Math.floor(cell / puzzle().size) + 1}, column ${cell % puzzle().size + 1}`, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const nameOf = v => { const p = puzzle(), s = p.stops.indexOf(v); return v === p.start ? 'the gate' : v === p.end ? 'the red door' : s >= 0 ? `stop ${s + 1}` : `the lamp in ${coordinate(v)}`; };
function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); storageOK = true; } catch (_) { storageOK = false; } $('storage').textContent = storageOK ? '' : 'This browser cannot save progress. You can still play this session.'; }
function say(message, error = false) { $('status').textContent = message; $('status').classList.toggle('error', error); }
function focus(v) { const b = $('board').querySelector(`[data-cell="${v}"]`); if (!b) return; for (const c of $('board').children) c.tabIndex = -1; b.tabIndex = 0; focusCell = v; b.focus({ preventScroll: true }); }
function render() {
  const p = puzzle(), s = state(), r = C.inspect(p, s.path), board = $('board');
  $('walk-title').textContent = p.title; $('walk-number').textContent = mode === 'daily' ? `Today’s shared walk, ${today()}` : `Walk ${index + 1} of ${pack.length}`; $('target').textContent = p.turns === 1 ? 'once' : p.turns === 2 ? 'twice' : `${p.turns} times`;
  $('turns').textContent = `${r.used} of ${p.turns}`; $('assisted').textContent = s.revealed ? 'Solution viewed.' : s.hints ? `${plural(s.hints, 'hint')} asked for.` : '';
  board.style.setProperty('--size', p.size); board.setAttribute('aria-label', `${p.size} by ${p.size} streets. ${plural(p.turns, 'turn')} required. Visit stop 1, then stop 2, then home.`);
  if (board.children.length !== p.size * p.size || board.dataset.walk !== p.id) { board.dataset.walk = p.id; board.replaceChildren(); for (let v = 0; v < p.size * p.size; v++) { const b = document.createElement('button'), m = document.createElement('span'); b.type = 'button'; b.className = 'cell'; b.dataset.cell = v; m.className = 'mark'; b.append(m); b.addEventListener('click', () => choose(v)); b.addEventListener('focus', () => { focusCell = v; }); board.append(b); } }
  for (let v = 0; v < p.size * p.size; v++) {
    const b = board.children[v], stop = p.stops.indexOf(v), walked = s.path.indexOf(v), blocked = p.blocked.includes(v); b.tabIndex = v === (focusCell ?? s.path.at(-1)) ? 0 : -1; b.classList.toggle('block', blocked); b.classList.toggle('here', v === s.path.at(-1)); b.classList.toggle('hinted', v === hintCell);
    b.firstChild.textContent = v === p.start ? 'S' : v === p.end ? 'H' : stop >= 0 ? stop + 1 : blocked ? '×' : '•'; b.setAttribute('aria-pressed', String(walked >= 0));
    b.setAttribute('aria-label', `${coordinate(v)}. ${v === p.start ? 'Start' : v === p.end ? 'Home' : stop >= 0 ? `Stop ${stop + 1}` : blocked ? 'Snowed in' : 'Crossing'}${walked >= 0 ? `. On route, step ${walked}` : ''}${v === s.path.at(-1) ? '. You are here' : ''}${v === hintCell ? '. Hint points here' : ''}`);
  }
  $('undo').disabled = $('reset').disabled = s.path.length <= 1; $('hint').disabled = $('reveal').disabled = r.won; $('finish').hidden = !r.won; $('walk-actions').hidden = r.won; $('status').hidden = r.won;
  if (r.won) $('finish-note').textContent = `${p.lesson} ${s.revealed ? 'The way was shown.' : s.hints ? 'A neighbour helped.' : 'You found it on your own.'}`;
  [...$('walks').children].forEach((b, i) => { const done = !!saved.boards[pack[i].id]?.completed; b.className = done ? 'done' : ''; b.setAttribute('aria-current', String(i === index)); b.setAttribute('aria-label', `Walk ${i + 1}: ${pack[i].title}${done ? ', finished' : ''}`); b.title = pack[i].title; });
  $('daily-note').textContent = `Today everyone gets walk ${C.dailyIndex(today(), pack.length) + 1}.`; persist(); measure();
}
function move(path) { const a = shown.path, b = path; shown.path = a.length >= b.length && b.every((v, i) => a[i] === v) ? a : [...b]; shown.at = Math.min(shown.at, shown.path.length - 1); }
function choose(v) {
  const s = state(), p = puzzle(); if (C.inspect(p, s.path).won) { say('You are home. Pick the same window to walk it again.'); return; }
  const prior = s.path.indexOf(v); if (prior >= 0) { if (prior === s.path.length - 1) return; s.path = s.path.slice(0, prior + 1); hintCell = null; move(s.path); render(); focus(v); sound('back'); say('Back this far. Try a different corner.'); return; }
  const next = [...s.path, v], r = C.inspect(p, next); if (!r.valid) { say(r.reason, true); sound('no'); return; }
  if (r.home && !r.won) { say(r.reason, true); sound('no'); return; }
  s.path = next; s.completed = s.completed || r.won; hintCell = null; move(next); render(); focus(v); sound(r.won ? 'win' : p.stops.includes(v) ? 'stop' : 'step', next.length - 2);
  if (!r.won) say(r.reason || (p.stops.includes(v) ? (r.stops === 1 ? 'That is the first call. On to 2.' : 'Both calls made. Home now.') : r.used === p.turns ? 'That was your last turn. Straight on from here.' : ''), !!r.reason);
}
function undo() { const s = state(); if (s.path.length < 2) return; s.path = s.path.slice(0, -1); hintCell = null; move(s.path); render(); focus(s.path.at(-1)); sound('back'); say('One step back.'); }
function reset() { const s = state(); s.path = [puzzle().start]; hintCell = null; move(s.path); render(); focus(puzzle().start); sound('back'); say('Back at the gate.'); }
function load(i, how = 'practice') { index = i; mode = how; saved.settings.lastBoard = puzzle().id; hintCell = focusCell = null; const s = state(); if (C.inspect(puzzle(), s.path).won) s.path = [puzzle().start]; shown = { path: [...s.path], at: s.path.length - 1 }; wonAt = -1; render(); say(s.path.length > 1 ? 'Right where you left off.' : puzzle().lesson); }
function hint() {
  const p = puzzle(), s = state(); s.hints++; const prefix = [...s.path]; let way = C.solve(p, 1, prefix)[0]; sound('ask');
  if (way) { hintCell = way[prefix.length]; render(); say(`“I would head for ${nameOf(hintCell)}.”`); } else { while (prefix.length > 1 && !way) { prefix.pop(); way = C.solve(p, 1, prefix)[0]; } hintCell = prefix.at(-1); render(); say(`“You will not make it from there. Go back to ${nameOf(hintCell)}.”`, true); }
}
pack.forEach((p, i) => { const b = document.createElement('button'), t = document.createElement('b'); b.type = 'button'; t.textContent = i + 1; b.append(t); b.dataset.walk = i; b.addEventListener('click', () => { load(i); if (innerWidth < 1181) scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); }); $('walks').append(b); });
$('daily').onclick = () => load(C.dailyIndex(today(), pack.length), 'daily'); $('next').onclick = () => { load((index + 1) % pack.length); focus(puzzle().start); }; $('undo').onclick = undo; $('reset').onclick = reset; $('hint').onclick = hint;
const soundLabel = () => { $('sound').textContent = saved.settings.sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', String(saved.settings.sound)); }; soundLabel();
$('sound').onclick = () => { saved.settings.sound = !saved.settings.sound; soundLabel(); persist(); if (saved.settings.sound) sound('ask'); else player?.pause(); };
$('help').onclick = () => $('help-dialog').showModal(); $('close-help').onclick = () => $('help-dialog').close(); $('reveal').onclick = () => $('reveal-dialog').showModal(); $('cancel-reveal').onclick = () => $('reveal-dialog').close();
$('confirm-reveal').onclick = () => { const s = state(); s.revealed = s.completed = true; s.path = [...puzzle().solution]; hintCell = null; shown = { path: [...s.path], at: 0 }; $('reveal-dialog').close(); render(); sound('win'); };
$('share').onclick = () => { $('share-text').value = C.share(puzzle(), state(), mode === 'daily' ? today() + ' UTC' : 'practice'); $('copy-status').textContent = ''; $('share-dialog').showModal(); }; $('close-share').onclick = () => $('share-dialog').close();
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('share-text').value); $('copy-status').textContent = 'Copied.'; } catch (_) { $('share-text').focus(); $('share-text').select(); $('copy-status').textContent = 'The text is selected; use your device’s Copy command.'; } };
$('board').addEventListener('keydown', e => { if (e.key === 'Backspace') { e.preventDefault(); undo(); return; } const d = { ArrowUp: -puzzle().size, ArrowDown: puzzle().size, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d === undefined) return; e.preventDefault(); const to = (focusCell ?? state().path.at(-1)) + d; if (C.adjacent(to - d, to, puzzle().size)) focus(to); });
new ResizeObserver(measure).observe($('stage')); addEventListener('resize', measure);
document.addEventListener('visibilitychange', () => { if (document.hidden) { sleeping = true; } else if (sleeping) { sleeping = false; requestAnimationFrame(t => { last = t; frame(t); }); } });
// Standard gamepad, active while the street has focus.
let pad = null, held = []; function poll() { const g = [...navigator.getGamepads()].find(Boolean); if (!g) { pad = null; held = []; return; } if ($('board').contains(document.activeElement)) g.buttons.forEach((b, i) => { if (b.pressed && !held[i]) { if (i === 0) choose(focusCell ?? state().path.at(-1)); if (i === 1) undo(); const key = { 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' }[i]; if (key) $('board').dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); } }); held = g.buttons.map(b => b.pressed); pad = requestAnimationFrame(poll); }
addEventListener('gamepadconnected', () => { if (!pad) pad = requestAnimationFrame(poll); }); addEventListener('pagehide', () => { if (pad) cancelAnimationFrame(pad); });
load(Math.max(0, pack.findIndex(p => p.id === saved.settings.lastBoard))); requestAnimationFrame(frame);
if (saved.settings.sound) ready(); // fetches the files; nothing sounds until the first step
})();
