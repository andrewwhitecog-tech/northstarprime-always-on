/*!
 * VorathHoloRain SDK v2.2 (NorthStar Prime / VORATH DNA §7bp)
 * Drop-in zero-dependency WebGL2 holographic digital rain engine:
 *  - Authentic 1999 stationary-grid CRT phosphor decay & in-place glyph mutation
 *  - 3-plane volumetric Z-depth parallax + 5-pass Gaussian bloom + ACES filmic tone map
 *  - Physical thin-film anodized-titanium interference + pointer foil tilt + RGB dispersion
 *  - Real-time Web Audio FFT reactivity (Sub-bass tilt/pulse, 3 kHz vocal formant wave, snare sparks)
 *  - Transparent alpha + border-curtain frame mode for OBS / Twitch Browser Sources
 *  - 5 Optical Finishes + 4 Procedural Zero-Font Glyph Lexicons + Rule 29 Iris Refraction Lens
 *
 * Usage:
 *   const rain = VorathHoloRain.mount(canvas, { mode: 0, lexicon: "hybrid", transparent: false });
 *   rain.setState({ mode: 2, eyeLens: 0.45 });
 *   await rain.connectMic(); // or rain.connectAudioElement(audioEl)
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VorathHoloRain = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const PISANO_24 = [0,1,1,2,3,5,8,4,3,7,1,8,0,8,8,7,6,4,1,5,6,2,8,1];
  const FINISH_NAMES = ["Holo Titanium", "Oil-Slick Bismuth", "Lycurgus Dichroic", "Velvet Oracle", "1999 CRT Reference"];
  const LEX_NAMES = { hybrid: "Vorath Hybrid", vorathic: "Vorathic Pure", katakana: "Mirrored Kana", pisano: "Pisano Loom" };

  function pigpenSpec(idx) {
    idx = ((idx % 26) + 26) % 26;
    if (idx < 18) {
      const dot = idx >= 9, k = idx % 9;
      return { kind: "grid", dot, top: Math.floor(k / 3) > 0, bottom: Math.floor(k / 3) < 2, left: (k % 3) > 0, right: (k % 3) < 2 };
    }
    return { kind: "x", dot: idx >= 22, dir: (idx - 18) % 4 };
  }

  const KANA_STROKES = [
    [[26,22,74,22],[52,22,46,66,32,84]], [[28,24,72,24],[72,24,62,48],[48,40,46,84]],
    [[24,34,76,34],[54,18,54,84],[54,48,30,74]], [[24,28,74,28],[24,52,78,52],[60,28,54,72,34,84]],
    [[28,24,70,24],[70,24,70,76],[28,76,70,76]], [[30,22,30,66],[66,22,66,82],[30,44,66,44]],
    [[24,30,74,30],[74,30,66,80],[46,16,44,82]], [[26,38,76,38],[56,18,56,82],[26,64,76,64]],
    [[34,20,34,78],[64,20,64,82],[34,26,64,26]], [[26,26,74,26],[26,52,70,52],[48,26,48,82],[26,82,76,82]],
    [[30,22,72,22],[72,22,46,56],[36,46,72,82]], [[26,22,74,22],[50,22,36,80],[50,48,74,78]],
    [[28,26,72,26],[36,26,36,56],[72,26,66,74,40,84]], [[26,24,74,24],[54,24,54,82],[30,46,72,46],[30,68,72,68]],
    [[28,18,28,82],[28,44,72,58],[58,20,74,30]], [[26,26,74,26],[46,26,46,82],[26,56,74,56]],
    [[32,20,32,82],[64,20,64,82],[32,52,64,52],[24,20,74,20]], [[28,28,72,28],[72,28,50,62],[28,78,76,78]],
    [[24,28,76,28],[50,28,50,82],[26,52,46,44],[54,44,74,52]], [[28,24,68,24],[68,24,68,78],[28,50,68,50]],
    [[32,20,26,78],[66,20,60,82],[30,48,64,48]], [[26,22,74,22],[30,44,70,44],[50,22,50,66,30,84]],
    [[26,34,74,34],[74,34,54,78],[42,18,40,56]], [[24,24,76,24],[50,24,50,80],[26,78,74,78]]
  ];

  function drawVorathicGlyph(ctx, idx, cx, cy, r, accentMode) {
    const k = idx % 16;
    ctx.beginPath();
    if (k === 0) {
      ctx.moveTo(cx - r * 0.78, cy); ctx.quadraticCurveTo(cx, cy - r * 0.62, cx + r * 0.78, cy);
      ctx.quadraticCurveTo(cx, cy + r * 0.62, cx - r * 0.78, cy);
      ctx.moveTo(cx, cy - r * 0.88); ctx.lineTo(cx, cy - r * 0.34);
      ctx.moveTo(cx, cy + r * 0.34); ctx.lineTo(cx, cy + r * 0.88);
    } else if (k === 1) {
      ctx.moveTo(cx, cy - r * 0.84); ctx.lineTo(cx + r * 0.74, cy + r * 0.64); ctx.lineTo(cx - r * 0.74, cy + r * 0.64); ctx.closePath();
      ctx.moveTo(cx - r * 0.36, cy + r * 0.08); ctx.lineTo(cx + r * 0.36, cy + r * 0.08);
    } else if (k === 2) {
      ctx.moveTo(cx - r * 0.56, cy - r * 0.82); ctx.lineTo(cx + r * 0.56, cy - r * 0.82);
      ctx.lineTo(cx + r * 0.56, cy + r * 0.24); ctx.lineTo(cx - r * 0.12, cy + r * 0.82);
      ctx.moveTo(cx - r * 0.56, cy - r * 0.22); ctx.lineTo(cx + r * 0.28, cy - r * 0.22);
      ctx.moveTo(cx - r * 0.56, cy + r * 0.34); ctx.lineTo(cx + r * 0.18, cy + r * 0.34);
    } else if (k === 3) {
      ctx.moveTo(cx - r * 0.55, cy - r * 0.84); ctx.quadraticCurveTo(cx + r * 0.82, cy - r * 0.18, cx - r * 0.45, cy + r * 0.84);
      ctx.moveTo(cx - r * 0.62, cy); ctx.lineTo(cx + r * 0.68, cy - r * 0.32);
    } else if (k === 4) {
      ctx.moveTo(cx, cy - r * 0.86); ctx.lineTo(cx + r * 0.56, cy - r * 0.26); ctx.lineTo(cx, cy + r * 0.18);
      ctx.lineTo(cx - r * 0.56, cy - r * 0.26); ctx.closePath();
      ctx.moveTo(cx - r * 0.52, cy + r * 0.42); ctx.lineTo(cx, cy + r * 0.86); ctx.lineTo(cx + r * 0.52, cy + r * 0.42);
    } else if (k === 5) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
        const px = cx + Math.cos(a) * r * 0.72, py = cy + Math.sin(a) * r * 0.72;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.moveTo(cx, cy - r * 0.72); ctx.lineTo(cx, cy + r * 0.72);
    } else if (k === 6) {
      ctx.moveTo(cx - r * 0.48, cy - r * 0.82); ctx.lineTo(cx - r * 0.48, cy + r * 0.82);
      ctx.moveTo(cx - r * 0.48, cy - r * 0.48);
      ctx.bezierCurveTo(cx + r * 0.75, cy - r * 0.65, cx + r * 0.75, cy + r * 0.25, cx - r * 0.12, cy + r * 0.18);
      ctx.moveTo(cx + r * 0.12, cy + r * 0.45); ctx.lineTo(cx + r * 0.62, cy + r * 0.82);
    } else if (k === 7) {
      ctx.moveTo(cx - r * 0.58, cy - r * 0.76); ctx.lineTo(cx + r * 0.58, cy - r * 0.76);
      ctx.lineTo(cx + r * 0.34, cy + r * 0.76); ctx.lineTo(cx - r * 0.34, cy + r * 0.76); ctx.closePath();
      ctx.moveTo(cx - r * 0.74, cy); ctx.lineTo(cx + r * 0.74, cy);
    } else if (k === 8) {
      ctx.arc(cx, cy, r * 0.68, -Math.PI * 0.75, Math.PI * 0.45);
      ctx.moveTo(cx - r * 0.72, cy + r * 0.58); ctx.lineTo(cx + r * 0.72, cy - r * 0.58);
    } else if (k === 9) {
      ctx.moveTo(cx - r * 0.58, cy - r * 0.78); ctx.lineTo(cx + r * 0.58, cy - r * 0.78);
      ctx.moveTo(cx - r * 0.58, cy + r * 0.78); ctx.lineTo(cx + r * 0.58, cy + r * 0.78);
      ctx.moveTo(cx - r * 0.52, cy + r * 0.78); ctx.lineTo(cx + r * 0.52, cy - r * 0.78);
      ctx.moveTo(cx - r * 0.58, cy - r * 0.78); ctx.lineTo(cx - r * 0.58, cy + r * 0.08);
      ctx.moveTo(cx + r * 0.58, cy - r * 0.08); ctx.lineTo(cx + r * 0.58, cy + r * 0.78);
    } else if (k === 10) {
      ctx.moveTo(cx, cy - r * 0.84); ctx.lineTo(cx, cy + r * 0.84);
      ctx.moveTo(cx - r * 0.64, cy - r * 0.42); ctx.lineTo(cx, cy + r * 0.14); ctx.lineTo(cx + r * 0.64, cy - r * 0.42);
      ctx.moveTo(cx - r * 0.44, cy + r * 0.64); ctx.lineTo(cx + r * 0.44, cy + r * 0.64);
    } else if (k === 11) {
      ctx.rect(cx - r * 0.56, cy - r * 0.56, r * 1.12, r * 1.12);
      ctx.moveTo(cx, cy - r * 0.88); ctx.lineTo(cx, cy - r * 0.56);
      ctx.moveTo(cx - r * 0.56, cy); ctx.lineTo(cx + r * 0.56, cy);
    } else if (k === 12) {
      ctx.arc(cx, cy - r * 0.24, r * 0.42, 0, Math.PI * 2);
      ctx.moveTo(cx - r * 0.22, cy + r * 0.14); ctx.lineTo(cx - r * 0.44, cy + r * 0.82);
      ctx.lineTo(cx + r * 0.44, cy + r * 0.82); ctx.lineTo(cx + r * 0.22, cy + r * 0.14);
    } else if (k === 13) {
      ctx.moveTo(cx - r * 0.64, cy - r * 0.66); ctx.lineTo(cx + r * 0.64, cy - r * 0.66);
      ctx.moveTo(cx - r * 0.42, cy - r * 0.66); ctx.lineTo(cx - r * 0.42, cy + r * 0.72);
      ctx.moveTo(cx + r * 0.42, cy - r * 0.66); ctx.lineTo(cx + r * 0.10, cy + r * 0.78);
      ctx.moveTo(cx - r * 0.68, cy + r * 0.04); ctx.lineTo(cx + r * 0.68, cy + r * 0.04);
    } else if (k === 14) {
      ctx.moveTo(cx - r * 0.62, cy - r * 0.58); ctx.lineTo(cx, cy - r * 0.02); ctx.lineTo(cx + r * 0.62, cy - r * 0.58);
      ctx.moveTo(cx - r * 0.62, cy + r * 0.06); ctx.lineTo(cx, cy + r * 0.62); ctx.lineTo(cx + r * 0.62, cy + r * 0.06);
      ctx.moveTo(cx, cy - r * 0.84); ctx.lineTo(cx, cy + r * 0.84);
    } else {
      ctx.moveTo(cx - r * 0.68, cy - r * 0.74); ctx.lineTo(cx, cy + r * 0.26); ctx.lineTo(cx + r * 0.68, cy - r * 0.74);
      ctx.moveTo(cx, cy + r * 0.26); ctx.lineTo(cx, cy + r * 0.84);
      ctx.moveTo(cx - r * 0.46, cy + r * 0.84); ctx.lineTo(cx + r * 0.46, cy + r * 0.84);
    }
    ctx.stroke();
    if (accentMode && (k % 2 === 0)) {
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPigpenTile(ctx, letterIdx, cx, cy, r, drawAccentOnly) {
    const s = pigpenSpec(letterIdx);
    const x0 = cx - r * 0.66, y0 = cy - r * 0.66, x1 = cx + r * 0.66, y1 = cy + r * 0.66;
    if (!drawAccentOnly) {
      ctx.beginPath();
      if (s.kind === "grid") {
        if (s.top)    { ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); }
        if (s.bottom) { ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); }
        if (s.left)   { ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); }
        if (s.right)  { ctx.moveTo(x1, y0); ctx.lineTo(x1, y1); }
      } else {
        if (s.dir === 0) { ctx.moveTo(x0, y0); ctx.lineTo(cx, y1); ctx.lineTo(x1, y0); }
        if (s.dir === 1) { ctx.moveTo(x0, y0); ctx.lineTo(x1, cy); ctx.lineTo(x0, y1); }
        if (s.dir === 2) { ctx.moveTo(x1, y0); ctx.lineTo(x0, cy); ctx.lineTo(x1, y1); }
        if (s.dir === 3) { ctx.moveTo(x0, y1); ctx.lineTo(cx, y0); ctx.lineTo(x1, y1); }
      }
      ctx.stroke();
    }
    if (s.dot && drawAccentOnly) {
      let dx = cx, dy = cy;
      if (s.kind === "x") {
        dx = s.dir === 1 ? cx - r * 0.22 : s.dir === 2 ? cx + r * 0.22 : cx;
        dy = s.dir === 0 ? cy - r * 0.22 : s.dir === 3 ? cy + r * 0.22 : cy;
      }
      ctx.beginPath(); ctx.arc(dx, dy, r * 0.19, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawMirroredKanaTile(ctx, idx, x, y, cellSize) {
    const strokes = KANA_STROKES[idx % KANA_STROKES.length];
    ctx.save();
    ctx.translate(x + cellSize, y);
    ctx.scale(-1, 1);
    const sc = cellSize / 100;
    ctx.beginPath();
    for (const st of strokes) {
      ctx.moveTo(st[0] * sc, st[1] * sc);
      if (st.length === 4) ctx.lineTo(st[2] * sc, st[3] * sc);
      else if (st.length === 6) ctx.quadraticCurveTo(st[2] * sc, st[3] * sc, st[4] * sc, st[5] * sc);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawNumeralTile(ctx, digit, cx, cy, cellSize, mirrored) {
    ctx.save();
    ctx.translate(cx, cy);
    if (mirrored) ctx.scale(-1, 1);
    ctx.font = "700 " + Math.round(cellSize * 0.68) + "px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(digit), 0, 2);
    ctx.restore();
  }

  function buildGlyphAtlas(lexicon) {
    const size = 1024, grid = 8, cell = size / grid;
    const out = document.createElement("canvas");
    out.width = out.height = size;
    const ctx = out.getContext("2d");
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, size, size);
    ctx.globalCompositeOperation = "lighter";

    function renderPass(color, isAccent, lineW, blurPx) {
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color;
      ctx.lineWidth = lineW; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.shadowColor = color; ctx.shadowBlur = blurPx;
      for (let i = 0; i < 64; i++) {
        const col = i % grid, row = Math.floor(i / grid);
        const x = col * cell, y = row * cell;
        const cx = x + cell * 0.5, cy = y + cell * 0.5, r = cell * 0.34;
        ctx.save();
        ctx.beginPath(); ctx.rect(x + 8, y + 8, cell - 16, cell - 16); ctx.clip();
        if (lexicon === "vorathic") {
          if (i < 26) drawPigpenTile(ctx, i, cx, cy, r, isAccent);
          else if (i < 50) drawVorathicGlyph(ctx, i - 26, cx, cy, r, isAccent);
          else if (!isAccent) drawNumeralTile(ctx, PISANO_24[i % 24], cx, cy, cell * 0.86, false);
        } else if (lexicon === "katakana") {
          if (i < 48) { if (!isAccent) drawMirroredKanaTile(ctx, i, x + cell * 0.08, y + cell * 0.08, cell * 0.84); }
          else if (!isAccent) drawNumeralTile(ctx, i % 10, cx, cy, cell * 0.86, true);
        } else if (lexicon === "pisano") {
          if (i < 26) drawPigpenTile(ctx, i, cx, cy, r, isAccent);
          else if (i < 50) { if (!isAccent) drawNumeralTile(ctx, PISANO_24[i - 26], cx, cy, cell * 0.86, false); }
          else drawPigpenTile(ctx, (i * 3) % 26, cx, cy, r, isAccent);
        } else {
          if (i < 22) { if (!isAccent) drawMirroredKanaTile(ctx, i, x + cell * 0.08, y + cell * 0.08, cell * 0.84); }
          else if (i < 40) drawPigpenTile(ctx, i - 22, cx, cy, r, isAccent);
          else if (i < 56) drawVorathicGlyph(ctx, i - 40, cx, cy, r, isAccent);
          else if (!isAccent) drawNumeralTile(ctx, PISANO_24[(i - 56) * 3 % 24], cx, cy, cell * 0.86, true);
        }
        ctx.restore();
      }
      ctx.restore();
    }
    renderPass("#ff0000", false, 7.2, 0);
    renderPass("#00ff00", false, 8.6, 10);
    renderPass("#0000ff", true, 0.1, 3);
    return out;
  }

  const QUAD_VS = `#version 300 es
  in vec2 aPos; out vec2 vUv;
  void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

  const RAIN_FS = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 fragColor;
  uniform sampler2D uAtlas;
  uniform vec2 uRes;
  uniform float uTime;
  uniform int uMode;
  uniform vec2 uTilt;
  uniform float uFoil;
  uniform float uEyeLens;
  uniform float uLycurgus;
  uniform vec3 uAudio;       // x=sub-bass, y=mid/3kHz vocal formant, z=high/snare transient
  uniform int uTransparent;  // 1 = transparent background for OBS / overlay compositing
  uniform int uFrameOnly;    // 1 = border curtain mask leaving center open for facecam/content

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  float h11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
  float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

  vec3 thinFilm(float opd) {
    vec3 c = 0.5 + 0.5 * cos(TAU * (opd * vec3(1.00, 1.13, 1.27) + vec3(0.00, 0.33, 0.67)));
    float luma = dot(c, vec3(0.299, 0.587, 0.114));
    return clamp(mix(vec3(luma), c, 1.38), 0.0, 1.0);
  }
  vec3 bismuthFilm(float opd) {
    vec3 c = 0.5 + 0.5 * cos(TAU * (opd * vec3(1.08, 0.94, 1.34) + vec3(0.14, 0.52, 0.80)));
    c = pow(clamp(c, 0.0, 1.0), vec3(0.85, 0.92, 0.78));
    float luma = dot(c, vec3(0.299, 0.587, 0.114));
    return clamp(mix(vec3(luma), c, 1.48), 0.0, 1.0);
  }
  vec3 sampleGlyph(float glyphIdx, vec2 cellUv) {
    float mx = smoothstep(0.01, 0.06, cellUv.x) * smoothstep(0.99, 0.94, cellUv.x);
    float my = smoothstep(0.01, 0.06, cellUv.y) * smoothstep(0.99, 0.94, cellUv.y);
    float b = mx * my;
    if (b <= 0.001) return vec3(0.0);
    float idx = mod(floor(glyphIdx), 64.0);
    vec2 tile = vec2(mod(idx, 8.0), floor(idx / 8.0));
    vec2 padUv = mix(vec2(0.07), vec2(0.93), clamp(cellUv, 0.0, 1.0));
    return texture(uAtlas, (tile + padUv) / 8.0).rgb * b;
  }

  vec3 evalRainPlane(vec2 uv, float cols, float speedMul, float depthScale, float planeSeed, float dispStrength) {
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 gridDims = vec2(cols, cols / aspect * 0.76);
    float bass = uAudio.x, mid = uAudio.y, high = uAudio.z;

    vec2 dynTilt = uTilt + vec2(sin(uTime * 1.4) * bass * 0.28, cos(uTime * 1.1) * bass * 0.22);
    vec2 pUv = uv + dynTilt * (0.018 * (depthScale - 0.85));

    float irisRingGlow = 0.0;
    float pupilMask = 1.0;
    float effEye = clamp(uEyeLens + bass * 0.25, 0.0, 1.0);
    if (effEye > 0.01 && uFrameOnly == 0) {
      vec2 center = vec2(0.5, 0.5) + dynTilt * 0.035;
      vec2 d = (pUv - center) * vec2(aspect, 1.0);
      float r = length(d * vec2(0.86, 1.24));
      float lens = exp(-r * r * 14.0) * effEye;
      float ring = exp(-pow((r - (0.24 + bass * 0.045)) / 0.048, 2.0)) * effEye;
      float ang = atan(d.y, d.x);
      vec2 bend = normalize(d + 1e-4) * (0.036 * ring) + vec2(-d.y, d.x) * (0.08 * lens);
      pUv -= bend / vec2(aspect, 1.0);
      irisRingGlow = ring * (0.65 + 0.35 * sin(ang * 3.0 + log(max(r, 0.02)) * 4.0 - uTime * (1.6 + bass * 2.0)));
      pupilMask = mix(1.0, smoothstep(0.055, 0.145, r), effEye * 0.72);
    }

    vec2 gPos = pUv * gridDims;
    vec2 cellId = floor(gPos);
    vec2 cellUv = fract(gPos);
    cellUv.y = 1.0 - cellUv.y;

    float colId = cellId.x;
    float rowDown = (gridDims.y - 1.0) - cellId.y;
    float rCol1 = h11(colId * 1.37 + planeSeed * 17.1);
    float rCol2 = h11(colId * 2.91 + planeSeed * 43.7);
    float rCol3 = h11(colId * 5.13 + planeSeed * 89.3);
    if (planeSeed > 2.5 && rCol3 > 0.44) return vec3(0.0);

    float baseSpeed = (4.2 + rCol1 * 7.8) * speedMul;
    float tFlow = uTime * baseSpeed + 0.38 * sin(uTime * (0.55 + rCol2 * 0.8) + rCol3 * TAU);

    float bestHead = 0.0, bestTrail = 0.0, bestPhase = 0.0, activeStreamId = 0.0;
    for (int w = 0; w < 2; w++) {
      float wf = float(w);
      float period = gridDims.y * (1.28 + 0.85 * h11(colId * 3.17 + wf * 11.3 + planeSeed * 29.0));
      float offset = h11(colId * 7.41 + wf * 23.9 + planeSeed * 53.0) * period;
      float streamPos = mod(tFlow + offset, period);
      float waveCycle = floor((tFlow + offset) / period);
      float dist = streamPos - rowDown;
      if (dist < 0.0) dist += period;
      float tailLen = mix(9.0, gridDims.y * 0.72, h11(colId * 1.9 + waveCycle * 3.7 + wf * 13.0));
      if (dist >= 0.0 && dist < tailLen) {
        float headPulse = exp(-dist * 2.55);
        float hotNeck = exp(-dist * 0.46);
        float longTail = exp(-dist * (2.85 / max(tailLen, 4.0))) * smoothstep(tailLen, tailLen * 0.58, dist);
        float trail = clamp(longTail * 0.78 + hotNeck * 0.42, 0.0, 1.0);
        if (trail + headPulse > bestTrail + bestHead) {
          bestHead = headPulse; bestTrail = trail; bestPhase = dist / max(tailLen, 1.0);
          activeStreamId = waveCycle * 13.0 + wf * 7.0;
        }
      }
    }
    if (bestTrail < 0.012 && bestHead < 0.012) return vec3(0.0);

    float cellSeed = h21(cellId + vec2(planeSeed * 31.0, activeStreamId));
    float mutRate = mix(0.85, 6.2 + high * 6.0, bestHead) * (0.45 + 0.9 * step(0.52, cellSeed));
    float mutTick = floor(uTime * mutRate + cellSeed * 37.0);
    float glyphIdx = floor(h21(vec2(cellId.x + mutTick * 0.13, cellId.y * 1.7 + planeSeed * 19.0)) * 64.0);

    float sparkHash = h21(vec2(cellId.x * 1.3 + floor(uTime * 3.5), cellId.y * 2.1 + planeSeed * 7.0));
    float sparkThresh = mix(0.955, 0.84, clamp(high, 0.0, 1.0));
    float spark = smoothstep(sparkThresh, 1.0, sparkHash) * bestTrail * (1.0 + high * 1.15);

    vec2 dispDir = (uv - 0.5) * 0.055 * dispStrength * uFoil * (0.35 + 1.45 * bestHead + 0.8 * irisRingGlow + bass * 0.9);
    vec3 gC = sampleGlyph(glyphIdx, cellUv);
    vec3 gR = sampleGlyph(glyphIdx, cellUv - dispDir);
    vec3 gB = sampleGlyph(glyphIdx, cellUv + dispDir);

    vec2 viewVec = (uv - 0.5) * 1.35 - dynTilt * 0.85;
    float cosTheta = clamp(1.0 - 0.42 * dot(viewVec, viewVec), 0.35, 1.0);
    float grating = 0.5 + 0.5 * sin(dot(uv * vec2(aspect, 1.0), vec2(26.0, 17.0)) - uTime * 2.4 + dot(dynTilt, vec2(9.0, -7.0)) + mid * 4.5);
    float foilWave = 0.16 * uFoil * pow(grating, 3.0) * (1.0 + mid * 1.2);

    // 3 kHz vocal formant sweeps OPD across the foil curtain
    float opd = (colId * 0.055) + (uv.y * 0.62) + (bestPhase * 0.34)
              + (dynTilt.x * 0.48 - dynTilt.y * 0.36) * uFoil
              + (planeSeed * 0.23) + (uTime * 0.065) + (cosTheta * 0.42 * uFoil)
              + (mid * 0.42);

    vec3 bodyCol, headCol, accentCol = vec3(1.0, 0.82, 0.28);
    if (uMode == 0) {
      vec3 irid = thinFilm(opd);
      bodyCol = irid * (0.95 + 0.55 * foilWave) + vec3(0.08, 0.18, 0.24) * foilWave;
      headCol = mix(vec3(1.0, 0.98, 0.94), mix(irid, vec3(1.0, 0.86, 0.42), 0.45), 0.28);
      accentCol = vec3(1.0, 0.84, 0.25);
    } else if (uMode == 1) {
      vec3 irid = bismuthFilm(opd * 1.18 + 0.12);
      bodyCol = irid * (0.92 + 0.72 * foilWave);
      headCol = mix(vec3(0.96, 0.98, 1.0), irid, 0.32);
      accentCol = vec3(0.18, 0.96, 1.0);
    } else if (uMode == 2) {
      float tiltShift = clamp(uLycurgus + dynTilt.x * 0.50 + (uv.x - 0.5) * 0.96 + sin(uv.y * 4.0 + uTime * 0.6) * 0.08, 0.0, 1.0);
      vec3 jade = vec3(0.02, 1.00, 0.54), ruby = vec3(1.00, 0.04, 0.28), gold = vec3(1.00, 0.78, 0.14);
      float split = smoothstep(0.32, 0.68, tiltShift);
      float transPeak = exp(-pow((tiltShift - 0.5) / 0.11, 2.0));
      bodyCol = mix(mix(jade, ruby, split), gold, transPeak * 0.68 + foilWave * 0.35);
      headCol = mix(vec3(0.75, 1.0, 0.88), vec3(1.0, 0.78, 0.84), split);
      accentCol = gold;
    } else if (uMode == 3) {
      float vWave = 0.5 + 0.5 * sin(opd * TAU * 0.85);
      vec3 amethyst = vec3(0.56, 0.06, 1.00), magenta = vec3(1.00, 0.08, 0.62), prismCyan = vec3(0.02, 0.92, 1.00), amber = vec3(1.00, 0.60, 0.05);
      vec3 velvet = mix(amethyst, mix(magenta, prismCyan, smoothstep(0.35, 0.85, vWave)), 0.55);
      bodyCol = mix(velvet, thinFilm(opd * 0.85), 0.24 * uFoil) * (1.02 + 0.55 * foilWave);
      headCol = mix(vec3(1.0, 0.92, 0.72), amber, 0.62);
      accentCol = amber;
    } else {
      bodyCol = vec3(0.04, 0.92, 0.36); headCol = vec3(0.86, 1.0, 0.91); accentCol = vec3(0.55, 1.0, 0.72);
    }

    if (irisRingGlow > 0.01) {
      vec3 irisCol = mix(thinFilm(opd * 1.4 + uTime * 0.2), vec3(1.0, 0.72, 0.14), 0.42);
      bodyCol = mix(bodyCol, irisCol, clamp(irisRingGlow * 0.82, 0.0, 0.85));
      bestTrail = min(1.0, bestTrail + irisRingGlow * 0.42);
    }

    vec3 dispersedStroke = vec3(gR.r, gC.r, gB.r);
    float coreEnergy = (bestTrail * 0.92 + bestHead * (1.45 + bass * 0.45) + spark * 0.95);
    vec3 glyphColor = mix(bodyCol, headCol, clamp(bestHead * 0.92 + spark * 0.55, 0.0, 1.0));
    vec3 outCol = dispersedStroke * glyphColor * coreEnergy * 1.38
                + gC.g * bodyCol * (bestTrail * 0.34 + bestHead * 0.78 + foilWave * 0.35)
                + gC.b * accentCol * (bestTrail * 1.15 + bestHead * 1.55 + high * 0.9);
    return outCol * depthScale * pupilMask;
  }

  void main() {
    vec2 uv = vUv;
    vec3 col = (uTransparent == 1) ? vec3(0.0) : vec3(0.0196, 0.0196, 0.0314);
    if (uTransparent == 0 && uMode != 4) {
      float mist = exp(-dot((uv - vec2(0.5)) * vec2(1.15, 1.35), (uv - vec2(0.5)) * vec2(1.15, 1.35)) * 2.4);
      vec3 mistTint = (uMode == 2)
        ? mix(vec3(0.005, 0.032, 0.022), vec3(0.038, 0.005, 0.014), uLycurgus)
        : vec3(0.024, 0.008, 0.044);
      col += mistTint * mist * (0.75 + uAudio.x * 0.5);
    }

    vec3 rain = evalRainPlane(uv, 92.0, 0.60, 0.40, 1.0, 0.28)
              + evalRainPlane(uv, 48.0, 1.00, 1.02, 2.0, 0.78)
              + evalRainPlane(uv, 24.0, 1.36, 1.18, 3.0, 1.45);

    if (uFrameOnly == 1) {
      // OBS / Streamer border curtain mask: lush holographic rain on edges, clear center for cam/game
      vec2 edgeD = abs(uv - 0.5) * 2.0;
      float frameMask = smoothstep(0.46, 0.86, max(edgeD.x * 0.96, edgeD.y * 0.88));
      rain *= frameMask;
    }

    col += rain;
    if (uMode == 4 && uTransparent == 0) col *= (0.90 + 0.10 * sin(gl_FragCoord.y * PI));
    fragColor = vec4(clamp(col * 0.5, 0.0, 1.0), 1.0);
  }`;

  const BRIGHT_FS = `#version 300 es
  precision highp float; in vec2 vUv; out vec4 fragColor; uniform sampler2D uScene;
  void main() {
    vec3 c = texture(uScene, vUv).rgb * 2.0;
    float luma = max(c.r, max(c.g, c.b));
    vec3 b = max(c - vec3(0.24), vec3(0.0)) * smoothstep(0.28, 1.15, luma);
    fragColor = vec4(clamp(b * 0.5, 0.0, 1.0), 1.0);
  }`;

  const BLUR_FS = `#version 300 es
  precision highp float; in vec2 vUv; out vec4 fragColor; uniform sampler2D uTex; uniform vec2 uDir;
  void main() {
    vec3 sum = texture(uTex, vUv).rgb * 0.227027;
    sum += texture(uTex, vUv + uDir * 1.384615).rgb * 0.316216;
    sum += texture(uTex, vUv - uDir * 1.384615).rgb * 0.316216;
    sum += texture(uTex, vUv + uDir * 3.230769).rgb * 0.070270;
    sum += texture(uTex, vUv - uDir * 3.230769).rgb * 0.070270;
    fragColor = vec4(sum, 1.0);
  }`;

  const COMP_FS = `#version 300 es
  precision highp float; in vec2 vUv; out vec4 fragColor;
  uniform sampler2D uScene; uniform sampler2D uBloom1; uniform sampler2D uBloom2;
  uniform float uBloom; uniform float uFoil; uniform int uMode; uniform int uTransparent; uniform float uAudioHigh;

  vec3 aces(vec3 x) {
    const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }
  void main() {
    vec2 uv = vUv;
    vec3 scene = texture(uScene, uv).rgb * 2.0;
    vec2 fringe = (uv - 0.5) * 0.0045 * uFoil * (uMode == 4 ? 0.18 : 1.0);
    vec3 b1 = vec3(texture(uBloom1, uv - fringe).r, texture(uBloom1, uv).g, texture(uBloom1, uv + fringe).b) * 2.0;
    vec3 b2 = texture(uBloom2, uv).rgb * 2.0;
    vec3 hdr = scene + (b1 * 0.58 + b2 * 0.72) * (uBloom + uAudioHigh * 0.45);

    if (uTransparent == 1) {
      vec3 mapped = pow(aces(hdr * 1.18), vec3(0.95));
      float a = clamp(max(mapped.r, max(mapped.g, mapped.b)) * 1.25, 0.0, 1.0);
      fragColor = vec4(mapped, a);
    } else {
      float vig = smoothstep(1.38, 0.34, length((uv - 0.5) * vec2(1.18, 1.05)));
      hdr *= mix(0.68, 1.04, vig);
      vec3 mapped = max(pow(aces(hdr * 1.12), vec3(0.95)), vec3(0.0196, 0.0196, 0.0314));
      fragColor = vec4(mapped, 1.0);
    }
  }`;

  function mount(canvas, opts) {
    opts = opts || {};
    const transparent = Boolean(opts.transparent);
    const gl = canvas.getContext("webgl2", {
      alpha: transparent,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance"
    });
    if (!gl) return null;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    }
    function prog(vs, fs) {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      return p;
    }

    const pRain = prog(QUAD_VS, RAIN_FS);
    const pBright = prog(QUAD_VS, BRIGHT_FS);
    const pBlur = prog(QUAD_VS, BLUR_FS);
    const pComp = prog(QUAD_VS, COMP_FS);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const atlasTex = gl.createTexture();
    function uploadAtlas(lex) {
      const img = buildGlyphAtlas(lex);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    function mkFBO(w, h) {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { fbo, tex, w, h };
    }
    function delFBO(o) { if (o) { gl.deleteFramebuffer(o.fbo); gl.deleteTexture(o.tex); } }

    let fScene = null, fHalfA = null, fHalfB = null, fQtrA = null, fQtrB = null;
    let width = 1280, height = 720;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, opts.maxDpr || 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(2, Math.floor((rect.width || window.innerWidth) * dpr));
      height = Math.max(2, Math.floor((rect.height || window.innerHeight) * dpr));
      canvas.width = width; canvas.height = height;
      delFBO(fScene); delFBO(fHalfA); delFBO(fHalfB); delFBO(fQtrA); delFBO(fQtrB);
      fScene = mkFBO(width, height);
      fHalfA = mkFBO(Math.max(2, width >> 1), Math.max(2, height >> 1));
      fHalfB = mkFBO(Math.max(2, width >> 1), Math.max(2, height >> 1));
      fQtrA = mkFBO(Math.max(2, width >> 2), Math.max(2, height >> 2));
      fQtrB = mkFBO(Math.max(2, width >> 2), Math.max(2, height >> 2));
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    const uR = {
      atlas: gl.getUniformLocation(pRain, "uAtlas"), res: gl.getUniformLocation(pRain, "uRes"),
      time: gl.getUniformLocation(pRain, "uTime"), mode: gl.getUniformLocation(pRain, "uMode"),
      tilt: gl.getUniformLocation(pRain, "uTilt"), foil: gl.getUniformLocation(pRain, "uFoil"),
      eye: gl.getUniformLocation(pRain, "uEyeLens"), lyc: gl.getUniformLocation(pRain, "uLycurgus"),
      audio: gl.getUniformLocation(pRain, "uAudio"), trans: gl.getUniformLocation(pRain, "uTransparent"),
      frame: gl.getUniformLocation(pRain, "uFrameOnly")
    };
    const uBr = { scene: gl.getUniformLocation(pBright, "uScene") };
    const uBl = { tex: gl.getUniformLocation(pBlur, "uTex"), dir: gl.getUniformLocation(pBlur, "uDir") };
    const uCp = {
      scene: gl.getUniformLocation(pComp, "uScene"), b1: gl.getUniformLocation(pComp, "uBloom1"),
      b2: gl.getUniformLocation(pComp, "uBloom2"), bloom: gl.getUniformLocation(pComp, "uBloom"),
      foil: gl.getUniformLocation(pComp, "uFoil"), mode: gl.getUniformLocation(pComp, "uMode"),
      trans: gl.getUniformLocation(pComp, "uTransparent"), high: gl.getUniformLocation(pComp, "uAudioHigh")
    };

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = {
      mode: typeof opts.mode === "number" ? opts.mode : 0,
      lexicon: opts.lexicon || "hybrid",
      speed: typeof opts.speed === "number" ? opts.speed : (reducedMotion ? 0.30 : 1.00),
      bloom: typeof opts.bloom === "number" ? opts.bloom : 1.05,
      foil: typeof opts.foil === "number" ? opts.foil : 1.00,
      eyeLens: typeof opts.eyeLens === "number" ? opts.eyeLens : 0.42,
      lycurgus: typeof opts.lycurgus === "number" ? opts.lycurgus : 0.50,
      transparent: transparent ? 1 : 0,
      frameOnly: opts.frameOnly ? 1 : 0,
      paused: Boolean(opts.manual),
      tiltX: 0, tiltY: 0, targetTiltX: 0, targetTiltY: 0, pointerActive: false,
      audioBass: 0, audioMid: 0, audioHigh: 0,
      audioGainMul: 1.0,
      simTime: typeof opts.startTime === "number" ? opts.startTime : 14.5
    };

    // Real-time Web Audio FFT analyzer (Sub-bass 20-120 Hz, Vocal Formant 800-3200 Hz, Highs 4-14 kHz)
    let audioCtx = null, analyser = null, freqData = null, mediaSrc = null, micStream = null, droneGain = null, droneOn = false;
    function ensureAudio() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AC();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.78;
        freqData = new Uint8Array(analyser.frequencyBinCount);
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
    }
    function sampleAudio(dt) {
      if (!analyser || !freqData) return;
      analyser.getByteFrequencyData(freqData);
      const nyq = audioCtx.sampleRate * 0.5;
      const binHz = nyq / freqData.length;
      function avgRange(f0, f1) {
        const i0 = Math.max(0, Math.floor(f0 / binHz));
        const i1 = Math.min(freqData.length - 1, Math.ceil(f1 / binHz));
        let sum = 0, n = 0;
        for (let i = i0; i <= i1; i++) { sum += freqData[i]; n++; }
        return n > 0 ? (sum / (n * 255)) : 0;
      }
      const b = Math.min(1.5, avgRange(25, 130) * 1.45 * state.audioGainMul);
      const m = Math.min(1.5, avgRange(800, 3200) * 1.65 * state.audioGainMul);
      const h = Math.min(1.5, avgRange(4000, 14000) * 1.95 * state.audioGainMul);
      const k = Math.min(1, dt * 14);
      state.audioBass += (b - state.audioBass) * k;
      state.audioMid  += (m - state.audioMid) * k;
      state.audioHigh += (h - state.audioHigh) * k;
    }

    uploadAtlas(state.lexicon);
    resize();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    const onPointer = (e) => {
      state.pointerActive = true;
      state.targetTiltX = (e.clientX / Math.max(window.innerWidth, 1)) * 2.0 - 1.0;
      state.targetTiltY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2.0 - 1.0);
    };
    const onLeave = () => { state.pointerActive = false; };
    if (opts.interactive !== false) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("pointerleave", onLeave);
    }

    function renderFrame(t) {
      gl.bindVertexArray(vao);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fScene.fbo);
      gl.viewport(0, 0, fScene.w, fScene.h);
      gl.useProgram(pRain);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(uR.atlas, 0); gl.uniform2f(uR.res, fScene.w, fScene.h);
      gl.uniform1f(uR.time, t); gl.uniform1i(uR.mode, state.mode);
      gl.uniform2f(uR.tilt, state.tiltX, state.tiltY); gl.uniform1f(uR.foil, state.foil);
      gl.uniform1f(uR.eye, state.eyeLens); gl.uniform1f(uR.lyc, state.lycurgus);
      gl.uniform3f(uR.audio, state.audioBass, state.audioMid, state.audioHigh);
      gl.uniform1i(uR.trans, state.transparent); gl.uniform1i(uR.frame, state.frameOnly);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fHalfA.fbo);
      gl.viewport(0, 0, fHalfA.w, fHalfA.h);
      gl.useProgram(pBright);
      gl.bindTexture(gl.TEXTURE_2D, fScene.tex); gl.uniform1i(uBr.scene, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.useProgram(pBlur);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fHalfB.fbo); gl.bindTexture(gl.TEXTURE_2D, fHalfA.tex);
      gl.uniform1i(uBl.tex, 0); gl.uniform2f(uBl.dir, 1.35 / fHalfA.w, 0.0); gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fHalfA.fbo); gl.bindTexture(gl.TEXTURE_2D, fHalfB.tex);
      gl.uniform2f(uBl.dir, 0.0, 1.35 / fHalfA.h); gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fQtrB.fbo); gl.viewport(0, 0, fQtrB.w, fQtrB.h);
      gl.bindTexture(gl.TEXTURE_2D, fHalfA.tex); gl.uniform2f(uBl.dir, 2.25 / fQtrB.w, 0.0); gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fQtrA.fbo); gl.bindTexture(gl.TEXTURE_2D, fQtrB.tex);
      gl.uniform2f(uBl.dir, 0.0, 2.25 / fQtrA.h); gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width, height);
      if (state.transparent) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      gl.useProgram(pComp);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fScene.tex); gl.uniform1i(uCp.scene, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fHalfA.tex); gl.uniform1i(uCp.b1, 1);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, fQtrA.tex);  gl.uniform1i(uCp.b2, 2);
      gl.uniform1f(uCp.bloom, state.bloom); gl.uniform1f(uCp.foil, state.foil);
      gl.uniform1i(uCp.mode, state.mode); gl.uniform1i(uCp.trans, state.transparent);
      gl.uniform1f(uCp.high, state.audioHigh);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    let rafId = 0, lastTs = performance.now(), destroyed = false;
    function tick(now) {
      if (destroyed) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (analyser) sampleAudio(dt);
      if (!state.paused) {
        state.simTime += dt * state.speed * (1.0 + state.audioBass * 0.45);
        if (!state.pointerActive) {
          state.targetTiltX = Math.sin(state.simTime * 0.28) * 0.36;
          state.targetTiltY = Math.cos(state.simTime * 0.21) * 0.24;
        }
      }
      state.tiltX += (state.targetTiltX - state.tiltX) * Math.min(1, dt * 6);
      state.tiltY += (state.targetTiltY - state.tiltY) * Math.min(1, dt * 6);
      renderFrame(state.simTime);
      if (!opts.manual) rafId = requestAnimationFrame(tick);
    }
    if (!opts.manual) rafId = requestAnimationFrame(tick);
    else renderFrame(state.simTime);

    return {
      FINISH_NAMES, LEX_NAMES, state,
      renderAt(t) { state.paused = true; state.simTime = Number(t); renderFrame(state.simTime); return true; },
      setState(patch) {
        if (!patch) return;
        if (typeof patch.mode === "number") state.mode = Math.max(0, Math.min(4, patch.mode | 0));
        if (typeof patch.lexicon === "string" && LEX_NAMES[patch.lexicon]) { state.lexicon = patch.lexicon; uploadAtlas(patch.lexicon); }
        if (typeof patch.speed === "number") state.speed = patch.speed;
        if (typeof patch.bloom === "number") state.bloom = patch.bloom;
        if (typeof patch.foil === "number") state.foil = patch.foil;
        if (typeof patch.eyeLens === "number") state.eyeLens = patch.eyeLens;
        if (typeof patch.lycurgus === "number") state.lycurgus = patch.lycurgus;
        if (typeof patch.transparent === "boolean") state.transparent = patch.transparent ? 1 : 0;
        if (typeof patch.frameOnly === "boolean") state.frameOnly = patch.frameOnly ? 1 : 0;
        if (typeof patch.paused === "boolean") state.paused = patch.paused;
        if (typeof patch.tiltX === "number") { state.tiltX = state.targetTiltX = patch.tiltX; state.pointerActive = true; }
        if (typeof patch.tiltY === "number") { state.tiltY = state.targetTiltY = patch.tiltY; state.pointerActive = true; }
        if (typeof patch.audioBass === "number") state.audioBass = patch.audioBass;
        if (typeof patch.audioMid === "number") state.audioMid = patch.audioMid;
        if (typeof patch.audioHigh === "number") state.audioHigh = patch.audioHigh;
        renderFrame(state.simTime);
      },
      toggleDrone() {
        ensureAudio();
        if (!droneGain) {
          droneGain = audioCtx.createGain();
          droneGain.gain.value = 0.0001;
          const flt = audioCtx.createBiquadFilter();
          flt.type = "lowpass"; flt.frequency.value = 460; flt.Q.value = 3.0;
          droneGain.connect(flt); flt.connect(analyser); flt.connect(audioCtx.destination);
          [73.42, 110.0, 146.83, 220.0, 329.63].forEach((f, idx) => {
            const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
            osc.type = idx < 2 ? "sine" : "triangle";
            osc.frequency.value = f; osc.detune.value = (idx - 2) * 4.5;
            g.gain.value = idx < 2 ? 0.20 : 0.065;
            osc.connect(g); g.connect(droneGain); osc.start();
          });
        }
        droneOn = !droneOn;
        droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
        droneGain.gain.setTargetAtTime(droneOn ? 0.18 : 0.0001, audioCtx.currentTime, 0.3);
        return droneOn;
      },
      async connectMic() {
        ensureAudio();
        if (micStream) {
          micStream.getTracks().forEach((tr) => tr.stop());
          micStream = null;
          state.audioBass = state.audioMid = state.audioHigh = 0;
          return false;
        }
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const src = audioCtx.createMediaStreamSource(micStream);
        src.connect(analyser);
        return true;
      },
      connectAudioElement(el) {
        ensureAudio();
        if (!mediaSrc) {
          mediaSrc = audioCtx.createMediaElementSource(el);
          mediaSrc.connect(analyser);
          mediaSrc.connect(audioCtx.destination);
        }
        return true;
      },
      snapshotDataURL() { renderFrame(state.simTime); return canvas.toDataURL("image/png"); },
      destroy() {
        destroyed = true; cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("pointerleave", onLeave);
        if (micStream) micStream.getTracks().forEach((tr) => tr.stop());
      }
    };
  }

  return { mount, FINISH_NAMES, LEX_NAMES, buildGlyphAtlas };
});
