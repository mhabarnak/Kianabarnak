// Renders all text for the selected language.
"use strict";

// Helper to resolve nested keys like "hero.ctaPrimary"
function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
}

// --------------------------------------------------------------------------
// Render Content for Selected Language (EN / FA)
// --------------------------------------------------------------------------
function renderLanguage(lang) {
  currentLang = lang;
  store.set("kianabarnak_lang", lang);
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

  window.KianShowcase.render();
  window.KianLab.render();
  renderAbout(data.about);
  renderProjectFilters(data.projects.categories);
  renderProjects(data.projects);
  renderApps(data.projects);
  renderExpertise(data.skills.disciplines);
  renderTimeline(data.journey.timeline);
  renderSocials();
  if (typeof renderNotifications === "function") renderNotifications();
  if (typeof renderCodeStatic === "function") renderCodeStatic();
}
