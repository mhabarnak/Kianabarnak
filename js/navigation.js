// Mobile menu, scroll state, active links, language button.
"use strict";

// --------------------------------------------------------------------------
// Navigation, Active Scroll Spy & Mobile Menu
// --------------------------------------------------------------------------
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

function closeMobileMenu() {
  hamburgerBtn?.classList.remove("is-open");
  hamburgerBtn?.setAttribute("aria-expanded", "false");
  mobileDrawer?.classList.remove("is-open");
  mobileDrawer?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
}

function toggleMobileMenu() {
  const isOpen = mobileDrawer?.classList.contains("is-open");
  if (isOpen) {
    closeMobileMenu();
  } else {
    hamburgerBtn?.classList.add("is-open");
    hamburgerBtn?.setAttribute("aria-expanded", "true");
    mobileDrawer?.classList.add("is-open");
    mobileDrawer?.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  }
}

hamburgerBtn?.addEventListener("click", toggleMobileMenu);
document.getElementById("mobileCloseBtn")?.addEventListener("click", closeMobileMenu);
document.getElementById("mobileBackdrop")?.addEventListener("click", closeMobileMenu);
document.querySelectorAll(".mobile-link, .mobile-drawer__cta, .mobile-drawer__brand").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Swipe to close mobile drawer naturally with finger
(function bindMobileDrawerSwipe() {
  const panel = mobileDrawer?.querySelector(".mobile-drawer__panel");
  if (!panel) return;
  let startX = null;
  panel.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  panel.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    const isRtl = document.documentElement.dir === "rtl";
    if ((isRtl && dx < -60) || (!isRtl && dx > 60)) {
      closeMobileMenu();
    }
  }, { passive: true });
})();

// Scroll state + Active nav highlight + Mobile Dock + Progress Beam (ZERO layout thrashing!)
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const dockLinks = Array.from(document.querySelectorAll(".mobile-dock__item"));
const mobileDock = document.getElementById("mobileDock");
const scrollProgressEl = document.getElementById("scrollProgress");
const wideStageEl = document.getElementById("widePortraitStage");
const timelineEl = document.getElementById("timelineContainer");
const timelineProgressEl = document.getElementById("timelineProgress");
const sections = ["home", "about", "projects", "skills", "journey", "estimate", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

let scrollTicking = false;
let isActivelyScrolling = false;
let activeScrollTimer = null;
let lastActiveId = "home";
let cachedDocHeight = 1;
let cachedVh = window.innerHeight || 800;
let cachedVw = window.innerWidth || 1200;
let cachedSectionTops = [];
let cachedTimelineTop = 0;
let cachedTimelineHeight = 1;

function refreshScrollMetrics() {
  cachedVh = window.innerHeight || 800;
  cachedVw = window.innerWidth || 1200;
  cachedDocHeight = Math.max(1, document.documentElement.scrollHeight - cachedVh);
  cachedSectionTops = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
  if (timelineEl) {
    const r = timelineEl.getBoundingClientRect();
    cachedTimelineTop = r.top + window.scrollY;
    cachedTimelineHeight = Math.max(1, r.height);
  }
}

let resizeMetricsTimer = null;
window.addEventListener(
  "resize",
  () => {
    clearTimeout(resizeMetricsTimer);
    resizeMetricsTimer = setTimeout(refreshScrollMetrics, 140);
  },
  { passive: true }
);
window.addEventListener("load", refreshScrollMetrics, { passive: true });
setTimeout(refreshScrollMetrics, 350);
// Fonts, images and language switches change section positions after load
if ("ResizeObserver" in window) {
  new ResizeObserver(() => {
    clearTimeout(resizeMetricsTimer);
    resizeMetricsTimer = setTimeout(refreshScrollMetrics, 140);
  }).observe(document.body);
}

// Pause decorative loops in sections that are off screen (saves CPU, GPU and battery)
if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.target.classList.toggle("is-offscreen", !en.isIntersecting)),
    { rootMargin: "200px 0px" }
  );
  document.querySelectorAll("main > section, .footer").forEach((el) => motionObserver.observe(el));
}

function onScroll() {
  scrollTicking = false;
  const scrollY = window.scrollY;
  navbar?.classList.toggle("is-scrolled", scrollY > 36);

  // Top GPU scroll progress beam
  if (scrollProgressEl && cachedDocHeight > 0) {
    const ratio = Math.min(1, Math.max(0, scrollY / cachedDocHeight));
    scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  // Show floating mobile dock once user scrolls past initial hero fold
  if (mobileDock) {
    mobileDock.classList.toggle("is-visible", scrollY > 260);
  }

  // Gently dim the fixed wide portrait backdrop as user scrolls below the hero
  if (wideStageEl && cachedVw > 960) {
    const progress = Math.min(1, scrollY / (cachedVh * 0.85));
    const opacity = 1 - progress * 0.78;
    wideStageEl.style.opacity = opacity.toFixed(3);
  }

  // Active section highlight (only touches DOM when active section changes!)
  const offset = scrollY + cachedVh * 0.32;
  let activeId = "home";
  for (let i = 0; i < cachedSectionTops.length; i++) {
    if (cachedSectionTops[i].top <= offset) {
      activeId = cachedSectionTops[i].id;
    }
  }
  if (activeId !== lastActiveId) {
    lastActiveId = activeId;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
    dockLinks.forEach((link) => {
      const target = link.dataset.dockTarget;
      link.classList.toggle("active", target === activeId || (target === "home" && activeId === "about"));
    });
  }

  // GPU-only vertical timeline progress bar (zero layout reflow!)
  if (timelineProgressEl && cachedTimelineHeight > 1) {
    const rectTop = cachedTimelineTop - scrollY;
    const pct = Math.min(1, Math.max(0, (cachedVh * 0.72 - rectTop) / cachedTimelineHeight));
    timelineProgressEl.style.transform = `scaleY(${pct.toFixed(4)})`;
  }
}

window.addEventListener(
  "scroll",
  () => {
    isActivelyScrolling = true;
    clearTimeout(activeScrollTimer);
    activeScrollTimer = setTimeout(() => {
      isActivelyScrolling = false;
    }, 130);
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);

// Language switcher button with cinematic transition veil (matching video)
document.getElementById("langToggle")?.addEventListener("click", () => {
  const next = currentLang === "en" ? "fa" : "en";
  const veil = document.getElementById("langVeil");
  const label = document.getElementById("langVeilLabel");
  if (veil && label && !prefersReducedMotion) {
    label.textContent = next === "fa" ? "فارسی" : "English";
    veil.classList.add("is-active");
    setTimeout(() => renderLanguage(next), 220);
    setTimeout(() => veil.classList.remove("is-active"), 580);
  } else {
    renderLanguage(next);
  }
});
