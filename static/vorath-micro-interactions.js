/* NorthStar High-Craft UI Micro-Interactions Engine (Pass v16 Track B / P9)
 * Zero external dependencies. Accessible pointer + keyboard support.
 */
(function () {
  "use strict";

  function setStatus(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* 1. Toggle Squash */
  var toggle = document.getElementById("vmi-toggle");
  if (toggle) {
    var squashTimer = null;
    toggle.addEventListener("click", function () {
      var next = toggle.getAttribute("aria-checked") !== "true";
      toggle.classList.add("is-squashing");
      clearTimeout(squashTimer);
      squashTimer = setTimeout(function () {
        toggle.setAttribute("aria-checked", String(next));
        setTimeout(function () {
          toggle.classList.remove("is-squashing");
        }, 120);
      }, 95);
      setStatus("st-toggle", next ? "State: ON (stretched -> settled round)" : "State: OFF (stretched -> settled round)");
    });
  }

  /* 2. Hold to Confirm */
  var holdBtn = document.getElementById("vmi-hold");
  var holdFill = document.getElementById("vmi-hold-fill");
  var holdLabel = document.getElementById("vmi-hold-label");
  if (holdBtn && holdFill && holdLabel) {
    var holding = false;
    var confirmed = false;
    var progress = 0;
    var lastTs = 0;
    var rafId = null;

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(64, ts - lastTs);
      lastTs = ts;
      if (holding && !confirmed) {
        progress = Math.min(100, progress + dt * 0.095); // ~1.05s hold
        if (progress >= 100) {
          confirmed = true;
          holdBtn.classList.add("is-confirmed");
          holdLabel.textContent = "Confirmed — Click to Reset";
          setStatus("st-hold", "Confirmed after full hold (safe guard passed).");
        }
      } else if (!holding && !confirmed && progress > 0) {
        progress = Math.max(0, progress - dt * 0.22); // drains back fast when released early
        if (progress === 0) {
          setStatus("st-hold", "Released early -> drained safely back to 0%.");
        }
      }
      holdFill.style.width = progress.toFixed(1) + "%";
      if ((holding && !confirmed) || (!holding && !confirmed && progress > 0)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTs = 0;
      }
    }

    function startHold(e) {
      if (confirmed) {
        confirmed = false;
        progress = 0;
        holdFill.style.width = "0%";
        holdBtn.classList.remove("is-confirmed");
        holdLabel.textContent = "Hold 1s to Purge";
        setStatus("st-hold", "Reset. Hold pointer or Space for 1.0s.");
        return;
      }
      if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return;
      if (e.type === "keydown") e.preventDefault();
      holding = true;
      setStatus("st-hold", "Holding... release early to cancel.");
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function endHold() {
      if (!holding) return;
      holding = false;
      if (!confirmed && !rafId) rafId = requestAnimationFrame(tick);
    }

    holdBtn.addEventListener("pointerdown", startHold);
    window.addEventListener("pointerup", endHold);
    holdBtn.addEventListener("pointercancel", endHold);
    holdBtn.addEventListener("keydown", startHold);
    holdBtn.addEventListener("keyup", endHold);
  }

  /* 3. Magnetic Button */
  var magWrap = document.getElementById("vmi-mag-wrap");
  var magBtn = document.getElementById("vmi-mag-btn");
  var magLabel = document.getElementById("vmi-mag-label");
  if (magWrap && magBtn && magLabel) {
    magWrap.addEventListener("pointermove", function (e) {
      var rect = magBtn.getBoundingClientRect();
      var dx = e.clientX - (rect.left + rect.width / 2);
      var dy = e.clientY - (rect.top + rect.height / 2);
      var bx = Math.max(-16, Math.min(16, dx * 0.28));
      var by = Math.max(-12, Math.min(12, dy * 0.28));
      magBtn.style.transform = "translate(" + bx.toFixed(1) + "px, " + by.toFixed(1) + "px)";
      magLabel.style.transform = "translate(" + (bx * 0.55).toFixed(1) + "px, " + (by * 0.55).toFixed(1) + "px)";
      setStatus("st-mag", "Parallax vector: btn(" + bx.toFixed(0) + "," + by.toFixed(0) + ") label(" + (bx * 1.55).toFixed(0) + "," + (by * 1.55).toFixed(0) + ")");
    });
    magWrap.addEventListener("pointerleave", function () {
      magBtn.style.transform = "translate(0px, 0px)";
      magLabel.style.transform = "translate(0px, 0px)";
      setStatus("st-mag", "Sprung cleanly back to rest.");
    });
    magBtn.addEventListener("click", function () {
      setStatus("st-mag", "Magnetic CTA triggered.");
    });
  }

  /* 4. Tab Pill Glide */
  var tabBar = document.getElementById("vmi-tabs");
  var tabPill = document.getElementById("vmi-tab-pill");
  if (tabBar && tabPill) {
    var tabBtns = Array.prototype.slice.call(tabBar.querySelectorAll(".vmi-tab-btn"));
    function positionPill(btn, animateStretch) {
      var targetLeft = btn.offsetLeft;
      var targetWidth = btn.offsetWidth;
      if (animateStretch) {
        var curLeft = parseFloat(tabPill.style.left || targetLeft);
        var curWidth = parseFloat(tabPill.style.width || targetWidth);
        var spanLeft = Math.min(curLeft, targetLeft);
        var spanRight = Math.max(curLeft + curWidth, targetLeft + targetWidth);
        tabPill.style.left = spanLeft + "px";
        tabPill.style.width = (spanRight - spanLeft) + "px";
        setTimeout(function () {
          tabPill.style.left = targetLeft + "px";
          tabPill.style.width = targetWidth + "px";
        }, 90);
      } else {
        tabPill.style.left = targetLeft + "px";
        tabPill.style.width = targetWidth + "px";
      }
    }
    tabBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        tabBtns.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
        btn.setAttribute("aria-selected", "true");
        positionPill(btn, true);
        setStatus("st-tabs", "Active tab: " + btn.textContent + " (leading edge -> trailing catch-up)");
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length;
          tabBtns[nextIdx].focus();
          tabBtns[nextIdx].click();
        }
      });
    });
    window.addEventListener("resize", function () {
      var active = tabBar.querySelector('[aria-selected="true"]') || tabBtns[0];
      if (active) positionPill(active, false);
    });
    if (tabBtns[0]) positionPill(tabBtns[0], false);
  }

  /* 5. Skeleton Handoff */
  var skelCard = document.getElementById("vmi-skel-card");
  var skelBtn = document.getElementById("vmi-skel-btn");
  var skelTitle = document.getElementById("vmi-skel-title");
  var skelMeta = document.getElementById("vmi-skel-meta");
  if (skelCard && skelBtn && skelTitle && skelMeta) {
    var samples = [
      ["Release Gate #708", "All 45 checks green · 0 console errors · 14ms paint"],
      ["Kickstarter Rift Node", "5 Covenants verified · obsidian lacquer profile"],
      ["Local RTX Worker", "0.00 cloud spend · 24 GB VRAM governed cleanly"]
    ];
    var sampleIdx = 0;
    skelBtn.addEventListener("click", function () {
      skelCard.classList.add("is-loading");
      setStatus("st-skel", "Shimmer active -> dissolving into live payload...");
      setTimeout(function () {
        sampleIdx = (sampleIdx + 1) % samples.length;
        skelTitle.textContent = samples[sampleIdx][0];
        skelMeta.textContent = samples[sampleIdx][1];
        skelCard.classList.remove("is-loading");
        setStatus("st-skel", "Zero-shift handoff complete (" + samples[sampleIdx][0] + ").");
      }, 720);
    });
  }

  /* 6. Button to Progress */
  var progBtn = document.getElementById("vmi-prog-btn");
  var progBar = document.getElementById("vmi-prog-bar");
  var progText = document.getElementById("vmi-prog-text");
  if (progBtn && progBar && progText) {
    var busy = false;
    progBtn.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      progBtn.classList.remove("is-done");
      progBtn.classList.add("is-running");
      progBar.style.width = "0%";
      setStatus("st-prog", "Button morphed into progress bar (0% -> 100%)...");
      var pct = 0;
      var iv = setInterval(function () {
        pct = Math.min(100, pct + 14);
        progBar.style.width = pct + "%";
        if (pct >= 100) {
          clearInterval(iv);
          setTimeout(function () {
            progBtn.classList.remove("is-running");
            progBtn.classList.add("is-done");
            progBar.style.width = "0%";
            progText.textContent = "Verified ✓ (Run Again)";
            setStatus("st-prog", "Progress completed -> morphed cleanly back to button.");
            busy = false;
          }, 220);
        }
      }, 110);
    });
  }

  /* 7. Origin-Aware Menu */
  var arena = document.getElementById("vmi-origin-arena");
  var menu = document.getElementById("vmi-origin-menu");
  if (arena && menu) {
    var triggers = arena.querySelectorAll(".vmi-origin-trigger");
    var lastTrigger = null;
    triggers.forEach(function (trig) {
      trig.addEventListener("click", function (e) {
        e.stopPropagation();
        var origin = trig.getAttribute("data-origin") || "top left";
        var isSame = lastTrigger === trig && menu.classList.contains("is-open");
        if (isSame) {
          menu.classList.remove("is-open");
          setStatus("st-origin", "Menu closed.");
          return;
        }
        lastTrigger = trig;
        menu.style.transformOrigin = origin;
        menu.style.top = origin.indexOf("top") >= 0 ? "8px" : "auto";
        menu.style.bottom = origin.indexOf("bottom") >= 0 ? "8px" : "auto";
        menu.style.left = origin.indexOf("left") >= 0 ? "8px" : "auto";
        menu.style.right = origin.indexOf("right") >= 0 ? "8px" : "auto";
        menu.classList.add("is-open");
        setStatus("st-origin", "Grew from transform-origin: " + origin);
      });
    });
    menu.querySelectorAll("button").forEach(function (item) {
      item.addEventListener("click", function () {
        menu.classList.remove("is-open");
        setStatus("st-origin", "Selected: " + item.textContent);
      });
    });
    document.addEventListener("click", function () {
      menu.classList.remove("is-open");
    });
  }

  /* 8. Search Expand (also live-filters the 10 cards!) */
  var searchShell = document.getElementById("vmi-search-shell");
  var searchBtn = document.getElementById("vmi-search-btn");
  var searchInput = document.getElementById("vmi-search-input");
  var allCards = Array.prototype.slice.call(document.querySelectorAll(".vmi-card"));
  var countEl = document.getElementById("vmi-count");
  if (searchShell && searchBtn && searchInput) {
    searchBtn.addEventListener("click", function () {
      var open = !searchShell.classList.contains("is-open");
      searchShell.classList.toggle("is-open", open);
      searchBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        setTimeout(function () { searchInput.focus(); }, 120);
        setStatus("st-search", "Expanded — type to filter all 10 motion cards live.");
      } else {
        searchInput.value = "";
        allCards.forEach(function (c) { c.hidden = false; });
        if (countEl) countEl.textContent = "Showing 10 / 10 live physics components";
        setStatus("st-search", "Collapsed cleanly back to icon.");
      }
    });
    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim().toLowerCase();
      var shown = 0;
      allCards.forEach(function (card) {
        var keep = !q || (card.getAttribute("data-search") || "").indexOf(q) >= 0 || card.id === "card-search";
        card.hidden = !keep;
        if (keep) shown += 1;
      });
      if (countEl) countEl.textContent = "Showing " + shown + " / 10 live physics components";
      setStatus("st-search", q ? ("Filtered: " + shown + " match(es) for '" + q + "'") : "Showing all 10 components.");
    });
  }

  /* 9. Velocity Tilt */
  var tiltChip = document.getElementById("vmi-tilt-chip");
  if (tiltChip) {
    var dragging = false;
    var startX = 0;
    var prevX = 0;
    var curX = 0;

    tiltChip.addEventListener("pointerdown", function (e) {
      dragging = true;
      startX = e.clientX - curX;
      prevX = e.clientX;
      tiltChip.style.transition = "none";
      try { tiltChip.setPointerCapture(e.pointerId); } catch (_) {}
    });
    window.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var vx = e.clientX - prevX;
      prevX = e.clientX;
      curX = Math.max(-72, Math.min(72, e.clientX - startX));
      var deg = Math.max(-22, Math.min(22, vx * 1.35));
      tiltChip.style.transform = "translateX(" + curX.toFixed(1) + "px) rotate(" + deg.toFixed(1) + "deg)";
      setStatus("st-tilt", "Drag dx=" + curX.toFixed(0) + "px · velocity tilt=" + deg.toFixed(1) + "°");
    });
    function releaseTilt() {
      if (!dragging) return;
      dragging = false;
      curX = 0;
      tiltChip.style.transition = "transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1)";
      tiltChip.style.transform = "translateX(0px) rotate(0deg)";
      setStatus("st-tilt", "Released -> snapped back to 0°.");
    }
    window.addEventListener("pointerup", releaseTilt);
    tiltChip.addEventListener("pointercancel", releaseTilt);
  }

  /* 10. Liquid Heart */
  var heartBtn = document.getElementById("vmi-heart-btn");
  var heartCount = document.getElementById("vmi-heart-count");
  if (heartBtn && heartCount) {
    var count = 128;
    heartBtn.addEventListener("click", function () {
      var liked = !heartBtn.classList.contains("is-liked");
      heartBtn.classList.toggle("is-liked", liked);
      heartBtn.setAttribute("aria-pressed", String(liked));
      count += liked ? 1 : -1;
      heartCount.textContent = String(count);
      setStatus("st-heart", liked ? "Liquid glass fill + wave crest settled." : "Drained cleanly.");
    });
  }
})();
