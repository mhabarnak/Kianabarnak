// 3D project slider: layout, drag, arrows and dots.
"use strict";

function renderProjectVisualHtml(proj) {
  if (proj.image) {
    return `<img src="${proj.image}" alt="${proj.title}" class="project-cover-img" draggable="false" loading="lazy" decoding="async" />`;
  }
  return `
    <div class="art-canvas">
      <div class="art-canvas__grid"></div>
      <div class="art-canvas__glow"></div>
      ${getProjectArtwork(proj.visualStyle)}
    </div>`;
}

let heroSliderIndex = 0;
let coverflowItems = [];

let didDragCoverflow = false;
let refreshChestFrame = null; // re-applies the current unlock frame after a re-render

function renderHeroSlider(projectsData, heroData) {
  const stage = document.getElementById("heroSliderTrack");
  const dotsWrap = document.getElementById("heroSliderDots");
  if (!stage) return;

  coverflowItems = projectsData.items;
  const isFa = currentLang === "fa";

  const headingEl = document.getElementById("coverflowHeading");
  const hintEl = document.getElementById("coverflowHint");
  const eyesHintEl = document.getElementById("eyesHint");
  if (headingEl) headingEl.textContent = isFa ? "وب‌سایت‌هایی که ساخته‌ام" : "Websites I've Built";
  if (hintEl) {
    hintEl.textContent = isFa
      ? "کارت‌ها را به چپ و راست بکشید یا برای مشاهده جزئیات کلیک کنید."
      : "Drag the cards left and right. Tap a card to inspect up close.";
  }
  if (eyesHintEl) {
    eyesHintEl.textContent = isFa
      ? "چشم‌ها ماوس را دنبال می‌کنند؛ کلیک کن!"
      : "The eyes watch your cursor — click to blink!";
  }

  stage.innerHTML = coverflowItems
    .map(
      (proj, i) => `
    <article class="cf-card" data-project-id="${proj.id}" data-slide-idx="${i}" tabindex="0" role="button" aria-label="${proj.title}">
      <span class="cf-card__badge ${proj.isReal ? "cf-card__badge--live" : ""}">${proj.isReal ? "LIVE" : proj.num}</span>
      ${renderProjectVisualHtml(proj)}
    </article>`
    )
    .join("");

  if (dotsWrap) {
    dotsWrap.innerHTML = coverflowItems
      .map(
        (_, i) =>
          `<button type="button" class="hero-slider__dot-btn ${i === heroSliderIndex ? "is-active" : ""}" data-dot-idx="${i}" aria-label="Slide ${i + 1}"></button>`
      )
      .join("");

    dotsWrap.querySelectorAll(".hero-slider__dot-btn").forEach((dot) => {
      dot.addEventListener("click", () => scrollHeroSliderTo(Number(dot.dataset.dotIdx)));
    });
  }

  stage.querySelectorAll(".cf-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (didDragCoverflow) return;
      const idx = Number(card.dataset.slideIdx);
      if (idx !== heroSliderIndex) {
        scrollHeroSliderTo(idx);
      } else {
        openProjectModal(card.dataset.projectId);
      }
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });

  updateCoverflowLayout();
  refreshChestFrame?.();
}

function updateCoverflowLayout(dragOffsetPx = 0) {
  const stage = document.getElementById("heroSliderTrack");
  if (!stage || !coverflowItems.length) return;
  // Until the lock has fully opened, card positions belong to the unlock sequence
  if (!coverflowChestReady) refreshChestFrame?.();
  const cards = coverflowChestReady ? stage.querySelectorAll(".cf-card") : [];
  const n = cards.length;
  const isMobile = window.innerWidth <= 640;
  const stepX = isMobile ? 165 : Math.min(310, window.innerWidth * 0.24);
  const dragNorm = dragOffsetPx / stepX;

  cards.forEach((card, i) => {
    let diff = i - heroSliderIndex + dragNorm;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;

    const abs = Math.abs(diff);
    const tx = diff * stepX;
    const tz = -abs * (isMobile ? 95 : 135);
    const ry = Math.max(-28, Math.min(28, -diff * 24));
    const sc = Math.max(0.76, 1.05 - abs * 0.14);
    const op = abs > 2.2 ? 0 : Math.max(0.42, 1 - abs * 0.28);

    card.classList.toggle("is-center", Math.abs(i - heroSliderIndex) === 0 && dragOffsetPx === 0);
    card.style.zIndex = String(20 - Math.round(abs));
    card.style.opacity = op.toFixed(2);
    card.style.pointerEvents = abs > 2 ? "none" : "auto";
    card.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
  });

  const activeProj = coverflowItems[heroSliderIndex];
  if (activeProj) {
    const titleEl = document.getElementById("coverflowActiveTitle");
    const subEl = document.getElementById("coverflowActiveSub");
    const linkEl = document.getElementById("coverflowActiveLink");
    if (titleEl) titleEl.textContent = activeProj.title;
    if (subEl) subEl.textContent = activeProj.subtitle;
    if (linkEl) {
      const hasLive = activeProj.isReal && activeProj.liveUrl;
      linkEl.hidden = !hasLive;
      if (hasLive) {
        linkEl.href = activeProj.liveUrl;
        linkEl.textContent = currentLang === "fa" ? "مشاهده سایت زنده ↗" : "Visit Live Site ↗";
      }
    }
  }

  document.querySelectorAll(".hero-slider__dot-btn").forEach((d, i) => {
    d.classList.toggle("is-active", i === heroSliderIndex);
  });
}

function scrollHeroSliderTo(index) {
  if (!coverflowItems.length) return;
  heroSliderIndex = ((index % coverflowItems.length) + coverflowItems.length) % coverflowItems.length;
  updateCoverflowLayout(0);
}

// Silky real-time drag / swipe on 3D Coverflow (never grabs image!)
(function bindCoverflowDrag() {
  const stage = document.getElementById("heroSliderTrack");
  if (!stage) return;
  let startX = null;
  let lastDx = 0;

  stage.addEventListener("dragstart", (e) => e.preventDefault());

  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    startX = e.clientX;
    lastDx = 0;
    didDragCoverflow = false;
    stage.querySelectorAll(".cf-card").forEach((c) => c.classList.add("is-dragging"));
  });

  window.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    lastDx = e.clientX - startX;
    if (Math.abs(lastDx) > 8) didDragCoverflow = true;
    updateCoverflowLayout(lastDx * 0.72);
  });

  function endDrag(commit) {
    if (startX === null) return;
    const dx = commit ? lastDx : 0;
    startX = null;
    lastDx = 0;
    stage.querySelectorAll(".cf-card").forEach((c) => c.classList.remove("is-dragging"));
    if (Math.abs(dx) > 48) {
      scrollHeroSliderTo(heroSliderIndex + (dx < 0 ? 1 : -1));
    } else {
      updateCoverflowLayout(0);
    }
    setTimeout(() => {
      didDragCoverflow = false;
    }, 60);
  }

  window.addEventListener("pointerup", () => endDrag(true));
  // Touch browsers send pointercancel (not pointerup) once a vertical scroll takes over
  window.addEventListener("pointercancel", () => endDrag(false));

  window.addEventListener("resize", () => updateCoverflowLayout(0));
})();

document.getElementById("heroSliderPrev")?.addEventListener("click", () => scrollHeroSliderTo(heroSliderIndex - 1));
document.getElementById("heroSliderNext")?.addEventListener("click", () => scrollHeroSliderTo(heroSliderIndex + 1));
