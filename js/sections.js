// About text and project grid with filters.
"use strict";

// sizes: how wide the picture is shown, so the browser can take the smaller file (config imagePhone, imageSmall).
// Phones keep every decoded picture in memory, so small files matter more than download size
function projectSrcset(proj, sizes) {
  return sizes && proj.imageSmall ? ` srcset="${proj.imagePhone ? `${proj.imagePhone} 480w, ` : ""}${proj.imageSmall} 640w, ${proj.image} 1024w" sizes="${sizes}"` : "";
}

function renderProjectVisualHtml(proj, sizes) {
  if (proj.image) {
    return `<img src="${proj.image}"${projectSrcset(proj, sizes)} alt="${proj.title}" class="project-cover-img" draggable="false" loading="lazy" decoding="async" />`;
  }
  return `
    <div class="art-canvas">
      <div class="art-canvas__grid"></div>
      <div class="art-canvas__glow"></div>
      ${getProjectArtwork(proj.visualStyle)}
    </div>`;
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

function renderApps(projectsData) {
  const block = document.getElementById("appsBlock");
  const list = document.getElementById("appsList");
  if (!block || !list) return;
  block.hidden = projectsData.apps.length === 0;
  list.innerHTML = projectsData.apps
    .map(
      (app) => `
    <article class="app-row" id="${app.id}">
      <img class="app-row__phones" src="${app.image}-1160.webp"
        srcset="${app.image}-540.webp 540w, ${app.image}-760.webp 760w, ${app.image}-1160.webp 1160w"
        sizes="(max-width: 760px) 92vw, 590px" alt="${app.imageAlt}" width="1160" height="839" draggable="false" loading="lazy" decoding="async" />
      <div class="app-row__text">
        <p class="project-card__cat">${[app.status, app.year].filter(Boolean).join(" · ")}</p>
        <h4 class="app-row__title">${app.title}</h4>
        <p class="app-row__sub">${app.subtitle}</p>
        <p class="app-row__desc">${app.description}</p>
        <div class="tag-row">${app.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}</div>
        ${app.url ? `<a class="btn-primary" href="${app.url}" target="_blank" rel="noopener noreferrer">${projectsData.appVisit}</a>` : ""}
      </div>
    </article>`
    )
    .join("");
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
        ${renderProjectVisualHtml(proj, "(max-width: 960px) 50vw, 430px")}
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
