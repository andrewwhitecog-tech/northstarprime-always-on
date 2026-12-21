/**
 * NorthStar // VORATH Hand-Painted Bespoke Analog Dials Helper (Rule 63)
 * Aligns 3 spring-damped 24K-gold analog needles dead-center inside painted_analog_tri_dial_cluster.jpg.
 */
window.VorathPaintedUI = (function () {
  const CENTERS = [
    { cx: 0.2069, cy: 0.5106 },
    { cx: 0.5047, cy: 0.5124 },
    { cx: 0.8005, cy: 0.5119 },
  ];

  function mountTriDial(canvasId, getSpecs) {
    const cur = [0.5, 0.5, 0.5];
    const aStart = (135 * Math.PI) / 180;
    const aSpan = (270 * Math.PI) / 180;

    function frame() {
      const cv = document.getElementById(canvasId);
      if (!cv) return;
      const ctx = cv.getContext("2d");
      const W = cv.width, H = cv.height;
      ctx.clearRect(0, 0, W, H);
      const specs = getSpecs() || [];
      specs.slice(0, 3).forEach((d, idx) => {
        const c = CENTERS[idx];
        const cx = c.cx * W, cy = c.cy * H, r = 0.172 * H;
        const target = Math.max(0, Math.min(1, Number(d.frac || 0)));
        cur[idx] += (target - cur[idx]) * 0.08;
        const ang = aStart + cur[idx] * aSpan;

        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,215,0,0.22)";
        ctx.lineWidth = 4.5;
        ctx.lineCap = "round";
        ctx.arc(cx, cy, r * 0.84, aStart, aStart + aSpan);
        ctx.stroke();

        ctx.beginPath();
        ctx.strokeStyle = d.color || "#00F5FF";
        ctx.lineWidth = 5;
        ctx.shadowColor = d.color || "#00F5FF";
        ctx.shadowBlur = 10;
        ctx.arc(cx, cy, r * 0.84, aStart, ang);
        ctx.stroke();
        ctx.shadowBlur = 0;

        const nx = cx + Math.cos(ang) * r * 0.78, ny = cy + Math.sin(ang) * r * 0.78;
        const bx = cx - Math.cos(ang) * r * 0.18, by = cy - Math.sin(ang) * r * 0.18;
        ctx.beginPath();
        ctx.strokeStyle = "#FFD700";
        ctx.lineWidth = 3.2;
        ctx.shadowColor = "#FFD700";
        ctx.shadowBlur = 8;
        ctx.moveTo(bx, by);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = "#050508";
        ctx.strokeStyle = d.color || "#00F5FF";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FFD700";
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "900 14px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(String(d.value || "—"), cx, cy + r * 0.46);
        ctx.font = "800 9.5px Consolas, monospace";
        ctx.fillStyle = d.color || "#00F5FF";
        ctx.fillText(String(d.label || ""), cx, cy + r * 0.70);
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  return { mountTriDial };
})();
