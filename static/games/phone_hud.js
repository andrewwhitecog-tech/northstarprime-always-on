/* Phone layout for the 3D games, whose desktop panels buried the game on a small screen (Claude, 2026-12-12).
   PhoneHud({ title, strip, pane, head, rows, hide })   every value is a selector in the game's own page
   - strip: the header's chips and buttons become one row that swipes sideways. The "3D Games Hub" link joins it, so the
     floating links no longer sit on the game's controls.
   - title: only the game's name stays, on one line.   pane + head: a side list folds to its heading; a tap opens it.
   - gather: { from, into }: buttons whose panel a phone hides join another row (and go back on a wide screen).
   - rows: more button rows that swipe.   hide: things a phone has no use for (keyboard help, credits).
   Works up to 620 px wide; wider screens are left exactly as they were. Key hints like "[SPACE]" leave the labels on phones. */
function PhoneHud(o) {
  const all = s => s ? [...document.querySelectorAll(s)] : [], mq = matchMedia('(max-width: 620px)');
  const css = document.createElement('style');
  css.textContent = `@media (max-width: 620px) {
    .ph-strip { display: flex !important; flex-wrap: nowrap !important; justify-content: flex-start !important; align-items: center !important; gap: 6px !important; overflow-x: auto !important; overflow-y: hidden; scrollbar-width: none; overscroll-behavior-x: contain; width: 100%; min-height: 0 !important; -webkit-mask-image: linear-gradient(90deg, #000 92%, transparent); mask-image: linear-gradient(90deg, #000 92%, transparent); padding-right: 24px !important; }
    .ph-strip::-webkit-scrollbar { display: none; }
    .ph-strip > * { flex: none !important; width: auto !important; margin-top: 0 !important; margin-bottom: 0 !important; }
    .ph-strip > .hq-sound-switch { order: -1; }
    .ph-strip button, .ph-strip a { min-height: 44px; white-space: nowrap; }
    .ph-title { display: block !important; min-height: 0 !important; }
    .ph-title h1 { margin: 0 !important; font-size: 14px !important; line-height: 1.3 !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ph-hide, .nsp-hub-return-bar { display: none !important; }
    .ph-pane:not(.ph-open) { max-height: 44px !important; min-height: 44px !important; height: 44px !important; overflow: hidden !important; }
    .ph-pane.ph-open { max-height: 46vh !important; overflow-y: auto !important; }
    .ph-head { cursor: pointer; min-height: 30px; align-items: center; }
    .ph-head::after { content: '\\25BE'; margin-left: 8px; }
    .ph-open .ph-head::after { content: '\\25B4'; }
  }`;
  document.head.appendChild(css);
  all(o.title).forEach(t => { t.classList.add('ph-title'); t.querySelectorAll('*').forEach(e => { if (!e.matches('h1') && !e.closest('h1') && !e.querySelector('h1') && !e.matches('button,a')) e.classList.add('ph-hide'); }); });
  all(o.strip).concat(all(o.rows)).forEach(r => r.classList.add('ph-strip'));
  all(o.hide).forEach(e => e.classList.add('ph-hide'));
  const pane = all(o.pane)[0], head = pane && pane.querySelector(o.head);
  if (head) {
    pane.classList.add('ph-pane'); head.classList.add('ph-head');
    const set = open => { pane.classList.toggle('ph-open', open); if (mq.matches) head.setAttribute('aria-expanded', String(open)); else head.removeAttribute('aria-expanded'); };
    head.addEventListener('click', () => { if (mq.matches) set(!pane.classList.contains('ph-open')); });
    head.addEventListener('keydown', e => { if (mq.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); head.click(); } });
  }
  const strip = all(o.strip)[0], hub = document.querySelector('.nsp-hub-return-bar .nsp-hub-return'), home = hub && hub.parentNode;
  const labels = new Map(), into = o.gather && document.querySelector(o.gather.into), moved = o.gather ? all(o.gather.from).map(e => ({ e, parent: e.parentNode, next: e.nextSibling })) : [];
  function fit() {
    if (hub && strip) { if (mq.matches) strip.appendChild(hub); else if (hub.parentNode !== home) home.insertBefore(hub, home.firstChild); }
    if (into) { if (mq.matches) moved.forEach(m => into.appendChild(m.e)); else [...moved].reverse().forEach(m => { if (m.e.parentNode !== m.parent) m.parent.insertBefore(m.e, m.next && m.next.parentNode === m.parent ? m.next : null); }); }
    if (head) { if (mq.matches) { head.tabIndex = 0; head.setAttribute('role', 'button'); } else { head.removeAttribute('tabindex'); head.removeAttribute('role'); } }
    document.querySelectorAll('button').forEach(b => {
      const n = [...b.childNodes].find(c => c.nodeType === 3 && /\[[^\]]+\]/.test(c.nodeValue));
      if (mq.matches && n && !labels.has(n)) { labels.set(n, n.nodeValue); n.nodeValue = n.nodeValue.replace(/\s*\[[^\]]+\]/, ''); }
    });
    if (!mq.matches) { labels.forEach((v, n) => { n.nodeValue = v; }); labels.clear(); }
  }
  fit(); mq.addEventListener ? mq.addEventListener('change', fit) : mq.addListener(fit); addEventListener('DOMContentLoaded', fit);
}
