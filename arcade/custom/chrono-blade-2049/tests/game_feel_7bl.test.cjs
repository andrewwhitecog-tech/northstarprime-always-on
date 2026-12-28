'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const feel = require('../game_feel_7bl.js');

test('§7bl millisecond budgets match canonical VORATH DNA ranges', () => {
  assert.ok(feel.BUDGETS.hitstopLightMs >= 33 && feel.BUDGETS.hitstopLightMs <= 50);
  assert.ok(feel.BUDGETS.hitstopHeavyMs >= 66 && feel.BUDGETS.hitstopHeavyMs <= 115);
  assert.ok(feel.BUDGETS.coyoteGraceMs >= 65 && feel.BUDGETS.coyoteGraceMs <= 105);
  assert.ok(feel.BUDGETS.inputBufferMs >= 100 && feel.BUDGETS.inputBufferMs <= 145);
  assert.equal(feel.BUDGETS.sfxPitchJitterPct, 0.045);
});

test('Sakurai hitstop freezes simulation for light/heavy durations then resumes', () => {
  const s = feel.createState();
  feel.triggerHitstop(s, false);
  assert.equal(s.hitstopMs, 42);
  assert.equal(feel.tickHitstop(s, 16.67), true);
  assert.equal(feel.tickHitstop(s, 16.67), true);
  assert.equal(feel.tickHitstop(s, 16.67), true);
  assert.equal(feel.tickHitstop(s, 16.67), false);

  feel.triggerHitstop(s, true);
  assert.equal(s.hitstopMs, 84);
  // Light hit cannot shorten an active heavy hitstop
  feel.triggerHitstop(s, false);
  assert.equal(s.hitstopMs, 84);
});

test('Input buffer holds commands for 125ms and fires on first legal frame', () => {
  const s = feel.createState();
  feel.queueInput(s, 'slash');
  assert.equal(feel.consumeBuffer(s, 'slash', false), false);
  feel.tickBuffers(s, 60);
  assert.equal(feel.consumeBuffer(s, 'slash', true), true);
  // Consumed once, does not double-fire
  assert.equal(feel.consumeBuffer(s, 'slash', true), false);

  // Expires after >125ms
  feel.queueInput(s, 'laser');
  feel.tickBuffers(s, 140);
  assert.equal(feel.consumeBuffer(s, 'laser', true), false);
});

test('Coyote parry grace window stays open 85ms then closes cleanly', () => {
  const s = feel.createState();
  feel.armParryGrace(s);
  assert.equal(feel.isParryGraceActive(s), true);
  feel.tickBuffers(s, 50);
  assert.equal(feel.isParryGraceActive(s), true);
  feel.tickBuffers(s, 40);
  assert.equal(feel.isParryGraceActive(s), false);
});

test('Nijman damped directional screenshake decays to zero and obeys reducedMotion', () => {
  const s = feel.createState({ reducedMotion: false });
  feel.triggerShake(s, 9, 1, 0, 200);
  const first = feel.sampleShake(s, 18);
  assert.ok(Math.abs(first.dx) > 0, 'expected non-zero directional shake');
  const end = feel.sampleShake(s, 250);
  assert.deepEqual(end, { dx: 0, dy: 0 });
  assert.equal(s.shakeAmp, 0);

  const reduced = feel.createState({ reducedMotion: true });
  feel.triggerShake(reduced, 12, 1, 1, 200);
  assert.deepEqual(feel.sampleShake(reduced, 16), { dx: 0, dy: 0 });
});

test('Swink inertial velocity accelerates smoothly, clamps diagonals, and drags to zero', () => {
  const p = { vx: 0, vy: 0, tilt: 0 };
  feel.stepPlayerVelocity(p, 1, 1);
  assert.ok(p.vx > 0 && p.vy > 0);
  assert.ok(Math.hypot(p.vx, p.vy) <= feel.BUDGETS.accel + 0.01);
  for (let i = 0; i < 30; i++) feel.stepPlayerVelocity(p, 0, 0);
  assert.equal(p.vx, 0);
  assert.equal(p.vy, 0);
});

test('Chion synchresis audioCueParams keeps pitch within +-4.5% and stereo pan clamped', () => {
  const lo = feel.audioCueParams('hit', 0, 1000, () => 0);
  const hi = feel.audioCueParams('hit', 1000, 1000, () => 1);
  assert.equal(lo.rate, 0.955);
  assert.equal(hi.rate, 1.045);
  assert.equal(lo.pan, -0.85);
  assert.equal(hi.pan, 0.85);
  assert.equal(lo.limit, feel.BUDGETS.denseClarityLimitMs);
});

test('Combo multiplier escalates smoothly and Layer 2 whispers stay clean', () => {
  const s = feel.createState();
  const k1 = feel.registerKill(s, 200);
  assert.equal(k1.points, 200);
  feel.registerKill(s, 200);
  feel.registerKill(s, 200);
  const k4 = feel.registerKill(s, 200);
  assert.equal(k4.combo, 4);
  assert.equal(k4.multiplier, 1.25);
  assert.equal(k4.points, 250);

  const w = feel.showWhisper(s, 'carrier');
  assert.ok(w.includes('OVERLORD DECOHERED'));
  for (const text of Object.values(feel.ICEBERG_WHISPERS)) {
    assert.ok(!/coogi|sovereign|tactiboo|infinite drift/i.test(text));
  }
});
