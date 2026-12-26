/* NorthStar UI Motion & Interaction Patterns Engine
 * Zero external dependencies. Full pointer + keyboard support across all 10 patterns.
 */
(function () {
  "use strict";

  function setStatus(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* Copyable Code Snippet Drawers */
  document.querySelectorAll(".vmi-copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var codeEl = btn.parentElement && btn.parentElement.querySelector("code");
      var txt = codeEl ? codeEl.textContent : "";
      if (navigator.clipboard && txt) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      var prev = btn.textContent;
      btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = prev; }, 1600);
    });
  });

  /* 1. Toggle Squash — immediate logical state prevents fast double-click race */
  var toggle = document.getElementById("vmi-toggle");
  if (toggle) {
    var toggleChecked = toggle.getAttribute("aria-checked") === "true";
    var squashTimer = null;
    var settleTimer = null;
    toggle.addEventListener("click", function () {
      toggleChecked = !toggleChecked;
      var targetState = toggleChecked;
      toggle.classList.add("is-squashing");
      clearTimeout(squashTimer);
      clearTimeout(settleTimer);
      squashTimer = setTimeout(function () {
        toggle.setAttribute("aria-checked", String(targetState));
        settleTimer = setTimeout(function () {
          toggle.classList.remove("is-squashing");
        }, 120);
      }, 95);
      setStatus("st-toggle", targetState ? "State: ON (stretched -> settled round)" : "State: OFF (stretched -> settled round)");
    });
  }

  /* 2. Hold to Confirm — filter keys BEFORE confirmed-state reset so Tab never resets */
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
        progress = Math.min(100, progress + dt * 0.095);
        if (progress >= 100) {
          confirmed = true;
          holdBtn.classList.add("is-confirmed");
          holdLabel.textContent = "Confirmed — Click to Reset";
          setStatus("st-hold", "Confirmed after full hold (safe guard passed).");
        }
      } else if (!holding && !confirmed && progress > 0) {
        progress = Math.max(0, progress - dt * 0.22);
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
      if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return;
      if (e.type === "keydown") e.preventDefault();
      if (confirmed) {
        confirmed = false;
        progress = 0;
        holdFill.style.width = "0%";
        holdBtn.classList.remove("is-confirmed");
        holdLabel.textContent = "Hold 1s to Clear";
        setStatus("st-hold", "Reset. Hold pointer or Space for 1.0s.");
        return;
      }
      holding = true;
      setStatus("st-hold", "Holding... release early to cancel.");
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function endHold(e) {
      if (e && e.type === "keyup" && e.key !== " " && e.key !== "Enter") return;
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

  /* 3. Magnetic Button — hover-capable pointers only; aria-live="off" prevents SR flood */
  var magWrap = document.getElementById("vmi-mag-wrap");
  var magBtn = document.getElementById("vmi-mag-btn");
  var magLabel = document.getElementById("vmi-mag-label");
  if (magWrap && magBtn && magLabel) {
    magWrap.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var rect = magBtn.getBoundingClientRect();
      var dx = e.clientX - (rect.left + rect.width / 2);
      var dy = e.clientY - (rect.top + rect.height / 2);
      var bx = Math.max(-16, Math.min(16, dx * 0.28));
      var by = Math.max(-12, Math.min(12, dy * 0.28));
      magBtn.style.transform = "translate(" + bx.toFixed(1) + "px, " + by.toFixed(1) + "px)";
      magLabel.style.transform = "translate(" + (bx * 0.55).toFixed(1) + "px, " + (by * 0.55).toFixed(1) + "px)";
      setStatus("st-mag", "Offset: btn(" + bx.toFixed(0) + "," + by.toFixed(0) + ") label(" + (bx * 1.55).toFixed(0) + "," + (by * 1.55).toFixed(0) + ")");
    });
    magWrap.addEventListener("pointerleave", function () {
      magBtn.style.transform = "translate(0px, 0px)";
      magLabel.style.transform = "translate(0px, 0px)";
      setStatus("st-mag", "Sprung cleanly back to rest.");
    });
    magBtn.addEventListener("click", function () {
      setStatus("st-mag", "Magnetic button activated.");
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

  /* 5. Skeleton Handoff — neutral clearly-demo sample cards */
  var skelCard = document.getElementById("vmi-skel-card");
  var skelBtn = document.getElementById("vmi-skel-btn");
  var skelTitle = document.getElementById("vmi-skel-title");
  var skelMeta = document.getElementById("vmi-skel-meta");
  if (skelCard && skelBtn && skelTitle && skelMeta) {
    var samples = [
      ["Sample Weather Card", "Demo content · Portland, OR · 58°F · Light rain"],
      ["Sample Recipe Note", "Demo content · Sourdough Boule · 74% hydration"],
      ["Sample Track Preview", "Demo content · Night Ferry · 3:42 Instrumental"]
    ];
    var sampleIdx = 0;
    skelBtn.addEventListener("click", function () {
      skelCard.classList.add("is-loading");
      setStatus("st-skel", "Shimmer active -> dissolving into demo content...");
      setTimeout(function () {
        sampleIdx = (sampleIdx + 1) % samples.length;
        skelTitle.textContent = samples[sampleIdx][0];
        skelMeta.textContent = samples[sampleIdx][1];
        skelCard.classList.remove("is-loading");
        setStatus("st-skel", "Zero-shift crossfade complete (" + samples[sampleIdx][0] + ").");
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
            progText.textContent = "Saved ✓ (Run Again)";
            setStatus("st-prog", "Progress completed -> morphed cleanly back to button.");
            busy = false;
          }, 220);
        }
      }, 110);
    });
  }

  /* 7. Origin-Aware Menu — hidden when closed, Escape & arrow keys, aria-expanded */
  var arena = document.getElementById("vmi-origin-arena");
  var menu = document.getElementById("vmi-origin-menu");
  if (arena && menu) {
    var triggers = Array.prototype.slice.call(arena.querySelectorAll(".vmi-origin-trigger"));
    var menuItems = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitem"]'));
    var lastTrigger = null;
    menu.inert = true;

    function closeOriginMenu(restoreFocus) {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      menu.inert = true;
      triggers.forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
      if (restoreFocus && lastTrigger) lastTrigger.focus();
    }

    triggers.forEach(function (trig) {
      trig.addEventListener("click", function (e) {
        e.stopPropagation();
        var origin = trig.getAttribute("data-origin") || "top left";
        var isSame = lastTrigger === trig && menu.classList.contains("is-open");
        if (isSame) {
          closeOriginMenu(false);
          setStatus("st-origin", "Menu closed.");
          return;
        }
        triggers.forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
        lastTrigger = trig;
        trig.setAttribute("aria-expanded", "true");
        menu.style.transformOrigin = origin;
        menu.style.top = origin.indexOf("top") >= 0 ? "8px" : "auto";
        menu.style.bottom = origin.indexOf("bottom") >= 0 ? "8px" : "auto";
        menu.style.left = origin.indexOf("left") >= 0 ? "8px" : "auto";
        menu.style.right = origin.indexOf("right") >= 0 ? "8px" : "auto";
        menu.setAttribute("aria-hidden", "false");
        menu.inert = false;
        menu.classList.add("is-open");
        setStatus("st-origin", "Opened from transform-origin: " + origin);
        if (menuItems[0]) setTimeout(function () { menuItems[0].focus(); }, 30);
      });
    });

    menuItems.forEach(function (item, idx) {
      item.addEventListener("click", function (e) {
        e.stopPropagation();
        closeOriginMenu(true);
        setStatus("st-origin", "Selected: " + item.textContent);
      });
      item.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeOriginMenu(true);
          setStatus("st-origin", "Menu closed with Escape.");
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          var next = (idx + (e.key === "ArrowDown" ? 1 : -1) + menuItems.length) % menuItems.length;
          menuItems[next].focus();
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        e.preventDefault();
        closeOriginMenu(true);
        setStatus("st-origin", "Menu closed with Escape.");
      }
    });

    document.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) closeOriginMenu(false);
    });
  }

  /* 8. Search Expand — Counts matching patterns separately from filter bar */
  var searchShell = document.getElementById("vmi-search-shell");
  var searchBtn = document.getElementById("vmi-search-btn");
  var searchInput = document.getElementById("vmi-search-input");
  var allDemos = Array.prototype.slice.call(document.querySelectorAll("[data-demo]"));
  var benches = Array.prototype.slice.call(document.querySelectorAll(".vmi-bench"));
  var countEl = document.getElementById("vmi-count");
  var emptyState = document.getElementById("vmi-empty-state");
  var emptyTitle = document.getElementById("vmi-empty-title");
  var clearBtn = document.getElementById("vmi-clear-filter");
  var presetChips = Array.prototype.slice.call(document.querySelectorAll("[data-filter-preset]"));

  function applyFilter(rawQuery) {
    var q = (rawQuery || "").trim().toLowerCase();
    var total = allDemos.length;
    var matches = 0;

    allDemos.forEach(function (el) {
      var hay = (el.getAttribute("data-search") || "").toLowerCase();
      var isMatch = !q || hay.indexOf(q) >= 0;
      if (isMatch) matches += 1;

      if (el.id === "card-search") {
        el.hidden = false;
        el.classList.toggle("is-match-highlight", Boolean(q && isMatch));
      } else {
        el.hidden = !isMatch;
      }
    });

    benches.forEach(function (bench) {
      var visibleKids = bench.querySelectorAll(".vmi-instrument:not([hidden])").length;
      bench.hidden = visibleKids === 0;
    });

    if (emptyState && emptyTitle) {
      emptyState.hidden = !(q && matches === 0);
      if (q && matches === 0) {
        emptyTitle.textContent = "0 patterns match '" + q + "'.";
      }
    }

    if (countEl) {
      countEl.textContent = "Showing " + matches + " / " + total + " live patterns";
    }

    if (!q) {
      setStatus("st-search", "Showing all " + total + " patterns.");
    } else if (matches === 0) {
      setStatus("st-search", "0 matches for '" + q + "' — edit or clear filter above.");
    } else {
      setStatus("st-search", "Filtered: " + matches + " match" + (matches === 1 ? "" : "es") + " for '" + q + "'.");
    }

    presetChips.forEach(function (chip) {
      chip.classList.toggle("is-active", (chip.getAttribute("data-filter-preset") || "") === q);
    });
  }

  if (searchShell && searchBtn && searchInput) {
    searchBtn.addEventListener("click", function () {
      var open = !searchShell.classList.contains("is-open");
      searchShell.classList.toggle("is-open", open);
      searchBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        setTimeout(function () { searchInput.focus(); }, 120);
        setStatus("st-search", "Expanded — type to filter all 10 patterns live.");
      } else {
        searchInput.value = "";
        applyFilter("");
        setStatus("st-search", "Collapsed cleanly back to icon.");
      }
    });

    searchInput.addEventListener("input", function () {
      applyFilter(searchInput.value);
    });

    presetChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var preset = chip.getAttribute("data-filter-preset") || "";
        if (!searchShell.classList.contains("is-open")) {
          searchShell.classList.add("is-open");
          searchBtn.setAttribute("aria-expanded", "true");
        }
        searchInput.value = preset;
        applyFilter(preset);
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        applyFilter("");
        searchInput.focus();
      });
    }
  }

  /* 9. Velocity Tilt — horizontal drag with vertical scroll preserved (pan-y) */
  var tiltChip = document.getElementById("vmi-tilt-chip");
  var tiltResetBtn = document.getElementById("vmi-tilt-reset");
  if (tiltChip) {
    var dragging = false;
    var startX = 0;
    var prevX = 0;
    var curX = 0;
    var curDeg = 0;

    function updateTiltAria(x, deg) {
      tiltChip.setAttribute("aria-valuenow", String(Math.round(x)));
      tiltChip.setAttribute("aria-valuetext", "Offset " + Math.round(x) + " pixels, tilt " + deg.toFixed(1) + " degrees");
    }

    function applyTilt(x, deg, smooth) {
      curX = Math.max(-72, Math.min(72, x));
      curDeg = Math.max(-22, Math.min(22, deg));
      tiltChip.style.transition = smooth ? "transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)" : "none";
      tiltChip.style.transform = "translateX(" + curX.toFixed(1) + "px) rotate(" + curDeg.toFixed(1) + "deg)";
      updateTiltAria(curX, curDeg);
    }

    function snapLevel(reason) {
      dragging = false;
      curX = 0;
      curDeg = 0;
      tiltChip.style.transition = "transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1)";
      tiltChip.style.transform = "translateX(0px) rotate(0deg)";
      updateTiltAria(0, 0);
      setStatus("st-tilt", (reason || "Released") + " -> snapped level at 0°.");
    }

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
      var nextX = Math.max(-72, Math.min(72, e.clientX - startX));
      var deg = Math.max(-22, Math.min(22, vx * 1.35));
      applyTilt(nextX, deg, false);
      setStatus("st-tilt", "Drag dx=" + curX.toFixed(0) + "px · tilt=" + curDeg.toFixed(1) + "°");
    });

    window.addEventListener("pointerup", function () {
      if (dragging) snapLevel("Pointer released");
    });
    tiltChip.addEventListener("pointercancel", function () {
      if (dragging) snapLevel("Drag cancelled");
    });

    tiltChip.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        var dir = e.key === "ArrowRight" ? 1 : -1;
        var step = e.shiftKey ? 36 : 18;
        var nextX = Math.max(-72, Math.min(72, curX + dir * step));
        var deg = dir * (e.shiftKey ? 18 : 11);
        applyTilt(nextX, deg, true);
        setStatus("st-tilt", "Keyboard dx=" + curX.toFixed(0) + "px · tilt=" + curDeg.toFixed(1) + "° (Space/Esc to snap level)");
      } else if (e.key === "Home") {
        e.preventDefault();
        applyTilt(-72, -18, true);
        setStatus("st-tilt", "Keyboard dx=-72px · tilt=-18.0° (Space/Esc to snap level)");
      } else if (e.key === "End") {
        e.preventDefault();
        applyTilt(72, 18, true);
        setStatus("st-tilt", "Keyboard dx=72px · tilt=18.0° (Space/Esc to snap level)");
      } else if (e.key === " " || e.key === "Enter" || e.key === "Escape" || e.key === "0") {
        e.preventDefault();
        snapLevel("Keyboard release");
      }
    });

    if (tiltResetBtn) {
      tiltResetBtn.addEventListener("click", function () {
        snapLevel("Reset");
        tiltChip.focus();
      });
    }
  }

  /* 10. Liquid Heart — honest demo counter starting at 0 */
  var heartBtn = document.getElementById("vmi-heart-btn");
  var heartCount = document.getElementById("vmi-heart-count");
  if (heartBtn && heartCount) {
    var count = 0;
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
