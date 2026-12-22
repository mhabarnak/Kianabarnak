// Canvas wave background and portrait parallax.
"use strict";

// --------------------------------------------------------------------------
// Ultra-Lightweight Full-Site 3D Wireframe Wave & Orbital Ring (Desktop + Mobile)
// Zero Three.js bloat, ~100-220 vertices, adaptive 30/60fps, pauses when hidden
// --------------------------------------------------------------------------
function initHero3D() {
  const canvas = document.getElementById("bg3dCanvas");
  if (!canvas || prefersReducedMotion || (navigator.connection && navigator.connection.saveData)) return;
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let mx = 0.5;
  let my = 0.5;
  let smx = 0.5;
  let smy = 0.5;
  let t = 0;
  let lastFrameTime = 0;

  function isMobileView() {
    return window.innerWidth <= 960;
  }

  function resize() {
    const mobile = isMobileView();
    const dpr = isLowEndDevice ? 0.75 : Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (!isTouchDevice) {
    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX / Math.max(1, w);
        my = e.clientY / Math.max(1, h);
      },
      { passive: true }
    );
  }

  // Subtle floating luminous crimson/white embers rising in 3D depth (ultra-lightweight)
  const emberCount = isLowEndDevice ? 16 : isMobileView() ? 22 : 40;
  const embers = Array.from({ length: emberCount }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.3 + Math.random() * 0.9,
    vy: 0.00045 + Math.random() * 0.0009,
    r: 0.9 + Math.random() * 1.9,
    red: Math.random() < 0.62,
  }));

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || w <= 0 || isActivelyScrolling) return;

    const mobile = isMobileView();
    const minInterval = isLowEndDevice ? 42 : mobile ? 33 : 16; // 24fps on low-RAM Android, 30fps on phones, 60fps desktop
    if (now - lastFrameTime < minInterval) return;
    lastFrameTime = now;

    t += mobile || isLowEndDevice ? 0.024 : 0.016;
    smx += (mx - smx) * 0.06;
    smy += (my - smy) * 0.06;

    ctx.clearRect(0, 0, w, h);

    const scrollShift = (window.scrollY || 0) * 0.0025;
    const cols = mobile || isLowEndDevice ? 12 : 18;
    const rows = mobile || isLowEndDevice ? 9 : 13;
    const fov = Math.min(w, h) * 0.85;
    const cx = w * 0.5 - (smx - 0.5) * (mobile ? 0 : 85);
    const cy = h * 0.56 - (smy - 0.5) * (mobile ? 0 : 42);
    const spanX = w * 1.45;
    const depthGap = mobile ? 92 : 86;
    const baseY = h * 0.27;

    // 1. Project & draw vivid 3D undulating wireframe wave mesh
    const grid = new Array(rows);
    for (let r = 0; r < rows; r++) {
      grid[r] = new Array(cols);
      const z = 140 + r * depthGap;
      const scale = fov / (fov + z);
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1) - 0.5;
        const x3 = u * spanX;
        const wave =
          Math.sin(u * 6.5 + t + scrollShift) * 32 +
          Math.cos(r * 0.55 - t * 1.2 - scrollShift * 1.5) * 24;
        const y3 = baseY + wave;
        grid[r][c] = {
          x: cx + x3 * scale,
          y: cy + y3 * scale,
          scale,
        };
      }
    }

    ctx.lineWidth = 1.1;
    for (let r = 0; r < rows; r++) {
      const depthAlpha = Math.max(0.05, (1 - r / rows) * 0.36);
      ctx.strokeStyle =
        r % 2 === 0
          ? `rgba(229, 9, 37, ${(depthAlpha + 0.08).toFixed(3)})`
          : `rgba(255, 255, 255, ${(depthAlpha * 0.55).toFixed(3)})`;
      ctx.beginPath();
      for (let c = 0; c < cols; c++) {
        const pt = grid[r][c];
        if (c === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    }

    for (let c = 0; c < cols; c += 2) {
      const edgeFade = 1 - Math.abs(c / (cols - 1) - 0.5) * 1.75;
      ctx.strokeStyle = `rgba(229, 9, 37, ${(Math.max(0.03, edgeFade * 0.22)).toFixed(3)})`;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const pt = grid[r][c];
        if (r === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    }

    // 2. Gently rising crimson & silver ambient sparks across all black areas (no ring over head!)
    for (let i = 0; i < embers.length; i++) {
      const e = embers[i];
      e.y -= e.vy * e.z;
      if (e.y < -0.05) {
        e.y = 1.05;
        e.x = Math.random();
      }
      const ex = e.x * w + Math.sin(t * 1.4 + i) * 14 - (smx - 0.5) * 35 * e.z;
      const ey = e.y * h - (smy - 0.5) * 20 * e.z;
      const alpha = 0.26 + e.z * 0.46;
      ctx.fillStyle = e.red
        ? `rgba(229, 9, 37, ${alpha.toFixed(3)})`
        : `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ex, ey, e.r * e.z, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  resize();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 160);
  });
  requestAnimationFrame(frame);
  setTimeout(() => canvas.classList.add("is-ready"), 900);
}

// --------------------------------------------------------------------------
// Interactive 3D Mouse-Reactive Wide Portrait Layer (smooth, GPU-accelerated)
// --------------------------------------------------------------------------
function initPortrait3DStage() {
  const portrait3D = document.getElementById("widePortrait3D");
  if (!portrait3D || isTouchDevice || prefersReducedMotion) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let rafId = 0;

  function tick() {
    rafId = 0;
    if (document.hidden || window.innerWidth <= 960) return;
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    const tx = (-curX * 18).toFixed(2);
    const ty = (-curY * 12).toFixed(2);
    const ry = (curX * 5.5).toFixed(2);
    const rx = (-curY * 3.8).toFixed(2);
    portrait3D.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateY(${ry}deg) rotateX(${rx}deg)`;
    if (Math.abs(targetX - curX) > 0.0006 || Math.abs(targetY - curY) > 0.0006) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function wake() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (window.innerWidth <= 960) return;
      targetX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      targetY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      wake();
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    wake();
  });
}
