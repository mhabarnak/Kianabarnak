// Eyes that follow the pointer.
"use strict";

// --------------------------------------------------------------------------
// Interactive 3D Crimson Tracking Eyes (ALL eyes across Skills & Contact)
// Tracks cursor smoothly & blinks naturally every few seconds
// --------------------------------------------------------------------------
function initCrimsonEyes() {
  const orbs = Array.from(document.querySelectorAll(".eye-orb"));
  if (!orbs.length) return;

  function blinkAll() {
    orbs.forEach((orb) => orb.classList.add("is-blinking"));
    setTimeout(() => orbs.forEach((orb) => orb.classList.remove("is-blinking")), 160);
  }

  if (!prefersReducedMotion) {
    // Natural organic auto-blink with slight random rhythm (every 3.5s - 6s)
    function scheduleBlink() {
      const delay = 3500 + Math.random() * 2600;
      setTimeout(() => {
        if (!document.hidden) blinkAll();
        scheduleBlink();
      }, delay);
    }
    scheduleBlink();

    const eyePairs = orbs
      .map((orb) => ({ orb, iris: orb.querySelector(".eye-iris") }))
      .filter((p) => p.iris);

    let eyeRaf = 0;
    let pendingX = 0;
    let pendingY = 0;

    function flushEyeLook() {
      eyeRaf = 0;
      const vh = window.innerHeight;
      for (let i = 0; i < eyePairs.length; i++) {
        const { orb, iris } = eyePairs[i];
        const rect = orb.getBoundingClientRect();
        if (rect.width === 0 || rect.bottom < -80 || rect.top > vh + 80) continue;
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const angle = Math.atan2(pendingY - cy, pendingX - cx);
        const maxMove = rect.width * 0.22;
        const dist = Math.min(maxMove, Math.hypot(pendingX - cx, pendingY - cy) * 0.085);
        iris.style.transform = `translate3d(${(Math.cos(angle) * dist).toFixed(1)}px, ${(Math.sin(angle) * dist).toFixed(1)}px, 0)`;
      }
    }

    function lookAtPoint(px, py) {
      pendingX = px;
      pendingY = py;
      if (!eyeRaf) eyeRaf = requestAnimationFrame(flushEyeLook);
    }

    window.addEventListener("pointermove", (e) => lookAtPoint(e.clientX, e.clientY), { passive: true });
    window.addEventListener("pointerdown", (e) => lookAtPoint(e.clientX, e.clientY), { passive: true });
  }
}
