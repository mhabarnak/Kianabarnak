// Shared like counter and footer.
"use strict";

// Interactive Global Shared Footer Heart Counter
const footerHeartBtn = document.getElementById("footerHeartBtn");
const footerHeartCount = document.getElementById("footerHeartCount");
const LIKE_STORAGE_COUNT = "kianabarnak_global_hearts";
const LIKE_STORAGE_FLAG = "kianabarnak_has_liked";
const LIKE_ENDPOINTS = [
  {
    get: "https://abacus.jasoncameron.dev/get/kianabarnak-portfolio/likes",
    hit: "https://abacus.jasoncameron.dev/hit/kianabarnak-portfolio/likes",
  },
  {
    get: "https://countapi.mileshilliard.com/api/v1/get/kianabarnak_portfolio_likes",
    hit: "https://countapi.mileshilliard.com/api/v1/hit/kianabarnak_portfolio_likes",
  },
];

let activeLikeProvider = 0;
let globalHeartCount = Number(store.get(LIKE_STORAGE_COUNT) || 0);
let hasLikedSite = store.get(LIKE_STORAGE_FLAG) === "1";
let likeRequestInFlight = false;

function renderHeartCount(val) {
  if (!footerHeartCount) return;
  const safeVal = Math.max(0, Number(val) || 0);
  globalHeartCount = safeVal;
  store.set(LIKE_STORAGE_COUNT, String(safeVal));
  footerHeartCount.hidden = false;
  footerHeartCount.textContent = safeVal.toLocaleString("en-US");
}

async function requestGlobalLikes(action) {
  for (let offset = 0; offset < LIKE_ENDPOINTS.length; offset++) {
    const idx = (activeLikeProvider + offset) % LIKE_ENDPOINTS.length;
    const url = LIKE_ENDPOINTS[idx][action];
    try {
      const res = await fetch(url, { method: "GET", mode: "cors", cache: "no-store" });
      if (res.status === 404 && action === "get") {
        activeLikeProvider = idx;
        return 0;
      }
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = Number(data?.value);
      if (!Number.isNaN(parsed) && parsed >= 0) {
        activeLikeProvider = idx;
        return parsed;
      }
    } catch {
      // Try next provider
    }
  }
  return null;
}

function burstFooterHearts() {
  const wrap = footerHeartBtn?.querySelector(".footer-heart-wrap");
  if (!wrap || prefersReducedMotion) return;
  for (let i = 0; i < 5; i++) {
    const spark = document.createElement("span");
    spark.className = "heart-spark";
    spark.textContent = "♥";
    spark.style.setProperty("--sx", `${((Math.random() - 0.5) * 44).toFixed(0)}px`);
    wrap.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  }
}

if (footerHeartBtn) {
  if (hasLikedSite) {
    footerHeartBtn.classList.add("is-liked");
    footerHeartBtn.setAttribute("aria-pressed", "true");
  }
  if (globalHeartCount > 0) {
    renderHeartCount(globalHeartCount);
  }

  // Load live shared total across all visitors on page open
  requestGlobalLikes("get").then((liveVal) => {
    if (liveVal !== null) {
      renderHeartCount(liveVal);
    } else if (footerHeartCount && footerHeartCount.hidden) {
      renderHeartCount(globalHeartCount);
    }
  });

  footerHeartBtn.addEventListener("click", async () => {
    burstFooterHearts();

    if (hasLikedSite || likeRequestInFlight) return;
    likeRequestInFlight = true;
    hasLikedSite = true;
    store.set(LIKE_STORAGE_FLAG, "1");
    footerHeartBtn.classList.add("is-liked");
    footerHeartBtn.setAttribute("aria-pressed", "true");

    // Optimistic immediate UI update
    renderHeartCount(globalHeartCount + 1);

    const updatedVal = await requestGlobalLikes("hit");
    if (updatedVal !== null) {
      renderHeartCount(updatedVal);
    }
    likeRequestInFlight = false;
  });
}

// Back to top
document.getElementById("backToTopBtn")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
});

// Footer year
const yearEl = document.getElementById("footerYear");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
