/*
 * Breath of the Arena: Temple of One Breath — Standalone 60fps Kabaddi Stealth Raid Engine
 * Rendered directly over hand-painted 16:9 Pietra Dura marble floor (`painted_bota_sanctuary_floor.jpg`).
 * Zero external dependencies. Tactile WebAudio + Persistent localStorage Temple Ledger.
 */
(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const STORAGE_KEY = "nsp_breath_of_arena_temple_v1";

  const W = 960;
  const H = 540;
  const MID_X = 340; // Aligns cleanly with the 24K gold leaf strip on painted_bota_sanctuary_floor.jpg!
  const HOME_X = 165;
  const HOME_Y = 270;

  const PLATES = [
    {
      id: "courtyard",
      title: "Breath of the Arena — Sunlit Temple Courtyard",
      src: "assets/painted_proto_breath_arena.jpg",
      caption: "Sunlit marble temple arena, 24K gold midline & reversal orb"
    },
    {
      id: "floor",
      title: "Pietra Dura Sanctuary & Raid Court (Overhead)",
      src: "assets/painted_bota_sanctuary_floor.jpg",
      caption: "Overhead inlaid lapis lotus sanctuary, 24K gold midline & crimson court"
    },
    {
      id: "reversal",
      title: "Golden Reversal — Climax of the Single Breath",
      src: "assets/painted_bota_golden_reversal.jpg",
      caption: "Blazing golden reversal burst sending temple guardians reeling back"
    }
  ];

  const RAIDERS = [
    {
      id: "lotus_sprinter",
      name: "The Lotus Sprinter",
      icon: "◎",
      maxBreath: 100,
      raidSpeed: 5.0,
      homeSpeed: 6.8,
      drainRate: 0.42,
      goldenSec: 4.5,
      tacklePts: 50,
      tackleBreath: 15,
      orbMagnet: 30,
      desc: "Swift home-return dash (+20% sprint back) and generous orb capture radius."
    },
    {
      id: "deep_diver",
      name: "The Deep Diver",
      icon: "◈",
      maxBreath: 145,
      raidSpeed: 4.7,
      homeSpeed: 5.8,
      drainRate: 0.36,
      goldenSec: 4.5,
      tacklePts: 55,
      tackleBreath: 20,
      orbMagnet: 26,
      desc: "+45% lung capacity for daring deep raids to the far crimson gilded edge."
    },
    {
      id: "solar_breaker",
      name: "The Solar Breaker",
      icon: "☀",
      maxBreath: 105,
      raidSpeed: 5.1,
      homeSpeed: 6.0,
      drainRate: 0.44,
      goldenSec: 6.5,
      tacklePts: 80,
      tackleBreath: 35,
      orbMagnet: 26,
      desc: "Golden Reversal lasts 6.5s — tackling guardians yields +80 pts & restores 35% breath!"
    }
  ];

  const TRIALS = [
    { id: 1, name: "Lotus Pavilion", goal: 120, defenders: 2, speed: 2.3, orbCount: 6, sentinel: false },
    { id: 2, name: "Twin Cloisters", goal: 220, defenders: 3, speed: 2.7, orbCount: 7, sentinel: false },
    { id: 3, name: "Amber Courtyard", goal: 340, defenders: 3, speed: 3.0, orbCount: 7, sentinel: true },
    { id: 4, name: "Crimson Gauntlet", goal: 480, defenders: 4, speed: 3.3, orbCount: 8, sentinel: true },
    { id: 5, name: "Grand Sanctum", goal: 650, defenders: 5, speed: 3.6, orbCount: 9, sentinel: true }
  ];

  // Tactile WebAudio
  const Sound = (() => {
    let ctx = null;
    let muted = false;
    function ensure() {
      if (muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }
    function tone(freq, dur, type = "triangle", vol = 0.08, delay = 0) {
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
    return {
      isMuted: () => muted,
      toggle: () => { muted = !muted; return muted; },
      orb: (n) => tone(440 * Math.pow(1.06, Math.min(n, 10)), 0.14, "sine", 0.08),
      gold: () => { tone(523.25, 0.24, "triangle", 0.1); tone(783.99, 0.34, "sine", 0.09, 0.05); },
      tackle: () => { tone(330, 0.14, "triangle", 0.1); tone(660, 0.18, "sine", 0.08, 0.04); },
      bank: () => { tone(392, 0.14, "triangle", 0.09, 0); tone(523.25, 0.22, "sine", 0.1, 0.08); tone(659.25, 0.28, "sine", 0.09, 0.16); },
      fail: () => { tone(180, 0.25, "sawtooth", 0.07); tone(135, 0.3, "triangle", 0.07, 0.08); }
    };
  })();

  function loadLedger() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { bestScore: 0, cleared: [], orbs: 0, tackles: 0 };
  }
  function saveLedger(l) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(l)); } catch (_) {}
  }

  let ledger = loadLedger();
  let raiderId = "lotus_sprinter";
  let trialIdx = 0;

  const floorImg = new Image();
  floorImg.src = "assets/painted_bota_sanctuary_floor.jpg";

  const state = {
    score: 0,
    carried: 0,
    streak: 1.0,
    breath: 100,
    holding: false,
    pointerAim: null, // {x, y} when dragging directly on canvas
    goldenFrames: 0,
    trialWon: false,
    raider: { x: HOME_X, y: HOME_Y },
    orbs: [],
    defenders: [],
    particles: [],
    pops: [],
    status: ""
  };

  function currentRaider() {
    return RAIDERS.find((r) => r.id === raiderId) || RAIDERS[0];
  }
  function currentTrial() {
    return TRIALS[trialIdx] || TRIALS[0];
  }

  function addPop(x, y, text, color = "#FFD470") {
    state.pops.push({ x, y, text, color, life: 56, maxLife: 56 });
  }
  function addBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const spd = 1.6 + Math.random() * 3.8;
      state.particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, color, life: 32, maxLife: 32, r: 2.5 + Math.random() * 3 });
    }
  }

  function spawnWave() {
    const tr = currentTrial();
    state.orbs = [];
    for (let i = 0; i < tr.orbCount; i++) {
      const isGold = i === Math.floor(tr.orbCount / 2);
      const col = i % 3;
      const row = Math.floor(i / 3);
      const ox = MID_X + 115 + col * 195 + (Math.random() * 54 - 27);
      const oy = 95 + row * 155 + (Math.random() * 44 - 22);
      state.orbs.push({
        x: Math.max(MID_X + 75, Math.min(W - 60, ox)),
        y: Math.max(60, Math.min(H - 60, oy)),
        gold: isGold,
        alive: true,
        phase: Math.random() * Math.PI * 2
      });
    }

    state.defenders = [];
    for (let i = 0; i < tr.defenders; i++) {
      const ang = (i * 1.9) + 0.6;
      state.defenders.push({
        x: MID_X + 140 + (i * 115) % 440,
        y: 90 + ((i * 130) % (H - 180)),
        vx: Math.cos(ang) * tr.speed,
        vy: Math.sin(ang) * tr.speed,
        sentinel: false
      });
    }
    if (tr.sentinel) {
      state.defenders.push({
        x: MID_X + 58,
        y: 120,
        vx: 0,
        vy: tr.speed * 1.05,
        sentinel: true
      });
    }
  }

  function initTrial(idx = trialIdx) {
    trialIdx = Math.max(0, Math.min(TRIALS.length - 1, idx));
    const r = currentRaider();
    const tr = currentTrial();
    state.score = 0;
    state.carried = 0;
    state.streak = 1.0;
    state.breath = r.maxBreath;
    state.holding = false;
    state.goldenFrames = 0;
    state.trialWon = false;
    state.raider = { x: HOME_X, y: HOME_Y };
    state.particles = [];
    state.pops = [];
    state.status = `Trial ${tr.id} (${tr.name}): Reach ${tr.goal} banked points! Hold Spacebar or the Raid button to cross the 24K midline.`;
    spawnWave();
    $("#side-art-img").src = PLATES[0].src;
    $("#side-art-caption").textContent = PLATES[0].caption;
    $("#btn-next-trial").classList.add("hidden");
    syncHud();
  }

  function syncHud() {
    const r = currentRaider();
    const tr = currentTrial();
    const pct = Math.round((state.breath / r.maxBreath) * 100);
    $("#hud-trial-lbl").textContent = `TRIAL ${tr.id} / ${TRIALS.length}`;
    $("#hud-trial-name").textContent = tr.name;
    $("#hud-raider-name").textContent = `${r.icon} ${r.name}`;
    $("#hud-score").textContent = String(state.score);
    $("#hud-goal").textContent = String(tr.goal);
    $("#hud-streak").textContent = `Carried: +${state.carried} • Streak: ${state.streak.toFixed(1)}×`;
    $("#hud-breath-pct").textContent = `${pct}%`;
    const fill = $("#breath-fill");
    fill.style.width = `${pct}%`;
    fill.classList.toggle("is-low", pct < 30);
    $("#status-banner").textContent = state.status;
    $("#btn-hold-raid").classList.toggle("is-holding", state.holding);

    $("#log-best").textContent = String(ledger.bestScore);
    $("#log-trials").textContent = `${ledger.cleared.length} / ${TRIALS.length}`;
    $("#log-orbs").textContent = String(ledger.orbs);
    $("#log-tackles").textContent = String(ledger.tackles);
  }

  function resetFailedRaid(msg) {
    const r = currentRaider();
    addBurst(state.raider.x, state.raider.y, "#D92B4B", 18);
    state.raider.x = HOME_X;
    state.raider.y = HOME_Y;
    state.carried = 0;
    state.streak = 1.0;
    state.breath = r.maxBreath;
    state.goldenFrames = 0;
    state.status = msg;
    Sound.fail();
    syncHud();
  }

  let tickCount = 0;

  function step() {
    tickCount++;
    const r = currentRaider();
    const tr = currentTrial();

    if (state.holding && state.breath > 0) {
      if (state.raider.x > MID_X - 8) {
        state.breath = Math.max(0, state.breath - r.drainRate);
      } else {
        state.breath = Math.max(0, state.breath - r.drainRate * 0.35);
      }

      let tx, ty;
      if (state.pointerAim && state.pointerAim.x > MID_X - 20) {
        tx = state.pointerAim.x;
        ty = state.pointerAim.y;
      } else {
        // Smart homing toward nearest live orb (prefers Golden Orb if close!)
        const liveOrbs = state.orbs.filter((o) => o.alive);
        if (liveOrbs.length) {
          liveOrbs.sort((a, b) => {
            const da = Math.hypot(a.x - state.raider.x, a.y - state.raider.y) - (a.gold ? 45 : 0);
            const db = Math.hypot(b.x - state.raider.x, b.y - state.raider.y) - (b.gold ? 45 : 0);
            return da - db;
          });
          tx = liveOrbs[0].x;
          ty = liveOrbs[0].y;
        } else {
          tx = W - 120; ty = H / 2;
        }
      }
      const dx = tx - state.raider.x;
      const dy = ty - state.raider.y;
      const dist = Math.hypot(dx, dy) || 1;
      state.raider.x = Math.min(W - 34, Math.max(34, state.raider.x + (dx / dist) * r.raidSpeed));
      state.raider.y = Math.min(H - 34, Math.max(34, state.raider.y + (dy / dist) * r.raidSpeed));
    } else {
      // Release -> sprint back across the 24K gold midline into the Lotus Sanctuary!
      const dx = HOME_X - state.raider.x;
      const dy = HOME_Y - state.raider.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        state.raider.x += (dx / dist) * r.homeSpeed;
        state.raider.y += (dy / dist) * r.homeSpeed;
        if (state.raider.x > MID_X) {
          state.breath = Math.max(0, state.breath - r.drainRate * 0.6);
        }
      }
      if (state.raider.x < MID_X - 18) {
        state.breath = Math.min(r.maxBreath, state.breath + 2.4);
        if (state.carried > 0) {
          const banked = Math.round(state.carried * state.streak);
          state.score += banked;
          ledger.bestScore = Math.max(ledger.bestScore, state.score);
          addPop(state.raider.x, state.raider.y - 34, `BANKED +${banked}!`, "#34D399");
          addBurst(state.raider.x, state.raider.y, "#34D399", 18);
          state.carried = 0;
          state.streak = Math.min(3.0, +(state.streak + 0.2).toFixed(1));
          state.status = `SAFE RETURN! Banked +${banked} points (Streak now ${state.streak.toFixed(1)}×)!`;
          Sound.bank();

          if (!state.trialWon && state.score >= tr.goal) {
            state.trialWon = true;
            if (!ledger.cleared.includes(tr.id)) ledger.cleared.push(tr.id);
            state.status = `✦ TRIAL ${tr.id} CLEARED (${state.score} pts)! Keep raiding for a record score or advance to the next Temple!`;
            if (trialIdx < TRIALS.length - 1) $("#btn-next-trial").classList.remove("hidden");
          }
          saveLedger(ledger);
          if (state.orbs.every((o) => !o.alive)) spawnWave();
          syncHud();
        }
      }
    }

    if (state.goldenFrames > 0) {
      state.goldenFrames--;
      if (state.goldenFrames === 0) {
        $("#side-art-img").src = PLATES[0].src;
        $("#side-art-caption").textContent = PLATES[0].caption;
      }
    }

    // Orb pickup
    state.orbs.forEach((o) => {
      if (!o.alive) return;
      if (Math.hypot(o.x - state.raider.x, o.y - state.raider.y) < r.orbMagnet) {
        o.alive = false;
        ledger.orbs++;
        saveLedger(ledger);
        if (o.gold) {
          state.goldenFrames = Math.round(r.goldenSec * 60);
          state.carried += 30;
          addPop(o.x, o.y - 20, "☀ GOLDEN REVERSAL +30!", "#FFD470");
          addBurst(o.x, o.y, "#FFD470", 24);
          state.status = `☀ GOLDEN REVERSAL (${r.goldenSec}s)! Tackle fleeing guardians for +${r.tacklePts} pts or sprint home!`;
          $("#side-art-img").src = PLATES[2].src;
          $("#side-art-caption").textContent = PLATES[2].caption;
          Sound.gold();
        } else {
          state.carried += 15;
          addPop(o.x, o.y - 16, "+15", "#67E8F9");
          addBurst(o.x, o.y, "#06B6D4", 10);
          Sound.orb(Math.floor(state.carried / 15));
        }
        syncHud();
      }
    });

    // Defender movement & collisions
    state.defenders.forEach((d) => {
      if (d.sentinel) {
        d.y += d.vy;
        if (d.y < 52 || d.y > H - 52) d.vy *= -1;
      } else {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < MID_X + 38 || d.x > W - 38) d.vx *= -1;
        if (d.y < 42 || d.y > H - 42) d.vy *= -1;
      }

      if (Math.hypot(d.x - state.raider.x, d.y - state.raider.y) < 30) {
        if (state.goldenFrames > 0) {
          state.carried += r.tacklePts;
          state.breath = Math.min(r.maxBreath, state.breath + r.tackleBreath);
          ledger.tackles++;
          saveLedger(ledger);
          addPop(d.x, d.y - 22, `TACKLED +${r.tacklePts}!`, "#FFD470");
          addBurst(d.x, d.y, "#FFD470", 20);
          d.x = W - 64;
          d.y = 70 + Math.random() * (H - 140);
          Sound.tackle();
          syncHud();
        } else {
          resetFailedRaid("Tagged by a Crimson Temple Guardian! Catch your breath in the Lotus Sanctuary and raid again.");
        }
      }
    });

    // Out of breath across the gold midline!
    if (state.breath <= 0 && state.raider.x > MID_X - 8) {
      resetFailedRaid("Breath ran out past the 24K gold midline! Release earlier to sprint back safely.");
    }

    // Update particles & pops
    state.particles = state.particles.filter((pt) => {
      pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.94; pt.vy *= 0.94; pt.life--;
      return pt.life > 0;
    });
    state.pops = state.pops.filter((pp) => {
      pp.y -= 0.75; pp.life--;
      return pp.life > 0;
    });

    if (tickCount % 6 === 0) syncHud();
    draw();
    requestAnimationFrame(step);
  }

  function draw() {
    const cv = $("#arena-canvas");
    const ctx = cv.getContext("2d");
    const r = currentRaider();

    ctx.clearRect(0, 0, W, H);
    if (floorImg.complete && floorImg.naturalWidth > 0) {
      ctx.drawImage(floorImg, 0, 0, W, H);
      // Subtle translucent jewel wash so moving energy entities pop cleanly at 60fps
      ctx.fillStyle = "rgba(9, 15, 36, 0.34)";
      ctx.fillRect(0, 0, MID_X, H);
      ctx.fillStyle = state.goldenFrames > 0 ? "rgba(120, 62, 6, 0.36)" : "rgba(18, 6, 36, 0.34)";
      ctx.fillRect(MID_X, 0, W - MID_X, H);
    } else {
      ctx.fillStyle = "#0B1B3D"; ctx.fillRect(0, 0, MID_X, H);
      ctx.fillStyle = "#1D0E2E"; ctx.fillRect(MID_X, 0, W - MID_X, H);
    }

    // Radiant 24K Gold Midline Beam
    ctx.save();
    ctx.strokeStyle = state.goldenFrames > 0 ? "#FFF7E6" : "#FFD470";
    ctx.lineWidth = state.goldenFrames > 0 ? 6 : 4;
    ctx.shadowColor = "#FFD470";
    ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.moveTo(MID_X, 0); ctx.lineTo(MID_X, H); ctx.stroke();
    ctx.restore();

    // Crisp Zone Labels with Dark Halo (Zero Box!)
    ctx.save();
    ctx.font = "bold 14px 'Segoe UI', sans-serif";
    ctx.shadowColor = "rgba(5,5,8,0.98)"; ctx.shadowBlur = 8;
    ctx.fillStyle = "#FFF7E6";
    ctx.fillText("LOTUS SANCTUARY (SAFE HOME)", 22, 30);
    ctx.fillStyle = state.goldenFrames > 0 ? "#FFD470" : "#FFF7E6";
    ctx.fillText(state.goldenFrames > 0 ? "☀ GOLDEN REVERSAL — TACKLE GUARDIANS!" : "CRIMSON RAID COURT", MID_X + 24, 30);
    ctx.restore();

    // Subtle Lotus Home Ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(HOME_X, HOME_Y, 44 + Math.sin(tickCount * 0.06) * 3, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Draw Orbs
    state.orbs.forEach((o) => {
      if (!o.alive) return;
      const pulse = Math.sin(tickCount * 0.09 + o.phase) * 2.5;
      const rad = (o.gold ? 16 : 11) + pulse * 0.5;
      ctx.save();
      ctx.shadowColor = o.gold ? "#FFD470" : "#06B6D4";
      ctx.shadowBlur = o.gold ? 24 : 16;
      const grad = ctx.createRadialGradient(o.x - 3, o.y - 3, 2, o.x, o.y, rad);
      if (o.gold) {
        grad.addColorStop(0, "#FFF7E6");
        grad.addColorStop(0.5, "#FFD470");
        grad.addColorStop(1, "#EA580C");
      } else {
        grad.addColorStop(0, "#FFF7E6");
        grad.addColorStop(0.45, "#67E8F9");
        grad.addColorStop(1, "#0284C7");
      }
      ctx.beginPath(); ctx.arc(o.x, o.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = grad; ctx.fill();
      ctx.strokeStyle = "#FFF7E6"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
    });

    // Draw Temple Guardians
    state.defenders.forEach((d) => {
      ctx.save();
      const vulnerable = state.goldenFrames > 0;
      ctx.shadowColor = vulnerable ? "#38BDF8" : "#D92B4B";
      ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.sentinel ? 19 : 17, 0, Math.PI * 2);
      ctx.fillStyle = vulnerable ? "#1D4ED8" : (d.sentinel ? "#9F1239" : "#D92B4B");
      ctx.fill();
      ctx.strokeStyle = vulnerable ? "#FFD470" : "#FFF7E6";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.fillStyle = "#FFF7E6";
      ctx.font = "bold 14px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(vulnerable ? "✦" : (d.sentinel ? "◈" : "◆"), d.x, d.y + 1);
      ctx.restore();
    });

    // Draw Raider + Glowing Lung-Capacity Ring
    const frac = Math.max(0, state.breath / r.maxBreath);
    ctx.save();
    ctx.beginPath();
    ctx.arc(state.raider.x, state.raider.y, 31, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
    ctx.strokeStyle = frac < 0.3 ? "#FF5C77" : (state.goldenFrames > 0 ? "#FFD470" : "#34D399");
    ctx.lineWidth = 5.5;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 16;
    ctx.stroke();

    ctx.beginPath(); ctx.arc(state.raider.x, state.raider.y, 16, 0, Math.PI * 2);
    ctx.fillStyle = state.goldenFrames > 0 ? "#FFD470" : "#10B981";
    ctx.fill();
    ctx.strokeStyle = "#FFF7E6"; ctx.lineWidth = 2.5; ctx.stroke();

    if (state.carried > 0) {
      ctx.fillStyle = "#FFD470";
      ctx.font = "bold 15px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.shadowColor = "#050508"; ctx.shadowBlur = 6;
      ctx.fillText(`+${state.carried}`, state.raider.x, state.raider.y - 38);
    }
    ctx.restore();

    // Draw Particles
    state.particles.forEach((pt) => {
      ctx.save();
      ctx.globalAlpha = pt.life / pt.maxLife;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.color; ctx.fill();
      ctx.restore();
    });

    // Draw Floating Score Pops
    state.pops.forEach((pp) => {
      ctx.save();
      ctx.globalAlpha = pp.life / pp.maxLife;
      ctx.font = "bold 17px 'Palatino Linotype', Georgia, serif";
      ctx.textAlign = "center";
      ctx.shadowColor = "#050508"; ctx.shadowBlur = 8;
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, pp.x, pp.y);
      ctx.restore();
    });
  }

  function openRaidersModal() {
    $("#raider-grid").innerHTML = RAIDERS.map((r) => `
      <button class="choice-card ${r.id === raiderId ? "is-selected" : ""}" data-rpick="${r.id}">
        <div style="font-size:1.35rem;color:var(--emerald-bright);">${r.icon}</div>
        <strong style="color:var(--gold-bright);font-family:var(--font-serif);font-size:1rem;">${r.name}</strong>
        <div style="font-size:0.78rem;color:var(--parchment);">${r.desc}</div>
      </button>
    `).join("");
    $("#trial-grid").innerHTML = TRIALS.map((tr, idx) => `
      <button class="trial-btn ${idx === trialIdx ? "is-selected" : ""}" data-tpick="${idx}">
        <div>Trial ${tr.id}${ledger.cleared.includes(tr.id) ? " ✓" : ""}</div>
        <div style="opacity:0.85;margin-top:2px;">${tr.name}</div>
      </button>
    `).join("");
    $("#raider-grid").querySelectorAll("[data-rpick]").forEach((b) => {
      b.onclick = () => { raiderId = b.dataset.rpick; $("#modal-raiders").classList.add("hidden"); initTrial(trialIdx); };
    });
    $("#trial-grid").querySelectorAll("[data-tpick]").forEach((b) => {
      b.onclick = () => { trialIdx = Number(b.dataset.tpick); $("#modal-raiders").classList.add("hidden"); initTrial(trialIdx); };
    });
    $("#modal-raiders").classList.remove("hidden");
  }

  function openGalleryModal(startIdx = 0) {
    function show(i) {
      const p = PLATES[i];
      $("#gallery-title").textContent = p.title;
      $("#gallery-main-img").src = p.src;
      $("#gallery-thumbs").innerHTML = PLATES.map((pl, idx) => `
        <button class="gallery-thumb ${idx === i ? "is-active" : ""}" data-gidx="${idx}">
          <img src="${pl.src}" alt="${pl.title}" />
          <strong>${pl.title}</strong>
        </button>
      `).join("");
      $("#gallery-thumbs").querySelectorAll("[data-gidx]").forEach((b) => {
        b.onclick = () => show(Number(b.dataset.gidx));
      });
    }
    show(startIdx);
    $("#modal-gallery").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const cv = $("#arena-canvas");
    const raidBtn = $("#btn-hold-raid");

    const setHold = (v) => { state.holding = v; syncHud(); };
    raidBtn.onmousedown = () => { state.pointerAim = null; setHold(true); };
    raidBtn.onmouseup = () => setHold(false);
    raidBtn.onmouseleave = () => setHold(false);
    raidBtn.ontouchstart = (e) => { e.preventDefault(); state.pointerAim = null; setHold(true); };
    raidBtn.ontouchend = () => setHold(false);

    function canvasPoint(ev) {
      const rect = cv.getBoundingClientRect();
      const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return { x: ((clientX - rect.left) / rect.width) * W, y: ((clientY - rect.top) / rect.height) * H };
    }
    cv.onmousedown = (e) => { state.pointerAim = canvasPoint(e); setHold(true); };
    cv.onmousemove = (e) => { if (state.holding && state.pointerAim) state.pointerAim = canvasPoint(e); };
    window.addEventListener("mouseup", () => { state.pointerAim = null; if (state.holding) setHold(false); });
    cv.ontouchstart = (e) => { e.preventDefault(); state.pointerAim = canvasPoint(e); setHold(true); };
    cv.ontouchmove = (e) => { e.preventDefault(); if (state.holding) state.pointerAim = canvasPoint(e); };
    cv.ontouchend = () => { state.pointerAim = null; setHold(false); };

    document.addEventListener("keydown", (e) => {
      if (e.code === "Space") { e.preventDefault(); state.pointerAim = null; setHold(true); }
      if (e.key === "Escape") {
        $("#modal-raiders").classList.add("hidden");
        $("#modal-gallery").classList.add("hidden");
      }
    });
    document.addEventListener("keyup", (e) => {
      if (e.code === "Space") setHold(false);
    });

    $("#btn-raiders").onclick = openRaidersModal;
    $("#btn-close-raiders").onclick = () => $("#modal-raiders").classList.add("hidden");
    $("#btn-gallery").onclick = () => openGalleryModal(0);
    $("#btn-zoom-art").onclick = () => openGalleryModal(state.goldenFrames > 0 ? 2 : 0);
    $("#btn-close-gallery").onclick = () => $("#modal-gallery").classList.add("hidden");
    $("#btn-audio").onclick = () => {
      const m = Sound.toggle();
      $("#btn-audio").textContent = m ? "Audio: Muted" : "Audio: On";
    };
    $("#btn-restart").onclick = () => initTrial(trialIdx);
    $("#btn-next-trial").onclick = () => initTrial(trialIdx + 1);

    initTrial(0);
    requestAnimationFrame(step);
  });
})();
