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

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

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

    renderHeroPillars(data.hero.pillars);
    renderAbout(data.about);
    renderTriptych(data.projects);
    renderProjectFilters(data.projects.categories);
    renderProjects(data.projects);
    renderExpertise(data.skills.disciplines);
    renderTimeline(data.journey.timeline);
    renderSocials();
  }

  function renderHeroPillars(pillars) {
    const container = document.getElementById("heroPillars");
    if (!container) return;
    container.innerHTML = pillars
      .map(
        (p, idx) => `
      <a href="#skills" class="pillar-item" role="listitem">
        <span class="pillar-item__icon" aria-hidden="true">${PILLAR_ICONS[idx % PILLAR_ICONS.length]}</span>
        <span class="pillar-item__text">
          <span class="pillar-item__head">
            <span class="pillar-item__num">${p.num}</span>
            <span class="pillar-item__title">${p.title}</span>
          </span>
          <span class="pillar-item__sub">${p.sub}</span>
        </span>
      </a>`
      )
      .join("");
  }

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
          <div class="art-canvas">
            <div class="art-canvas__grid"></div>
            <div class="art-canvas__glow"></div>
            ${getProjectArtwork(proj.visualStyle)}
          </div>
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
          <span class="project-card__badge">${projectsData.placeholderBadge}</span>
          <div class="art-canvas">
            <div class="art-canvas__grid"></div>
            <div class="art-canvas__glow"></div>
            ${getProjectArtwork(proj.visualStyle)}
          </div>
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
  }

  function renderExpertise(disciplines) {
    const list = document.getElementById("expertiseList");
    if (!list) return;
    list.innerHTML = disciplines
      .map(
        (d) => `
      <div class="expertise-row">
        <span class="expertise-row__num">${d.num}</span>
        <h3 class="expertise-row__title">${d.title}</h3>
        <div>
          <p class="expertise-row__desc">${d.desc}</p>
          <div class="tag-row">
            ${d.tools.map((tool) => `<span class="tag-pill">${tool}</span>`).join("")}
          </div>
        </div>
      </div>`
      )
      .join("");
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

    document.getElementById("modalVisual").innerHTML = `
      <div class="art-canvas">
        <div class="art-canvas__grid"></div>
        <div class="art-canvas__glow"></div>
        ${getProjectArtwork(proj.visualStyle)}
      </div>`;
    document.getElementById("modalCategory").textContent = `${proj.num} — ${proj.categoryLabel}`;
    document.getElementById("modalStatus").textContent = proj.status;
    document.getElementById("modalTitle").textContent = proj.title;
    document.getElementById("modalSubtitle").textContent = proj.subtitle;
    document.getElementById("modalDesc").textContent = proj.description;
    document.getElementById("modalTags").innerHTML = proj.tags
      .map((t) => `<span class="tag-pill">${t}</span>`)
      .join("");
    document.getElementById("modalNote").textContent = projectsData.modal.note;

    const liveBtn = document.getElementById("modalLiveBtn");
    const codeBtn = document.getElementById("modalCodeBtn");
    liveBtn.textContent = projectsData.modal.liveBtn;
    liveBtn.href = proj.liveUrl || "#contact";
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
  document.getElementById("mobileBackdrop")?.addEventListener("click", closeMobileMenu);
  document.querySelectorAll(".mobile-link, .mobile-drawer__cta").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Scroll state + Active nav highlight + Native timeline progress
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["home", "about", "projects", "skills", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const scrollY = window.scrollY;
    navbar?.classList.toggle("is-scrolled", scrollY > 36);

    // Gently dim the fixed desktop backdrop portrait as user scrolls past the hero
    const portraitStage = document.getElementById("heroPortraitStage");
    if (portraitStage) {
      if (window.innerWidth > 960) {
        const progress = Math.min(1, scrollY / (window.innerHeight * 0.85));
        const opacity = 1 - progress * 0.82; // 1.0 in hero -> 0.18 ambient backdrop while scrolling
        portraitStage.style.opacity = opacity.toFixed(3);
      } else {
        portraitStage.style.opacity = "";
      }
    }

    // Active section highlight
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

  window.addEventListener("scroll", onScroll, { passive: true });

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

      if (portraitParallax && window.innerWidth > 960) {
        curPx += (targetPx - curPx) * 0.06;
        curPy += (targetPy - curPy) * 0.06;
        if (window.scrollY < window.innerHeight) {
          // 3D depth: portrait turns toward the cursor, side columns float on their own planes
          portraitParallax.style.transform = `perspective(1400px) translate3d(${(curPx * -18).toFixed(2)}px, ${(curPy * -10).toFixed(2)}px, 0) rotateY(${(curPx * 11).toFixed(2)}deg) rotateX(${(curPy * -8).toFixed(2)}deg)`;
          if (heroLeft) heroLeft.style.transform = `perspective(1200px) translate3d(${(curPx * 18).toFixed(2)}px, ${(curPy * 12).toFixed(2)}px, 0) rotateY(${(curPx * 7).toFixed(2)}deg) rotateX(${(curPy * -5).toFixed(2)}deg)`;
          if (heroRight) heroRight.style.transform = `perspective(1200px) translate3d(${(curPx * 26).toFixed(2)}px, ${(curPy * 14).toFixed(2)}px, 0) rotateY(${(curPx * 7).toFixed(2)}deg) rotateX(${(curPy * -5).toFixed(2)}deg)`;
        }
      } else if (portraitParallax) {
        portraitParallax.style.transform = "";
        if (heroLeft) heroLeft.style.transform = "";
        if (heroRight) heroRight.style.transform = "";
      }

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

    if (hasGSAP) {
      const gsap = window.gsap;
      if (window.ScrollTrigger) {
        gsap.registerPlugin(window.ScrollTrigger);
      }

      // Initial hidden hero states for crisp entrance
      gsap.set(".hero__glow", { opacity: 0, scale: 0.78 });
      gsap.set("#heroPortraitImg", { opacity: 0, scale: 1.05 });
      gsap.set(".hero-reveal-line", { yPercent: 112 });
      gsap.set(".hero-reveal", { opacity: 0, y: 18 });
      gsap.set(".pillars-bar", { opacity: 0, y: 22 });
      gsap.set(".navbar", { opacity: 0, y: -14 });

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("is-loading");
          initScrollAnimations(gsap);
        },
      });

      // Step 1: Unified "Kianabarnak." glides in cleanly
      tl.to(".preloader__word, .preloader__dot", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "expo.out",
      })
        // Step 2: Progress sweeps to 100
        .to(
          preloaderBar,
          {
            width: "100%",
            duration: 0.72,
            ease: "power2.inOut",
          },
          "-=0.2"
        )
        .to(
          counter,
          {
            val: 100,
            duration: 0.72,
            ease: "power2.inOut",
            onUpdate: () => {
              if (preloaderPercent) {
                preloaderPercent.textContent = String(Math.round(counter.val)).padStart(2, "0");
              }
            },
          },
          "<"
        )
        // Step 3: Preloader lifts away smoothly
        .to(".preloader__inner", {
          opacity: 0,
          y: -14,
          duration: 0.35,
          ease: "power2.in",
        })
        .to(preloader, {
          opacity: 0,
          duration: 0.45,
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
          ".pillars-bar",
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "expo.out",
          },
          "-=0.55"
        );
    } else {
      // Graceful native fallback if GSAP CDN is offline
      const words = document.querySelectorAll(".preloader__word, .preloader__dot");
      words.forEach((el) => {
        el.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.55s ease";
        el.style.transform = "translateY(0)";
        el.style.opacity = "1";
      });
      if (preloaderBar) {
        preloaderBar.style.transition = "width 0.75s ease";
        requestAnimationFrame(() => (preloaderBar.style.width = "100%"));
      }
      if (preloaderPercent) preloaderPercent.textContent = "100";
      setTimeout(() => {
        preloader?.classList.add("is-done");
        document.body.classList.remove("is-loading");
        initNativeScrollReveals();
      }, 1050);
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
  // Hero Interactive 3D Luminous Constellation + Magnetic Threads + Click Ripple
  // --------------------------------------------------------------------------
  function initHero3D() {
    const canvas = document.getElementById("heroCanvas");
    const hero = document.getElementById("home");
    if (!canvas || !hero || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let points = [];
    let ripples = [];
    let mx = -9999;
    let my = -9999;
    let smx = -9999;
    let smy = -9999;
    let pointerActive = false;
    let tRotX = 0;
    let tRotY = 0;
    let rotX = 0;
    let rotY = 0;
    let spin = 0;
    let visible = true;

    function build() {
      const mobile = window.innerWidth < 760;
      const count = mobile ? 95 : 170;
      const golden = Math.PI * (3 - Math.sqrt(5));
      points = [];
      for (let i = 0; i < count; i++) {
        // Blend orbital torus-shell + floating outer depth stars for a rich 3D space
        const t = i / count;
        const angle = golden * i;
        const ringBand = i % 3 === 0 ? 1.18 : 0.72 + (i % 5) * 0.14;
        const y = (1 - t * 2) * 0.85;
        const r = Math.sqrt(Math.max(0.05, 1 - y * y)) * ringBand;
        const toneRoll = Math.random();
        const tone = toneRoll < 0.32 ? "gold" : toneRoll < 0.55 ? "sky" : "ivory";
        points.push({
          x: Math.cos(angle) * r,
          y,
          z: Math.sin(angle) * r,
          tone,
          s: 1.2 + Math.random() * 1.6,
          ox: 0,
          oy: 0,
          sx: 0,
          sy: 0,
          alpha: 0.4,
        });
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      if (!pointerActive) {
        smx = mx;
        smy = my;
        pointerActive = true;
      }
      tRotY = (mx / w - 0.5) * 1.15;
      tRotX = (my / h - 0.5) * 0.75;
    });

    hero.addEventListener("pointerleave", () => {
      pointerActive = false;
      tRotX = 0;
      tRotY = 0;
    });

    // Interactive click shockwave pulse across the 3D field
    hero.addEventListener("pointerdown", (e) => {
      const rect = hero.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 12,
        maxR: Math.min(w, h) * 0.65,
        alpha: 0.7,
      });
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      }).observe(hero);
    }

    function frame() {
      if (visible && w > 0) {
        spin += 0.0022;
        rotX += (tRotX - rotX) * 0.05;
        rotY += (tRotY - rotY) * 0.05;
        if (pointerActive) {
          smx += (mx - smx) * 0.16;
          smy += (my - smy) * 0.16;
        }

        ctx.clearRect(0, 0, w, h);

        // Soft magnetic cursor aura glow
        if (pointerActive) {
          const halo = ctx.createRadialGradient(smx, smy, 4, smx, smy, 190);
          halo.addColorStop(0, "rgba(242, 194, 114, 0.16)");
          halo.addColorStop(0.5, "rgba(96, 165, 250, 0.06)");
          halo.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(smx, smy, 190, 0, Math.PI * 2);
          ctx.fill();
        }

        // Update & draw click shockwave ripples
        for (let r = ripples.length - 1; r >= 0; r--) {
          const rp = ripples[r];
          rp.r += 9.5;
          rp.alpha *= 0.945;
          if (rp.alpha < 0.02 || rp.r > rp.maxR) {
            ripples.splice(r, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(242, 194, 114, ${rp.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }

        const mobile = w <= 960;
        const stage = document.getElementById("heroPortraitStage");
        const cx = w / 2;
        const cy = mobile && stage ? stage.offsetTop + stage.offsetHeight * 0.48 : h * 0.46;
        const R = mobile ? Math.min(w * 0.62, 270) : Math.min(w * 0.42, h * 0.54);
        const fov = 2.8;
        const ay = spin + rotY;
        const ax = rotX + 0.14;
        const cosY = Math.cos(ay);
        const sinY = Math.sin(ay);
        const cosX = Math.cos(ax);
        const sinX = Math.sin(ax);
        const cursorLinkDist = mobile ? 110 : 185;
        const pairLinkDist = mobile ? 75 : 115;

        // 1. Project 3D nodes & apply magnetic attraction + click ripple push
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.x * sinY + p.z * cosY;
          const y1 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;
          const scale = fov / (fov + z2);
          let sx = cx + x1 * R * scale;
          let sy = cy + y1 * R * scale;

          let tx = 0;
          let ty = 0;
          if (pointerActive) {
            const dx = smx - sx;
            const dy = smy - sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < cursorLinkDist * cursorLinkDist && d2 > 4) {
              const d = Math.sqrt(d2);
              // Gentle orbital pull toward cursor ring
              const pull = (1 - d / cursorLinkDist) * 18;
              tx += (dx / d) * pull;
              ty += (dy / d) * pull;
            }
          }

          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const dx = sx - rp.x;
            const dy = sy - rp.y;
            const d = Math.sqrt(dx * dx + dy * dy) || 1;
            const band = Math.abs(d - rp.r);
            if (band < 48) {
              const push = (1 - band / 48) * 34 * rp.alpha;
              tx += (dx / d) * push;
              ty += (dy / d) * push;
            }
          }

          p.ox += (tx - p.ox) * 0.14;
          p.oy += (ty - p.oy) * 0.14;
          p.sx = sx + p.ox;
          p.sy = sy + p.oy;
          const near = Math.max(0, Math.min(1, (1.2 - z2) / 2.2));
          p.alpha = 0.16 + near * 0.68;
          p.r = p.s * (0.65 + near * 1.15);
        }

        // 2. Draw delicate luminous constellation threads between nearby nodes & cursor
        ctx.lineWidth = 0.8;
        for (let i = 0; i < points.length; i++) {
          const a = points[i];

          // Link to user's cursor with warm golden silk threads
          if (pointerActive) {
            const dx = a.sx - smx;
            const dy = a.sy - smy;
            const d2 = dx * dx + dy * dy;
            if (d2 < cursorLinkDist * cursorLinkDist) {
              const dist = Math.sqrt(d2);
              const lineAlpha = (1 - dist / cursorLinkDist) * 0.42;
              ctx.strokeStyle = `rgba(242, 194, 114, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(smx, smy);
              ctx.stroke();
            }
          }

          // Link close neighboring 3D nodes into geometric mesh
          for (let j = i + 1; j < points.length; j++) {
            const b = points[j];
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < pairLinkDist * pairLinkDist) {
              const dist = Math.sqrt(d2);
              const lineAlpha = (1 - dist / pairLinkDist) * 0.14;
              ctx.strokeStyle =
                a.tone === "gold" || b.tone === "gold"
                  ? `rgba(242, 194, 114, ${lineAlpha.toFixed(3)})`
                  : `rgba(186, 214, 255, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        // 3. Draw glowing 3D star nodes
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          ctx.fillStyle =
            p.tone === "gold"
              ? `rgba(242, 194, 114, ${p.alpha.toFixed(3)})`
              : p.tone === "sky"
              ? `rgba(147, 197, 253, ${(p.alpha * 0.88).toFixed(3)})`
              : `rgba(248, 250, 252, ${(p.alpha * 0.82).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }

    build();
    resize();
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        resize();
      }, 150);
    });
    requestAnimationFrame(frame);
    setTimeout(() => canvas.classList.add("is-ready"), 1300);
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  const fullNameEl = document.getElementById("preloaderFullName");
  if (fullNameEl && CFG.brand.fullName) fullNameEl.textContent = CFG.brand.fullName;

  renderLanguage(currentLang);
  onScroll();
  initDesktopMotion();
  initHero3D();
  document.querySelectorAll(".editorial-frame__mask, .manifesto-block").forEach((el) => bindTilt(el, 6));
  runCinematicEntrance();
})();
