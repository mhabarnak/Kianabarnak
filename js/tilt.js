// 3D tilt on cards.
"use strict";

// --------------------------------------------------------------------------
// Generic 3D Tilt + Light Glare (follows the mouse)
// --------------------------------------------------------------------------
function bindTilt(el, max) {
  if (!el || isTouchDevice || prefersReducedMotion || el.dataset.tiltBound) return;
  el.dataset.tiltBound = "1";
  el.classList.add("tilt-3d");
  const glare = document.createElement("span");
  glare.className = "tilt-glare";
  glare.setAttribute("aria-hidden", "true");
  el.appendChild(glare);

  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) scale(1.012)`;
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  });
}
