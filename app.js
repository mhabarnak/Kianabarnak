/**
 * ============================================================================
 * KIAN — CINEMATIC INTERACTION & ANIMATION ENGINE
 * Uses GSAP + ScrollTrigger when available, with a seamless native fallback.
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.KIAN_CONFIG;
  if (!CFG) return;

  // Prevent browser from restoring mid-page scroll position on initial load
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const isLowEndDevice =
    (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) ||
    (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) ||
    Boolean(navigator.connection && navigator.connection.saveData);

  if (isLowEndDevice || isTouchDevice) {
    document.body.classList.add("perf-lite");
  }

  let currentLang = localStorage.getItem("kianabarnak_lang") || CFG.defaultLang || "fa";
  if (!CFG.content[currentLang]) currentLang = "fa";
  let currentFilter = "all";

  // --------------------------------------------------------------------------
  // Minimal Custom SVG Icons (Pillar & Project Editorial Artworks)
  // --------------------------------------------------------------------------
  const PILLAR_ICONS = [
    // 01 Development
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    // 02 UI/UX Design
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><circle cx="17" cy="17" r="4"/></svg>`,
    // 03 Artificial Intelligence
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/></svg>`,
    // 04 Creative Technology
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="21 7 12 12 3 7"/></svg>`,
  ];

  function getProjectArtwork(style) {
    const artworks = {
      "editorial-web": `
        <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="20" y="16" width="380" height="188" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
          <line x1="20" y1="44" x2="400" y2="44" stroke="rgba(255,255,255,0.08)"/>
          <circle cx="38" cy="30" r="3.5" fill="#E50925"/>
          <circle cx="51" cy="30" r="3.5" fill="rgba(255,255,255,0.22)"/>
          <circle cx="64" cy="30" r="3.5" fill="rgba(255,255,255,0.12)"/>
          <rect x="44" y="68" width="136" height="10" rx="2" fill="rgba(255,255,255,0.75)"/>
          <rect x="44" y="88" width="94" height="7" rx="2" fill="rgba(255,255,255,0.2)"/>
          <rect x="44" y="114" width="66" height="22" rx="11" fill="#E50925"/>
          <rect x="218" y="64" width="156" height="114" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(229,9,37,0.35)"/>
          <path d="M240 154L276 112L308 136L354 88" stroke="#E50925" stroke-width="2" stroke-linecap="round"/>
          <circle cx="354" cy="88" r="4" fill="#F4F3F0"/>
        </svg>`,
      "editorial-code": `
        <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="34" y="20" width="352" height="180" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
          <line x1="94" y1="20" x2="94" y2="200" stroke="rgba(255,255,255,0.07)"/>
          <rect x="52" y="48" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
          <rect x="52" y="72" width="24" height="5" rx="2" fill="rgba(229,9,37,0.7)"/>
          <rect x="52" y="96" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
          <rect x="52" y="120" width="24" height="5" rx="2" fill="rgba(255,255,255,0.15)"/>
          <rect x="116" y="48" width="90" height="6" rx="2" fill="#E50925"/>
          <rect x="216" y="48" width="110" height="6" rx="2" fill="rgba(255,255,255,0.5)"/>
          <rect x="134" y="72" width="176" height="6" rx="2" fill="rgba(255,255,255,0.28)"/>
          <rect x="134" y="96" width="128" height="6" rx="2" fill="rgba(255,255,255,0.45)"/>
          <rect x="134" y="120" width="198" height="6" rx="2" fill="rgba(255,255,255,0.2)"/>
          <rect x="116" y="152" width="62" height="18" rx="4" fill="rgba(229,9,37,0.18)" stroke="rgba(229,9,37,0.5)"/>
        </svg>`,
      "editorial-ui": `
        <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="30" y="28" width="150" height="164" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.14)"/>
          <text x="52" y="88" fill="#F4F3F0" font-family="Satoshi, sans-serif" font-size="38" font-weight="800">Aa</text>
          <rect x="52" y="108" width="96" height="4" rx="2" fill="rgba(255,255,255,0.22)"/>
          <rect x="52" y="122" width="68" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
          <circle cx="64" cy="158" r="10" fill="#080808" stroke="rgba(255,255,255,0.3)"/>
          <circle cx="92" cy="158" r="10" fill="#E50925"/>
          <circle cx="120" cy="158" r="10" fill="#F4F3F0"/>
          <rect x="200" y="28" width="190" height="74" rx="10" fill="#0B0B0D" stroke="rgba(229,9,37,0.35)"/>
          <rect x="220" y="54" width="76" height="22" rx="11" fill="#E50925"/>
          <rect x="308" y="54" width="62" height="22" rx="11" stroke="rgba(255,255,255,0.3)"/>
          <rect x="200" y="118" width="190" height="74" rx="10" fill="#0B0B0D" stroke="rgba(255,255,255,0.12)"/>
          <rect x="222" y="146" width="146" height="6" rx="3" fill="rgba(255,255,255,0.14)"/>
          <rect x="222" y="146" width="94" height="6" rx="3" fill="#E50925"/>
        </svg>`,
      "editorial-ai": `
        <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="210" cy="110" r="76" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 6"/>
          <circle cx="210" cy="110" r="46" stroke="rgba(229,9,37,0.45)"/>
          <circle cx="210" cy="110" r="14" fill="#E50925"/>
          <line x1="210" y1="34" x2="210" y2="64" stroke="rgba(255,255,255,0.3)"/>
          <line x1="210" y1="156" x2="210" y2="186" stroke="rgba(255,255,255,0.3)"/>
          <line x1="134" y1="110" x2="164" y2="110" stroke="rgba(255,255,255,0.3)"/>
          <line x1="256" y1="110" x2="286" y2="110" stroke="rgba(255,255,255,0.3)"/>
          <circle cx="210" cy="34" r="4" fill="#F4F3F0"/>
          <circle cx="210" cy="186" r="4" fill="#F4F3F0"/>
          <circle cx="134" cy="110" r="4" fill="#F4F3F0"/>
          <circle cx="286" cy="110" r="4" fill="#F4F3F0"/>
          <circle cx="156" cy="56" r="3" fill="#E50925"/>
          <circle cx="264" cy="164" r="3" fill="#E50925"/>
        </svg>`,
      "editorial-creative": `
        <svg class="art-canvas__svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M36 144C94 42 152 178 210 110C268 42 326 178 384 76" stroke="#E50925" stroke-width="2"/>
          <path d="M36 164C94 62 152 198 210 130C268 62 326 198 384 96" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
          <path d="M36 124C94 22 152 158 210 90C268 22 326 158 384 56" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
          <circle cx="210" cy="110" r="5" fill="#F4F3F0"/>
        </svg>`,
    };
    return artworks[style] || artworks["editorial-web"];
  }

  // Helper to resolve nested keys like "hero.ctaPrimary"
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
  }

  // --------------------------------------------------------------------------
  // Render Content for Selected Language (EN / FA)
  // --------------------------------------------------------------------------
  function renderLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("kianabarnak_lang", lang);
    const data = CFG.content[lang];
    const isFa = lang === "fa";

    document.documentElement.lang = lang;
    document.documentElement.dir = isFa ? "rtl" : "ltr";
    document.title = data.metaTitle;

    // Update toggle highlight
    document.querySelectorAll(".lang-toggle__opt").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lang === lang);
    });

    // Update all static data-i18n nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(data, el.dataset.i18n);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    // Form placeholders
    const nameInput = document.getElementById("inputName");
    const emailInput = document.getElementById("inputEmail");
    const msgInput = document.getElementById("inputMessage");
    if (nameInput) nameInput.placeholder = data.contact.form.namePlaceholder;
    if (emailInput) emailInput.placeholder = data.contact.form.emailPlaceholder;
    if (msgInput) msgInput.placeholder = data.contact.form.messagePlaceholder;

    // Contact Email & Footer Location
    const emailLink = document.getElementById("directEmailLink");
    if (emailLink) {
      emailLink.textContent = CFG.contactInfo.email;
      emailLink.href = `mailto:${CFG.contactInfo.email}`;
    }
    const footerLocation = document.getElementById("footerLocation");
    if (footerLocation) {
      footerLocation.textContent = isFa ? CFG.contactInfo.locationFa : CFG.contactInfo.locationEn;
    }

    renderHeroSlider(data.projects, data.hero);
    renderAbout(data.about);
    renderTriptych(data.projects);
    renderProjectFilters(data.projects.categories);
    renderProjects(data.projects);
    renderExpertise(data.skills.disciplines);
    renderTimeline(data.journey.timeline);
    renderSocials();
    if (typeof renderNotifications === "function") renderNotifications();
    if (typeof renderCodeStatic === "function") renderCodeStatic();
  }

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
  }

  function updateCoverflowLayout(dragOffsetPx = 0) {
    const stage = document.getElementById("heroSliderTrack");
    if (!stage || !coverflowItems.length) return;
    if (!coverflowChestReady && dragOffsetPx === 0) return;
    const cards = stage.querySelectorAll(".cf-card");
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

    window.addEventListener("pointerup", () => {
      if (startX === null) return;
      const dx = lastDx;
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
    });

    window.addEventListener("resize", () => updateCoverflowLayout(0));
  })();

  document.getElementById("heroSliderPrev")?.addEventListener("click", () => scrollHeroSliderTo(heroSliderIndex - 1));
  document.getElementById("heroSliderNext")?.addEventListener("click", () => scrollHeroSliderTo(heroSliderIndex + 1));

  function renderAbout(about) {
    const paraContainer = document.getElementById("aboutParagraphs");
    if (paraContainer) {
      paraContainer.innerHTML = about.paragraphs.map((p) => `<p>${p}</p>`).join("");
    }

    const traitsGrid = document.getElementById("traitsGrid");
    if (traitsGrid) {
      traitsGrid.innerHTML = about.traits
        .map(
          (t) => `
        <article class="principle-cell">
          <span class="principle-cell__num">${t.num}</span>
          <h3 class="principle-cell__title">${t.title}</h3>
          <p class="principle-cell__desc">${t.desc}</p>
        </article>`
        )
        .join("");
    }
  }

  function renderTriptych(projectsData) {
    const stage = document.getElementById("triptychStage");
    if (!stage) return;
    const featured = projectsData.items.slice(0, 3);
    stage.innerHTML = featured
      .map(
        (proj) => `
      <article class="triptych-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="${proj.title}">
        <div class="triptych-card__visual">
          ${renderProjectVisualHtml(proj)}
        </div>
        <div class="triptych-card__body">
          <div class="triptych-card__top">
            <span>${proj.num} — ${proj.categoryLabel}</span>
            <span>${proj.year}</span>
          </div>
          <h3 class="triptych-card__title">${proj.title}</h3>
          <p class="triptych-card__sub">${proj.subtitle}</p>
        </div>
      </article>`
      )
      .join("");

    stage.querySelectorAll(".triptych-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderProjectFilters(categories) {
    const bar = document.getElementById("projectFilters");
    if (!bar) return;
    bar.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-btn ${cat.id === currentFilter ? "is-active" : ""}"
        data-filter="${cat.id}"
        role="tab"
        aria-selected="${cat.id === currentFilter}"
      >${cat.label}</button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderProjectFilters(categories);
        renderProjects(CFG.content[currentLang].projects);
      });
    });
  }

  function renderProjects(projectsData) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filtered =
      currentFilter === "all"
        ? projectsData.items
        : projectsData.items.filter((item) => item.category === currentFilter);

    grid.innerHTML = filtered
      .map(
        (proj) => `
      <article class="project-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="${proj.title}">
        <div class="project-card__visual">
          <span class="project-card__badge ${proj.isReal ? "project-card__badge--live" : ""}">${proj.isReal ? proj.status : projectsData.placeholderBadge}</span>
          ${renderProjectVisualHtml(proj)}
        </div>
        <div class="project-card__body">
          <div class="project-card__top">
            <span class="project-card__cat">${proj.num} — ${proj.categoryLabel}</span>
            <span class="mono-idx">${proj.year}</span>
          </div>
          <h3 class="project-card__title">${proj.title}</h3>
          <p class="project-card__sub">${proj.subtitle}</p>
          <div class="project-card__footer">
            <div class="tag-row">
              ${proj.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
            </div>
            <span class="project-card__cta">
              <span>${projectsData.viewCase}</span>
              <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </article>`
      )
      .join("");

    // Bind interactive modal + subtle 3D perspective tilt
    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });

      bindTilt(card, 7);
    });

    // If chest has already opened, keep cards visible immediately on filter/lang switch
    if (projectsChestOpened) {
      grid.classList.remove("is-awaiting-chest");
    }
  }

  // --------------------------------------------------------------------------
  // Scroll-Scrubbed 3D Obsidian & Crimson Treasure Chest Unboxing
  // (Closed chest first -> scroll slowly opens lid -> each scroll pops 1 card!)
  // --------------------------------------------------------------------------
  let projectsChestOpened = false;
  let coverflowChestReady = false;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function spawnChestSparks(sparksId) {
    const container = document.getElementById(sparksId);
    if (!container || prefersReducedMotion) return;
    container.innerHTML = "";
    const count = isTouchDevice ? 10 : 18;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement("span");
      spark.className = "chest-spark";
      const angle = ((i / (count - 1)) - 0.5) * 145 + (Math.random() - 0.5) * 20;
      const dist = 85 + Math.random() * 115;
      const rad = (angle * Math.PI) / 180;
      const tx = Math.sin(rad) * dist;
      const ty = -Math.cos(rad) * dist - 24;
      spark.style.setProperty("--tx", `${tx.toFixed(0)}px`);
      spark.style.setProperty("--ty", `${ty.toFixed(0)}px`);
      spark.style.setProperty("--sz", `${(4 + Math.random() * 5).toFixed(0)}px`);
      spark.style.setProperty("--dur", `${(0.95 + Math.random() * 0.55).toFixed(2)}s`);
      spark.style.animationDelay = `${(Math.random() * 0.18).toFixed(2)}s`;
      container.appendChild(spark);
      setTimeout(() => spark.remove(), 1700);
    }
  }

  function initProjectsChestObserver() {
    // 1. TOP STICKY COVERFLOW TREASURE CHEST (Scroll-Scrubbed One-by-One)
    const band = document.getElementById("featuredChestBand");
    const cfStage = document.getElementById("coverflowChestStage");
    const cfBtn = document.getElementById("coverflowChestBtn");
    const cfTrack = document.getElementById("heroSliderTrack");
    const cfCaption = document.getElementById("coverflowChestCaption");
    const cfFooterCap = document.getElementById("coverflowCaption");
    const cfDots = document.getElementById("heroSliderDots");
    const cfLockCode = document.getElementById("coverflowLockCode");
    const CF_CMD = "unlock(projects)";

    let cfTargetP = 0;
    let cfSmoothP = 0;
    let cfSparked = false;
    let cfManualReplay = false;
    let cfLockedOpen = false;

    function applyCoverflowChestFrame(p) {
      if (!cfStage || !cfTrack) return;
      // Live character-by-character typing of "unlock(projects)" as user scrolls (p = 0.00 -> 0.22)!
      if (cfLockCode) {
        const typedLen = p <= 0.01 ? 0 : Math.min(CF_CMD.length, Math.ceil(clamp01(p / 0.22) * CF_CMD.length));
        cfLockCode.textContent = typedLen === 0 ? "locked" : CF_CMD.slice(0, typedLen);
      }
      // Shackle pops open smoothly once code finishes typing (p = 0.14 -> 0.32)!
      const lidOpen = easeOutCubic(clamp01((p - 0.14) / 0.18));
      cfStage.style.setProperty("--chest-open", lidOpen.toFixed(4));
      cfStage.classList.toggle("is-open", lidOpen > 0.15);

      if (lidOpen > 0.55 && !cfSparked) {
        cfSparked = true;
        spawnChestSparks("coverflowChestSparks");
      } else if (lidOpen < 0.15) {
        cfSparked = false;
      }

      const cards = Array.from(cfTrack.querySelectorAll(".cf-card"));
      const n = cards.length || 1;
      const isMobile = window.innerWidth <= 640;
      const stepX = isMobile ? 165 : Math.min(310, window.innerWidth * 0.24);

      if (p < 0.985) {
        coverflowChestReady = false;
        cfTrack.classList.remove("is-awaiting-chest");
        cards.forEach((card, i) => {
          // Each card emerges in its own slow scroll window!
          const start = 0.28 + (i * 0.64) / n;
          const span = 0.64 / n + 0.06;
          const localRaw = clamp01((p - start) / span);
          const t = easeOutCubic(localRaw);

          // Target Coverflow resting slot for card i
          let diff = i - heroSliderIndex;
          if (diff > n / 2) diff -= n;
          if (diff < -n / 2) diff += n;
          const abs = Math.abs(diff);
          const endTx = diff * stepX;
          const endTz = -abs * (isMobile ? 95 : 135);
          const endRy = Math.max(-28, Math.min(28, -diff * 24));
          const endSc = Math.max(0.76, 1.05 - abs * 0.14);
          const endOp = abs > 2.2 ? 0 : Math.max(0.42, 1 - abs * 0.28);

          // Emerge smoothly from inside the chest mouth above the stage
          const startY = isMobile ? -195 : -235;
          const arcLift = Math.sin(localRaw * Math.PI) * -75;
          const curTx = endTx * t;
          const curTy = startY * (1 - t) + arcLift;
          const curTz = endTz * t;
          const curRy = endRy * t;
          const curSc = 0.14 + (endSc - 0.14) * t;
          const curOp = localRaw <= 0.01 ? 0 : Math.min(endOp, localRaw * 2.2 * endOp);

          card.style.transition = "none";
          card.style.zIndex = String(20 - Math.round(abs));
          card.style.visibility = localRaw <= 0.01 ? "hidden" : "visible";
          card.style.opacity = curOp.toFixed(3);
          card.style.pointerEvents = localRaw > 0.85 ? "auto" : "none";
          card.style.transform = `translate(-50%, -50%) translate3d(${curTx.toFixed(1)}px, ${curTy.toFixed(1)}px, ${curTz.toFixed(1)}px) rotateY(${curRy.toFixed(1)}deg) scale(${curSc.toFixed(3)})`;
        });
      } else if (!coverflowChestReady) {
        coverflowChestReady = true;
        cfLockedOpen = true;
        cfStage.style.setProperty("--chest-open", "1");
        cfStage.classList.add("is-open");
        if (cfLockCode) cfLockCode.textContent = CF_CMD;
        cards.forEach((c) => {
          c.style.transition = "";
          c.style.visibility = "visible";
        });
        updateCoverflowLayout(0);
        // Zero-jump instant release of sticky hold so scrolling never holds again!
        if (band && !band.classList.contains("is-unlocked-free")) {
          const sticky = band.querySelector(".chest-theatre-sticky");
          const beforeTop = sticky ? sticky.getBoundingClientRect().top : 0;
          band.classList.add("is-unlocked-free");
          if (sticky) {
            const afterTop = sticky.getBoundingClientRect().top;
            window.scrollBy(0, afterTop - beforeTop);
          }
        }
      }

      const revealedCount = cards.filter((_, i) => p >= 0.28 + ((i + 0.6) * 0.64) / n).length;
      if (cfFooterCap) cfFooterCap.style.opacity = clamp01((p - 0.45) / 0.3).toFixed(2);
      if (cfDots) cfDots.style.opacity = clamp01((p - 0.65) / 0.25).toFixed(2);
      if (cfCaption) {
        if (revealedCount === 0) {
          cfCaption.textContent = currentLang === "fa"
            ? "برای باز شدن قفل پروژه‌ها به پایین اسکرول کنید ↓"
            : "Scroll down to unlock projects ↓";
        } else if (revealedCount < n) {
          cfCaption.textContent = currentLang === "fa"
            ? `قفل باز شد! ادامه اسکرول... (${revealedCount} از ${n} پروژه) ↓`
            : `Unlocked! Keep scrolling... (${revealedCount} of ${n}) ↓`;
        } else {
          cfCaption.textContent = currentLang === "fa"
            ? "همه پروژه‌ها باز شدند — برای بازپخش روی قفل کلیک کنید ↻"
            : "All projects unlocked — click lock to replay ↻";
        }
      }
    }

    // 2. LOWER PROJECTS GRID TREASURE CHEST (Identical Sticky Scroll-Scrubbed One-by-One)
    const projRunway = document.getElementById("projectsChestRunway");
    const projStage = document.getElementById("projectsChestStage");
    const projBtn = document.getElementById("projectsChestBtn");
    const projGrid = document.getElementById("projectsGrid");
    const projCaption = document.getElementById("projectsChestCaption");
    const projLockCode = document.getElementById("projectsLockCode");
    const PROJ_CMD = 'openVault("Kianabarnak")';

    let projTargetP = 0;
    let projSmoothP = 0;
    let projSparked = false;
    let projManualReplay = false;
    let projLockedOpen = false;

    function applyProjectsChestFrame(p) {
      if (!projStage || !projGrid) return;
      if (projLockCode) {
        const typedLen = p <= 0.01 ? 0 : Math.min(PROJ_CMD.length, Math.ceil(clamp01(p / 0.22) * PROJ_CMD.length));
        projLockCode.textContent = typedLen === 0 ? "locked" : PROJ_CMD.slice(0, typedLen);
      }
      const lidOpen = easeOutCubic(clamp01((p - 0.14) / 0.18));
      projStage.style.setProperty("--chest-open", lidOpen.toFixed(4));
      projStage.classList.toggle("is-open", lidOpen > 0.15);

      if (lidOpen > 0.55 && !projSparked) {
        projSparked = true;
        spawnChestSparks("chestSparks");
      } else if (lidOpen < 0.15) {
        projSparked = false;
      }

      const cards = Array.from(projGrid.querySelectorAll(".project-card"));
      const n = cards.length || 1;

      if (p < 0.985) {
        projectsChestOpened = false;
        projGrid.classList.remove("is-awaiting-chest");
        cards.forEach((card, i) => {
          const start = 0.28 + (i * 0.64) / n;
          const span = 0.64 / n + 0.06;
          const localRaw = clamp01((p - start) / span);
          const t = easeOutCubic(localRaw);

          const colOffset = (i - (n - 1) / 2) * (window.innerWidth > 960 ? 240 : 0);
          const curX = -colOffset * (1 - t);
          const startY = -235;
          const arcY = Math.sin(localRaw * Math.PI) * -95;
          const curY = startY * (1 - t) + arcY;
          const curSc = 0.12 + 0.88 * t;
          const curRot = (i - 1) * 12 * (1 - t);
          const curOp = localRaw <= 0.01 ? 0 : Math.min(1, localRaw * 2.1);

          card.style.transition = "none";
          card.style.animation = "none";
          card.style.visibility = localRaw <= 0.01 ? "hidden" : "visible";
          card.style.opacity = curOp.toFixed(3);
          card.style.pointerEvents = localRaw > 0.85 ? "auto" : "none";
          card.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curSc.toFixed(3)}) rotate(${curRot.toFixed(1)}deg)`;
        });
      } else if (!projectsChestOpened) {
        projectsChestOpened = true;
        projLockedOpen = true;
        projStage.style.setProperty("--chest-open", "1");
        projStage.classList.add("is-open");
        if (projLockCode) projLockCode.textContent = PROJ_CMD;
        cards.forEach((card) => {
          card.style.transition = "";
          card.style.animation = "";
          card.style.visibility = "visible";
          card.style.opacity = "";
          card.style.transform = "";
          card.style.pointerEvents = "";
        });
        // Zero-jump instant release of sticky hold so scrolling never holds again!
        if (projRunway && !projRunway.classList.contains("is-unlocked-free")) {
          const sticky = projRunway.querySelector(".projects-chest-sticky");
          const beforeTop = sticky ? sticky.getBoundingClientRect().top : 0;
          projRunway.classList.add("is-unlocked-free");
          if (sticky) {
            const afterTop = sticky.getBoundingClientRect().top;
            window.scrollBy(0, afterTop - beforeTop);
          }
        }
      }

      const revealedCount = cards.filter((_, i) => p >= 0.28 + ((i + 0.6) * 0.64) / n).length;
      if (projCaption) {
        if (revealedCount === 0) {
          projCaption.textContent = currentLang === "fa"
            ? "برای باز شدن قفل نمونه‌کارها به پایین اسکرول کنید ↓"
            : "Scroll down to unlock portfolio ↓";
        } else if (revealedCount < n) {
          projCaption.textContent = currentLang === "fa"
            ? `قفل باز شد! ادامه اسکرول... (${revealedCount} از ${n} پروژه) ↓`
            : `Unlocked! Keep scrolling... (${revealedCount} of ${n}) ↓`;
        } else {
          projCaption.textContent = currentLang === "fa"
            ? "همه پروژه‌ها باز شدند — برای بازپخش روی قفل کلیک کنید ↻"
            : "All projects unlocked — click lock to replay ↻";
        }
      }
    }

    function computeScrollTargets() {
      const vh = window.innerHeight || 800;
      const stickyLine = 74;

      if (band && !cfManualReplay && !cfLockedOpen) {
        const rect = band.getBoundingClientRect();
        const scrollable = Math.max(1, band.offsetHeight - vh);
        const computed = rect.top > stickyLine ? 0 : clamp01((stickyLine - rect.top) / scrollable);
        // Once user scrolls >= 88% through runway, smoothly auto-complete to 1.0 (never stops halfway!)
        const snapped = computed >= 0.88 ? 1 : computed;
        if (snapped > cfTargetP) cfTargetP = snapped;
      }

      if (projRunway && !projManualReplay && !projLockedOpen) {
        const rect = projRunway.getBoundingClientRect();
        const scrollable = Math.max(1, projRunway.offsetHeight - vh);
        const computed = rect.top > stickyLine ? 0 : clamp01((stickyLine - rect.top) / scrollable);
        // Once user scrolls >= 88% through runway, smoothly auto-complete to 1.0 (never stops halfway!)
        const snapped = computed >= 0.88 ? 1 : computed;
        if (snapped > projTargetP) projTargetP = snapped;
      }
    }

    // Click on chest plays a slow, graceful 3.2-second full unboxing demo
    function runSlowReplay(which) {
      const duration = 3200;
      const startTs = performance.now();
      if (which === "cf") {
        cfManualReplay = true;
        cfLockedOpen = false;
        coverflowChestReady = false;
        cfSparked = false;
        cfSmoothP = 0;
      } else {
        projManualReplay = true;
        projLockedOpen = false;
        projectsChestOpened = false;
        projSparked = false;
        projSmoothP = 0;
      }
      function step(now) {
        const p = clamp01((now - startTs) / duration);
        if (which === "cf") {
          cfTargetP = p;
          cfSmoothP = p;
          applyCoverflowChestFrame(p);
          if (p < 1) requestAnimationFrame(step);
          else cfManualReplay = false;
        } else {
          projTargetP = p;
          projSmoothP = p;
          applyProjectsChestFrame(p);
          if (p < 1) requestAnimationFrame(step);
          else projManualReplay = false;
        }
      }
      requestAnimationFrame(step);
    }

    cfBtn?.addEventListener("click", () => runSlowReplay("cf"));
    projBtn?.addEventListener("click", () => runSlowReplay("proj"));

    if (prefersReducedMotion) {
      applyCoverflowChestFrame(1);
      applyProjectsChestFrame(1);
      return;
    }

    // Responsive silky damped loop (lerp 0.14 => smooth, never sluggish!)
    function tickChests() {
      computeScrollTargets();

      if (!cfManualReplay) {
        const diffCf = cfTargetP - cfSmoothP;
        if (Math.abs(diffCf) > 0.001) {
          cfSmoothP += diffCf * 0.14;
          applyCoverflowChestFrame(cfSmoothP);
        }
      }

      if (!projManualReplay) {
        const diffPr = projTargetP - projSmoothP;
        if (Math.abs(diffPr) > 0.001) {
          projSmoothP += diffPr * 0.14;
          applyProjectsChestFrame(projSmoothP);
        }
      }

      requestAnimationFrame(tickChests);
    }

    // Initial closed state before scrolling!
    applyCoverflowChestFrame(0);
    applyProjectsChestFrame(0);
    requestAnimationFrame(tickChests);
  }

  const SKILL_ICONS = {
    web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="2.5" y="4" width="19" height="16" rx="2.5"/><line x1="2.5" y1="9" x2="21.5" y2="9"/><polyline points="10 13 8 15 10 17" stroke-linecap="round" stroke-linejoin="round"/><polyline points="14 13 16 15 14 17" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mobile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke-linecap="round"/><circle cx="12" cy="6" r="0.8" fill="currentColor"/></svg>`,
    ui: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><circle cx="17" cy="17" r="4"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M12 2.5v3m0 13v3M2.5 12h3m13 0h3M5.3 5.3l2.1 2.1m9.2 9.2l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  };

  function renderExpertise(disciplines) {
    const list = document.getElementById("expertiseList");
    if (!list) return;
    list.innerHTML = disciplines
      .map(
        (d, idx) => `
      <article class="skill-bento-card">
        <div class="skill-bento-card__head">
          <span class="skill-bento-card__icon" aria-hidden="true">${SKILL_ICONS[d.icon] || PILLAR_ICONS[idx % PILLAR_ICONS.length]}</span>
          <span class="skill-bento-card__num">${d.num}</span>
        </div>
        <h3 class="skill-bento-card__title">${d.title}</h3>
        <p class="skill-bento-card__desc">${d.desc}</p>
        <div class="tag-row">
          ${d.tools.map((tool) => `<span class="tag-pill">${tool}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");

    list.querySelectorAll(".skill-bento-card").forEach((card) => bindTilt(card, 5));
  }

  function renderTimeline(items) {
    const container = document.getElementById("timelineItems");
    if (!container) return;
    container.innerHTML = items
      .map(
        (item) => `
      <article class="timeline-item ${item.editable ? "timeline-item--editable" : ""}">
        <span class="timeline-item__node" aria-hidden="true"></span>
        <span class="timeline-item__period">${item.period}</span>
        <h3 class="timeline-item__role">${item.role}</h3>
        <p class="timeline-item__org">${item.org}</p>
        <p class="timeline-item__desc">${item.desc}</p>
      </article>`
      )
      .join("");
  }

  function renderSocials() {
    const socials = CFG.contactInfo.socials;

    const contactSocials = document.getElementById("contactSocials");
    if (contactSocials) {
      contactSocials.innerHTML = socials
        .map(
          (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-row">
          <span class="social-row__name">${s.name}</span>
          <span class="social-row__handle">${s.handle}</span>
        </a>`
        )
        .join("");
    }

    const footerSocials = document.getElementById("footerSocials");
    if (footerSocials) {
      footerSocials.innerHTML = socials
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`)
        .join("");
    }

    const mobileSocials = document.getElementById("mobileSocials");
    if (mobileSocials) {
      mobileSocials.innerHTML = socials
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`)
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // Project Detail Modal
  // --------------------------------------------------------------------------
  const modal = document.getElementById("projectModal");

  function openProjectModal(projectId) {
    const projectsData = CFG.content[currentLang].projects;
    const proj = projectsData.items.find((p) => p.id === projectId);
    if (!proj || !modal) return;

    document.getElementById("modalVisual").innerHTML = renderProjectVisualHtml(proj);
    document.getElementById("modalCategory").textContent = `${proj.num} — ${proj.categoryLabel}`;
    document.getElementById("modalStatus").textContent = proj.status;
    document.getElementById("modalTitle").textContent = proj.title;
    document.getElementById("modalSubtitle").textContent = proj.subtitle;
    document.getElementById("modalDesc").textContent = proj.description;
    document.getElementById("modalTags").innerHTML = proj.tags
      .map((t) => `<span class="tag-pill">${t}</span>`)
      .join("");
    const noteEl = document.getElementById("modalNote");
    if (noteEl) {
      noteEl.hidden = Boolean(proj.isReal);
      noteEl.textContent = projectsData.modal.note;
    }

    const liveBtn = document.getElementById("modalLiveBtn");
    const codeBtn = document.getElementById("modalCodeBtn");
    const isExternalLive = typeof proj.liveUrl === "string" && proj.liveUrl.startsWith("http");
    liveBtn.textContent = isExternalLive
      ? (currentLang === "fa" ? "مشاهده سایت زنده ↗" : "Visit Live Website ↗")
      : projectsData.modal.liveBtn;
    liveBtn.href = proj.liveUrl || "#contact";
    if (isExternalLive) {
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
    } else {
      liveBtn.removeAttribute("target");
      liveBtn.removeAttribute("rel");
    }
    codeBtn.textContent = projectsData.modal.codeBtn;
    codeBtn.href = proj.codeUrl || "#contact";

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.getElementById("modalCloseBtn")?.addEventListener("click", closeProjectModal);
  document.getElementById("modalBackdrop")?.addEventListener("click", closeProjectModal);
  document.getElementById("modalLiveBtn")?.addEventListener("click", closeProjectModal);
  document.getElementById("modalCodeBtn")?.addEventListener("click", closeProjectModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeMobileMenu();
    }
  });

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

  // Scroll state + Active nav highlight + Mobile Dock + Progress Beam (rAF-throttled)
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const dockLinks = Array.from(document.querySelectorAll(".mobile-dock__item"));
  const mobileDock = document.getElementById("mobileDock");
  const scrollProgressEl = document.getElementById("scrollProgress");
  const sections = ["home", "about", "projects", "skills", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollTicking = false;

  function onScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    navbar?.classList.toggle("is-scrolled", scrollY > 36);

    // Top GPU scroll progress beam
    if (scrollProgressEl && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Show floating mobile dock once user scrolls past initial hero fold
    if (mobileDock) {
      mobileDock.classList.toggle("is-visible", scrollY > 260);
    }

    // Gently dim the fixed wide portrait backdrop as user scrolls below the hero
    const wideStage = document.getElementById("widePortraitStage");
    if (wideStage && window.innerWidth > 960) {
      const progress = Math.min(1, scrollY / (window.innerHeight * 0.85));
      const opacity = 1 - progress * 0.78; // 1.0 in hero -> 0.22 cinematic backdrop while scrolling
      wideStage.style.opacity = opacity.toFixed(3);
    }

    // Active section highlight (navbar + mobile dock)
    const offset = scrollY + window.innerHeight * 0.32;
    let activeId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
    dockLinks.forEach((link) => {
      const target = link.dataset.dockTarget;
      link.classList.toggle("active", target === activeId || (target === "home" && activeId === "about"));
    });

    // Update vertical timeline progress bar smoothly
    const timeline = document.getElementById("timelineContainer");
    const progressEl = document.getElementById("timelineProgress");
    if (timeline && progressEl) {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / rect.height));
      progressEl.style.height = `${(pct * 100).toFixed(1)}%`;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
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

  // Copy email
  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn?.addEventListener("click", async () => {
    const label = document.getElementById("copyBtnLabel");
    try {
      await navigator.clipboard.writeText(CFG.contactInfo.email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = CFG.contactInfo.email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    if (label) {
      label.textContent = CFG.content[currentLang].contact.copiedBtn;
      setTimeout(() => {
        label.textContent = CFG.content[currentLang].contact.copyBtn;
      }, 1800);
    }
  });

  // Contact form handler
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inputName").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const message = document.getElementById("inputMessage").value.trim();
    if (!name || !email || !message) {
      contactForm.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailtoLink = document.getElementById("mailtoFallbackLink");
    if (mailtoLink) {
      mailtoLink.href = `mailto:${CFG.contactInfo.email}?subject=${subject}&body=${body}`;
    }

    const feedback = document.getElementById("formFeedback");
    if (feedback) {
      feedback.hidden = false;
    }
    contactForm.reset();
  });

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
  let globalHeartCount = Number(localStorage.getItem(LIKE_STORAGE_COUNT) || 0);
  let hasLikedSite = localStorage.getItem(LIKE_STORAGE_FLAG) === "1";
  let likeRequestInFlight = false;

  function renderHeartCount(val) {
    if (!footerHeartCount) return;
    const safeVal = Math.max(0, Number(val) || 0);
    globalHeartCount = safeVal;
    localStorage.setItem(LIKE_STORAGE_COUNT, String(safeVal));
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
      localStorage.setItem(LIKE_STORAGE_FLAG, "1");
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

    const portraitParallax = document.getElementById("heroPortraitParallax");
    const heroLeft = document.querySelector(".hero__left");
    const heroRight = document.querySelector(".hero__right");
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      document.body.classList.add("cursor-active");

      // Subtle mouse-responsive portrait parallax (desktop only)
      if (window.innerWidth > 960 && portraitParallax) {
        targetPx = mouseX / window.innerWidth - 0.5;
        targetPy = mouseY / window.innerHeight - 0.5;
      }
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

      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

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

  // --------------------------------------------------------------------------
  // Cinematic Preloader & First-5-Seconds Choreographed Entrance
  // --------------------------------------------------------------------------
  function runCinematicEntrance() {
    const preloader = document.getElementById("preloader");
    const preloaderBar = document.getElementById("preloaderBar");
    const preloaderPercent = document.getElementById("preloaderPercent");
    const hasGSAP = typeof window.gsap !== "undefined";

    // Immediate skip for reduced motion
    if (prefersReducedMotion) {
      preloader?.classList.add("is-done");
      document.body.classList.remove("is-loading");
      return;
    }

    if (hasGSAP && !isTouchDevice) {
      const gsap = window.gsap;
      if (window.ScrollTrigger) {
        gsap.registerPlugin(window.ScrollTrigger);
      }

      // Initial hidden hero states for crisp entrance
      gsap.set(".hero__glow", { opacity: 0, scale: 0.78 });
      gsap.set("#heroPortraitImg", { opacity: 0, scale: 1.05 });
      gsap.set(".hero-reveal-line", { yPercent: 112 });
      gsap.set(".hero-reveal", { opacity: 0, y: 18 });
      gsap.set(".hero-slider", { opacity: 0, y: 22 });
      gsap.set(".navbar", { opacity: 0, y: -14 });

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("is-loading");
          initScrollAnimations(gsap);
        },
      });

      // Beat 1: SOLO ka_ logo emerges from crimson darkness
      tl.to(".preloader__glow", {
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: "power2.out",
      })
        .to(
          ".preloader__logo-stage",
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.72,
            ease: "expo.out",
          },
          "<0.05"
        )
        // Beat 2: "kianabarnak" glides smoothly underneath the ka_ logo
        .to(
          ".preloader__word",
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "expo.out",
          },
          "-=0.22"
        )
        // Beat 3: Bold glowing "خوش آمدید" rises cleanly underneath
        .to(
          ".preloader__welcome",
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            ease: "expo.out",
          },
          "-=0.28"
        )
        // Beat 4: Crimson laser progress bar sweeps smoothly to 100%
        .to(
          preloaderBar,
          {
            width: "100%",
            duration: 0.95,
            ease: "power2.inOut",
          },
          "-=0.25"
        )
        .to(
          counter,
          {
            val: 100,
            duration: 0.95,
            ease: "power2.inOut",
            onUpdate: () => {
              if (preloaderPercent) {
                preloaderPercent.textContent = String(Math.round(counter.val)).padStart(2, "0");
              }
            },
          },
          "<"
        )
        // Beat 5: Preloader lifts away smoothly like a cinema curtain
        .to(".preloader__inner", {
          opacity: 0,
          y: -18,
          scale: 1.03,
          duration: 0.4,
          ease: "power2.in",
        })
        .to(preloader, {
          opacity: 0,
          duration: 0.48,
          ease: "power2.out",
          onComplete: () => preloader?.classList.add("is-done"),
        })
        // Step 4: Atmospheric burgundy-crimson light awakens from darkness
        .to(
          ".hero__glow",
          {
            opacity: 0.9,
            scale: 1,
            duration: 1.15,
            ease: "power2.out",
          },
          "-=0.35"
        )
        // Step 5: Portrait emerges from darkness with gentle scale settle
        .to(
          "#heroPortraitImg",
          {
            opacity: 1,
            scale: 1,
            duration: 1.25,
            ease: "expo.out",
          },
          "-=0.95"
        )
        // Step 6: Staggered typography glides in on both sides + navbar + bottom 4-pillar panel
        .to(
          ".navbar",
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "expo.out",
          },
          "-=0.9"
        )
        .to(
          ".hero-reveal-line",
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.8"
        )
        .to(
          ".hero-reveal",
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "expo.out",
          },
          "-=0.65"
        )
        .to(
          ".hero-slider",
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "expo.out",
          },
          "-=0.55"
        );
    } else {
      // Rock-solid native 3-beat preloader (used on mobile & offline — guaranteed 00% -> 100% never freezes!)
      const glow = document.querySelector(".preloader__glow");
      if (glow) {
        glow.style.transition = "opacity 0.7s ease, transform 0.7s ease";
        requestAnimationFrame(() => {
          glow.style.opacity = "1";
          glow.style.transform = "scale(1)";
        });
      }
      const seq = [
        { sel: ".preloader__logo-stage", delay: 40 },
        { sel: ".preloader__word", delay: 360 },
        { sel: ".preloader__welcome", delay: 680 },
      ];
      seq.forEach(({ sel, delay }) => {
        const el = document.querySelector(sel);
        if (!el) return;
        setTimeout(() => {
          el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease";
          el.style.transform = "translateY(0) scale(1)";
          el.style.opacity = "1";
        }, delay);
      });
      if (preloaderBar) {
        preloaderBar.style.transition = "width 1.15s cubic-bezier(0.22, 1, 0.36, 1)";
        setTimeout(() => (preloaderBar.style.width = "100%"), 320);
      }
      const pctStart = performance.now() + 320;
      function tickPct(now) {
        const prog = Math.max(0, Math.min(1, (now - pctStart) / 1150));
        if (preloaderPercent) {
          preloaderPercent.textContent = String(Math.round(prog * 100)).padStart(2, "0");
        }
        if (prog < 1) requestAnimationFrame(tickPct);
      }
      requestAnimationFrame(tickPct);
      setTimeout(() => {
        preloader?.classList.add("is-done");
        document.body.classList.remove("is-loading");
        initNativeScrollReveals();
      }, 1750);
    }
  }

  function initScrollAnimations(gsap) {
    if (!window.ScrollTrigger) {
      initNativeScrollReveals();
      return;
    }

    gsap.utils.toArray(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    });

    gsap.utils.toArray(".reveal-image").forEach((el) => {
      gsap.from(el, {
        clipPath: "inset(14% 0% 0% 0%)",
        opacity: 0,
        y: 26,
        duration: 1.05,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    });

    gsap.from(".triptych-card", {
      y: 38,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#triptychStage",
        start: "top 86%",
        once: true,
      },
    });

    gsap.from(".principle-cell", {
      y: 26,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#traitsGrid",
        start: "top 85%",
        once: true,
      },
    });

    gsap.from(".expertise-row", {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#expertiseList",
        start: "top 85%",
        once: true,
      },
    });

    gsap.from(".timeline-item", {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.14,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#timelineItems",
        start: "top 85%",
        once: true,
      },
    });
  }

  function initNativeScrollReveals() {
    if (!("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll(".reveal-up, .reveal-image");
    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)";
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
  }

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

  // --------------------------------------------------------------------------
  // Ultra-Lightweight Full-Site 3D Wireframe Wave & Orbital Ring (Desktop + Mobile)
  // Zero Three.js bloat, ~100-220 vertices, adaptive 30/60fps, pauses when hidden
  // --------------------------------------------------------------------------
  function initHero3D() {
    const canvas = document.getElementById("bg3dCanvas");
    if (!canvas || prefersReducedMotion || (navigator.connection && navigator.connection.saveData)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let mx = 0.5;
    let my = 0.5;
    let smx = 0.5;
    let smy = 0.5;
    let t = 0;
    let lastFrameTime = 0;

    function isMobileView() {
      return window.innerWidth <= 960;
    }

    function resize() {
      const mobile = isMobileView();
      const dpr = Math.min(window.devicePixelRatio || 1, mobile || isLowEndDevice ? 1 : 1.35);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (!isTouchDevice) {
      window.addEventListener(
        "pointermove",
        (e) => {
          mx = e.clientX / Math.max(1, w);
          my = e.clientY / Math.max(1, h);
        },
        { passive: true }
      );
    }

    // Subtle floating luminous crimson/white embers rising in 3D depth (ultra-lightweight)
    const emberCount = isMobileView() || isLowEndDevice ? 26 : 48;
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 0.9,
      vy: 0.00045 + Math.random() * 0.0009,
      r: 0.9 + Math.random() * 1.9,
      red: Math.random() < 0.62,
    }));

    function frame(now) {
      requestAnimationFrame(frame);
      if (document.hidden || w <= 0) return;

      const mobile = isMobileView();
      const minInterval = mobile || isLowEndDevice ? 33 : 16; // 30fps on phones/weak CPUs, 60fps on desktop
      if (now - lastFrameTime < minInterval) return;
      lastFrameTime = now;

      t += mobile || isLowEndDevice ? 0.024 : 0.016;
      smx += (mx - smx) * 0.06;
      smy += (my - smy) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const scrollShift = (window.scrollY || 0) * 0.0025;
      const cols = mobile || isLowEndDevice ? 12 : 18;
      const rows = mobile || isLowEndDevice ? 9 : 13;
      const fov = Math.min(w, h) * 0.85;
      const cx = w * 0.5 - (smx - 0.5) * (mobile ? 0 : 85);
      const cy = h * 0.56 - (smy - 0.5) * (mobile ? 0 : 42);
      const spanX = w * 1.45;
      const depthGap = mobile ? 92 : 86;
      const baseY = h * 0.27;

      // 1. Project & draw vivid 3D undulating wireframe wave mesh
      const grid = new Array(rows);
      for (let r = 0; r < rows; r++) {
        grid[r] = new Array(cols);
        const z = 140 + r * depthGap;
        const scale = fov / (fov + z);
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1) - 0.5;
          const x3 = u * spanX;
          const wave =
            Math.sin(u * 6.5 + t + scrollShift) * 32 +
            Math.cos(r * 0.55 - t * 1.2 - scrollShift * 1.5) * 24;
          const y3 = baseY + wave;
          grid[r][c] = {
            x: cx + x3 * scale,
            y: cy + y3 * scale,
            scale,
          };
        }
      }

      ctx.lineWidth = 1.1;
      for (let r = 0; r < rows; r++) {
        const depthAlpha = Math.max(0.05, (1 - r / rows) * 0.36);
        ctx.strokeStyle =
          r % 2 === 0
            ? `rgba(229, 9, 37, ${(depthAlpha + 0.08).toFixed(3)})`
            : `rgba(255, 255, 255, ${(depthAlpha * 0.55).toFixed(3)})`;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const pt = grid[r][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      for (let c = 0; c < cols; c += 2) {
        const edgeFade = 1 - Math.abs(c / (cols - 1) - 0.5) * 1.75;
        ctx.strokeStyle = `rgba(229, 9, 37, ${(Math.max(0.03, edgeFade * 0.22)).toFixed(3)})`;
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const pt = grid[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // 2. Gently rising crimson & silver ambient sparks across all black areas (no ring over head!)
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y -= e.vy * e.z;
        if (e.y < -0.05) {
          e.y = 1.05;
          e.x = Math.random();
        }
        const ex = e.x * w + Math.sin(t * 1.4 + i) * 14 - (smx - 0.5) * 35 * e.z;
        const ey = e.y * h - (smy - 0.5) * 20 * e.z;
        const alpha = 0.26 + e.z * 0.46;
        ctx.fillStyle = e.red
          ? `rgba(229, 9, 37, ${alpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, e.r * e.z, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resize();
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });
    requestAnimationFrame(frame);
    setTimeout(() => canvas.classList.add("is-ready"), 900);
  }

  // --------------------------------------------------------------------------
  // Interactive 3D Mouse-Reactive Wide Portrait Layer (smooth, GPU-accelerated)
  // --------------------------------------------------------------------------
  function initPortrait3DStage() {
    const portrait3D = document.getElementById("widePortrait3D");
    if (!portrait3D || isTouchDevice || prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (window.innerWidth <= 960) return;
        targetX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
        targetY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    function tick() {
      requestAnimationFrame(tick);
      if (document.hidden || window.innerWidth <= 960) return;
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      const tx = (-curX * 18).toFixed(2);
      const ty = (-curY * 12).toFixed(2);
      const ry = (curX * 5.5).toFixed(2);
      const rx = (-curY * 3.8).toFixed(2);
      portrait3D.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotateY(${ry}deg) rotateX(${rx}deg)`;
    }
    requestAnimationFrame(tick);
  }

  // --------------------------------------------------------------------------
  // Interactive Click-to-Type Live Code Terminal in About Section
  // --------------------------------------------------------------------------
  let codeTypingTimer = null;

  function getCodeLines(lang) {
    if (lang === "fa") {
      return [
        { cls: "tk-kw", text: "const " },
        { cls: "tk-fn", text: "developer" },
        { cls: "", text: " = {\n  " },
        { cls: "tk-key", text: "name" },
        { cls: "", text: ": " },
        { cls: "tk-str", text: '"کیان ابرناک (Kianabarnak)"' },
        { cls: "", text: ",\n  " },
        { cls: "tk-key", text: "role" },
        { cls: "", text: ": " },
        { cls: "tk-str", text: '"برنامه‌نویس و سازنده کامل وب‌سایت"' },
        { cls: "", text: ",\n  " },
        { cls: "tk-key", text: "implementation" },
        { cls: "", text: ": " },
        { cls: "tk-num", text: '"100% از صفر تا صد با خودم"' },
        { cls: "", text: ",\n  " },
        { cls: "tk-key", text: "skills" },
        { cls: "", text: ": [\n    " },
        { cls: "tk-str", text: '"Web Development"' },
        { cls: "", text: ", " },
        { cls: "tk-str", text: '"UI & Motion"' },
        { cls: "", text: ",\n    " },
        { cls: "tk-str", text: '"3D Interactive"' },
        { cls: "", text: ", " },
        { cls: "tk-str", text: '"AI Tools"' },
        { cls: "", text: "\n  ],\n  " },
        { cls: "tk-key", text: "liveWork" },
        { cls: "", text: ": " },
        { cls: "tk-str", text: '"euroturkcapital.com"' },
        { cls: "", text: "\n};\n\n" },
        { cls: "tk-ok", text: "// ✓ آماده پیاده‌سازی وب‌سایت اختصاصی شما!" },
      ];
    }
    return [
      { cls: "tk-kw", text: "export const " },
      { cls: "tk-fn", text: "Kianabarnak" },
      { cls: "", text: " = {\n  " },
      { cls: "tk-key", text: "role" },
      { cls: "", text: ": " },
      { cls: "tk-str", text: '"Full Website Builder"' },
      { cls: "", text: ",\n  " },
      { cls: "tk-key", text: "ownership" },
      { cls: "", text: ": " },
      { cls: "tk-num", text: '"100% End-to-End"' },
      { cls: "", text: ",\n  " },
      { cls: "tk-key", text: "craft" },
      { cls: "", text: ": [\n    " },
      { cls: "tk-str", text: '"UI & Visual Design"' },
      { cls: "", text: ", " },
      { cls: "tk-str", text: '"Clean Modern Code"' },
      { cls: "", text: ",\n    " },
      { cls: "tk-str", text: '"3D & Smooth Motion"' },
      { cls: "", text: ", " },
      { cls: "tk-str", text: '"AI & Speed"' },
      { cls: "", text: "\n  ],\n  " },
      { cls: "tk-key", text: "featured" },
      { cls: "", text: ": " },
      { cls: "tk-str", text: '"euroturkcapital.com"' },
      { cls: "", text: "\n};\n\n" },
      { cls: "tk-ok", text: "// ✓ Ready to build your next website!" },
    ];
  }

  function renderCodeStatic() {
    const out = document.getElementById("liveCodeOutput");
    const hint = document.getElementById("codeRunHint");
    if (!out) return;
    clearTimeout(codeTypingTimer);
    out.innerHTML = getCodeLines(currentLang)
      .map((t) => (t.cls ? `<span class="${t.cls}">${t.text}</span>` : t.text))
      .join("");
    if (hint) {
      hint.textContent = currentLang === "fa" ? "▶ کلیک برای کدنویسی زنده" : "▶ Click to Type Live";
    }
  }

  function runLiveCodeTyping() {
    const out = document.getElementById("liveCodeOutput");
    const hint = document.getElementById("codeRunHint");
    if (!out) return;
    clearTimeout(codeTypingTimer);
    out.innerHTML = "";
    if (hint) {
      hint.textContent = currentLang === "fa" ? "● در حال کدنویسی..." : "● TYPING...";
    }

    const tokens = getCodeLines(currentLang);
    let tokIdx = 0;
    let charIdx = 0;
    let currentSpan = null;

    function step() {
      if (tokIdx >= tokens.length) {
        if (hint) {
          hint.textContent = currentLang === "fa" ? "✓ اجرا شد · کلیک برای تکرار" : "✓ Done · Click to Replay";
        }
        return;
      }
      const tok = tokens[tokIdx];
      if (charIdx === 0) {
        if (tok.cls) {
          currentSpan = document.createElement("span");
          currentSpan.className = tok.cls;
          out.appendChild(currentSpan);
        } else {
          currentSpan = document.createTextNode("");
          out.appendChild(currentSpan);
        }
      }
      const chunk = tok.text.slice(charIdx, charIdx + 2);
      if (currentSpan.nodeType === 3) {
        currentSpan.nodeValue += chunk;
      } else {
        currentSpan.textContent += chunk;
      }
      charIdx += 2;
      if (charIdx >= tok.text.length) {
        tokIdx++;
        charIdx = 0;
      }
      codeTypingTimer = setTimeout(step, 22);
    }
    step();
  }

  const codeCardEl = document.getElementById("aboutCodeCard");
  if (codeCardEl) {
    codeCardEl.addEventListener("click", runLiveCodeTyping);
    codeCardEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        runLiveCodeTyping();
      }
    });
  }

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

      function lookAtPoint(px, py) {
        orbs.forEach((orb) => {
          const iris = orb.querySelector(".eye-iris");
          if (!iris) return;
          const rect = orb.getBoundingClientRect();
          if (rect.width === 0 || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const angle = Math.atan2(py - cy, px - cx);
          const maxMove = rect.width * 0.22;
          const dist = Math.min(maxMove, Math.hypot(px - cx, py - cy) * 0.085);
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist;
          iris.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });
      }

      window.addEventListener("pointermove", (e) => lookAtPoint(e.clientX, e.clientY), { passive: true });
      window.addEventListener("pointerdown", (e) => lookAtPoint(e.clientX, e.clientY), { passive: true });
    }
  }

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
      if (e.target.closest("input, textarea, #copyEmailBtn")) return;
      e.preventDefault();
      notifyBlocked();
    });

    document.addEventListener("cut", (e) => {
      if (e.target.closest("input, textarea")) return;
      e.preventDefault();
    });

    // Block common copy / view-source / save shortcuts (screenshots allowed!)
    document.addEventListener("keydown", (e) => {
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

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  // Always start cleanly at the top on page load / refresh
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  const fullNameEl = document.getElementById("preloaderFullName");
  if (fullNameEl && CFG.brand.fullName) fullNameEl.textContent = CFG.brand.fullName;

  renderLanguage(currentLang);
  renderCodeStatic();
  onScroll();
  initDesktopMotion();
  initHero3D();
  initPortrait3DStage();
  initCrimsonEyes();
  initProjectsChestObserver();
  initNotificationsPanel();
  initQuantumPlayground();
  document.querySelectorAll(".code-stage-card, .manifesto-block").forEach((el) => bindTilt(el, 7));
  runCinematicEntrance();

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

        try {
          if (e.pointerId != null) el.releasePointerCapture(e.pointerId);
        } catch {}
      }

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

  // --------------------------------------------------------------------------
  // Luxury Notification Bell & Chronological Site Changelog Panel
  // --------------------------------------------------------------------------
  function renderNotifications() {
    const NOTIF_SEEN_KEY = "kianabarnak_seen_notif_id";
    const listEl = document.getElementById("notifPanelList");
    const titleEl = document.getElementById("notifPanelTitle");
    const verEl = document.getElementById("notifLatestVer");
    const badgeEl = document.getElementById("notifBadge");
    const bellBtn = document.getElementById("notifBellBtn");
    const updates = Array.isArray(CFG.updates) ? CFG.updates : [];
    if (!listEl || !updates.length) return;

    const lang = currentLang === "en" ? "en" : "fa";
    if (titleEl) {
      titleEl.textContent = lang === "fa" ? "اعلانات و آپدیت‌های سایت" : "Site Updates & Changelog";
    }
    if (verEl && updates[0]?.version) {
      verEl.textContent = updates[0].version;
    }

    const seenId = localStorage.getItem(NOTIF_SEEN_KEY);
    let unreadCount = 0;
    if (!seenId) {
      unreadCount = 1;
    } else {
      const idx = updates.findIndex((u) => u.id === seenId);
      unreadCount = idx === -1 ? updates.length : idx;
    }

    if (badgeEl && bellBtn) {
      if (unreadCount > 0) {
        badgeEl.hidden = false;
        badgeEl.textContent = String(unreadCount);
        bellBtn.classList.add("has-unread");
      } else {
        badgeEl.hidden = true;
        bellBtn.classList.remove("has-unread");
      }
    }

    listEl.innerHTML = updates
      .map((item, idx) => {
        const bullets = (item.highlights?.[lang] || [])
          .map((h) => `<li>${h}</li>`)
          .join("");
        return `
        <article class="notif-card ${idx === 0 ? "notif-card--latest" : ""}">
          <div class="notif-card__meta">
            <div class="notif-card__badges">
              <span class="notif-card__tag">${item.tag?.[lang] || ""}</span>
              <span class="notif-card__ver">${item.version || ""}</span>
            </div>
            <span class="notif-card__date">${item.date?.[lang] || ""}</span>
          </div>
          <h4 class="notif-card__title">${item.title?.[lang] || ""}</h4>
          <p class="notif-card__summary">${item.summary?.[lang] || ""}</p>
          ${bullets ? `<ul class="notif-card__bullets">${bullets}</ul>` : ""}
        </article>`;
      })
      .join("");
  }

  function initNotificationsPanel() {
    const NOTIF_SEEN_KEY = "kianabarnak_seen_notif_id";
    const wrap = document.getElementById("notifWrap");
    const bellBtn = document.getElementById("notifBellBtn");
    const panel = document.getElementById("notifPanel");
    const closeBtn = document.getElementById("notifCloseBtn");
    const badgeEl = document.getElementById("notifBadge");
    if (!wrap || !bellBtn || !panel) return;

    renderNotifications();

    function closePanel() {
      panel.hidden = true;
      bellBtn.setAttribute("aria-expanded", "false");
    }

    function openPanel() {
      panel.hidden = false;
      bellBtn.setAttribute("aria-expanded", "true");
      const latestId = CFG.updates?.[0]?.id;
      if (latestId) {
        localStorage.setItem(NOTIF_SEEN_KEY, latestId);
      }
      if (badgeEl) badgeEl.hidden = true;
      bellBtn.classList.remove("has-unread");
    }

    bellBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (panel.hidden) openPanel();
      else closePanel();
    });

    closeBtn?.addEventListener("click", closePanel);

    document.addEventListener("click", (e) => {
      if (!panel.hidden && !wrap.contains(e.target)) {
        closePanel();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) {
        closePanel();
      }
    });
  }
})();
