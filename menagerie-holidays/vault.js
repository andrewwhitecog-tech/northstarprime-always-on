(function () {
  const audio = document.getElementById("vaultAudio");
  const playBtn = document.getElementById("vaultPlayBtn");
  const titleEl = document.getElementById("vaultTrackTitle");
  const statusEl = document.getElementById("vaultTrackStatus");
  const rangeEl = document.getElementById("vaultRange");
  const coverImg = document.getElementById("vaultCoverImg");
  const coverCap = document.getElementById("vaultCoverCap");
  const dials = Array.from(document.querySelectorAll(".track-dial"));
  const volumeBtns = Array.from(document.querySelectorAll("[data-select-index]"));

  const VOLUME_LABELS = [
    "Volume I — Midnight Crashers Eye Portal",
    "Volume II — Heart of the Prism Locket",
    "Volume III — Clover of the Prism Locket",
    "Volume IV — Golden Egg Reliquary Eye",
    "Volume V — Starburst of the Prism Locket",
    "Volume VI — Lantern of the Prism Locket",
    "Volume VII — Harvest Acorn of the Prism Locket"
  ];

  let activeIndex = 0;
  let selectSeq = 0;

  function syncRange(pct) {
    if (!rangeEl) return;
    const clamped = Math.max(0, Math.min(100, pct));
    rangeEl.value = String(Math.round(clamped));
    rangeEl.style.setProperty("--pct", clamped.toFixed(1) + "%");
  }

  function currentTitle() {
    const d = dials[activeIndex];
    return (d && d.getAttribute("data-track-title")) || "Holiday Vault Theme";
  }

  function currentSeason() {
    const d = dials[activeIndex];
    return (d && d.getAttribute("data-track-season")) || "2027";
  }

  function setPlayingUi(playing) {
    if (!playBtn) return;
    const t = currentTitle();
    if (playing) {
      playBtn.innerHTML = "&#10074;&#10074;";
      playBtn.setAttribute("aria-label", "Pause " + t);
      statusEl.textContent = currentSeason() + " · Playing studio theme";
    } else {
      playBtn.innerHTML = "&#9654;";
      playBtn.setAttribute("aria-label", "Play " + t);
    }
  }

  function selectTrack(idx, autoPlay) {
    if (!dials[idx] || !audio) return;
    const mySeq = ++selectSeq;
    activeIndex = idx;
    const dial = dials[idx];
    const src = dial.getAttribute("data-track-src") || "";
    const title = dial.getAttribute("data-track-title") || "";
    const season = dial.getAttribute("data-track-season") || "";
    const accent = dial.getAttribute("data-track-accent") || "#ffd750";
    const cover = dial.getAttribute("data-track-cover") || "";

    dials.forEach((b, i) => {
      const isCur = i === idx;
      b.classList.toggle("active", isCur);
      b.setAttribute("aria-checked", isCur ? "true" : "false");
      b.setAttribute("tabindex", isCur ? "0" : "-1");
    });

    document.documentElement.style.setProperty("--active-accent", accent);
    if (titleEl) titleEl.textContent = title;
    if (rangeEl) rangeEl.setAttribute("aria-label", "Seek " + title);
    if (coverImg && cover) {
      coverImg.setAttribute("src", cover);
      coverImg.setAttribute("alt", title + " — 1-Eye collector medallion cover.");
    }
    if (coverCap) coverCap.textContent = VOLUME_LABELS[idx] || title;

    audio.pause();
    audio.setAttribute("src", src);
    audio.load();
    audio.currentTime = 0;
    syncRange(0);
    setPlayingUi(false);
    if (statusEl) statusEl.textContent = season + " · Ready";

    if (autoPlay) {
      audio.play().then(() => {
        if (mySeq !== selectSeq) return;
        setPlayingUi(true);
      }).catch(() => {
        if (mySeq !== selectSeq) return;
        if (statusEl) statusEl.textContent = season + " · Tap play to start audio";
      });
    }
  }

  dials.forEach((dial, i) => {
    dial.setAttribute("tabindex", i === activeIndex ? "0" : "-1");
    dial.addEventListener("click", () => selectTrack(i, true));
    dial.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (i + 1) % dials.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIdx = (i - 1 + dials.length) % dials.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = dials.length - 1;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        selectTrack(nextIdx, true);
        dials[nextIdx].focus();
      }
    });
  });

  volumeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-select-index") || "0", 10);
      selectTrack(idx, true);
      const deck = document.getElementById("soundtrack-deck");
      if (deck) deck.scrollIntoView({ behavior: "smooth", block: "center" });
      if (playBtn) playBtn.focus({ preventScroll: true });
    });
  });

  if (audio && playBtn) {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => setPlayingUi(true)).catch(() => {
          if (statusEl) statusEl.textContent = currentSeason() + " · Tap again to start audio";
        });
      } else {
        audio.pause();
        setPlayingUi(false);
        if (statusEl) statusEl.textContent = currentSeason() + " · Paused";
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) {
        syncRange((audio.currentTime / audio.duration) * 100);
      }
    });

    audio.addEventListener("ended", () => {
      setPlayingUi(false);
      if (statusEl) statusEl.textContent = currentSeason() + " · Replay studio theme";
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
})();
