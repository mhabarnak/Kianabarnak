// Project detail dialog.
"use strict";

// --------------------------------------------------------------------------
// Project Detail Modal
// --------------------------------------------------------------------------
const modal = document.getElementById("projectModal");
let modalReturnFocus = null;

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

  modalReturnFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("modalCloseBtn")?.focus({ preventScroll: true });
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modalReturnFocus?.focus?.({ preventScroll: true });
  modalReturnFocus = null;
}

// Keep keyboard focus inside the open dialog
modal?.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const items = modal.querySelectorAll("button, a[href]");
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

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
