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
const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;
const isAndroid = /Android/i.test(navigator.userAgent || "");
const isLowEndDevice =
  (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) ||
  (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= (isAndroid || isTouchDevice ? 8 : 4)) ||
  isAndroid ||
  Boolean(navigator.connection && navigator.connection.saveData);

if (isLowEndDevice || isTouchDevice) {
  document.body.classList.add("perf-lite");
  document.documentElement.classList.add("perf-lite");
}

// 1-2 GB devices: also drop blur layers and reserved GPU layers (see "Very low memory" in styles.css)
const isVeryLowMemory = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2;
if (isVeryLowMemory) document.body.classList.add("perf-min");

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
