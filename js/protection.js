// Copy and right-click protection.
"use strict";

// --------------------------------------------------------------------------
// Content Protection: Anti-Copy, Anti-Right-Click, Anti-Save & Screenshot Deterrence
// --------------------------------------------------------------------------
(function initContentProtection() {
  const toast = document.createElement("div");
  toast.className = "shield-toast";
  toast.setAttribute("role", "alert");
  document.body.appendChild(toast);

  let toastTimer = null;
  let blurTimer = null;

  function notifyBlocked() {
    toast.textContent =
      currentLang === "fa"
        ? "© Kianabarnak — کپی‌برداری و ذخیره‌سازی محتوا مجاز نیست"
        : "© Kianabarnak — Copying or saving content is protected";
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2000);
  }

  function flashShield() {
    document.body.classList.add("shield-blur");
    notifyBlocked();
    clearTimeout(blurTimer);
    blurTimer = setTimeout(() => document.body.classList.remove("shield-blur"), 1400);
  }

  // Block right-click & drag everywhere except form inputs
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest("input, textarea")) return;
    e.preventDefault();
    notifyBlocked();
  });

  document.addEventListener("dragstart", (e) => e.preventDefault());

  document.addEventListener("copy", (e) => {
    if (e.target instanceof Element && e.target.closest("input, textarea, #copyEmailBtn")) return;
    e.preventDefault();
    notifyBlocked();
  });

  document.addEventListener("cut", (e) => {
    if (e.target instanceof Element && e.target.closest("input, textarea")) return;
    e.preventDefault();
  });

  // Block common copy / view-source / save shortcuts (screenshots allowed!)
  document.addEventListener("keydown", (e) => {
    if (!e.key) return; // browser autofill fires keydown without a key
    const k = e.key.toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (
      e.key === "F12" ||
      (ctrlOrCmd && (k === "u" || k === "s")) ||
      (ctrlOrCmd && e.shiftKey && (k === "i" || k === "j" || k === "c"))
    ) {
      e.preventDefault();
      notifyBlocked();
      return;
    }

    if (ctrlOrCmd && (k === "c" || k === "a") && !e.target.closest("input, textarea")) {
      e.preventDefault();
      notifyBlocked();
    }
  });
})();
