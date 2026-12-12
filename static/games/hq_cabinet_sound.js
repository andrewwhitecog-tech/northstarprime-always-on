/* Recorded sound for small cabinets that had only code-made beeps (Claude, 2026-12-12).
   HQCabinetSound(audio, { press: 'press', on: { '#scan': 'scan' }, synth: {...}, button: true })
   - audio: an HQAudio player (hq_audio.js). Music starts with the first real gesture (hq_audio_bind.js).
   - press: the effect for any button. on: a selector's own effect instead; '*' is a press anywhere else (a canvas).
   - Puts one Sound on/off switch on the page; the choice is remembered per game. M does the same, unless typing.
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
  function mount() { if (document.body && !btn.isConnected) { label(); document.body.appendChild(btn); } }
  mount(); addEventListener('DOMContentLoaded', mount);

  addEventListener('click', e => {
    const t = e.target && e.target.closest ? e.target : null;
    if (!t || t === btn) return;
    for (const k of keys) if (t.closest(k)) return cue(on[k]);
    cue(t.closest('button,[role=button],a,summary') ? opts.press : on['*']);
  }, true);
  addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.key !== 'm' && e.key !== 'M')) return;
    if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    toggle();
  });

  const none = () => {};
  const SFX = new Proxy({}, { get: (_, name) => () => cue((opts.synth || {})[name]), has: () => true });
  window.Chiptune = { AC: none, resume: none, tone: none, noise: none, SFX, Music: () => ({ stop() { audio.music(false); } }) };
  return { cue, toggle, sync: bind.sync };
}
