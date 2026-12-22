// Desktop cursor and magnetic buttons.
"use strict";

// --------------------------------------------------------------------------
// Custom Desktop Cursor & Magnetic Buttons & Subtle Portrait Parallax
// --------------------------------------------------------------------------
function initDesktopMotion() {
  if (isTouchDevice || prefersReducedMotion) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let cursorRaf = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add("cursor-active");
    if (!cursorRaf) cursorRaf = requestAnimationFrame(animateCursor);
  });

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-active");
  });

  // Hover expansion on interactive targets
  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("a, button, .project-card, .pillar-item, .expertise-row");
    document.body.classList.toggle("cursor-hover", Boolean(target));
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    if (dot) dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

    // Sleep once the ring has caught up; the next mouse move wakes it
    const settled = Math.abs(mouseX - ringX) < 0.1 && Math.abs(mouseY - ringY) < 0.1;
    cursorRaf = settled ? 0 : requestAnimationFrame(animateCursor);
  }
  cursorRaf = requestAnimationFrame(animateCursor);

  // Magnetic Buttons
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}
