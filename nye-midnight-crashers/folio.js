(function () {
  const pageWrap = document.getElementById("pageWrap");
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  function openLightbox(src, caption, trigger) {
    lastTrigger = trigger || document.activeElement;
    lbImg.setAttribute("src", src);
    lbImg.setAttribute("alt", caption);
    lbCap.textContent = caption;
    lb.classList.add("open");
    if (pageWrap) {
      pageWrap.setAttribute("aria-hidden", "true");
      pageWrap.inert = true;
    }
    lbClose.focus();
  }

  const DEFAULT_LB_SRC = (lbImg && lbImg.getAttribute("src")) || "assets/plate-05-midnight-eye-ball-drop.webp";

  function closeLightbox() {
    lb.classList.remove("open");
    lbImg.setAttribute("src", DEFAULT_LB_SRC);
    lbImg.setAttribute("alt", "");
    if (pageWrap) {
      pageWrap.removeAttribute("aria-hidden");
      pageWrap.inert = false;
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-lightbox"), el.getAttribute("data-caption") || "", el);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", (ev) => {
    if (ev.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (ev) => {
    if (!lb.classList.contains("open")) return;
    if (ev.key === "Escape") closeLightbox();
    if (ev.key === "Tab") {
      ev.preventDefault();
      lbClose.focus();
    }
  });

  const audio = document.getElementById("galaAudio");
  const playBtn = document.getElementById("galaPlayBtn");
  const statusEl = document.getElementById("galaStatus");
  const rangeEl = document.getElementById("galaRange");

  function syncRangeVisual(pct) {
    if (!rangeEl) return;
    const clamped = Math.max(0, Math.min(100, pct));
    rangeEl.value = String(Math.round(clamped));
    rangeEl.style.setProperty("--pct", clamped.toFixed(1) + "%");
  }

  if (audio && playBtn) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => {
          playBtn.innerHTML = "&#10074;&#10074;";
          playBtn.setAttribute("aria-label", "Pause Midnight Crashers Countdown");
          statusEl.textContent = "Playing studio theme";
        }).catch(() => {
          statusEl.textContent = "Tap again to start audio";
        });
      } else {
        audio.pause();
        playBtn.innerHTML = "&#9654;";
        playBtn.setAttribute("aria-label", "Play Midnight Crashers Countdown");
        statusEl.textContent = "Paused";
      }
    });
    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) {
        syncRangeVisual((audio.currentTime / audio.duration) * 100);
      }
    });
    audio.addEventListener("ended", () => {
      playBtn.innerHTML = "&#9654;";
      playBtn.setAttribute("aria-label", "Play Midnight Crashers Countdown");
      statusEl.textContent = "Replay studio theme";
      syncRangeVisual(0);
    });
    if (rangeEl) {
      rangeEl.addEventListener("input", () => {
        const pct = parseFloat(rangeEl.value || "0");
        syncRangeVisual(pct);
        if (audio.duration > 0) {
          audio.currentTime = (pct / 100) * audio.duration;
        }
      });
    }
  }
})();
