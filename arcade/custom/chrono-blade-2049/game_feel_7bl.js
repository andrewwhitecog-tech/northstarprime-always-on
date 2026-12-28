/* VORATH DNA §7bl Kinetic Game Feel, Chion Synchresis Audio & Diegetic Iceberg Engine
   Pure deterministic module (browser global `ChronoFeel7BL` + Node `module.exports`).
   Sources:
     - Steve Swink (Game Feel): inertial acceleration, friction, velocity banking
     - Masahiro Sakurai: light (42 ms) & heavy (84 ms) hitstop freeze-frames, anticipation
     - Jan Willem Nijman (Vlambeer): damped directional screenshake (disabled on reduced-motion)
     - Forgiveness timings: 125 ms input buffering, 85 ms coyote parry grace window
     - Michel Chion & Walter Murch: +-4.5% SFX pitch jitter, spatial stereo pan, <=2.5 foreground sound density
     - Diegetic Iceberg Layer 2: concise wave & carrier log whispers (zero pop-ups, 100% standalone Layer 1) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ChronoFeel7BL = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const BUDGETS = Object.freeze({
    hitstopLightMs: 42,      // §7bl [33, 50] ms
    hitstopHeavyMs: 84,      // §7bl [66, 115] ms
    coyoteGraceMs: 85,       // §7bl [65, 105] ms
    inputBufferMs: 125,      // §7bl [100, 145] ms
    sfxPitchJitterPct: 0.045,// §7bl +-4.5%
    denseClarityLimitMs: 48, // Murch Dense Clarity anti-mud gate
    maxSpeed: 6.4,
    accel: 1.55,
    drag: 0.78,
    comboDecayMs: 2400,
  });

  const ICEBERG_WHISPERS = Object.freeze({
    wave2: 'SECTOR 02 · Brass relay echoes beneath the rainline.',
    wave3: 'SECTOR 03 · Amber optic trace detected across the harbour.',
    wave4: 'SECTOR 04 · Three chronometers stopped at the ninth chime.',
    wave5: 'SECTOR 05 · The curtain thins — hold the final meridian.',
    carrier: 'OVERLORD DECOHERED · Titanium hull fragment logged in archive.',
    parry: 'METATRON PARRY · Kinetic wave reversed into chrono reserve.',
  });

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function createState(opts) {
    const o = opts || {};
    return {
      hitstopMs: 0,
      shakeAmp: 0,
      shakeDirX: 0,
      shakeDirY: 0,
      shakeAgeMs: 0,
      shakeDurMs: 220,
      reducedMotion: Boolean(o.reducedMotion),
      buffers: { slash: 0, laser: 0, shield: 0 },
      parryGraceMs: 0,
      combo: 0,
      comboTimerMs: 0,
      flashAlpha: 0,
      flashColor: '#ffd700',
      whisper: '',
      whisperMs: 0,
    };
  }

  function triggerHitstop(state, heavy) {
    const target = heavy ? BUDGETS.hitstopHeavyMs : BUDGETS.hitstopLightMs;
    if (target > state.hitstopMs) state.hitstopMs = target;
    return state.hitstopMs;
  }

  function tickHitstop(state, dtMs) {
    if (state.hitstopMs > 0) {
      state.hitstopMs = Math.max(0, state.hitstopMs - dtMs);
      return true; // frozen on this step
    }
    return false;
  }

  function queueInput(state, action) {
    if (action in state.buffers) {
      state.buffers[action] = BUDGETS.inputBufferMs;
    }
  }

  function tickBuffers(state, dtMs) {
    for (const k of Object.keys(state.buffers)) {
      if (state.buffers[k] > 0) {
        state.buffers[k] = Math.max(0, state.buffers[k] - dtMs);
      }
    }
    if (state.parryGraceMs > 0) {
      state.parryGraceMs = Math.max(0, state.parryGraceMs - dtMs);
    }
    if (state.comboTimerMs > 0) {
      state.comboTimerMs = Math.max(0, state.comboTimerMs - dtMs);
      if (state.comboTimerMs === 0) state.combo = 0;
    }
    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - dtMs * 0.0038);
    }
    if (state.whisperMs > 0) {
      state.whisperMs = Math.max(0, state.whisperMs - dtMs);
      if (state.whisperMs === 0) state.whisper = '';
    }
  }

  function consumeBuffer(state, action, canFire) {
    if (canFire && state.buffers[action] > 0) {
      state.buffers[action] = 0;
      return true;
    }
    return false;
  }

  function armParryGrace(state) {
    state.parryGraceMs = BUDGETS.coyoteGraceMs;
    return state.parryGraceMs;
  }

  function isParryGraceActive(state) {
    return state.parryGraceMs > 0;
  }

  function triggerShake(state, amp, dirX, dirY, durMs) {
    if (state.reducedMotion) return;
    const len = Math.hypot(dirX || 0, dirY || 0) || 1;
    state.shakeAmp = Math.max(state.shakeAmp, clamp(amp, 0, 14));
    state.shakeDirX = (dirX || 1) / len;
    state.shakeDirY = (dirY || 0) / len;
    state.shakeAgeMs = 0;
    state.shakeDurMs = durMs || 220;
  }

  function sampleShake(state, dtMs) {
    if (state.reducedMotion || state.shakeAmp <= 0.05) {
      state.shakeAmp = 0;
      return { dx: 0, dy: 0 };
    }
    state.shakeAgeMs += dtMs;
    const t = clamp(state.shakeAgeMs / Math.max(1, state.shakeDurMs), 0, 1);
    const decay = (1 - t) * (1 - t);
    const osc = Math.sin(t * Math.PI * 5.5);
    const mag = state.shakeAmp * decay * osc;
    if (t >= 1) {
      state.shakeAmp = 0;
      return { dx: 0, dy: 0 };
    }
    return {
      dx: (Math.round(state.shakeDirX * mag * 100) / 100) || 0,
      dy: (Math.round(state.shakeDirY * mag * 100) / 100) || 0,
    };
  }

  function stepPlayerVelocity(player, ix, iy) {
    const mag = Math.hypot(ix, iy);
    const nx = mag > 1 ? ix / mag : ix;
    const ny = mag > 1 ? iy / mag : iy;

    if (nx !== 0) {
      player.vx = clamp(player.vx + nx * BUDGETS.accel, -BUDGETS.maxSpeed, BUDGETS.maxSpeed);
    } else {
      player.vx *= BUDGETS.drag;
      if (Math.abs(player.vx) < 0.08) player.vx = 0;
    }

    if (ny !== 0) {
      player.vy = clamp(player.vy + ny * BUDGETS.accel, -BUDGETS.maxSpeed, BUDGETS.maxSpeed);
    } else {
      player.vy *= BUDGETS.drag;
      if (Math.abs(player.vy) < 0.08) player.vy = 0;
    }

    player.tilt = clamp(player.vy * 0.032, -0.22, 0.22);
    return { vx: player.vx, vy: player.vy, tilt: player.tilt };
  }

  function registerKill(state, basePoints) {
    state.combo += 1;
    state.comboTimerMs = BUDGETS.comboDecayMs;
    const mult = 1 + Math.min(4, Math.floor((state.combo - 1) / 3)) * 0.25;
    return {
      combo: state.combo,
      multiplier: mult,
      points: Math.round(basePoints * mult),
    };
  }

  function triggerFlash(state, color, alpha) {
    if (state.reducedMotion) return;
    state.flashColor = color || '#ffd700';
    state.flashAlpha = clamp(alpha == null ? 0.22 : alpha, 0, 0.35);
  }

  function showWhisper(state, key, durationMs) {
    const line = ICEBERG_WHISPERS[key];
    if (!line) return '';
    state.whisper = line;
    state.whisperMs = durationMs || 4200;
    return line;
  }

  function audioCueParams(type, screenX, canvasWidth, rng) {
    const r = typeof rng === 'function' ? rng() : Math.random();
    const jitter = (r * 2 - 1) * BUDGETS.sfxPitchJitterPct;
    const rate = Math.round((1 + jitter) * 1000) / 1000;
    const w = canvasWidth || 1000;
    const pan = screenX == null ? 0 : Math.round(clamp((screenX / w) * 2 - 1, -0.85, 0.85) * 100) / 100;
    const limit = (type === 'hit' || type === 'laser') ? BUDGETS.denseClarityLimitMs : 0;
    return { rate, pan, limit };
  }

  return {
    BUDGETS,
    ICEBERG_WHISPERS,
    createState,
    triggerHitstop,
    tickHitstop,
    queueInput,
    tickBuffers,
    consumeBuffer,
    armParryGrace,
    isParryGraceActive,
    triggerShake,
    sampleShake,
    stepPlayerVelocity,
    registerKill,
    triggerFlash,
    showWhisper,
    audioCueParams,
  };
}));
