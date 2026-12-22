/**
 * بخش «برآورد قیمت». قیمت‌ها و متن‌ها در prices.js هستند؛ این فایل فقط رفتار است.
 * بدون کتابخانه و بدون حلقه دائمی، تا روی سیستم‌های ضعیف هم سبک بماند.
 */
(function () {
  "use strict";

  const DATA = window.KIAN_ESTIMATE;
  const root = document.getElementById("estimate");
  if (!DATA || !root) return;

  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));
  const byId = (list, id) => list.find((x) => x.id === id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    landing: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M10 17h4"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 5-6 8-6s6.4 2 8 6"/>',
    gallery: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
    tool: '<path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5L15 12l-3-3z"/>',
    home: '<path d="M3 11l9-7 9 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
    cart: '<path d="M3 4h2.5l2 11h10l2-8H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/>',
    bag: '<path d="M5 8h14l1 13H4zM8.5 8V7a3.5 3.5 0 0 1 7 0v1M9 12h6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    market: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>',
    cup: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    health: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
    scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 8l12 10M8 16L20 6"/>',
    plane: '<path d="M3 13l18-9-6 17-4-7zM11 14l10-10"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',
    news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/>',
    course: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.5M22 9v6"/>',
    pin: '<path d="M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M12.5 9h5M12.5 13h5"/>',
  };
  const svg = (name) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // ------------------------------------------------------------------- وضعیت
  let lang = "fa";
  let typeFilter = "all";
  let groupTab = DATA.groups[0].id;
  let state = freshState();
  let shownTotal = 0;
  let countRaf = 0;
  let lastFilled = "";

  function freshState() {
    const type = byId(DATA.types, DATA.defaults.type);
    return {
      type: type.id,
      pages: type.pages,
      design: DATA.defaults.design,
      speed: DATA.defaults.speed,
      addons: new Set(),
      savings: new Set(),
    };
  }

  // --------------------------------------------------------------- متن و عدد
  const T = () => DATA.text[lang];
  const round1 = (n) => Math.round(n * 10) / 10;
  const num = (n) =>
    Math.abs(round1(n)).toLocaleString(lang === "fa" ? "fa-IR" : "en-US", { maximumFractionDigits: 1 });
  const fill = (text, map) => text.replace(/\{(\w+)\}/g, (_, k) => map[k]);
  const name = (item) => (Array.isArray(item[lang]) ? item[lang][0] : item[lang]);
  const desc = (item) => item[lang][1];
  // علامت همیشه پشت عدد می‌ماند، چه فارسی چه انگلیسی
  const signed = (n) => `<bdi dir="ltr">${n < 0 ? "−" : "+"}${num(n)}</bdi> ${T().unitShort}`;

  // ------------------------------------------------------------------- محاسبه
  function designCost(design, type) {
    return round1(Math.min(type.price * design.pct, design.max));
  }

  function calculate() {
    const type = byId(DATA.types, state.type);
    const design = byId(DATA.designs, state.design);
    const speed = byId(DATA.speeds, state.speed);
    const extraPages = Math.max(0, state.pages - type.pages);
    const lines = [{ label: fill(T().base, { name: name(type) }), value: type.price }];
    let days = type.days + extraPages * 0.4 + design.days;

    if (extraPages) {
      lines.push({ label: fill(T().pagesExtra, { n: num(extraPages) }), value: round1(extraPages * DATA.extraPage), key: "pages" });
    }
    if (design.pct) {
      lines.push({ label: `${T().design}: ${name(design)}`, value: designCost(design, type), key: "design" });
    }
    DATA.addons.forEach((addon) => {
      if (state.addons.has(addon.id) && !type.includes.includes(addon.id)) {
        lines.push({ label: name(addon), value: addon.price, key: `addon:${addon.id}` });
        days += addon.days;
      }
    });

    // درصدها همه روی جمع قبل از تخفیف حساب می‌شوند
    const subtotal = lines.reduce((sum, l) => sum + l.value, 0);
    if (speed.pct) {
      lines.push({ label: `${T().stepTime.split(" ")[0]}: ${name(speed)}`, value: round1(subtotal * speed.pct), key: "speed" });
    }
    DATA.savings.forEach((s) => {
      if (state.savings.has(s.id)) lines.push({ label: name(s), value: round1(subtotal * s.pct), key: `saving:${s.id}` });
    });

    const total = round1(lines.reduce((sum, l) => sum + l.value, 0));
    return {
      type, design, lines, total,
      low: Math.round(total * (1 - DATA.range.below)),
      high: Math.round(total * (1 + DATA.range.above)),
      weeks: Math.max(1, Math.round((days * speed.time) / 6)),
    };
  }

  // ---------------------------------------------------------------- ساخت اولیه
  function build() {
    const t = T();

    $("#estTypeTabs").innerHTML = [{ id: "all", fa: DATA.text.fa.all, en: DATA.text.en.all }, ...DATA.categories]
      .map((c) => `<button type="button" class="est-tab" data-cat="${c.id}">${c[lang]}</button>`)
      .join("");

    $("#estTypes").innerHTML = DATA.types
      .map(
        (type) => `
        <button type="button" class="est-type" data-type="${type.id}" data-cat="${type.cat}">
          <span class="est-type__icon">${svg(type.icon)}</span>
          <span class="est-type__name">${name(type)}</span>
          <span class="est-type__price">${t.from} ${num(type.price)} ${t.unitShort}</span>
        </button>`
      )
      .join("");

    $("#estDesigns").innerHTML = DATA.designs
      .map(
        (d) => `
        <button type="button" class="est-design est-design--${d.id}" data-design="${d.id}">
          <span class="est-design__art" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="est-design__name">${name(d)}</span>
          <span class="est-design__desc">${desc(d)}</span>
          <span class="est-design__price" data-design-price="${d.id}"></span>
        </button>`
      )
      .join("");

    $("#estGroupTabs").innerHTML = DATA.groups
      .map((g) => `<button type="button" class="est-tab" data-group="${g.id}">${g[lang]}<span class="est-tab__count" hidden></span></button>`)
      .join("");

    const row = (item, attr, price) => `
      <button type="button" class="est-row" role="switch" ${attr}>
        <span class="est-row__switch" aria-hidden="true"></span>
        <span class="est-row__text">
          <span class="est-row__name">${name(item)}</span>
          <span class="est-row__desc">${desc(item)}</span>
        </span>
        <span class="est-row__side"><span class="est-row__price">${price}</span><span class="est-row__flag"></span></span>
      </button>`;

    $("#estAddons").innerHTML = DATA.groups
      .map(
        (g) => `<div class="est-panel" data-panel="${g.id}">${DATA.addons
          .filter((a) => a.group === g.id)
          .map((a) => row(a, `data-addon="${a.id}"`, signed(a.price)))
          .join("")}</div>`
      )
      .join("");

    $("#estSpeeds").innerHTML = DATA.speeds
      .map(
        (s) => `<button type="button" class="est-seg" data-speed="${s.id}">${name(s)}${
          s.pct ? `<bdi dir="ltr">${s.pct < 0 ? "−" : "+"}${num(s.pct * 100)}${lang === "fa" ? "٪" : "%"}</bdi>` : ""
        }</button>`
      )
      .join("");

    $("#estSavings").innerHTML = DATA.savings
      .map((s) => row(s, `data-saving="${s.id}"`, `<bdi dir="ltr">−${num(s.pct * 100)}${lang === "fa" ? "٪" : "%"}</bdi>`))
      .join("");

    $("#estPages").max = DATA.maxPages;
    $("#estNote").textContent = fill(t.note, { date: DATA.updated[lang] });
    $("#estMock").setAttribute("aria-label", t.preview);
    update(false);
  }

  // ------------------------------------------------- به‌روز کردن بدون ساخت دوباره
  const press = (el, on) => el.setAttribute("aria-pressed", String(on));

  function update(animate) {
    const t = T();
    const result = calculate();
    const { type } = result;

    $$("#estTypeTabs .est-tab").forEach((b) => press(b, b.dataset.cat === typeFilter));
    $$(".est-type").forEach((b) => {
      b.hidden = typeFilter !== "all" && b.dataset.cat !== typeFilter;
      press(b, b.dataset.type === state.type);
    });
    $("#estTypeDesc").textContent = desc(type);

    const pages = $("#estPages");
    pages.min = type.pages;
    pages.value = state.pages;
    pages.style.setProperty("--fill", `${((state.pages - type.pages) / (DATA.maxPages - type.pages)) * 100}%`);
    pages.setAttribute("aria-valuetext", num(state.pages));
    $("#estPagesValue").textContent = num(state.pages);
    $("#estPagesHint").textContent = fill(t.pagesIncluded, { n: num(type.pages) });
    $("#estPagesLess").disabled = state.pages <= type.pages;
    $("#estPagesMore").disabled = state.pages >= DATA.maxPages;

    $$(".est-design").forEach((b) => press(b, b.dataset.design === state.design));
    DATA.designs.forEach((d) => {
      const cost = designCost(d, type);
      $(`[data-design-price="${d.id}"]`).innerHTML = cost ? signed(cost) : t.included;
    });

    $$("#estGroupTabs .est-tab").forEach((b) => {
      press(b, b.dataset.group === groupTab);
      const count = DATA.addons.filter((a) => a.group === b.dataset.group && isOn(a.id, type)).length;
      const badge = b.querySelector(".est-tab__count");
      badge.hidden = !count;
      badge.textContent = num(count);
    });
    $$(".est-panel").forEach((p) => (p.hidden = p.dataset.panel !== groupTab));

    $$("[data-addon]").forEach((b) => {
      const id = b.dataset.addon;
      const inside = type.includes.includes(id);
      const suggested = !inside && type.suggests.includes(id);
      b.setAttribute("aria-checked", String(isOn(id, type)));
      b.disabled = inside;
      b.classList.toggle("is-included", inside);
      b.querySelector(".est-row__flag").textContent = inside ? t.included : suggested ? t.suggested : "";
    });
    $("#estSuggest").hidden = type.suggests.every((id) => state.addons.has(id));

    $$("[data-speed]").forEach((b) => press(b, b.dataset.speed === state.speed));
    $$("[data-saving]").forEach((b) => b.setAttribute("aria-checked", String(state.savings.has(b.dataset.saving))));

    $("#estRange").textContent = fill(t.between, { a: num(result.low), b: num(result.high) });
    $("#estWeeks").textContent = fill(t.weeks, { n: num(result.weeks) });
    $("#estLines").innerHTML = result.lines
      .map(
        (l) => `<li class="est-line${l.value < 0 ? " is-minus" : ""}">
          <span class="est-line__label">${l.label}</span>
          <span class="est-line__value"><bdi dir="ltr">${l.value < 0 ? "−" : ""}${num(l.value)}</bdi></span>
          ${l.key ? `<button type="button" class="est-line__x" data-remove="${l.key}" aria-label="${t.remove} ${l.label}">×</button>` : "<span></span>"}
        </li>`
      )
      .join("");

    updateTelegramLink();
    updateMock(type);
    countTo(result.total, animate);
  }

  function isOn(id, type) {
    return state.addons.has(id) || type.includes.includes(id);
  }

  function updateMock(type) {
    const mock = $("#estMock");
    mock.dataset.layout = type.layout;
    mock.dataset.design = state.design;
    mock.dataset.stack = state.pages > 20 ? 3 : state.pages > 9 ? 2 : state.pages > 3 ? 1 : 0;
    const parts = new Set(DATA.addons.filter((a) => a.part && isOn(a.id, type)).map((a) => a.part));
    $$("[data-part]").forEach((el) => el.classList.toggle("is-on", parts.has(el.dataset.part)));
  }

  function showTotal(value) {
    shownTotal = value;
    $("#estTotal").textContent = num(value);
    $("#estBarTotal").textContent = num(value);
  }

  function countTo(target, animate) {
    cancelAnimationFrame(countRaf);
    if (!animate || reduceMotion || target === shownTotal) return showTotal(target);
    const from = shownTotal;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / 420);
      if (p === 1) return showTotal(target);
      showTotal(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      countRaf = requestAnimationFrame(step);
    };
    countRaf = requestAnimationFrame(step);
  }

  // ------------------------------------------------------------- خلاصه و سفارش
  function summary() {
    const t = T();
    const r = calculate();
    return [
      ...r.lines.map((l) => `- ${l.label}: ${l.value < 0 ? "−" : ""}${num(l.value)}`),
      `${t.pages}: ${num(state.pages)}`,
      `${t.time}: ${fill(t.weeks, { n: num(r.weeks) })}`,
      `${t.total}: ${num(r.total)} ${t.unit}`,
    ].join("\n");
  }

  // تا وقتی contactInfo.telegram در config.js خالی است، این دکمه دیده نمی‌شود
  function updateTelegramLink() {
    const user = (window.KIAN_CONFIG?.contactInfo?.telegram || "").replace(/^@/, "");
    const link = $("#estTelegram");
    link.hidden = !user;
    if (user) link.href = `https://t.me/${user}?text=${encodeURIComponent(`${T().msgIntro}\n${summary()}`)}`;
  }

  function sendToForm() {
    const box = document.getElementById("inputMessage");
    const contact = document.getElementById("contact");
    if (box) {
      const text = `${T().msgIntro}\n${summary()}`;
      const own = box.value.replace(lastFilled, "").trim(); // متن خود کاربر پاک نشود
      box.value = own ? `${own}\n\n${text}` : text;
      lastFilled = text;
      box.dispatchEvent(new Event("input", { bubbles: true }));
      $("#estStatus").textContent = T().filled;
    }
    contact?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  let copyTimer = 0;
  async function copySummary() {
    const text = summary();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    const btn = $("#estCopy");
    btn.textContent = T().copied;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (btn.textContent = T().copy), 1800);
  }

  // ------------------------------------------------------------------ رویدادها
  const toggle = (set, id) => (set.has(id) ? set.delete(id) : set.add(id));

  function setPages(n) {
    const type = byId(DATA.types, state.type);
    state.pages = Math.min(DATA.maxPages, Math.max(type.pages, n));
  }

  function removeLine(key) {
    const [kind, id] = key.split(":");
    if (kind === "pages") state.pages = byId(DATA.types, state.type).pages;
    if (kind === "design") state.design = DATA.defaults.design;
    if (kind === "speed") state.speed = DATA.defaults.speed;
    if (kind === "addon") state.addons.delete(id);
    if (kind === "saving") state.savings.delete(id);
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || !root.contains(b)) return;
    const d = b.dataset;

    if (b.id === "estOrder") return sendToForm();
    if (b.id === "estCopy") return copySummary();
    if (b.id === "estSee") return $("#estSummary").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });

    if (d.cat && !d.type) typeFilter = d.cat;
    else if (d.type) {
      const before = byId(DATA.types, state.type).pages;
      const extra = state.pages - before;
      state.type = d.type;
      setPages(byId(DATA.types, d.type).pages + extra);
    } else if (d.design) state.design = d.design;
    else if (d.group) groupTab = d.group;
    else if (d.addon) toggle(state.addons, d.addon);
    else if (d.speed) state.speed = d.speed;
    else if (d.saving) toggle(state.savings, d.saving);
    else if (d.remove) removeLine(d.remove);
    else if (b.id === "estPagesLess") setPages(state.pages - 1);
    else if (b.id === "estPagesMore") setPages(state.pages + 1);
    else if (b.id === "estSuggest") byId(DATA.types, state.type).suggests.forEach((id) => state.addons.add(id));
    else if (b.id === "estReset") {
      state = freshState();
      typeFilter = "all";
      groupTab = DATA.groups[0].id;
    } else return;
    update(true);
  });

  $("#estPages").addEventListener("input", (e) => {
    setPages(Number(e.target.value));
    update(false);
  });

  // وقتی قد این بخش عوض شود، بقیه سایت باید جای بخش‌ها را دوباره اندازه بگیرد
  if ("ResizeObserver" in window) {
    let height = 0;
    let timer = 0;
    new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height);
      if (height && Math.abs(next - height) > 4) {
        clearTimeout(timer);
        timer = setTimeout(() => window.dispatchEvent(new Event("resize")), 200);
      }
      height = next;
    }).observe($(".est"));
  }

  // دکمه فا/EN سایت، زبان صفحه را عوض می‌کند
  const syncLang = () => {
    const next = document.documentElement.lang === "en" ? "en" : "fa";
    if (next === lang && $("#estTypes").childElementCount) return;
    lang = next;
    build();
  };
  new MutationObserver(syncLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  syncLang();
})();
