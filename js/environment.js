// Device detection, safe storage and shared state.
"use strict";

const CFG = window.KIAN_CONFIG;

// Prevent browser from restoring mid-page scroll position on initial load
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Detected by the inline script at the top of index.html, before the first paint
const { touch: isTouchDevice, low: isLowEndDevice } = window.KIAN_DEVICE;
for (const name of ["perf-lite", "perf-min"]) {
  document.body.classList.toggle(name, document.documentElement.classList.contains(name));
}

document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("tab-hidden", document.hidden);
});

// localStorage throws when the visitor blocks site data; the site must still run
const store = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {}
  },
};

let currentLang = store.get("kianabarnak_lang") || CFG.defaultLang || "fa";
if (!CFG.content[currentLang]) currentLang = "fa";
let currentFilter = "all";
