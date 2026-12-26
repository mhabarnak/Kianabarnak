/**
 * بخش «برآورد قیمت». قیمت‌ها و متن‌ها در estimate-prices.js هستند؛ این فایل فقط رفتار است.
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

  // عکس و نشانی نمونه‌سایت‌ها (پوشه samples)
  const shot = (type, design) => `assets/samples/shots/${type}-${design}.webp`;
  const smallShot = (type, design) => `assets/samples/shots/sm/${type}-${design}.webp`;
  const tinyShot = (type, design) => `assets/samples/shots/xs/${type}-${design}.webp`; // گوشی‌های ساده
  // عرض واقعی کارت‌ها در estimate.css؛ مرورگر با آن بین عکس ۳۲۰ و ۶۴۰ انتخاب می‌کند
  const CARD_SIZES = "(max-width: 640px) calc(50vw - 30px), (max-width: 960px) calc(33vw - 30px), (max-width: 1120px) 26vw, 240px";
  const sampleUrl = (design) => {
    const type = byId(DATA.types, state.type);
    const parts = DATA.addons.filter((a) => a.part && isOn(a.id, type)).map((a) => a.part);
    return `samples/index.html?type=${type.id}&style=${design}&parts=${parts.join(",")}`;
  };

  // ------------------------------------------------------------------- وضعیت
  let lang = "fa";
  let typeFilter = byId(DATA.types, DATA.defaults.type).cat;
  let mood = "all";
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

  // کمترین قیمت این نوع سایت با این سبک، بدون امکانات اضافه
  function startsAt(design, type) {
    return fill(T().startsAt, { n: num(type.price + designCost(design, type)) });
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

    $("#estTypeTabs").innerHTML = [...DATA.categories, { id: "all", fa: DATA.text.fa.all, en: DATA.text.en.all }]
      .map((c) => `<button type="button" class="est-tab" data-cat="${c.id}">${c[lang]}<small>${num(c.id === "all" ? DATA.types.length : DATA.types.filter((x) => x.cat === c.id).length)}</small></button>`)
      .join("");

    $("#estTypes").innerHTML = DATA.types
      .map(
        (type) => `
        <button type="button" class="est-type" data-type="${type.id}" data-cat="${type.cat}">
          <img class="est-type__pic" width="640" height="400" alt="" loading="lazy" decoding="async" />
          <span class="est-type__name">${name(type)}</span>
          <span class="est-type__price">${t.from} ${num(type.price)} ${t.unitShort}</span>
        </button>`
      )
      .join("");

    $("#estMoods").innerHTML = [{ id: "all", fa: DATA.text.fa.anyMood, en: DATA.text.en.anyMood }, ...DATA.moods]
      .map((m) => `<button type="button" class="est-mood" data-mood="${m.id}">${m[lang]}</button>`)
      .join("");

    $("#estDesigns").innerHTML = DATA.designs
      .map(
        (d) => `
        <article class="est-design" data-card="${d.id}">
          <button type="button" class="est-design__pick" data-design="${d.id}">
            <img width="640" height="400" alt="" loading="lazy" decoding="async" />
            <span class="est-design__name">${name(d)}</span>
            <span class="est-design__desc">${desc(d)}</span>
            <span class="est-design__font">${t.font}: ${d.font[lang]}</span>
            <span class="est-design__price" data-design-price="${d.id}"></span>
          </button>
          <button type="button" class="est-design__open" data-open="${d.id}" aria-label="${t.open}: ${name(d)}">${t.open}</button>
        </article>`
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
      if (!b.hidden) setCardImage(b.querySelector("img"), b.dataset.type, state.design);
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

    $$("[data-mood]").forEach((b) => press(b, b.dataset.mood === mood));
    $$("[data-card]").forEach((card) => {
      card.hidden = mood !== "all" && !byId(DATA.designs, card.dataset.card).moods.includes(mood);
      press(card.querySelector("[data-design]"), card.dataset.card === state.design);
      if (!card.hidden) setCardImage(card.querySelector("img"), state.type, card.dataset.card);
    });
    DATA.designs.forEach((d) => {
      $(`[data-design-price="${d.id}"]`).textContent = startsAt(d, type);
    });

    $$("#estGroupTabs .est-tab").forEach((b) => {
      press(b, b.dataset.group === groupTab);
      const count = DATA.addons.filter((a) => a.group === b.dataset.group && isOn(a.id, type)).length;
      const badge = b.querySelector(".est-tab__count");
      badge.hidden = !count;
      badge.textContent = num(count);
    });
    $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== groupTab));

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
    setImage($("#estFrameImg"), shot(state.type, state.design));
    $("#estFrameImg").alt = `${t.preview}: ${name(type)}، ${name(result.design)}`;
    $("#estFrameName").textContent = `${name(type)} · ${name(result.design)}`;
    countTo(result.total, animate);
  }

  function isOn(id, type) {
    return state.addons.has(id) || type.includes.includes(id);
  }

  // فقط وقتی نشانی واقعاً عوض شده دوباره بارگذاری شود
  function setImage(img, url) {
    if (img.getAttribute("src") !== url) img.src = url;
  }

  function setCardImage(img, type, design) {
    const url = shot(type, design);
    if (img.getAttribute("src") === url) return;
    img.sizes = CARD_SIZES; // پیش از src، تا عکس بزرگ بیهوده بارگذاری نشود
    img.srcset = `${tinyShot(type, design)} 240w, ${smallShot(type, design)} 320w, ${url} 640w`;
    img.src = url;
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

    if (b.id === "estFrame") return openViewer(state.design);
    if (d.open) return openViewer(d.open);

    if (d.cat && !d.type) typeFilter = d.cat;
    else if (d.type) {
      const before = byId(DATA.types, state.type).pages;
      const extra = state.pages - before;
      state.type = d.type;
      setPages(byId(DATA.types, d.type).pages + extra);
    } else if (d.design) state.design = d.design;
    else if (d.mood) mood = d.mood;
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
      typeFilter = byId(DATA.types, state.type).cat;
      mood = "all";
      groupTab = DATA.groups[0].id;
    } else return;
    update(true);
  });

  // --------------------------------------------------------- نمایش نمونه‌سایت
  const view = document.getElementById("estView");
  const stage = document.getElementById("estViewStage");
  let viewing = "";

  function openViewer(design) {
    if (!view.showModal) return window.open(sampleUrl(design), "_blank", "noopener"); // مرورگر قدیمی
    showSample(design);
    setDevice("desktop");
    document.documentElement.classList.add("est-viewing");
    view.showModal();
  }

  function showSample(design) {
    viewing = design;
    const type = byId(DATA.types, state.type);
    const style = byId(DATA.designs, design);
    const frame = document.createElement("iframe"); // قاب تازه، تا دکمه برگشت مرورگر به هم نریزد
    frame.src = sampleUrl(design);
    frame.title = `${T().open}: ${name(style)}`;
    stage.replaceChildren(frame);
    document.getElementById("estViewName").textContent = `${name(type)} · ${name(style)}`;
    document.getElementById("estViewPrice").textContent = startsAt(style, type);
    document.getElementById("estViewLink").href = sampleUrl(design);
  }

  function setDevice(device) {
    view.dataset.device = device;
    view.querySelectorAll('[data-view="desktop"], [data-view="phone"]').forEach((b) => press(b, b.dataset.view === device));
  }

  view.addEventListener("click", (e) => {
    const action = e.target.closest("[data-view]")?.dataset.view;
    if (!action) return;
    if (action === "close") return view.close();
    if (action === "desktop" || action === "phone") return setDevice(action);
    if (action === "choose") {
      state.design = viewing;
      update(true);
      return view.close();
    }
    const list = DATA.designs;
    const at = list.findIndex((x) => x.id === viewing);
    showSample(list[(at + (action === "next" ? 1 : -1) + list.length) % list.length].id);
  });
  view.addEventListener("close", () => {
    stage.replaceChildren(); // نمونه بسته‌شده حافظه نگه ندارد
    document.documentElement.classList.remove("est-viewing");
  });

  $("#estPages").addEventListener("input", (e) => {
    setPages(Number(e.target.value));
    update(false);
  });

  // در موبایل، نوار قیمت و منوی پایین سایت روی هم نیفتند
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => document.body.classList.toggle("in-estimate", entry.isIntersecting),
      { rootMargin: "-40% 0px -40% 0px" }
    ).observe(root);
  } else {
    document.body.classList.add("in-estimate");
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
