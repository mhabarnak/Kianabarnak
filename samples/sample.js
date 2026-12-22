/**
 * سازنده نمونه‌سایت‌ها. نشانی: samples/?type=cafe&style=luxury&parts=chat,search
 * type از data.js می‌آید، style ظاهر را عوض می‌کند (sample.css)
 * و parts امکاناتی است که بازدیدکننده در بخش برآورد قیمت روشن کرده.
 */
(function () {
  "use strict";

  const query = new URLSearchParams(location.search);
  const pick = (list, value, fallback) => (list.includes(value) ? value : fallback);
  const type = pick(Object.keys(window.SAMPLES), query.get("type"), "corporate");
  const style = pick(window.SAMPLE_STYLES, query.get("style"), "standard");
  const parts = new Set((query.get("parts") || "").split(","));
  const embedded = window.self !== window.top;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [name, title, text, cta, kind, accent, tint, image, items] = window.SAMPLES[type];
  const site = document.getElementById("site");
  const fa = (n) => Number(n).toLocaleString("fa-IR", { useGrouping: false });
  const src = (img) => `../assets/samples/objects/${img}.webp`;
  const pic = (img, cls = "", lazy = true) =>
    `<img class="${cls}" src="${src(img)}" width="640" height="640" alt=""${lazy ? ' loading="lazy"' : ""} />`;
  const isPrice = (value) => /٬/.test(value) && !value.startsWith("از");

  document.title = `${name} | پیش‌نمایش سبک`;
  document.body.className = `s-${style} k-${kind}`;
  // دستگاه کم‌حافظه: لایه‌های مات کنار می‌روند، ظاهر کلی همان می‌ماند
  if ((navigator.deviceMemory || 8) <= 2) document.body.classList.add("lite");
  document.body.style.setProperty("--a", accent);
  document.body.style.setProperty("--t", tint);

  const WORDS = {
    shop: { nav: "محصولات", head: "پرطرفدارهای این هفته", about: "قبل از خرید بپرس", aboutText: "اگر بین دو انتخاب مانده‌ای، پیام بده. کسی جواب می‌دهد که خودش محصول را دیده و امتحان کرده است." },
    book: { nav: "خدمات", head: "برای چه کاری می‌آیی؟", about: "وقتت را خودت انتخاب کن", aboutText: "روز و ساعت خالی را می‌بینی، همان‌جا رزرو می‌کنی و یادآوری‌اش یک روز قبل می‌رسد." },
    serv: { nav: "خدمات", head: "چه کاری انجام می‌دهیم", about: "از اولین تماس تا پایان کار", aboutText: "اول گوش می‌دهیم، بعد یک برنامه روشن با زمان و هزینه می‌دهیم. تا کار تمام نشده کنارت هستیم." },
    post: { nav: "تازه‌ها", head: "تازه‌ترین‌ها", about: "چیزی را از دست نده", aboutText: "هر بار که چیز تازه‌ای منتشر شد خبرت می‌کنیم. کوتاه، مفید و بدون پیام اضافه." },
    app: { nav: "امکانات", head: "هر چه لازم داری، در یک پنل", about: "در چند دقیقه راه می‌افتد", aboutText: "حساب بساز، اطلاعاتت را وارد کن و همان روز شروع کن. برای کار با آن آموزش خاصی لازم نیست." },
  }[kind];

  // ------------------------------------------------------------ تکه‌های مشترک
  const button = (label = cta, cls = "") => `<a class="btn ${cls}" href="#${kind === "book" ? "book" : "items"}">${label}</a>`;
  const heading = `<h1>${title}</h1>`;
  const intro = `<p class="lead">${text}</p>`;

  const ICON = {
    search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 5-6 8-6s6.4 2 8 6"/>',
    cart: '<path d="M3 4h2.5l2 11h10l2-8H6.5"/><circle cx="9" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  };
  const icon = (id) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>`;

  const header = `
    <header class="top">
      <a class="brand" href="#top">${name}</a>
      <nav><a href="#items">${WORDS.nav}</a><a href="#about">درباره ما</a><a href="#contact">تماس</a></nav>
      <div class="tools">
        ${parts.has("search") ? `<label class="find">${icon("search")}<input type="search" placeholder="جستجو" aria-label="جستجو" /></label>` : ""}
        ${parts.has("lang") ? '<button type="button" class="ico" data-say="نسخه انگلیسی در سایت خودت ساخته می‌شود">EN</button>' : ""}
        ${parts.has("user") ? `<button type="button" class="ico" aria-label="حساب کاربری" data-say="اینجا کاربر وارد حسابش می‌شود">${icon("user")}</button>` : ""}
        ${kind === "shop" ? `<button type="button" class="ico cart" aria-label="سبد خرید" data-say="سبد خرید نمونه">${icon("cart")}<b hidden>۰</b></button>` : ""}
        ${button(cta, "btn--top")}
      </div>
    </header>`;

  // ------------------------------------------------------- بخش اول هر سبک
  const small = (n) => items.slice(0, n).map((it) => `<li>${pic(it[2], "", false)}<span><b>${it[0]}</b><small>${it[1]}</small></span></li>`).join("");
  const HERO = {
    standard: () => `<div class="hero wrap"><div class="hero__text">${heading}${intro}<p class="row">${button()}<a class="more" href="#about">بیشتر بدان</a></p></div><div class="hero__pic">${pic(image, "", false)}</div></div>`,
    minimal: () => `<div class="hero wrap">${pic(image, "hero__img", false)}${heading}${intro}${button()}</div>`,
    pastel: () => `<div class="hero wrap"><div class="hero__text">${heading}${intro}${button()}</div><div class="hero__pic"><i class="dot d1"></i><i class="dot d2"></i>${pic(image, "main", false)}${pic(items[1][2], "side s1", false)}${pic(items[3][2], "side s2", false)}</div></div>`,
    bold: () => `<div class="hero"><div class="wrap">${heading}<div class="hero__low">${intro}${button()}</div></div>${pic(image, "hero__img", false)}</div>`,
    magazine: () => `<div class="hero wrap"><p class="mast">${name}</p><div class="hero__cols"><article>${pic(image, "", false)}</article><article class="hero__lead">${heading}${intro}${button()}</article><ol>${small(3)}</ol></div></div>`,
    glass: () => `<div class="hero"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><div class="wrap"><div class="pane pane--main">${heading}${intro}${button()}</div>${pic(image, "hero__img", false)}<ul class="pane pane--list">${small(2)}</ul></div></div>`,
    brutal: () => `<div class="hero"><div class="wrap"><div class="box box--text">${heading}${intro}${button()}</div><div class="box box--pic">${pic(image, "", false)}</div></div><div class="tape" aria-hidden="true"><span>${items.map((i) => i[0]).join(" ✦ ")} ✦ ${items.map((i) => i[0]).join(" ✦ ")} ✦</span></div></div>`,
    luxury: () => `<div class="hero"><div class="wrap">${pic(image, "hero__img", false)}${heading}${intro}${button()}</div></div>`,
    custom: () => `<div class="hero"><p class="word" aria-hidden="true">${name}</p><div class="wrap"><div class="hero__text">${heading}${intro}${button()}</div>${pic(image, "hero__img", false)}<div class="swatches" role="group" aria-label="رنگ برند"><span>رنگ برند را عوض کن</span>${[accent, "#1d6b57", "#2f49d1", "#c2255c", "#c2570c"].map((c) => `<button type="button" style="--c:${c}" data-color="${c}" aria-label="رنگ"></button>`).join("")}</div></div></div>`,
    persian: () => `<div class="hero wrap"><div class="hero__text">${heading}${intro}${button()}</div><div class="arch">${pic(image, "", false)}</div></div>`,
    tech: () => `<div class="hero wrap"><div class="hero__text">${heading}${intro}${button()}<ul class="meters">${small(3)}</ul></div><div class="scope">${pic(image, "", false)}</div></div>`,
    cinema: () => `<div class="film"><div class="film__stage"><i class="film__light"></i><div class="film__title">${heading}</div>${pic(image, "film__main", false)}${items.slice(0, 3).map((it, i) => `<figure class="film__item f${i}">${pic(it[2], "", false)}<figcaption><b>${it[0]}</b><span>${it[1]}</span></figcaption></figure>`).join("")}<div class="film__text">${intro}${button()}</div><span class="film__hint">پایین برو</span></div></div>`,
  };

  // ------------------------------------------------------- بخش اصلی هر نوع
  const act = { shop: "جزئیات", book: "انتخاب", serv: "بیشتر", post: "ادامه", app: "بیشتر" }[kind];
  const card = (it, i) => `
    <article class="card">
      <div class="card__pic">${pic(it[2])}</div>
      <div class="card__text"><h3>${it[0]}</h3><p>${it[1]}${/٬/.test(it[1]) ? " تومان" : ""}</p></div>
      <button type="button" class="card__btn" ${isPrice(it[1]) ? "data-add" : kind === "book" ? `data-choose="${i}"` : 'data-say="در سایت واقعی، صفحه کامل این مورد باز می‌شود"'}>${isPrice(it[1]) ? "افزودن به سبد" : act}</button>
    </article>`;

  const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];
  const booking = `
    <section class="book wrap" id="book">
      <h2>یک وقت خالی انتخاب کن</h2>
      <div class="book__grid">
        <div class="chips" data-group="service">${items.map((it, i) => `<button type="button" aria-pressed="${!i}">${it[0]}</button>`).join("")}</div>
        <div class="chips" data-group="day">${days.map((d, i) => `<button type="button" aria-pressed="${!i}">${d}</button>`).join("")}</div>
        <div class="chips" data-group="hour">${["۹:۳۰", "۱۱:۰۰", "۱۴:۰۰", "۱۶:۳۰", "۱۸:۰۰"].map((h, i) => `<button type="button" ${i === 1 ? "disabled" : ""} aria-pressed="${i === 2}">${h}</button>`).join("")}</div>
      </div>
      <p class="row"><button type="button" class="btn" data-book>ثبت نوبت</button><output id="booked"></output></p>
    </section>`;

  const dashboard = `
    <section class="dash wrap" aria-label="نمونه پنل">
      <aside><b>${name}</b>${items.map((it, i) => `<button type="button" aria-pressed="${!i}" data-tab="${i}">${it[0]}</button>`).join("")}</aside>
      <div class="dash__main">
        <h3 id="dashTitle">${items[0][0]}</h3>
        <div class="bars" id="bars">${days.concat("پنجشنبه", "جمعه").map((d) => `<div><i></i><span>${d}</span></div>`).join("")}</div>
        <ul>${items.map((it, i) => `<li><label><input type="checkbox" ${i % 2 ? "" : "checked"} /> ${it[0]}</label><small>${it[1]}</small></li>`).join("")}</ul>
      </div>
    </section>`;

  const main = `
    <section class="items wrap" id="items"><h2>${WORDS.head}</h2><div class="grid">${items.map(card).join("")}</div></section>
    ${kind === "book" ? booking : ""}${kind === "app" ? dashboard : ""}
    <section class="about" id="about"><div class="wrap">${pic(items[2][2])}<div><h2>${WORDS.about}</h2><p>${WORDS.aboutText}</p><a class="btn" href="#contact">تماس با ${name}</a></div></div></section>
    ${parts.has("map") ? `<section class="wrap place"><h2>ما اینجا هستیم</h2><div class="map" role="img" aria-label="نقشه نمونه"><i></i><i></i><i></i><i></i>${pic("pin")}</div></section>` : ""}
    <section class="contact wrap" id="contact">
      <div><h2>پیام بده</h2><p>این فرم نمونه است و چیزی از آن ارسال نمی‌شود.</p></div>
      <form><label>نام<input name="n" autocomplete="off" /></label><label>پیام<textarea name="m" rows="3"></textarea></label><button class="btn">فرستادن</button></form>
    </section>
    <footer class="foot wrap"><b>${name}</b><span>این یک سایت کامل نیست و فقط سبک طراحی را نشان می‌دهد. نام‌ها، قیمت‌ها و متن‌ها ساختگی‌اند.</span></footer>`;

  site.innerHTML = `<div id="top">${header}${HERO[style]()}</div>${main}
    ${parts.has("chat") || parts.has("ai") ? `<button type="button" class="bubble" data-say="سلام! اینجا گفتگو با مشتری باز می‌شود">${icon("chat")}${parts.has("ai") ? "<span>دستیار هوشمند</span>" : ""}</button>` : ""}
    ${embedded ? "" : '<a class="back" href="../#estimate">فقط نمونه سبک، نه سایت کامل · برگشت</a>'}
    <div class="toast" role="status"></div>`;

  // ---------------------------------------------------------------- رفتارها
  const toast = site.querySelector(".toast");
  let timer = 0;
  function say(message) {
    toast.textContent = message;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("on"), 2400);
  }

  const BARS = [[42, 66, 50, 78, 60, 92, 70], [70, 54, 82, 48, 90, 62, 40], [30, 46, 58, 64, 76, 84, 96], [88, 72, 64, 80, 52, 44, 60]];
  function drawBars(n) {
    site.querySelectorAll("#bars i").forEach((bar, i) => (bar.style.height = `${BARS[n][i]}%`));
  }
  if (kind === "app") drawBars(0);

  let inCart = 0;
  site.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.say) return say(b.dataset.say);
    if (b.dataset.color) return document.body.style.setProperty("--a", b.dataset.color);
    if ("add" in b.dataset) {
      const badge = site.querySelector(".cart b");
      badge.hidden = false;
      badge.textContent = fa(++inCart);
      return say("به سبد اضافه شد");
    }
    if (b.dataset.choose) {
      choose(site.querySelectorAll('[data-group="service"] button')[b.dataset.choose]);
      return document.getElementById("book").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    }
    if (b.dataset.tab) {
      choose(b);
      document.getElementById("dashTitle").textContent = items[b.dataset.tab][0];
      return drawBars(b.dataset.tab);
    }
    if (b.closest(".chips")) return choose(b);
    if ("book" in b.dataset) {
      const chosen = [...site.querySelectorAll('.chips [aria-pressed="true"]')].map((x) => x.textContent);
      document.getElementById("booked").textContent = `${chosen[0]}، ${chosen[1]} ساعت ${chosen[2]} (نمونه)`;
    }
  });
  function choose(button) {
    button.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === button)));
  }

  site.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    say("در سایت واقعی، پیام همین‌جا ارسال می‌شود");
  });

  // لینک‌های داخل صفحه، تاریخچه مرورگر را داخل قاب نمایش پر نکنند
  site.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  });

  // سینمایی: صحنه فقط هنگام اسکرول محاسبه می‌شود، نه دائم
  if (style === "cinema") {
    const film = site.querySelector(".film");
    const stage = site.querySelector(".film__stage");
    const stages = [...site.querySelectorAll(".film__item")];
    let queued = false;
    const clamp = (n) => Math.min(1, Math.max(0, n));
    const paint = () => {
      queued = false;
      const p = clamp(-film.getBoundingClientRect().top / (film.offsetHeight - innerHeight));
      stage.style.setProperty("--p", p.toFixed(4));
      stage.style.setProperty("--in", clamp(p / 0.2).toFixed(4));
      stage.style.setProperty("--out", clamp((p - 0.82) / 0.14).toFixed(4));
      stages.forEach((el, i) => {
        const local = (p - 0.16 - i * 0.22) / 0.24;
        el.style.setProperty("--l", Math.min(1.2, Math.max(-0.2, local)).toFixed(4));
        el.style.visibility = local > -0.05 && local < 1.05 ? "visible" : "hidden";
      });
    };
    const queue = () => {
      if (!queued) requestAnimationFrame(paint);
      queued = true;
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    paint();
  }

  // اختصاصی: تصویر با ماوس کمی جابه‌جا می‌شود
  if (style === "custom" && !calm && matchMedia("(hover: hover)").matches) {
    const hero = site.querySelector(".hero");
    hero.addEventListener("pointermove", (e) => {
      hero.style.setProperty("--x", (e.clientX / innerWidth - 0.5).toFixed(3));
      hero.style.setProperty("--y", (e.clientY / innerHeight - 0.5).toFixed(3));
    });
  }
})();
