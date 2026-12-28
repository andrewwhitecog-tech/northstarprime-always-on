'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const feel = require('../static/games/game_feel_7bl.js');

test('shared §7bl budgets stay within canonical VORATH DNA ranges', () => {
  assert.ok(feel.BUDGETS.hitstopLightMs >= 33 && feel.BUDGETS.hitstopLightMs <= 50);
  assert.ok(feel.BUDGETS.hitstopHeavyMs >= 66 && feel.BUDGETS.hitstopHeavyMs <= 115);
  assert.ok(feel.BUDGETS.inputBufferMs >= 100 && feel.BUDGETS.inputBufferMs <= 145);
  assert.ok(feel.BUDGETS.coyoteGraceMs >= 65 && feel.BUDGETS.coyoteGraceMs <= 105);
  assert.equal(feel.BUDGETS.sfxPitchJitterPct, 0.045);
});

test('Sakurai hitstop freezes world kinematics then resumes cleanly', () => {
  const s = feel.createState();
  feel.triggerHitstop(s, false);
  assert.equal(feel.tickHitstop(s, 20), true);
  assert.equal(feel.tickHitstop(s, 25), false);
  feel.triggerHitstop(s, true);
  assert.equal(feel.tickHitstop(s, 50), true);
  assert.equal(feel.tickHitstop(s, 40), false);
});

test('input buffer holds commands for 125ms and fires once legal', () => {
  const s = feel.createState();
  feel.queueInput(s, 'warp');
  assert.equal(feel.consumeBuffer(s, 'warp', false), false);
  feel.tickTimers(s, 80);
  assert.equal(feel.consumeBuffer(s, 'warp', true), true);
  assert.equal(feel.consumeBuffer(s, 'warp', true), false);
});

test('coyote grace window protects near-miss / dodge for 85ms then expires', () => {
  const s = feel.createState();
  feel.armCoyoteGrace(s);
  assert.equal(feel.isCoyoteGraceActive(s), true);
  feel.tickTimers(s, 60);
  assert.equal(feel.isCoyoteGraceActive(s), true);
  feel.tickTimers(s, 30);
  assert.equal(feel.isCoyoteGraceActive(s), false);
});

test('Nijman damped screenshake decays to exact zero and respects prefers-reduced-motion', () => {
  const s = feel.createState({ reducedMotion: false });
  feel.triggerShake(s, 9, 1, 0, 180);
  const a = feel.sampleShake(s, 16);
  assert.ok(Math.hypot(a.dx, a.dy) > 0.5);
  const end = feel.sampleShake(s, 200);
  assert.deepEqual(end, { dx: 0, dy: 0 });

  const rm = feel.createState({ reducedMotion: true });
  feel.triggerShake(rm, 12, 1, 0, 180);
  feel.triggerFlash(rm, '#ffd700', 0.25);
  assert.deepEqual(feel.sampleShake(rm, 16), { dx: 0, dy: 0 });
  assert.equal(rm.flashAlpha, 0);
});

test('Swink inertial velocity accelerates smoothly, clamps diagonals, and drags to zero', () => {
  const body = { vx: 0, vy: 0, speed: 6 };
  for (let i = 0; i < 12; i++) feel.stepInertialVelocity(body, 1, 1);
  assert.ok(Math.hypot(body.vx, body.vy) <= 6.01);
  for (let i = 0; i < 40; i++) feel.stepInertialVelocity(body, 0, 0);
  assert.equal(body.vx, 0);
  assert.equal(body.vy, 0);
});

test('Chion synchresis audioCueParams keeps pitch within +-4.5% and stereo pan clamped', () => {
  const lo = feel.audioCueParams('hit', 0, 1000, () => 0);
  const hi = feel.audioCueParams('hit', 1000, 1000, () => 1);
  assert.equal(lo.rate, 0.955);
  assert.equal(hi.rate, 1.045);
  assert.equal(lo.pan, -0.85);
  assert.equal(hi.pan, 0.85);
});

test('combo chain escalates and triggers Layer 2 whisper at 5x without DOM reflow', () => {
  const s = feel.createState();
  let last;
  for (let i = 0; i < 5; i++) last = feel.registerScoreChain(s, 100);
  assert.equal(last.combo, 5);
  assert.ok(last.multiplier >= 1.5);
  assert.ok(s.whisper.length > 10);
});
