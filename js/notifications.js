// Update bell and changelog panel.
"use strict";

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

  const seenId = store.get(NOTIF_SEEN_KEY);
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
      store.set(NOTIF_SEEN_KEY, latestId);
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
