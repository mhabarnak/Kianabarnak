/**
 * ============================================================================
 * KIAN — PROJECT LIBRARY
 * A locked 3D book of projects that opens once, then turns page by page,
 * with a bookshelf underneath for jumping straight to a project.
 *
 * All text comes from config.js (content.<lang>.projects and .library).
 * Nothing runs while the book is at rest: frames are drawn only during a turn.
 * ============================================================================
 */
window.KianLibrary = (function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const singlePageQuery = window.matchMedia("(max-width: 760px)");
  const UNLOCK_COMMAND = "unlock(projects)";
  const COVER = -1;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // Unlabelled-by-project books that fill the shelf. h = height %, w = width px.
  const FILLER_BOOKS = {
    before: [
      { t: "HTML", h: 72, w: 30, c: "a" },
      { t: "CSS", h: 82, w: 24, c: "b" },
      { t: "JavaScript", h: 90, w: 36, c: "c" },
      { t: "3D", h: 66, w: 26, c: "a" },
    ],
    after: [
      { t: "UI / UX", h: 80, w: 32, c: "c" },
      { t: "AI", h: 70, w: 24, c: "b" },
      { t: "E = mc²", h: 88, w: 34, c: "d" },
      { t: "Motion", h: 74, w: 28, c: "a" },
    ],
  };

  let deps = null; // { getLang, getContent, openProject, burst, lite }
  let el = null;
  let pages = [];
  let current = COVER;
  let turn = null; // { lo, hi, p, strips, raf }
  let unlocked = false;
  let unlocking = false;
  let didDrag = false;

  // --------------------------------------------------------------------------
  // Pages
  // --------------------------------------------------------------------------
  function node(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function coverPage(lib) {
    return node(`
      <div class="page page--cover">
        <div class="page__foil">
          <img src="${deps.logo}" alt="" width="320" height="170" draggable="false" />
          <strong>${lib.coverTitle}</strong>
          <span dir="ltr">Kianabarnak</span>
        </div>
      </div>`);
  }

  function projectPages(proj, i, lib, projects) {
    const hasLive = proj.isReal && /^https?:/.test(proj.liveUrl || "");
    const start = node(`
      <div class="page page--plate">
        <button type="button" class="page__plate" data-open-project="${proj.id}" aria-label="${projects.viewCase}: ${proj.title}">
          <img src="${proj.image}" alt="${proj.title}" width="1024" height="640" draggable="false" decoding="async" />
        </button>
        <p class="page__plate-note"><span>${proj.status}</span><span dir="ltr">${proj.year}</span></p>
      </div>`);
    const end = node(`
      <div class="page page--text">
        <p class="page__chapter">${lib.chapter} ${lib.numerals[i]}</p>
        <h3 class="page__title">${proj.title}</h3>
        <p class="page__lead">${proj.subtitle}</p>
        <p class="page__body">${proj.description}</p>
        <div class="page__actions">
          ${hasLive ? `<a class="page__link" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">${lib.visit}</a>` : ""}
          <button type="button" class="page__more" data-open-project="${proj.id}">${projects.viewCase}</button>
        </div>
      </div>`);
    return { start, end, title: proj.title };
  }

  function nextBookPages(lib) {
    const start = node(`
      <div class="page page--plate">
        <div class="page__plate page__plate--empty" aria-hidden="true">
          <span dir="ltr">your-site.com<i></i></span>
        </div>
        <p class="page__plate-note"><span>${lib.next.note}</span></p>
      </div>`);
    const end = node(`
      <div class="page page--text">
        <p class="page__chapter">${lib.next.chapter}</p>
        <h3 class="page__title">${lib.next.title}</h3>
        <p class="page__body">${lib.next.body}</p>
        <div class="page__actions"><a class="page__link" href="#contact">${lib.next.cta}</a></div>
      </div>`);
    return { start, end, title: lib.next.title };
  }

  // --------------------------------------------------------------------------
  // Page turning. A turn always lies between a lower page `lo` and a higher
  // page `hi`; going back is the same turn played from p = 1 to p = 0.
  // --------------------------------------------------------------------------
  const isRtl = () => document.documentElement.dir === "rtl";
  const isSingle = () => singlePageQuery.matches;

  function fill(slot, ...content) {
    slot.replaceChildren(...content.filter(Boolean));
  }

  function settle(index) {
    if (turn) cancelAnimationFrame(turn.raf);
    turn = null;
    current = index;
    el.leaf.replaceChildren();
    el.leaf.hidden = true;
    el.book.classList.remove("is-turning");

    if (index === COVER) {
      beginTurn(COVER, 0, 0);
    } else {
      const pg = pages[index];
      if (isSingle()) {
        fill(el.start);
        fill(el.end, pg.start, pg.end);
      } else {
        fill(el.start, pg.start);
        fill(el.end, pg.end);
      }
      el.shift.style.transform = "";
      el.boardStart.style.opacity = "1";
      el.shadeStart.style.opacity = el.shadeEnd.style.opacity = "0";
    }
    updateControls();
  }

  function beginTurn(lo, hi, p) {
    const single = isSingle();
    const loPg = pages[lo];
    const hiPg = pages[hi];
    const cover = lo === COVER;
    const front = cover ? [el.cover] : single ? [loPg.start, loPg.end] : [loPg.end];
    const back = single ? [] : [hiPg.start];

    // The moving sheet is made of copies, so the real pages can lie underneath.
    const count = cover ? 1 : deps.lite ? 5 : 8;
    const rtl = isRtl();
    const inner = rtl ? "right" : "left";
    const outer = rtl ? "left" : "right";
    const pageW = el.end.offsetWidth;
    const w = pageW / count;
    const strips = [];
    let parent = el.leaf;
    el.leaf.replaceChildren();

    for (let k = 0; k < count; k++) {
      const strip = document.createElement("div");
      strip.className = "book__strip";
      strip.style.width = `${w + (k < count - 1 ? 0.8 : 0)}px`;
      strip.style[inner] = k === 0 ? "0" : `${w}px`;
      strip.style.transformOrigin = `${inner} center`;
      const shades = [];
      [["front", front, inner], ["back", back, outer]].forEach(([name, content, edge]) => {
        const face = document.createElement("div");
        face.className = `book__face book__face--${name}`;
        const sheet = document.createElement("div");
        sheet.className = "book__sheet";
        sheet.style.width = `${pageW}px`;
        sheet.style[edge] = `${-k * w}px`;
        content.forEach((c) => sheet.appendChild(c.cloneNode(true)));
        const shade = document.createElement("div");
        shade.className = "book__face-shade";
        face.append(sheet, shade);
        strip.appendChild(face);
        shades.push(shade);
      });
      parent.appendChild(strip);
      parent = strip;
      strips.push({ strip, shades });
    }

    el.leaf.hidden = false;
    if (single) {
      fill(el.start);
      fill(el.end, hiPg.start, hiPg.end);
    } else {
      fill(el.start, cover ? null : loPg.start);
      fill(el.end, hiPg.end);
    }
    turn = { lo, hi, p, strips, raf: 0, cover, single, sign: rtl ? 1 : -1 };
    drawTurn(p);
  }

  const shadeAt = (deg) => Math.sin((Math.min(180, Math.max(0, deg)) * Math.PI) / 180);

  function drawTurn(p) {
    const { strips, cover, single, sign } = turn;
    turn.p = p;
    const lift = Math.sin(Math.PI * p);
    const bend = cover ? 0 : 58 * lift; // the outer edge leads, so the sheet curls
    const n = strips.length;
    const base = 180 * p - bend / 2;
    const step = n > 1 ? bend / (n - 1) : 0;

    strips.forEach(({ strip, shades }, k) => {
      const own = k === 0 ? base : step;
      const total = base + step * k;
      strip.style.transform = `rotateY(${(sign * own).toFixed(2)}deg)`;
      // Shade from edge to edge, so neighbouring strips blend into one curve.
      const near = shadeAt(total - step / 2);
      const far = shadeAt(total + step / 2);
      const toOuter = sign === 1 ? "left" : "right";
      const toInner = sign === 1 ? "right" : "left";
      shades[0].style.background = `linear-gradient(to ${toOuter}, rgba(12,6,8,${(near * 0.42).toFixed(3)}), rgba(12,6,8,${(far * 0.42).toFixed(3)}))`;
      shades[1].style.background = `linear-gradient(to ${toInner}, rgba(12,6,8,${(near * 0.3).toFixed(3)}), rgba(12,6,8,${(far * 0.3).toFixed(3)}))`;
    });

    el.shadeEnd.style.opacity = ((1 - p) * lift * 0.9).toFixed(3);
    el.shadeStart.style.opacity = (p * lift * 0.9).toFixed(3);
    if (single) el.leaf.style.opacity = clamp01((1 - p) * 3).toFixed(3);
    else el.leaf.style.opacity = "1";

    if (cover) {
      el.boardStart.style.opacity = single ? "1" : p > 0.96 ? "1" : "0";
      // A closed two-page book is only one page wide: keep it centred.
      const shift = single ? 0 : 25 * (1 - p) * (isRtl() ? 1 : -1);
      el.shift.style.transform = `translate3d(${shift.toFixed(2)}%, 0, 0)`;
    }
  }

  function playTurn(to, duration, ease) {
    const from = turn.p;
    const active = turn;
    const ms = Math.max(180, duration * Math.abs(to - from));
    el.book.classList.add("is-turning");
    let t0 = 0;
    function frame(now) {
      if (turn !== active) return;
      if (!t0) t0 = now;
      const t = clamp01((now - t0) / ms);
      drawTurn(from + (to - from) * ease(t));
      if (t < 1) active.raf = requestAnimationFrame(frame);
      else settle(to === 1 ? active.hi : active.lo);
    }
    active.raf = requestAnimationFrame(frame);
  }

  function goTo(index) {
    if (!pages[index]) return;
    if (!unlocked) {
      unlock(index);
      return;
    }
    // A press during a turn lands that turn first.
    if (turn && turn.target !== undefined) settle(turn.target);
    if (index === current) return;
    if (reducedMotion) {
      settle(index);
      return;
    }
    const forward = index > current;
    if (forward) beginTurn(current, index, 0);
    else beginTurn(index, current, 1);
    turn.target = index;
    updateControls(index);
    playTurn(forward ? 1 : 0, turn.cover ? 1300 : 1050, easeInOut);
  }

  // --------------------------------------------------------------------------
  // Controls and shelf
  // --------------------------------------------------------------------------
  function updateControls(index = current) {
    const last = pages.length - 1;
    el.prev.disabled = index <= 0;
    el.next.disabled = index >= last;
    const lib = deps.getContent().library;
    el.folio.textContent = index === COVER ? "" : `${lib.digits[index + 1]} / ${lib.digits[last + 1]}`;
    el.shelf.querySelectorAll(".spine[data-page]").forEach((s) => {
      const on = Number(s.dataset.page) === index;
      s.classList.toggle("is-active", on);
      if (on) s.setAttribute("aria-current", "true");
      else s.removeAttribute("aria-current");
    });
    el.book.classList.toggle("is-closed", index === COVER);
  }

  function renderShelf(items, lib) {
    const filler = (b) =>
      `<span class="spine spine--filler spine--${b.c}" style="--h:${b.h}%;--w:${b.w}px" aria-hidden="true"><b dir="ltr">${b.t}</b></span>`;
    const project = (title, i, tone, h) => `
      <button type="button" class="spine spine--project" data-page="${i}" style="--h:${h}%;${tone ? `--tone:${tone}` : ""}" aria-label="${title}">
        <b>${title.split("|")[0].trim()}</b>
      </button>`;
    const heights = [96, 88, 93, 90];
    el.shelf.innerHTML = `
      <div class="shelf__row">
        ${FILLER_BOOKS.before.map(filler).join("")}
        ${items.map((p, i) => project(p.title, i, p.spineColor, heights[i % heights.length])).join("")}
        ${project(lib.next.title, items.length, "", 100)}
        ${FILLER_BOOKS.after.map(filler).join("")}
      </div>
      <div class="shelf__plank" aria-hidden="true"></div>`;
    el.shelf.querySelectorAll(".spine").forEach((s, i) => s.style.setProperty("--i", i));
  }

  // --------------------------------------------------------------------------
  // The padlock: types the command, pops, falls away, then the book opens.
  // --------------------------------------------------------------------------
  function unlock(openAt = 0) {
    if (unlocked || unlocking) return;
    const finish = () => {
      unlocked = true;
      unlocking = false;
      el.root.classList.add("is-unlocked");
    };
    if (reducedMotion) {
      finish();
      settle(openAt);
      return;
    }
    unlocking = true;
    let t0 = 0;
    let sparked = false;
    function frame(now) {
      if (!t0) t0 = now;
      const p = (now - t0) / 1900;
      el.code.textContent = UNLOCK_COMMAND.slice(0, Math.ceil(clamp01(p / 0.5) * UNLOCK_COMMAND.length));
      el.lock.style.setProperty("--chest-open", easeOut(clamp01((p - 0.58) / 0.24)).toFixed(3));
      if (p > 0.62 && !sparked) {
        sparked = true;
        el.lock.classList.add("is-open");
        const r = el.lockBtn.getBoundingClientRect();
        deps.burst(r.left + r.width / 2, r.top + r.height / 2, ["</>", "{ }", "ka_", "✦"]);
      }
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        finish();
        goTo(openAt);
      }
    }
    requestAnimationFrame(frame);
  }

  function relock() {
    if (unlocking) return;
    unlocked = false;
    el.root.classList.remove("is-unlocked");
    el.lock.classList.remove("is-open");
    el.lock.style.setProperty("--chest-open", "0");
    el.code.textContent = "locked";
    settle(COVER);
    setTimeout(() => unlock(0), 500);
  }

  // --------------------------------------------------------------------------
  // Drag a page with the mouse or a finger
  // --------------------------------------------------------------------------
  function bindDrag() {
    let startX = null;
    let lastX = 0;
    let lastT = 0;
    let speed = 0;
    let forward = true;

    el.book.addEventListener("dragstart", (e) => e.preventDefault());

    el.book.addEventListener("pointerdown", (e) => {
      if (!unlocked || turn || (e.pointerType === "mouse" && e.button !== 0)) return;
      startX = lastX = e.clientX;
      lastT = e.timeStamp;
      speed = 0;
      didDrag = false;
    });

    window.addEventListener("pointermove", (e) => {
      if (startX === null) return;
      // Positive travel = towards the next page, in either reading direction.
      const travel = (e.clientX - startX) * (isRtl() ? 1 : -1);
      if (!didDrag) {
        if (Math.abs(travel) < 8) return;
        forward = travel > 0;
        const target = current + (forward ? 1 : -1);
        if (!pages[target] || reducedMotion) {
          startX = null;
          return;
        }
        didDrag = true;
        el.book.classList.add("is-turning");
        if (forward) beginTurn(current, target, 0);
        else beginTurn(target, current, 1);
      }
      const amount = clamp01((forward ? travel : -travel) / (el.end.offsetWidth * (isSingle() ? 0.95 : 1.5)));
      drawTurn(forward ? amount : 1 - amount);
      const dt = e.timeStamp - lastT;
      if (dt > 0) speed = ((e.clientX - lastX) * (isRtl() ? 1 : -1)) / dt;
      lastX = e.clientX;
      lastT = e.timeStamp;
    });

    function release() {
      if (startX === null) return;
      startX = null;
      if (!didDrag || !turn) return;
      const amount = forward ? turn.p : 1 - turn.p;
      const flung = (forward ? speed : -speed) > 0.35;
      const complete = amount > 0.32 || flung;
      const to = forward === complete ? 1 : 0;
      turn.target = to === 1 ? turn.hi : turn.lo;
      updateControls(turn.target);
      playTurn(to, 850, easeOut);
      setTimeout(() => (didDrag = false), 60);
    }
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  }

  // --------------------------------------------------------------------------
  // Public API
  // --------------------------------------------------------------------------
  function render() {
    if (!el) return;
    const content = deps.getContent();
    const lib = content.library;
    const items = content.projects.items;
    el.cover = coverPage(lib);
    pages = items.map((p, i) => projectPages(p, i, lib, content.projects));
    pages.push(nextBookPages(lib));
    renderShelf(items, lib);
    el.heading.textContent = lib.heading;
    el.hint.textContent = lib.hint;
    el.prev.setAttribute("aria-label", lib.prev);
    el.next.setAttribute("aria-label", lib.nextPage);
    el.replay.setAttribute("aria-label", lib.replay);
    el.replay.title = lib.replay;
    settle(turn && turn.target !== undefined ? turn.target : current);
  }

  function init(options) {
    const root = document.getElementById("projectLibrary");
    if (!root) return;
    deps = options;
    const $ = (sel) => root.querySelector(sel);
    $("#projectBook").innerHTML = `
      <div class="book__shift">
        <div class="book__board book__board--start"></div>
        <div class="book__board book__board--end"></div>
        <div class="book__slot book__slot--start"><div class="book__pages"></div><div class="book__shade"></div></div>
        <div class="book__slot book__slot--end"><div class="book__pages"></div><div class="book__shade"></div></div>
        <div class="book__leaf" aria-hidden="true" hidden></div>
      </div>`;
    el = {
      root,
      book: $("#projectBook"),
      shift: $(".book__shift"),
      boardStart: $(".book__board--start"),
      start: $(".book__slot--start .book__pages"),
      end: $(".book__slot--end .book__pages"),
      shadeStart: $(".book__slot--start .book__shade"),
      shadeEnd: $(".book__slot--end .book__shade"),
      leaf: $(".book__leaf"),
      lock: $("#projectLock"),
      lockBtn: $("#projectLockBtn"),
      code: $("#projectLockCode"),
      heading: $("#libraryHeading"),
      hint: $("#libraryHint"),
      prev: $("#bookPrev"),
      next: $("#bookNext"),
      replay: $("#bookReplay"),
      folio: $("#bookFolio"),
      shelf: $("#projectShelf"),
    };
    el.prev.innerHTML = el.next.innerHTML = ARROW;
    render();
    bindDrag();

    el.lockBtn.addEventListener("click", () => unlock(0));
    el.replay.addEventListener("click", relock);
    el.prev.addEventListener("click", () => goTo((turn?.target ?? current) - 1));
    el.next.addEventListener("click", () => goTo((turn?.target ?? current) + 1));
    el.shelf.addEventListener("click", (e) => {
      const spine = e.target.closest("[data-page]");
      if (spine) goTo(Number(spine.dataset.page));
    });
    el.book.addEventListener(
      "click",
      (e) => {
        if (didDrag) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const opener = e.target.closest("[data-open-project]");
        if (opener) deps.openProject(opener.dataset.openProject);
      },
      true
    );
    root.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (!unlocked) return;
      const forward = (e.key === "ArrowLeft") === isRtl();
      goTo((turn?.target ?? current) + (forward ? 1 : -1));
    });
    singlePageQuery.addEventListener("change", () => settle(turn?.target ?? current));

    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((x) => x.isIntersecting)) return;
        seen.disconnect();
        unlock(0);
      },
      { threshold: 0.55 }
    );
    seen.observe(el.book);
  }

  return { init, render, goTo };
})();
