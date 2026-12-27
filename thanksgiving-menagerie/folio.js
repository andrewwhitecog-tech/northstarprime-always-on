(function () {
  const audio = document.getElementById("harvestAudio");
  const playBtn = document.getElementById("harvestPlayBtn");
  const statusEl = document.getElementById("harvestStatus");
  const rangeEl = document.getElementById("harvestRange");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const pageWrap = document.getElementById("pageWrap");

  function syncRange(pct) {
    if (!rangeEl) return;
    const clamped = Math.max(0, Math.min(100, pct));
    rangeEl.value = String(Math.round(clamped));
    rangeEl.style.setProperty("--pct", clamped.toFixed(1) + "%");
  }

  function setPlayingUi(playing) {
    if (!playBtn) return;
    if (playing) {
      playBtn.innerHTML = "&#10074;&#10074;";
      playBtn.setAttribute("aria-label", "Pause Harvest Vault Caper");
      if (statusEl) statusEl.textContent = "Playing bespoke studio theme";
    } else {
      playBtn.innerHTML = "&#9654;";
      playBtn.setAttribute("aria-label", "Play Harvest Vault Caper");
    }
  }

  if (audio && playBtn) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => setPlayingUi(true)).catch(() => {
          if (statusEl) statusEl.textContent = "Tap again to start audio";
        });
      } else {
        audio.pause();
        setPlayingUi(false);
        if (statusEl) statusEl.textContent = "Paused";
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) {
        syncRange((audio.currentTime / audio.duration) * 100);
      }
    });

    audio.addEventListener("ended", () => {
      setPlayingUi(false);
      if (statusEl) statusEl.textContent = "Replay bespoke studio theme";
      syncRange(0);
    });

    if (rangeEl) {
      rangeEl.addEventListener("input", () => {
        const pct = parseFloat(rangeEl.value || "0");
        syncRange(pct);
        if (audio.duration > 0) {
          audio.currentTime = (pct / 100) * audio.duration;
        }
      });
    }
  }

  let lastTrigger = null;

  function resolveAlt(trigger, caption) {
    if (trigger) {
      const explicit = trigger.getAttribute("data-alt");
      if (explicit) return explicit;
      const ownImg = trigger.querySelector("img");
      if (ownImg && ownImg.alt) return ownImg.alt;
      const scope = trigger.closest(".spread, .hero-medallion");
      const scopeImg = scope && scope.querySelector("img");
      if (scopeImg && scopeImg.alt) return scopeImg.alt;
    }
    return caption || "";
  }

  function openLightbox(src, caption, trigger) {
    if (!lightbox || !lbImg) return;
    lastTrigger = trigger || document.activeElement;
    lbImg.src = src;
    lbImg.alt = resolveAlt(trigger, caption);
    if (lbCap) lbCap.textContent = caption || "";
    if (pageWrap) {
      pageWrap.inert = true;
      pageWrap.setAttribute("aria-hidden", "true");
    }
    lightbox.classList.add("open");
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    if (pageWrap) {
      pageWrap.inert = false;
      pageWrap.removeAttribute("aria-hidden");
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.getAttribute("data-lightbox"), btn.getAttribute("data-caption"), btn);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (lbClose) lbClose.focus();
    }
  });
})();
