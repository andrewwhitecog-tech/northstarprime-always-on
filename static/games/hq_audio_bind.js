/* Glue between an HQAudio player (hq_audio.js) and an arcade cabinet page (Claude, 2026-12-12).
   HQAudioBind(audio, { paused: () => bool })
   - The first real gesture (pointerdown, keydown, touchend, click) unlocks the player, so music starts only after one.
   - If the NorthStarHUD is on the page: its pause menu pauses and resumes the player, and its volume slider and
     SND/MUT button scale the effects and the music (audio.setLevels). The cabinet's own M key and muteKey stay as they are.
   - opts.paused is the cabinet's own pause flag; the player is silent while either pause is on.
   Returns { sync } : call sync() when the cabinet's own pause may have changed (once a frame is fine; it only acts on a change). */
function HQAudioBind(audio, opts) {
  opts = opts || {};
  let hudPaused = false, sounding = true, hudBound = false;
  function gamePaused() { try { return !!(opts.paused && opts.paused()); } catch (e) { return false; } }
  function sync() {
    const want = !(hudPaused || gamePaused());
    if (want === sounding) return;
    sounding = want;
    try { if (want) audio.resume(); else audio.pause(); } catch (e) {}
  }
  function unlock() { if (sounding) { try { audio.unlock(); } catch (e) {} } }
  ['pointerdown', 'keydown', 'touchend', 'click'].forEach(ev => addEventListener(ev, unlock, true));
  function bindHud() {
    const hud = window.NorthStarHUD;
    if (hudBound || !hud || !hud.onPause) return;
    hudBound = true;
    hud.onPause(() => { hudPaused = true; sync(); });
    hud.onResume(() => { hudPaused = false; sync(); });
    if (hud.onVolumeChange) hud.onVolumeChange(v => { try { audio.setLevels({ sfx: v, music: v }); } catch (e) {} });
    try { if (hud.getVolume) audio.setLevels({ sfx: hud.getVolume(), music: hud.getVolume() }); } catch (e) {}
    try { if (hud.isPaused && hud.isPaused()) { hudPaused = true; sync(); } } catch (e) {}
  }
  bindHud();
  addEventListener('DOMContentLoaded', bindHud);
  addEventListener('load', bindHud);
  setTimeout(bindHud, 600); setTimeout(bindHud, 2000);
  return { sync };
}
