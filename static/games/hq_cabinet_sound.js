/* Recorded sound for small cabinets that had only code-made beeps (Claude, 2026-12-12).
   HQCabinetSound(audio, { press: 'press', on: { '#scan': 'scan' }, synth: {...}, button: true })
   - audio: an HQAudio player (hq_audio.js). Music starts with the first real gesture (hq_audio_bind.js).
   - press: the effect for any button. on: a selector's own effect instead; '*' is a press anywhere else (a canvas).
   - Puts one Sound on/off switch on the page, never on top of a control; the choice is remembered per game. M does the same, unless typing.
   - key: false leaves M to a game that already uses it.
   - into: { row, before } seats the switch in the game's own button row instead of floating it.
   - Answers to the old chiptune.js names (Chiptune.SFX.coin(), Chiptune.Music()), so those games play recordings unchanged. */
function HQCabinetSound(audio, opts) {
  opts = opts || {};
  const on = opts.on || {}, keys = Object.keys(on).filter(k => k !== '*'), last = {};
  function cue(key, o) {
    const now = performance.now();
    if (!key || now - (last[key] || -1e9) < 60) return;
    last[key] = now;
    try { audio.play(key, o); } catch (e) {}
  }
  const bind = HQAudioBind(audio, { paused: opts.paused });
  if (opts.music !== false) audio.music(true);

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'hq-sound-switch';
  function label() {
    const off = audio.isMuted();
    btn.textContent = off ? 'Sound off' : 'Sound on';
    btn.setAttribute('aria-pressed', String(!off)); btn.setAttribute('aria-label', off ? 'Turn sound on' : 'Turn sound off');
  }
  function toggle() { audio.toggle(); label(); }
  btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  ['pointerdown', 'touchstart'].forEach(ev => btn.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  btn.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:99985;min-width:44px;min-height:44px;padding:0 14px;' +
    'font:600 14px/1 system-ui,sans-serif;color:#f4ead2;background:rgba(10,8,16,.86);border:1px solid rgba(244,234,210,.45);border-radius:8px;cursor:pointer;touch-action:manipulation';
  if (opts.place) for (const k in opts.place) btn.style[k] = opts.place[k];
  // A floating switch must never sit on something the player has to press. It tries its own spot first, then the other
  // corners and the side edges, and takes the first with no control (and, if it can, no words) under it. It moves only
  // when its present spot has come to cover a control. A switch placed in the page's own flow is left alone.
  const CONTROLS = 'button,a[href],input,select,textarea,summary,[role=button],[onclick]';
  const SPOTS = [null, { left: '10px', bottom: '10px' }, { right: '10px', bottom: '10px' }, { right: '10px', top: '10px' },
    { left: '10px', top: '10px' }, { left: '10px', top: 'calc(50% - 22px)' }, { right: '10px', top: 'calc(50% - 22px)' },
    { left: '10px', top: '25%' }, { right: '10px', top: '25%' }, { left: '10px', top: '70%' }, { right: '10px', top: '70%' }];
  const home = {}; ['left', 'right', 'top', 'bottom'].forEach(k => { home[k] = btn.style[k]; });
  function covers() {
    const r = btn.getBoundingClientRect(); let controls = 0, words = 0;
    for (const e of document.querySelectorAll(CONTROLS + ',h1,h2,h3,p,li,label,output,span')) {
      if (e === btn || btn.contains(e)) continue;
      const q = e.getBoundingClientRect(), l = Math.max(r.left, q.left) - 4, t = Math.max(r.top, q.top) - 4;
      const w = Math.min(r.right, q.right) + 4 - l, h = Math.min(r.bottom, q.bottom) + 4 - t;
      if (q.width < 2 || q.height < 2 || w <= 0 || h <= 0) continue;
      const s = getComputedStyle(e); if (s.visibility === 'hidden' || +s.opacity < 0.05) continue;
      if (e.matches(CONTROLS)) controls++; else if ((e.textContent || '').trim()) words++;
    }
    return controls * 100 + Math.min(words, 99);
  }
  function put(spot) { const s = spot || home; ['left', 'right', 'top', 'bottom'].forEach(k => { btn.style[k] = spot ? (s[k] || 'auto') : home[k]; }); }
  let spotNow = null, settled = false;
  function settle() {
    if (!btn.isConnected || getComputedStyle(btn).position !== 'fixed' || !btn.offsetWidth) return;
    const now = covers(); if (now < (settled ? 100 : 1)) { settled = true; return; }
    let best = spotNow, score = now;
    for (const s of SPOTS) { put(s); const c = covers(); if (c < score) { score = c; best = s; } if (!c) break; }
    put(best); spotNow = best; settled = true;
  }
  let timer = 0; const later = ms => { clearTimeout(timer); timer = setTimeout(settle, ms); };
  addEventListener('resize', () => { spotNow = null; put(null); settled = false; later(120); });
  addEventListener('scroll', () => later(220), { passive: true, capture: true });
  ['click', 'touchend', 'keyup'].forEach(ev => addEventListener(ev, () => later(350), { passive: true, capture: true }));

  // into: { row: '.game-footer', before: 'a' }: the switch joins the game's own button row and takes that row's look.
  function seat() {
    const row = opts.into && document.querySelector(opts.into.row);
    if (!row) { document.body.appendChild(btn); return; }
    btn.removeAttribute('style'); row.insertBefore(btn, (opts.into.before && row.querySelector(opts.into.before)) || null);
  }
  function mount() { if (document.body && !btn.isConnected) { label(); seat(); settle(); } }
  mount(); addEventListener('DOMContentLoaded', mount); addEventListener('load', () => { settled = false; later(60); });
  setTimeout(() => { settled = false; settle(); }, 900);

  addEventListener('click', e => {
    const t = e.target && e.target.closest ? e.target : null;
    if (!t || t === btn) return;
    for (const k of keys) if (t.closest(k)) return cue(on[k]);
    cue(t.closest('button,[role=button],a,summary') ? opts.press : on['*']);
  }, true);
  addEventListener('keydown', e => {
    if (opts.key === false || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.key !== 'm' && e.key !== 'M')) return;
    if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    toggle();
  });

  const none = () => {};
  const SFX = new Proxy({}, { get: (_, name) => () => cue((opts.synth || {})[name]), has: () => true });
  window.Chiptune = { AC: none, resume: none, tone: none, noise: none, SFX, Music: () => ({ stop() { audio.music(false); } }) };
  return { cue, toggle, sync: bind.sync };
}
