(function () {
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
    lbClose.focus();
  }

  function closeLightbox() {
    lb.classList.remove("open");
    lbImg.removeAttribute("src");
    lbImg.setAttribute("alt", "");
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
  const fillEl = document.getElementById("galaFill");
  const scrubber = document.getElementById("galaScrubber");

  if (audio && playBtn) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => {
          playBtn.innerHTML = "&#10074;&#10074;";
          statusEl.textContent = "Playing gala soundtrack";
        }).catch(() => {
          statusEl.textContent = "Tap again to start audio";
        });
      } else {
        audio.pause();
        playBtn.innerHTML = "&#9654;";
        statusEl.textContent = "Paused";
      }
    });
    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) {
        fillEl.style.width = ((audio.currentTime / audio.duration) * 100).toFixed(1) + "%";
      }
    });
    audio.addEventListener("ended", () => {
      playBtn.innerHTML = "&#9654;";
      statusEl.textContent = "Replay gala soundtrack";
      fillEl.style.width = "0%";
    });
    if (scrubber) {
      scrubber.addEventListener("click", (ev) => {
        if (!audio.duration) return;
        const rect = scrubber.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        audio.currentTime = ratio * audio.duration;
      });
    }
  }
})();
