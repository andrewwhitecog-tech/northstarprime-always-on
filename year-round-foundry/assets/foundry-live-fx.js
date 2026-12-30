/* NorthStar Prime — Pixel-True Live Emissive Color Font Animation Engine (All 77 Holiday Fonts)
 * Zero external dependencies. Inspects real rendered Color OpenType (sbix / OT-SVG) glyph pixels
 * on an offscreen canvas to locate each font's actual bulbs, trichomes, embers, sparks, and venom
 * droplets, animates them at 60 FPS, and exports transparent PNG or 3s looping WebM word plates. */
(function (global) {
  'use strict';

  function rgbToHsv(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const mx = Math.max(rn, gn, bn), mn = Math.min(rn, gn, bn);
    const d = mx - mn;
    let h = 0;
    if (d > 1e-5) {
      if (mx === rn) h = ((gn - bn) / d) % 6;
      else if (mx === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    const s = mx > 1e-5 ? (d / mx) * 255 : 0;
    return [h, s, mx * 255];
  }

  function hash2(x, y) {
    let n = Math.imul(x * 374761393 + y * 668265263, 1274126177);
    n = (n ^ (n >>> 13)) >>> 0;
    return (n % 10000) / 10000;
  }

  class FoundryLiveFX {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: true });
      this.opts = opts || {};
      this.text = 'DANKMAS!';
      this.fontFamily = 'Dankmas Lights Bush';
      this.fontSize = 86;
      this.mode = 'bulbs';       // 'bulbs' | 'trichome' | 'ember' | 'venom' | 'off'
      this.speed = 1.0;
      this.backdrop = 'obsidian'; // 'obsidian' | 'parchment' | 'transparent'
      this.enabled = true;
      this.hotspots = [];
      this.sparks = [];
      this.baseCanvas = document.createElement('canvas');
      this.baseCtx = this.baseCanvas.getContext('2d', { willReadFrequently: true });
      this.sweepCanvas = document.createElement('canvas');
      this.sweepCtx = this.sweepCanvas.getContext('2d');
      this.glyphBox = { x: 0, y: 0, w: 0, h: 0 };
      this.rafId = null;
      this.startTime = performance.now();
      this.exporting = false;
      this.ready = false;
    }

    setConfig(cfg) {
      let needsRebuild = false;
      if (cfg.text !== undefined && cfg.text !== this.text) { this.text = cfg.text; needsRebuild = true; }
      if (cfg.fontFamily !== undefined && cfg.fontFamily !== this.fontFamily) { this.fontFamily = cfg.fontFamily; needsRebuild = true; }
      if (cfg.fontSize !== undefined && cfg.fontSize !== this.fontSize) { this.fontSize = cfg.fontSize; needsRebuild = true; }
      if (cfg.mode !== undefined && cfg.mode !== this.mode) { this.mode = cfg.mode; needsRebuild = true; }
      if (cfg.speed !== undefined) this.speed = cfg.speed;
      if (cfg.backdrop !== undefined) this.backdrop = cfg.backdrop;
      if (cfg.enabled !== undefined) this.enabled = cfg.enabled;
      if (needsRebuild || !this.ready) {
        this.rebuildBase();
      }
      if (!this.rafId) this.start();
    }

    rebuildBase() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(320, Math.min(1120, Math.round(this.canvas.parentElement ? this.canvas.parentElement.clientWidth - 4 : 920)));
      const cssH = Math.max(150, Math.round(this.fontSize * 1.95 + 48));
      const W = Math.round(cssW * dpr);
      const H = Math.round(cssH * dpr);

      if (this.canvas.width !== W || this.canvas.height !== H) {
        this.canvas.width = W;
        this.canvas.height = H;
        this.canvas.style.width = cssW + 'px';
        this.canvas.style.height = cssH + 'px';
      }
      this.baseCanvas.width = W;
      this.baseCanvas.height = H;
      this.sweepCanvas.width = W;
      this.sweepCanvas.height = H;

      const bctx = this.baseCtx;
      bctx.clearRect(0, 0, W, H);
      const rawText = (this.text || 'NORTHSTAR').trim() || 'NORTHSTAR';
      const padX = Math.round(32 * dpr);
      let fs = Math.round(this.fontSize * dpr);
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillStyle = '#ffffff';
      bctx.font = `${fs}px "${this.fontFamily}", serif`;

      let m = bctx.measureText(rawText);
      const availW = W - padX * 2;
      if (m.width > availW && m.width > 0) {
        fs = Math.max(Math.round(24 * dpr), Math.floor(fs * (availW / m.width) * 0.96));
        bctx.font = `${fs}px "${this.fontFamily}", serif`;
        m = bctx.measureText(rawText);
      }

      // Draw crisp Color OpenType glyphs onto transparent baseCanvas
      bctx.fillText(rawText, W / 2, H / 2 + fs * 0.04);

      this.dpr = dpr;
      this.extractHotspots(W, H, dpr);
      this.ready = true;
    }

    extractHotspots(W, H, dpr) {
      const img = this.baseCtx.getImageData(0, 0, W, H).data;
      const step = Math.max(2, Math.round(3 * dpr));
      const gw = Math.ceil(W / step);
      const gh = Math.ceil(H / step);
      const mask = new Uint8Array(gw * gh);
      const rgbGrid = new Uint8Array(gw * gh * 3);
      const mode = this.mode;

      let minX = W, maxX = 0, minY = H, maxY = 0;
      const brightCandidates = [];
      const edgeTopCandidates = [];

      for (let gy = 0; gy < gh; gy++) {
        const y = Math.min(H - 1, gy * step);
        for (let gx = 0; gx < gw; gx++) {
          const x = Math.min(W - 1, gx * step);
          const idx = (y * W + x) * 4;
          const a = img[idx + 3];
          if (a < 45) continue;

          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;

          const r = img[idx], g = img[idx + 1], b = img[idx + 2];
          const [h, s, v] = rgbToHsv(r, g, b);
          const gi = gy * gw + gx;
          rgbGrid[gi * 3] = r;
          rgbGrid[gi * 3 + 1] = g;
          rgbGrid[gi * 3 + 2] = b;

          let hit = false;
          if (mode === 'bulbs') {
            const isFoliage = (h >= 55 && h <= 155 && v < 212);
            hit = (v > 202) || (v > 142 && s > 130 && !isFoliage);
          } else if (mode === 'trichome') {
            hit = (v > 206) || (v > 175 && s > 140);
          } else if (mode === 'ember') {
            const warmFire = (r > 168 && r > b + 38 && v > 158);
            const cyanSpark = (b > 175 && g > 168 && v > 192);
            hit = warmFire || cyanSpark || (v > 224);
          } else if (mode === 'venom') {
            const bioGreen = (h >= 68 && h <= 165 && s > 105 && v > 120);
            const bioRuby = ((h <= 25 || h >= 325) && s > 125 && v > 130);
            hit = bioGreen || bioRuby || (v > 215);
          }

          if (hit) mask[gi] = 1;
          if (v > 155 && (gx + gy) % 3 === 0) {
            brightCandidates.push({ x, y, r, g, b, v });
          }
          if (gy > 0 && img[(Math.max(0, y - step) * W + x) * 4 + 3] < 30 && a > 120 && gx % 2 === 0) {
            edgeTopCandidates.push({ x, y, r, g, b });
          }
        }
      }

      if (maxX <= minX || maxY <= minY) {
        this.glyphBox = { x: 0, y: 0, w: W, h: H };
        this.hotspots = [];
        this.sparks = [];
        return;
      }
      this.glyphBox = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };

      // Fast connected-component clustering on downsampled grid
      const visited = new Uint8Array(gw * gh);
      const hotspots = [];
      const queue = new Int32Array(gw * gh);

      for (let i = 0; i < gw * gh; i++) {
        if (!mask[i] || visited[i]) continue;
        let qh = 0, qt = 0;
        queue[qt++] = i;
        visited[i] = 1;
        let sx = 0, sy = 0, cnt = 0;
        let bestV = -1, br = 255, bg = 240, bb = 200;

        while (qh < qt) {
          const cur = queue[qh++];
          const cx = cur % gw, cy = (cur / gw) | 0;
          sx += cx; sy += cy; cnt++;
          const r = rgbGrid[cur * 3], g = rgbGrid[cur * 3 + 1], b = rgbGrid[cur * 3 + 2];
          const score = Math.max(r, g, b) + (Math.max(r, g, b) - Math.min(r, g, b)) * 0.45;
          if (score > bestV) { bestV = score; br = r; bg = g; bb = b; }

          for (let dy = -1; dy <= 1; dy++) {
            const ny = cy + dy;
            if (ny < 0 || ny >= gh) continue;
            for (let dx = -1; dx <= 1; dx++) {
              const nx = cx + dx;
              if (nx < 0 || nx >= gw) continue;
              const ni = ny * gw + nx;
              if (mask[ni] && !visited[ni]) {
                visited[ni] = 1;
                queue[qt++] = ni;
              }
            }
          }
        }

        if (cnt < 2 && mode === 'bulbs') continue;
        if (cnt > 280) {
          // Sub-sample large glowing bands into spaced sparkling nodes so blooms stay crisp, never muddy
          const stride = Math.max(3, Math.floor(Math.sqrt(cnt) / 3));
          for (let k = 0; k < qt; k += stride * 3) {
            const cur = queue[k];
            const px = (cur % gw) * step + step * 0.5;
            const py = ((cur / gw) | 0) * step + step * 0.5;
            const hval = hash2(Math.round(px), Math.round(py));
            hotspots.push({
              x: px, y: py,
              r: (6 + hval * 8) * dpr,
              col: [Math.min(255, rgbGrid[cur * 3] * 1.15), Math.min(255, rgbGrid[cur * 3 + 1] * 1.15), Math.min(255, rgbGrid[cur * 3 + 2] * 1.15)],
              phase: hval * Math.PI * 2,
              freq: 1.0 + hash2(Math.round(py), Math.round(px)) * 1.4,
            });
          }
          continue;
        }

        const px = (sx / cnt) * step + step * 0.5;
        const py = (sy / cnt) * step + step * 0.5;
        const rad = Math.max(5.5 * dpr, Math.min(22 * dpr, Math.sqrt(cnt) * step * 0.85));
        const hval = hash2(Math.round(px), Math.round(py));
        hotspots.push({
          x: px, y: py,
          r: rad,
          col: [Math.min(255, br * 1.18), Math.min(255, bg * 1.18), Math.min(255, bb * 1.18)],
          phase: hval * Math.PI * 2,
          freq: 1.1 + hash2(Math.round(py) + 17, Math.round(px) + 31) * 1.35,
        });
      }

      // Cap total hotspots cleanly for silky 60fps across mobile & desktop
      if (hotspots.length > 110) {
        hotspots.sort((a, b) => b.r - a.r);
        hotspots.length = 110;
      }

      // Fallback seed if a dark font had very few bright hotspots
      if (hotspots.length < 12 && brightCandidates.length > 0) {
        brightCandidates.sort((a, b) => b.v - a.v);
        const take = Math.min(28, brightCandidates.length);
        const stride = Math.max(1, Math.floor(brightCandidates.length / take));
        for (let i = 0; i < brightCandidates.length && hotspots.length < 30; i += stride) {
          const c = brightCandidates[i];
          const hval = hash2(c.x, c.y);
          hotspots.push({
            x: c.x, y: c.y,
            r: (7 + hval * 6) * dpr,
            col: [Math.min(255, c.r * 1.2), Math.min(255, c.g * 1.2), Math.min(255, c.b * 1.2)],
            phase: hval * Math.PI * 2,
            freq: 1.0 + hval * 1.4,
          });
        }
      }

      // Seed floating ember/magic particles for ember & venom modes
      const sparks = [];
      const srcPool = edgeTopCandidates.length >= 10 ? edgeTopCandidates : brightCandidates;
      const nSparks = Math.min(26, srcPool.length);
      for (let i = 0; i < nSparks; i++) {
        const p = srcPool[Math.floor((i * srcPool.length) / Math.max(1, nSparks))];
        const h1 = hash2(p.x + i * 7, p.y);
        sparks.push({
          x: p.x, y: p.y,
          col: mode === 'ember' ? [255, Math.round(145 + h1 * 90), 40] : [Math.min(255, p.r + 45), Math.min(255, p.g + 45), Math.min(255, p.b + 45)],
          phase: h1,
          speed: 0.35 + h1 * 0.55,
          drift: (h1 - 0.5) * 26 * dpr,
          size: (1.6 + h1 * 2.4) * dpr,
        });
      }

      this.hotspots = hotspots;
      this.sparks = sparks;
    }

    drawStar(ctx, x, y, len, colStr, alpha) {
      if (alpha <= 0.03) return;
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.strokeStyle = colStr;
      ctx.lineWidth = Math.max(1.2, len * 0.09);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
      ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
      ctx.stroke();
      ctx.beginPath();
      ctx.lineWidth = Math.max(0.8, len * 0.05);
      const d = len * 0.52;
      ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d);
      ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d);
      ctx.stroke();
      ctx.restore();
    }

    renderFrame(tSec, transparentOverride) {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const dpr = this.dpr || 1;
      const t = tSec * this.speed;
      ctx.clearRect(0, 0, W, H);

      // Subtle grounded drop shadow when on a solid stage (never muddies transparent export!)
      ctx.save();
      if (!transparentOverride && this.backdrop !== 'transparent') {
        ctx.shadowColor = this.backdrop === 'parchment' ? 'rgba(56, 28, 10, 0.34)' : 'rgba(6, 2, 1, 0.85)';
        ctx.shadowBlur = 14 * dpr;
        ctx.shadowOffsetY = 7 * dpr;
      }
      ctx.drawImage(this.baseCanvas, 0, 0);
      ctx.restore();

      if (!this.enabled || this.mode === 'off' || this.hotspots.length === 0) return;

      const mode = this.mode;
      const hs = this.hotspots;

      // 1. For blinking bulbs: dim OFF-phase bulbs slightly right inside the letter so ON/OFF contrast pops!
      if (mode === 'bulbs') {
        ctx.save();
        ctx.globalCompositeOperation = 'source-atop';
        for (let i = 0; i < hs.length; i++) {
          const b = hs[i];
          const wave = 0.5 + 0.5 * Math.sin(2 * Math.PI * b.freq * t + b.phase);
          const on = Math.max(0, Math.min(1, (wave - 0.28) / 0.46));
          const offAmt = (1 - on * on * (3 - 2 * on)) * 0.56;
          if (offAmt > 0.04) {
            const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 1.15);
            grad.addColorStop(0, `rgba(12, 8, 6, ${offAmt.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(12, 8, 6, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r * 1.15, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 2. For trichome / venom: traveling iridescent / bioluminescent sheen sweep clipped strictly to glyphs
      if (mode === 'trichome' || mode === 'venom') {
        const sctx = this.sweepCtx;
        sctx.clearRect(0, 0, W, H);
        sctx.globalCompositeOperation = 'source-over';
        sctx.drawImage(this.baseCanvas, 0, 0);
        sctx.globalCompositeOperation = 'source-in';
        const bx = this.glyphBox.x, bw = Math.max(100, this.glyphBox.w);
        const sweepPos = bx - bw * 0.35 + ((t * 0.38) % 1) * (bw * 1.7);
        const sw = bw * 0.26;
        const grad = sctx.createLinearGradient(sweepPos - sw, 0, sweepPos + sw, H * 0.55);
        if (mode === 'trichome') {
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(0.35, 'rgba(120,240,255,0.22)');
          grad.addColorStop(0.5, 'rgba(255,250,220,0.44)');
          grad.addColorStop(0.65, 'rgba(255,130,240,0.22)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
        } else {
          grad.addColorStop(0, 'rgba(120,255,80,0)');
          grad.addColorStop(0.5, 'rgba(175,255,110,0.34)');
          grad.addColorStop(1, 'rgba(120,255,80,0)');
        }
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(this.sweepCanvas, 0, 0);
        ctx.restore();
      }

      // 3. Additive emissive blooms + crisp star glints at each real detected hotspot!
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < hs.length; i++) {
        const b = hs[i];
        const [r, g, bl] = b.col;
        let inten = 0;
        let starScale = 1.0;

        if (mode === 'bulbs') {
          const wave = 0.5 + 0.5 * Math.sin(2 * Math.PI * b.freq * t + b.phase);
          const u = Math.max(0, Math.min(1, (wave - 0.28) / 0.46));
          inten = u * u * (3 - 2 * u);
          starScale = 1.35;
        } else if (mode === 'trichome') {
          const pulse = Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * (b.freq * 1.15) * t + b.phase), 4);
          inten = pulse * 0.95;
          starScale = 1.65;
        } else if (mode === 'ember') {
          const f1 = Math.sin(2 * Math.PI * (b.freq * 1.6) * t + b.phase);
          const f2 = Math.sin(2 * Math.PI * (b.freq * 3.1) * t + b.phase * 1.9);
          inten = Math.max(0.18, Math.min(1, 0.58 + 0.28 * f1 + 0.16 * f2));
          starScale = 0.9;
        } else if (mode === 'venom') {
          const wave = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.72 * t - (b.x / Math.max(120, this.glyphBox.w)) * 5.2 + b.phase * 0.35);
          inten = 0.15 + 0.75 * Math.pow(wave, 1.8);
          starScale = 0.85;
        }

        if (inten < 0.05) continue;
        const rad = b.r * (mode === 'bulbs' ? 2.25 : mode === 'ember' ? 2.0 : 1.75);
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
        const coreA = Math.min(0.88, inten * (mode === 'bulbs' ? 0.82 : 0.65));
        const midA = Math.min(0.62, inten * (mode === 'bulbs' ? 0.55 : 0.42));
        grad.addColorStop(0, `rgba(255, 252, 236, ${coreA.toFixed(3)})`);
        grad.addColorStop(0.32, `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(bl)}, ${midA.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(bl)}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
        ctx.fill();

        if ((mode === 'bulbs' || mode === 'trichome') && inten > 0.32) {
          this.drawStar(ctx, b.x, b.y, b.r * starScale * (0.55 + 0.55 * inten),
            `rgb(${Math.round((r + 255) * 0.5)}, ${Math.round((g + 255) * 0.5)}, ${Math.round((bl + 255) * 0.5)})`,
            inten * (mode === 'trichome' ? 0.92 : 0.72));
        }
      }

      // 4. Floating sparks / ember wisps for ember & venom modes
      if ((mode === 'ember' || mode === 'venom') && this.sparks.length > 0) {
        for (let i = 0; i < this.sparks.length; i++) {
          const sp = this.sparks[i];
          const life = (t * sp.speed + sp.phase) % 1;
          const fade = Math.sin(life * Math.PI);
          const dir = mode === 'ember' ? -1 : 1;
          const sx = sp.x + Math.sin(life * Math.PI * 2 + sp.phase * 6) * sp.drift * 0.45;
          const sy = sp.y + dir * life * (mode === 'ember' ? 38 * dpr : 18 * dpr);
          const sr = sp.size * (1.2 - life * 0.5);
          const [r, g, bl] = sp.col;
          const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 3.0);
          sg.addColorStop(0, `rgba(255, 250, 220, ${(fade * 0.9).toFixed(3)})`);
          sg.addColorStop(0.4, `rgba(${r}, ${g}, ${bl}, ${(fade * 0.65).toFixed(3)})`);
          sg.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sx, sy, sr * 3.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    start() {
      if (this.rafId) return;
      const loop = (now) => {
        if (!this.exporting) {
          this.renderFrame((now - this.startTime) / 1000, false);
        }
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    exportTransparentPNG(filename) {
      this.renderFrame((performance.now() - this.startTime) / 1000, true);
      const url = this.canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || 'northstar-wordplate.png';
      a.click();
    }

    async exportAnimatedWebM(filename, durationMs, onStatus) {
      if (this.exporting) return;
      if (typeof MediaRecorder === 'undefined' || !this.canvas.captureStream) {
        if (onStatus) onStatus('WebM recording not supported in this browser — saved PNG instead.');
        this.exportTransparentPNG((filename || 'northstar-wordplate').replace(/\.webm$/i, '.png'));
        return;
      }
      const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
      const mimeType = mimeTypes.find(m => MediaRecorder.isTypeSupported(m)) || '';
      if (!mimeType) {
        if (onStatus) onStatus('WebM codec unavailable — saved transparent PNG instead.');
        this.exportTransparentPNG((filename || 'northstar-wordplate').replace(/\.webm$/i, '.png'));
        return;
      }
      this.exporting = true;
      const chunks = [];
      const stream = this.canvas.captureStream(30);
      const rec = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6000000 });
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      const done = new Promise((resolve) => { rec.onstop = resolve; });
      const dur = durationMs || 3000;
      const t0 = performance.now();
      rec.start();
      if (onStatus) onStatus('Recording 3s transparent WebM...');

      const pump = () => {
        const elapsed = performance.now() - t0;
        this.renderFrame(elapsed / 1000, true);
        if (elapsed < dur) {
          requestAnimationFrame(pump);
        } else {
          rec.stop();
        }
      };
      requestAnimationFrame(pump);
      await done;
      this.exporting = false;
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || 'northstar-animated-wordplate.webm';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      if (onStatus) onStatus(`Saved ${filename} (${(blob.size / 1024).toFixed(0)} KB transparent WebM)!`);
    }
  }

  global.FoundryLiveFX = FoundryLiveFX;
})(window);
