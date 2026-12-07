/* NorthStar Prime — All-Holidays Seasonal Garland & Starlight Overlay
 * Zero external requests, zero analytics, pure jewel-tone contrast palette.
 * Respects prefers-reduced-motion, forced-colors, print, and user On/Off preference.
 */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (document.getElementById("nsp-festive-root")) return;

  var STORAGE_OFF = "nsp_festive_off_v1";
  var STORAGE_THEME = "nsp_festive_theme_v1";

  var THEMES = [
    {
      id: "all",
      label: "Season of Lights",
      sub: "Solstice · Hanukkah · Yalda · Christmas · Kwanzaa · New Year",
      colors: ["#F5B82E", "#00E5FF", "#FF2A9D", "#00D68F", "#FF2E5B", "#9B4DFF"],
      glyph: "star"
    },
    {
      id: "hanukkah",
      label: "Hanukkah",
      sub: "Eight Nights of Light",
      colors: ["#00E5FF", "#F5B82E", "#FFFFFF", "#2B7BFF"],
      glyph: "star"
    },
    {
      id: "solstice",
      label: "Solstice & Yalda",
      sub: "Returning Sun & Ruby Pomegranate",
      colors: ["#F5B82E", "#FF2E5B", "#9B4DFF", "#FF9F0A"],
      glyph: "diamond"
    },
    {
      id: "christmas",
      label: "Christmas",
      sub: "Lauscha Glass & Hearth Joy",
      colors: ["#FF2E5B", "#00D68F", "#F5B82E", "#00E5FF"],
      glyph: "snow"
    },
    {
      id: "kwanzaa",
      label: "Kwanzaa",
      sub: "Nguzo Saba · Seven Principles",
      colors: ["#FF2E5B", "#00D68F", "#F5B82E"],
      glyph: "diamond"
    },
    {
      id: "newyear",
      label: "New Year",
      sub: "108 Bells & Fresh Horizons",
      colors: ["#F5B82E", "#00E5FF", "#FF2A9D", "#A6FF00"],
      glyph: "star"
    },
    {
      id: "lunar",
      label: "Lunar New Year",
      sub: "Crimson Lanterns & Renewal",
      colors: ["#FF2E5B", "#F5B82E", "#FF6B00", "#FF2A9D"],
      glyph: "diamond"
    },
    {
      id: "spring",
      label: "Nowruz & Holi",
      sub: "Equinox & Festival of Colors",
      colors: ["#FF2A9D", "#00E5FF", "#A6FF00", "#F5B82E"],
      glyph: "star"
    }
  ];

  function safeGet(k) {
    try { return window.localStorage.getItem(k); } catch (_) { return null; }
  }
  function safeSet(k, v) {
    try { window.localStorage.setItem(k, v); } catch (_) {}
  }

  function autoThemeIndex() {
    var now = new Date();
    var m = now.getMonth() + 1;
    var d = now.getDate();
    if (m === 12 && d >= 26) return 4; // Kwanzaa / late Dec
    if (m === 1 && d <= 7) return 5;   // New Year / Orthodox Christmas
    if ((m === 1 && d >= 20) || (m === 2 && d <= 20)) return 6; // Lunar New Year window
    if (m === 3) return 7;             // Nowruz & Holi
    return 0;                          // All Lights (Solstice, Hanukkah, Yalda, Christmas, Kwanzaa, New Year)
  }

  var savedTheme = safeGet(STORAGE_THEME);
  var themeIdx = autoThemeIndex();
  if (savedTheme) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === savedTheme) { themeIdx = i; break; }
    }
  }
  var isOff = safeGet(STORAGE_OFF) === "1";
  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var style = document.createElement("style");
  style.id = "nsp-festive-style";
  style.textContent = [
    "#nsp-festive-garland{position:fixed;top:0;left:0;width:100%;height:30px;pointer-events:none;z-index:9996;overflow:hidden;transition:opacity .25s ease;}",
    "#nsp-festive-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9995;transition:opacity .25s ease;}",
    "#nsp-festive-garland.is-off,#nsp-festive-canvas.is-off{opacity:0;display:none;}",
    "@keyframes nspBulbTwinkle{0%,100%{opacity:1;filter:brightness(1.18);}50%{opacity:.58;filter:brightness(.82);}}",
    ".nsp-bulb-a{animation:nspBulbTwinkle 2.8s ease-in-out infinite;}",
    ".nsp-bulb-b{animation:nspBulbTwinkle 3.4s ease-in-out 1.1s infinite;}",
    ".nsp-bulb-c{animation:nspBulbTwinkle 2.4s ease-in-out .55s infinite;}",
    "body{padding-bottom:54px;}",
    "#nsp-festive-dock{position:fixed;left:12px;bottom:10px;right:auto;z-index:9999;display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:999px;background:rgba(10,14,34,.92);border:1.5px solid #F5B82E;box-shadow:0 8px 24px rgba(5,5,8,.78),0 0 14px rgba(0,229,255,.24);backdrop-filter:blur(12px);font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:11.5px;line-height:1;color:#FFFFFF;}",
    "#nsp-festive-dock button,#nsp-festive-dock a{appearance:none;border:0;background:transparent;color:#FFFFFF;font:inherit;font-weight:800;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:5px;padding:4px 7px;border-radius:999px;white-space:nowrap;}",
    "#nsp-festive-dock .nsp-f-theme:hover,#nsp-festive-dock .nsp-f-theme:focus-visible{background:rgba(155,77,255,.35);outline:1.5px solid #00E5FF;}",
    "#nsp-festive-dock .nsp-f-link{background:linear-gradient(90deg,#F5B82E,#00E5FF);color:#050508;padding:4px 9px;}",
    "#nsp-festive-dock .nsp-f-link:hover,#nsp-festive-dock .nsp-f-link:focus-visible{filter:brightness(1.12);outline:1.5px solid #FFFFFF;}",
    "#nsp-festive-dock .nsp-f-toggle{color:#B8CEFF;padding:4px 6px;}",
    "#nsp-festive-dock .nsp-f-toggle:hover,#nsp-festive-dock .nsp-f-toggle:focus-visible{color:#FF2A9D;outline:1.5px solid #FF2A9D;}",
    "#nsp-festive-dot{width:9px;height:9px;border-radius:50%;display:inline-block;box-shadow:0 0 8px currentColor;}",
    "@media(max-width:640px){#nsp-festive-dock{left:8px;bottom:8px;right:auto;font-size:11px;padding:4px 7px;gap:4px;}#nsp-festive-dock #nsp-festive-label{display:none;}}",
    "@media(prefers-reduced-motion:reduce){.nsp-bulb-a,.nsp-bulb-b,.nsp-bulb-c{animation:none !important;}}",
    "@media(forced-colors:active){#nsp-festive-dock{border:1px solid ButtonText !important;}#nsp-festive-garland,#nsp-festive-canvas{display:none !important;}}",
    "@media print{#nsp-festive-root{display:none !important;}}"
  ].join("");
  document.head.appendChild(style);

  var root = document.createElement("div");
  root.id = "nsp-festive-root";

  var garland = document.createElement("div");
  garland.id = "nsp-festive-garland";
  garland.setAttribute("aria-hidden", "true");

  var canvas = document.createElement("canvas");
  canvas.id = "nsp-festive-canvas";
  canvas.setAttribute("aria-hidden", "true");

  var dock = document.createElement("aside");
  dock.id = "nsp-festive-dock";
  dock.setAttribute("aria-label", "Seasonal lights controls");

  root.appendChild(canvas);
  root.appendChild(garland);
  root.appendChild(dock);

  function buildGarland() {
    var t = THEMES[themeIdx];
    var w = Math.max(window.innerWidth || 1280, 320);
    var spacing = w < 640 ? 46 : 58;
    var count = Math.ceil(w / spacing) + 1;
    var wire = ["M 0 3"];
    var bulbs = [];
    var clsList = ["nsp-bulb-a", "nsp-bulb-b", "nsp-bulb-c"];

    for (var i = 0; i < count; i++) {
      var x1 = i * spacing;
      var x2 = (i + 1) * spacing;
      var xm = (x1 + x2) / 2;
      var sag = (i % 2 === 0) ? 14 : 11;
      wire.push("Q " + xm.toFixed(1) + " " + sag + " " + x2.toFixed(1) + " 3");
      var col = t.colors[i % t.colors.length];
      var bx = xm;
      var by = sag + 5;
      var cls = clsList[i % 3];
      bulbs.push(
        '<g class="' + cls + '">' +
          '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="8.5" fill="' + col + '" fill-opacity="0.22"/>' +
          '<rect x="' + (bx - 2).toFixed(1) + '" y="' + (sag - 1.5).toFixed(1) + '" width="4" height="3.2" rx="1" fill="#F5B82E"/>' +
          '<ellipse cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" rx="3.4" ry="4.8" fill="' + col + '" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.6"/>' +
          '<circle cx="' + (bx - 1).toFixed(1) + '" cy="' + (by - 1.6).toFixed(1) + '" r="1" fill="#FFFFFF" fill-opacity="0.88"/>' +
        "</g>"
      );
    }

    garland.innerHTML =
      '<svg width="100%" height="30" viewBox="0 0 ' + w + ' 30" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="' + wire.join(" ") + '" fill="none" stroke="#D98829" stroke-opacity="0.72" stroke-width="1.35"/>' +
        bulbs.join("") +
      "</svg>";
  }

  // Gentle sparse starlight / snowdrift canvas
  var ctx = canvas.getContext ? canvas.getContext("2d") : null;
  var particles = [];
  var rafId = 0;

  function initParticles() {
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 800;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = w < 640 ? 14 : 26;
    particles = [];
    for (var i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.4,
        vy: 0.22 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.28,
        ph: Math.random() * Math.PI * 2,
        ci: i
      });
    }
  }

  function drawFrame() {
    if (!ctx || isOff || reducedMotion || document.hidden) {
      rafId = 0;
      return;
    }
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 800;
    var t = THEMES[themeIdx];
    ctx.clearRect(0, 0, w, h);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.ph += 0.015;
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.ph) * 0.16;
      if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
      if (p.x < -8) p.x = w + 8;
      if (p.x > w + 8) p.x = -8;

      var col = t.colors[p.ci % t.colors.length];
      var alpha = 0.24 + 0.22 * Math.sin(p.ph * 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = col;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 0.55;
      ctx.translate(p.x, p.y);
      if (t.glyph === "diamond") {
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.5);
        ctx.lineTo(p.r, 0);
        ctx.lineTo(0, p.r * 1.5);
        ctx.lineTo(-p.r, 0);
        ctx.closePath();
        ctx.fill();
      } else if (t.glyph === "snow") {
        for (var k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(-p.r * 1.5, 0);
          ctx.lineTo(p.r * 1.5, 0);
          ctx.stroke();
          ctx.rotate(Math.PI / 3);
        }
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.7);
        ctx.lineTo(p.r * 0.55, -p.r * 0.55);
        ctx.lineTo(p.r * 1.7, 0);
        ctx.lineTo(p.r * 0.55, p.r * 0.55);
        ctx.lineTo(0, p.r * 1.7);
        ctx.lineTo(-p.r * 0.55, p.r * 0.55);
        ctx.lineTo(-p.r * 1.7, 0);
        ctx.lineTo(-p.r * 0.55, -p.r * 0.55);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    rafId = window.requestAnimationFrame(drawFrame);
  }

  function startOrStopCanvas() {
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
    if (!isOff && !reducedMotion && ctx && !document.hidden) {
      rafId = window.requestAnimationFrame(drawFrame);
    } else if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function renderDock() {
    var t = THEMES[themeIdx];
    var onAlmanac = /^\/almanac(\/|$)/i.test(window.location.pathname);
    var destHref = onAlmanac ? "/holidays/" : "/almanac/";
    var destText = onAlmanac ? "Holiday Desk" : "Almanac";

    if (isOff) {
      garland.classList.add("is-off");
      canvas.classList.add("is-off");
      dock.innerHTML = '<button type="button" class="nsp-f-theme" id="nsp-f-on" aria-pressed="false" aria-label="Turn on seasonal holiday lights"><span id="nsp-festive-dot" style="background:#F5B82E;color:#F5B82E;"></span>Lights</button>';
      document.getElementById("nsp-f-on").onclick = function () {
        isOff = false;
        safeSet(STORAGE_OFF, "0");
        renderDock();
        buildGarland();
        startOrStopCanvas();
      };
      return;
    }

    garland.classList.remove("is-off");
    canvas.classList.remove("is-off");
    dock.innerHTML =
      '<button type="button" class="nsp-f-theme" id="nsp-f-cycle" title="Switch holiday palette: ' + t.sub + '" aria-label="Active holiday theme: ' + t.label + '. Click to switch holiday palette">' +
        '<span id="nsp-festive-dot" style="background:' + t.colors[0] + ';color:' + t.colors[0] + ';"></span>' +
        '<span>' + t.label + '</span>' +
      "</button>" +
      '<a class="nsp-f-link" href="' + destHref + '">' + destText + " &#8594;</a>" +
      '<button type="button" class="nsp-f-toggle" id="nsp-f-off" aria-pressed="true" title="Hide seasonal lights" aria-label="Hide seasonal lights">&#10005;</button>';

    document.getElementById("nsp-f-cycle").onclick = function () {
      themeIdx = (themeIdx + 1) % THEMES.length;
      safeSet(STORAGE_THEME, THEMES[themeIdx].id);
      buildGarland();
      renderDock();
    };
    document.getElementById("nsp-f-off").onclick = function () {
      isOff = true;
      safeSet(STORAGE_OFF, "1");
      renderDock();
      startOrStopCanvas();
    };
  }

  function mount() {
    if (!document.body) return;
    document.body.appendChild(root);
    buildGarland();
    initParticles();
    renderDock();
    startOrStopCanvas();

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        buildGarland();
        initParticles();
      }, 150);
    }, { passive: true });

    document.addEventListener("visibilitychange", startOrStopCanvas);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
