/* NorthStar Brass Vernier Scrubber — zero-dependency replacement for native range sliders */
(function () {
  "use strict";

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function decimals(step) {
    var s = String(step);
    var i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  }

  function mountOne(host) {
    if (host.dataset.mounted === "1") return;
    host.dataset.mounted = "1";

    var input = host.querySelector('input[type="hidden"]');
    if (!input) return;

    var min = parseFloat(host.dataset.min || "0");
    var max = parseFloat(host.dataset.max || "100");
    var step = parseFloat(host.dataset.step || "1");
    var dp = decimals(step);
    var label = host.dataset.label || input.id || "Parameter";

    var decBtn = document.createElement("button");
    decBtn.type = "button";
    decBtn.className = "nsp-vernier-step";
    decBtn.setAttribute("aria-label", "Decrease " + label);
    decBtn.textContent = "−";

    var track = document.createElement("div");
    track.className = "nsp-vernier-track";
    track.setAttribute("role", "slider");
    track.setAttribute("tabindex", "0");
    track.setAttribute("aria-label", label);
    track.setAttribute("aria-valuemin", String(min));
    track.setAttribute("aria-valuemax", String(max));

    var fill = document.createElement("div");
    fill.className = "nsp-vernier-fill";
    var thumb = document.createElement("div");
    thumb.className = "nsp-vernier-thumb";
    track.appendChild(fill);
    track.appendChild(thumb);

    var incBtn = document.createElement("button");
    incBtn.type = "button";
    incBtn.className = "nsp-vernier-step";
    incBtn.setAttribute("aria-label", "Increase " + label);
    incBtn.textContent = "+";

    host.appendChild(decBtn);
    host.appendChild(track);
    host.appendChild(incBtn);

    function setVal(raw, fire) {
      var snapped = Math.round((raw - min) / step) * step + min;
      var v = clamp(Number(snapped.toFixed(dp)), min, max);
      var pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
      input.value = String(v);
      track.setAttribute("aria-valuenow", String(v));
      fill.style.width = pct.toFixed(2) + "%";
      thumb.style.left = pct.toFixed(2) + "%";
      if (fire) {
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    function valueFromClientX(clientX) {
      var rect = track.getBoundingClientRect();
      var frac = rect.width > 0 ? clamp((clientX - rect.left) / rect.width, 0, 1) : 0;
      return min + frac * (max - min);
    }

    decBtn.addEventListener("click", function () {
      setVal(parseFloat(input.value || String(min)) - step, true);
    });
    incBtn.addEventListener("click", function () {
      setVal(parseFloat(input.value || String(min)) + step, true);
    });

    var dragging = false;
    track.addEventListener("pointerdown", function (e) {
      dragging = true;
      try { track.setPointerCapture(e.pointerId); } catch (_) {}
      setVal(valueFromClientX(e.clientX), true);
    });
    track.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      setVal(valueFromClientX(e.clientX), true);
    });
    track.addEventListener("pointerup", function () { dragging = false; });
    track.addEventListener("pointercancel", function () { dragging = false; });

    track.addEventListener("keydown", function (e) {
      var cur = parseFloat(input.value || String(min));
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setVal(cur - step, true);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setVal(cur + step, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        setVal(min, true);
      } else if (e.key === "End") {
        e.preventDefault();
        setVal(max, true);
      }
    });

    input.addEventListener("vernier-sync", function () {
      setVal(parseFloat(input.value || String(min)), false);
    });

    setVal(parseFloat(input.value || host.dataset.val || String(min)), false);
  }

  document.querySelectorAll(".nsp-vernier").forEach(mountOne);
})();
