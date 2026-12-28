/**
 * NorthStar Shared Game-Feel & Synchresis Engine (VORATH DNA §7bl)
 * Primary sources:
 *   - Steve Swink — Game Feel (inertial acceleration, banking, steering drag)
 *   - Masahiro Sakurai — On Creating Games (33-50ms light / 66-115ms heavy hitstop, 100-145ms input buffer, 65-105ms coyote grace)
 *   - Jan Willem Nijman (Vlambeer) — The Art of Screenshake (damped directional impulse; auto-disabled on prefers-reduced-motion)
 *   - Michel Chion × Walter Murch — Audio-Vision & Dense Clarity (±4.5% SFX pitch jitter, stereo pan, 48ms anti-mud limit)
 *   - Iceberg ARG Layer 2 — diegetic canvas whisper ribbon (zero DOM layout shift)
 *
 * Reusable across any NorthStar storefront HTML5/Canvas game via:
 *   <script src="/static/games/game_feel_7bl.js"></script>
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.NorthStarFeel7BL = api;
  if (!root.ChronoFeel7BL) {
    root.ChronoFeel7BL = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const BUDGETS = Object.freeze({
    hitstopLightMs: 42,
    hitstopHeavyMs: 84,
    inputBufferMs: 125,
    coyoteGraceMs: 85,
    comboDecayMs: 3600,
    sfxPitchJitterPct: 0.045,
    sfxAntiMudMs: 48,
    shakeFreqHz: 26,
    maxShakePx: 14,
  });

  const DEFAULT_WHISPERS = Object.freeze({
    nearMiss: 'A hairsbreadth off obsidian — the corridor remembers your line.',
    warp: 'Harmonic velocity locked; the horizon eye dilates.',
    parry: 'The Metatron Seal answered a quarter-second before impact.',
    combo: 'Five fractures aligned without breaking stride.',
    carrier: 'An Overlord hull dissolved into archival light.',
    milestone: 'Another sector clears across the Neo-Kyoto meridian.',
  });

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function createState(opts) {
    const o = opts || {};
    return {
      reducedMotion: !!o.reducedMotion,
      hitstopMs: 0,
      shakeMag: 0,
      shakeElapsedMs: 0,
      shakeDurationMs: 180,
      shakeDirX: 1,
      shakeDirY: 0,
      flashAlpha: 0,
      flashColor: '#ffd700',
      buffers: Object.create(null),
      coyoteMs: 0,
      combo: 0,
      comboTimerMs: 0,
      whisper: '',
      whisperMs: 0,
      whispers: Object.assign({}, DEFAULT_WHISPERS, o.whispers || {}),
    };
  }

  function triggerHitstop(state, heavy) {
    const ms = heavy ? BUDGETS.hitstopHeavyMs : BUDGETS.hitstopLightMs;
    if (ms > state.hitstopMs) state.hitstopMs = ms;
    return state.hitstopMs;
  }

  function tickHitstop(state, dtMs) {
    if (state.hitstopMs <= 0) return false;
    state.hitstopMs = Math.max(0, state.hitstopMs - Math.max(0, dtMs));
    return state.hitstopMs > 0;
  }

  function queueInput(state, action, ttlMs) {
    state.buffers[action] = ttlMs != null ? ttlMs : BUDGETS.inputBufferMs;
  }

  function consumeBuffer(state, action, canExecute) {
    if (!canExecute) return false;
    if ((state.buffers[action] || 0) > 0) {
      state.buffers[action] = 0;
      return true;
    }
    return false;
  }

  function armCoyoteGrace(state, ms) {
    state.coyoteMs = ms != null ? ms : BUDGETS.coyoteGraceMs;
    return state.coyoteMs;
  }

  function isCoyoteGraceActive(state) {
    return state.coyoteMs > 0;
  }

  function tickTimers(state, dtMs) {
    const dt = Math.max(0, dtMs);
    for (const k in state.buffers) {
      if (state.buffers[k] > 0) {
        state.buffers[k] = Math.max(0, state.buffers[k] - dt);
      }
    }
    if (state.coyoteMs > 0) state.coyoteMs = Math.max(0, state.coyoteMs - dt);
    if (state.comboTimerMs > 0) {
      state.comboTimerMs = Math.max(0, state.comboTimerMs - dt);
      if (state.comboTimerMs === 0) state.combo = 0;
    }
    if (state.whisperMs > 0) {
      state.whisperMs = Math.max(0, state.whisperMs - dt);
      if (state.whisperMs === 0) state.whisper = '';
    }
    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - dt * 0.0018);
    }
  }

  function triggerShake(state, magnitude, dirX, dirY, durationMs) {
    if (state.reducedMotion) return;
    const len = Math.hypot(dirX || 0, dirY || 0) || 1;
    state.shakeDirX = (dirX || 0) / len;
    state.shakeDirY = (dirY || 0) / len;
    state.shakeMag = clamp(Math.max(state.shakeMag, magnitude || 0), 0, BUDGETS.maxShakePx);
    state.shakeElapsedMs = 0;
    state.shakeDurationMs = Math.max(60, durationMs || 180);
  }

  function sampleShake(state, dtMs) {
    if (state.reducedMotion || state.shakeMag <= 0.05) {
      state.shakeMag = 0;
      return { dx: 0, dy: 0 };
    }
    state.shakeElapsedMs += Math.max(0, dtMs);
    const t = state.shakeElapsedMs / state.shakeDurationMs;
    if (t >= 1) {
      state.shakeMag = 0;
      return { dx: 0, dy: 0 };
    }
    const env = Math.pow(1 - t, 2);
    const osc = Math.cos(t * Math.PI * 2 * (BUDGETS.shakeFreqHz * state.shakeDurationMs / 1000));
    const amp = state.shakeMag * env * osc;
    const dx = (amp * state.shakeDirX + amp * 0.28 * -state.shakeDirY) || 0;
    const dy = (amp * state.shakeDirY + amp * 0.28 * state.shakeDirX) || 0;
    return { dx, dy };
  }

  function triggerFlash(state, color, alpha) {
    if (state.reducedMotion) return;
    state.flashColor = color || '#ffd700';
    state.flashAlpha = clamp(alpha != null ? alpha : 0.2, 0, 0.32);
  }

  function stepInertialVelocity(body, ix, iy, opts) {
    const o = opts || {};
    const maxSpeed = o.maxSpeed || body.speed || 6.4;
    const accel = o.accel || 1.25;
    const drag = o.drag != null ? o.drag : 0.82;
    const mag = Math.hypot(ix, iy);
    if (mag > 0) {
      const nx = ix / mag;
      const ny = iy / mag;
      body.vx = (body.vx || 0) + nx * accel;
      body.vy = (body.vy || 0) + ny * accel;
      const spd = Math.hypot(body.vx, body.vy);
      if (spd > maxSpeed) {
        body.vx = (body.vx / spd) * maxSpeed;
        body.vy = (body.vy / spd) * maxSpeed;
      }
    } else {
      body.vx = (body.vx || 0) * drag;
      body.vy = (body.vy || 0) * drag;
      if (Math.abs(body.vx) < 0.08) body.vx = 0;
      if (Math.abs(body.vy) < 0.08) body.vy = 0;
    }
    body.tilt = clamp((body.vy || 0) * 0.045, -0.28, 0.28);
    return body;
  }

  function registerScoreChain(state, basePoints) {
    state.combo = (state.combo || 0) + 1;
    state.comboTimerMs = BUDGETS.comboDecayMs;
    const multiplier = Math.min(4, 1 + Math.floor((state.combo - 1) / 3) * 0.5);
    const points = Math.round((basePoints || 100) * multiplier);
    if (state.combo === 5) showWhisper(state, 'combo', 3800);
    return { combo: state.combo, multiplier, points };
  }

  function showWhisper(state, keyOrText, durationMs) {
    const text = (state.whispers && state.whispers[keyOrText]) || String(keyOrText || '');
    state.whisper = text;
    state.whisperMs = durationMs != null ? durationMs : 3800;
    return state.whisper;
  }

  function audioCueParams(type, xPos, stageWidth, randFn) {
    const r = typeof randFn === 'function' ? randFn() : Math.random();
    const jitter = (r * 2 - 1) * BUDGETS.sfxPitchJitterPct;
    const w = Math.max(1, stageWidth || 1000);
    const pan = clamp(((xPos != null ? xPos : w / 2) / w) * 2 - 1, -0.85, 0.85);
    return {
      rate: Number((1 + jitter).toFixed(4)),
      pan: Number(pan.toFixed(3)),
      limit: type === 'laser' ? 38 : BUDGETS.sfxAntiMudMs,
    };
  }

  function drawDiegeticWhisper(ctx, width, height, state, opts) {
    if (!ctx || !state || !state.whisper) return;
    const o = opts || {};
    const alpha = Math.min(1, (state.whisperMs || 0) / 500);
    const marginX = Math.max(24, Math.min(110, width * 0.1));
    const barW = Math.max(180, width - marginX * 2);
    const barH = 38;
    const bottomOffset = o.bottomOffset != null ? o.bottomOffset : 18;
    const y = height - barH - bottomOffset;
    ctx.save();
    ctx.globalAlpha = 0.92 * alpha;
    ctx.fillStyle = 'rgba(18, 6, 36, 0.86)';
    ctx.fillRect(marginX, y, barW, barH);
    ctx.strokeStyle = 'rgba(244, 201, 93, 0.78)';
    ctx.lineWidth = 2;
    ctx.strokeRect(marginX, y, barW, barH);
    ctx.fillStyle = '#f6efe2';
    const fontPx = Math.max(13, Math.min(17, Math.round(width * 0.017)));
    ctx.font = `italic 600 ${fontPx}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.whisper, width / 2, y + barH / 2);
    ctx.restore();
  }

  return Object.freeze({
    BUDGETS,
    DEFAULT_WHISPERS,
    createState,
    triggerHitstop,
    tickHitstop,
    queueInput,
    consumeBuffer,
    armCoyoteGrace,
    isCoyoteGraceActive,
    armParryGrace: armCoyoteGrace,
    isParryGraceActive: isCoyoteGraceActive,
    tickTimers,
    tickBuffers: tickTimers,
    triggerShake,
    sampleShake,
    triggerFlash,
    stepInertialVelocity,
    stepPlayerVelocity: stepInertialVelocity,
    registerScoreChain,
    registerKill: registerScoreChain,
    showWhisper,
    audioCueParams,
    drawDiegeticWhisper,
  });
});
