// Draggable formula, code tag, atom and eyes.
"use strict";

// --------------------------------------------------------------------------
// Interactive KA_ Logo + Playable E=mc², </> & Atomic Orbit Physics
// --------------------------------------------------------------------------
function initQuantumPlayground() {
  // 1. Interactive KA_ logo click burst
  document.querySelectorAll(".brand-mark--ka").forEach((logo) => {
    logo.addEventListener("click", () => {
      logo.classList.add("is-popped");
      const rect = logo.getBoundingClientRect();
      spawnQuantumBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ["ka_", "E=mc²", "</>", "▲"]);
      setTimeout(() => logo.classList.remove("is-popped"), 420);
    });
  });

  function spawnQuantumBurst(cx, cy, symbols) {
    if (prefersReducedMotion) return;
    const ring = document.createElement("span");
    ring.className = "q-shockwave";
    ring.style.left = `${cx}px`;
    ring.style.top = `${cy}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 760);

    for (let i = 0; i < 8; i++) {
      const p = document.createElement("span");
      p.className = "q-burst-particle";
      p.textContent = symbols[i % symbols.length];
      const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.35;
      const dist = 48 + Math.random() * 58;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.setProperty("--bx", `${(Math.cos(ang) * dist).toFixed(0)}px`);
      p.style.setProperty("--by", `${(Math.sin(ang) * dist).toFixed(0)}px`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 980);
    }
  }

  const emc2States = [
    { base: "E = mc", pow: "2" },
    { base: "E = code", pow: "2" },
    { base: "E = Kian", pow: "2" },
  ];

  document.querySelectorAll(".q-item").forEach((el) => {
    const kind = el.dataset.quantum;
    let stateIdx = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let curX = 0;
    let curY = 0;

    // Draggable with silky elastic spring-back!
    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      el.classList.add("is-grabbed");
      el.style.transition = "none";
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const nx = Math.max(-140, Math.min(140, e.clientX - startX));
      const ny = Math.max(-110, Math.min(110, e.clientY - startY));
      if (Math.abs(nx - curX) > 4 || Math.abs(ny - curY) > 4) moved = true;
      curX = nx;
      curY = ny;
      el.style.transform = `translate3d(${curX}px, ${curY}px, 0) scale(1.1)`;
    });

    function releaseDrag(e) {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-grabbed");
      curX = 0;
      curY = 0;
      el.style.transition = "transform 0.72s cubic-bezier(0.22, 1.45, 0.36, 1)";
      el.style.transform = "";
      play();

      try {
        if (e.pointerId != null) el.releasePointerCapture(e.pointerId);
      } catch {}
    }

    function play() {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      if (kind === "emc2") {
        if (!moved) {
          stateIdx = (stateIdx + 1) % emc2States.length;
          const baseEl = el.querySelector(".q-emc2__base");
          const powEl = el.querySelector(".q-emc2__pow");
          if (baseEl) baseEl.textContent = emc2States[stateIdx].base;
          if (powEl) powEl.textContent = emc2States[stateIdx].pow;
        }
        spawnQuantumBurst(cx, cy, ["E=mc²", "c²", "⚡", "✦"]);
      } else if (kind === "code") {
        el.classList.remove("is-spinning");
        void el.offsetWidth;
        el.classList.add("is-spinning");
        setTimeout(() => el.classList.remove("is-spinning"), 650);
        spawnQuantumBurst(cx, cy, ["</>", "{ }", "=>", "01"]);
      } else if (kind === "atom") {
        el.classList.add("is-turbo");
        setTimeout(() => el.classList.remove("is-turbo"), 2200);
        spawnQuantumBurst(cx, cy, ["⚛", "e⁻", "✦", "E=mc²"]);
      }
    }

    // Keyboard activation (Enter / Space) arrives as a click with no pointer
    el.addEventListener("click", (e) => {
      if (e.detail !== 0) return;
      moved = false;
      play();
    });

    el.addEventListener("pointerup", releaseDrag);
    el.addEventListener("pointercancel", releaseDrag);
  });

  // 3. Make ALL Floating 3D Crimson Eyes playful, draggable & clickable!
  document.querySelectorAll(".eye-orb").forEach((eye) => {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let curX = 0;
    let curY = 0;

    eye.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      eye.style.transition = "none";
      try {
        eye.setPointerCapture(e.pointerId);
      } catch {}
    });

    eye.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      curX = Math.max(-160, Math.min(160, e.clientX - startX));
      curY = Math.max(-130, Math.min(130, e.clientY - startY));
      const stretch = 1 + Math.min(0.28, Math.hypot(curX, curY) / 380);
      const tilt = Math.max(-18, Math.min(18, curX * 0.14));
      eye.style.transform = `translate3d(${curX}px, ${curY}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${stretch.toFixed(2)})`;
    });

    function releaseEye(e) {
      if (!dragging) return;
      dragging = false;
      curX = 0;
      curY = 0;
      eye.style.transition = "transform 0.78s cubic-bezier(0.22, 1.55, 0.36, 1)";
      eye.style.transform = "";

      // Excited double-blink + elastic squash wiggle + crimson spark burst!
      eye.classList.remove("is-playful", "is-blinking");
      void eye.offsetWidth;
      eye.classList.add("is-playful", "is-blinking");
      setTimeout(() => eye.classList.remove("is-blinking"), 150);
      setTimeout(() => eye.classList.add("is-blinking"), 220);
      setTimeout(() => eye.classList.remove("is-blinking", "is-playful"), 620);

      const rect = eye.getBoundingClientRect();
      spawnQuantumBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, ["✦", "E=mc²", "ka_", "▲", "⚡"]);

      try {
        if (e.pointerId != null) eye.releasePointerCapture(e.pointerId);
      } catch {}
    }

    eye.addEventListener("pointerup", releaseEye);
    eye.addEventListener("pointercancel", releaseEye);
  });
}
