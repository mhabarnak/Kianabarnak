// Skills cards, timeline and social links.
"use strict";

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
  const telegram = (CFG.contactInfo.telegram || "").trim().replace(/^@/, "");
  const telegramUrl = `https://t.me/${telegram}`;
  const socials = telegram
    ? [{ name: "Telegram", handle: `@${telegram}`, url: telegramUrl }, ...CFG.contactInfo.socials]
    : CFG.contactInfo.socials;

  const telegramFab = document.getElementById("telegramFab");
  if (telegramFab) {
    telegramFab.hidden = !telegram;
    if (telegram) telegramFab.href = telegramUrl;
  }

  const contactSocials = document.getElementById("contactSocials");
  if (contactSocials) {
    contactSocials.innerHTML = socials
      .map(
        (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-row">
        <span class="social-row__name">${s.name}</span>
        <span class="social-row__handle" dir="ltr">${s.handle}</span>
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
