/**
 * ============================================================================
 * KIAN — GRAVITY
 * Turns gravity on for everything on screen: pieces of the page fall, pile up
 * and can be thrown, on Earth, the Moon or Jupiter. "Turn back time" replays
 * the fall backwards until every piece is where it was.
 * Loaded by lab.js, with matter.js, only when a visitor asks for it.
 * ============================================================================
 */
window.KianGravity = (function () {
  "use strict";

  // What can fall. Big containers are skipped so that their parts fall instead.
  const PIECES = [
    ".brand-mark", ".nav-link", ".notif-bell", ".lang-toggle", ".btn-nav", ".hamburger",
    ".apple", ".eye-orb", ".q-item", ".availability-pill", ".hero__meta-role", ".hero__intro",
    ".hero__headline .line-inner", ".hero__right-inner > *", ".btn-primary", ".btn-ghost",
    ".section-index", ".section-title", ".section-sub", ".about__headline", ".about__story p",
    ".code-stage-card", ".principle-cell", ".filter-btn", ".project-card", ".skill-bento-card",
    ".showcase__title", ".showcase__hint", ".showcase__arrow", ".showcase__name", ".showcase__line",
    ".showcase__live", ".showcase__details", ".lab__toy > *", ".lab__note > *", ".law__view", ".law__text > *",
    ".manifesto-block", ".timeline-item",
    ".estimate h3", ".estimate button", ".contact__headline", ".contact__sub", ".eyes-widget", ".channel-block",
    ".contact-form", ".footer__brand", ".footer__socials a", ".back-to-top", ".footer-heart-sig",
    ".telegram-fab", ".mobile-dock__item",
  ].join(",");

  const WORLDS = [
    { id: "moon", g: 0.165 },
    { id: "earth", g: 1 },
    { id: "jupiter", g: 2.53 },
    { id: "space", g: 0 },
    { id: "flipped", g: -1 },
  ];
  const root = document.documentElement;
  const WALL = 400;
  const IDLE_MS = 25000; // then the page goes back by itself
  const EDGE = window.innerWidth > 960 ? 11 : 3; // the thin frame around the page
  let running = null;

  function collect(limit, source) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const chosen = [];
    const found = [...document.querySelectorAll(PIECES)];
    if (source) found.unshift(source);
    for (const el of found) {
      if (chosen.some((p) => p.el.contains(el))) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      if (cx < 0 || cx > vw || cy < 0 || cy > vh) continue;
      if (r.width > vw * 0.98 || r.height > vh * 0.62) continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "inline" || Number(style.opacity) < 0.05) continue;
      chosen.push({ el, cx, cy, w: r.width, h: r.height });
      if (chosen.length >= limit) break;
    }
    return chosen;
  }

  function buildHud(text, setWorld, rewind) {
    const hud = document.createElement("div");
    hud.className = "gravity-hud";
    hud.setAttribute("role", "group");
    hud.setAttribute("aria-label", text.hud);
    const worlds = document.createElement("div");
    worlds.className = "gravity-hud__worlds";
    const buttons = WORLDS.map((world) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text.worlds[world.id];
      b.addEventListener("click", () => setWorld(world));
      worlds.append(b);
      return b;
    });
    const back = document.createElement("button");
    back.type = "button";
    back.className = "gravity-hud__rewind";
    back.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5v5h5"/><path d="M4.6 10a8 8 0 1 1-.4 4"/></svg>';
    back.append(text.rewind);
    back.addEventListener("click", rewind);
    hud.append(worlds, back);
    document.body.append(hud);
    back.focus({ preventScroll: true });
    return {
      hud,
      nudge() {
        hud.classList.remove("is-nudged");
        void hud.offsetWidth; // restart the animation
        hud.classList.add("is-nudged");
      },
      mark: (world) => buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(WORLDS[i] === world))),
    };
  }

  function start({ text, lite, source, burst }) {
    if (running) return;
    const { Engine, Bodies, Body, Composite, Constraint, Query } = window.Matter;

    root.classList.add("is-falling");
    const raised = [...document.querySelectorAll("main > section, .footer")].filter((s) => {
      const r = s.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    // Upper sections paint over lower ones, because pieces fall downwards.
    raised.forEach((s, i) => (s.style.zIndex = String(40 - i)));

    const trigger = source && source.getBoundingClientRect();
    const pieces = collect(lite ? 40 : 52, source);
    const engine = Engine.create({ positionIterations: lite ? 5 : 8, velocityIterations: lite ? 4 : 6 });
    engine.gravity.scale = 0.0013;

    const { left, right } = document.body.getBoundingClientRect(); // without the scrollbar's gutter
    const vw = root.clientWidth;
    const vh = window.innerHeight;
    const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.8 });
    Composite.add(engine.world, [
      wall(vw / 2, vh - EDGE + WALL / 2, vw + 2 * WALL, WALL),
      wall(left + EDGE - WALL / 2, vh / 2, WALL, vh * 4),
      wall(right - EDGE + WALL / 2, vh / 2, WALL, vh * 4),
      wall(vw / 2, EDGE - WALL / 2, vw + 2 * WALL, WALL),
    ]);

    const ox = trigger ? trigger.left + trigger.width / 2 : vw / 2;
    const oy = trigger ? trigger.top + trigger.height / 2 : 0;
    pieces.forEach((p) => {
      p.el.classList.add("is-piece");
      p.el.style.setProperty("will-change", "translate, rotate", "important");
      const round = p.el.matches(".eye-orb, .hole, .showcase__arrow, .notif-bell, .apple");
      const opts = { restitution: round ? 0.62 : 0.24, friction: 0.35, frictionAir: 0.006, density: 0.001 };
      p.body = round
        ? Bodies.circle(p.cx, p.cy, Math.min(p.w, p.h) / 2, opts)
        : Bodies.rectangle(p.cx, p.cy, Math.max(6, p.w - 3), Math.max(6, p.h - 3), opts);
      // The ground gives way outwards from the thing that was touched.
      p.free = p.el === source ? 0 : 380 + Math.hypot(p.cx - ox, p.cy - oy) * 0.75;
      Composite.add(engine.world, p.body);
      if (p.free) Body.setStatic(p.body, true);
    });

    const state = { raf: 0, last: 0, clock: 0, debt: 0, frames: [], every: 1, tick: 0, rewinding: false, held: null, idleFrom: 0 };
    running = state;

    const place = (p, x, y, a) => {
      p.el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      p.el.style.rotate = `${a.toFixed(3)}rad`;
    };

    function frame(now) {
      if (state.rewinding) return;
      const dt = state.last ? Math.min(50, now - state.last) : 16.7;
      state.last = now;
      state.clock += dt;
      state.debt += dt;
      if (!state.held && state.clock - state.idleFrom > IDLE_MS) return rewind();
      for (const p of pieces) {
        if (p.free && state.clock > p.free) {
          p.free = 0;
          Body.setStatic(p.body, false);
          Body.setAngularVelocity(p.body, (Math.random() - 0.5) * 0.05);
        }
      }
      while (state.debt >= 16.6) {
        state.debt -= 16.6;
        Engine.update(engine, 16.6);
      }
      const snap = new Float32Array(pieces.length * 3);
      pieces.forEach((p, i) => {
        const x = p.body.position.x - p.cx;
        const y = p.body.position.y - p.cy;
        place(p, x, y, p.body.angle);
        snap.set([x, y, p.body.angle], i * 3);
      });
      // Keep the whole story in a bounded list: thin it out when it gets long.
      if (state.tick++ % state.every === 0) state.frames.push(snap);
      if (state.frames.length > 900) {
        state.frames = state.frames.filter((_, i) => i % 2 === 0);
        state.every *= 2;
      }
      state.raf = requestAnimationFrame(frame);
    }

    function setWorld(world) {
      engine.gravity.y = world.g;
      ui.mark(world);
      pieces.forEach((p) => {
        if (p.free) return;
        if (world.g === 0) {
          Body.setVelocity(p.body, { x: (Math.random() - 0.5) * 5, y: -1.5 - Math.random() * 4 });
          Body.setAngularVelocity(p.body, (Math.random() - 0.5) * 0.06);
        }
        p.body.frictionAir = world.g === 0 ? 0.001 : 0.006;
      });
    }

    function rewind() {
      if (state.rewinding) return;
      state.rewinding = true;
      cancelAnimationFrame(state.raf);
      drop();
      ui.hud.classList.add("is-rewinding");
      const frames = state.frames;
      const total = frames.length - 1;
      const ms = Math.min(2600, 700 + total * 6);
      let t0 = 0;
      const back = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / ms);
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const at = total * (1 - eased);
        const a = frames[Math.floor(at)];
        const b = frames[Math.ceil(at)];
        const k = at - Math.floor(at);
        // The very first frame may be a little off zero, so blend to exact home.
        const home = Math.min(1, (1 - t) * 8);
        pieces.forEach((p, i) => {
          const mix = (j) => (a[i * 3 + j] + (b[i * 3 + j] - a[i * 3 + j]) * k) * home;
          place(p, mix(0), mix(1), mix(2));
        });
        if (t < 1) requestAnimationFrame(back);
        else finish();
      };
      if (total > 0) requestAnimationFrame(back);
      else finish();
    }

    function finish() {
      pieces.forEach((p) => {
        p.el.classList.remove("is-piece");
        ["translate", "rotate", "will-change"].forEach((k) => p.el.style.removeProperty(k));
      });
      raised.forEach((s) => (s.style.zIndex = ""));
      root.classList.remove("is-falling");
      ui.hud.remove();
      listeners.forEach(([type, fn]) => window.removeEventListener(type, fn, true));
      Engine.clear(engine);
      running = null;
      if (source) {
        source.focus({ preventScroll: true, focusVisible: false });
        burst(ox, oy, ["g", "9.8", "✦", "F=ma"]);
      }
    }

    // While things fall, the page itself does not react: a press grabs a piece.
    const inHud = (e) => e.target.closest && e.target.closest(".gravity-hud");
    const swallow = (e) => {
      e.stopImmediatePropagation();
      if (e.cancelable) e.preventDefault();
    };
    function drop() {
      if (state.held) Composite.remove(engine.world, state.held);
      state.held = null;
    }
    // A visitor who only clicks or scrolls is looking for the way out: point at the
    // button, and after the third try (or a while without any input) go back for them.
    let tries = 0;
    let press = null;
    let lastWheel = 0;
    function lost() {
      if (state.rewinding || state.clock < 900) return;
      tries++;
      if (tries >= 3) rewind();
      else ui.nudge();
    }
    const listeners = [
      ["pointerdown", (e) => {
        state.idleFrom = state.clock;
        if (inHud(e)) return;
        press = { x: e.clientX, y: e.clientY };
        swallow(e);
        const point = { x: e.clientX, y: e.clientY };
        const body = Query.point(pieces.filter((p) => !p.free).map((p) => p.body), point)[0];
        if (!body) return;
        const dx = point.x - body.position.x;
        const dy = point.y - body.position.y;
        state.held = Constraint.create({ pointA: point, bodyB: body, pointB: { x: dx, y: dy }, length: 0, stiffness: 0.12, damping: 0.08 });
        Composite.add(engine.world, state.held);
      }],
      ["pointermove", (e) => {
        if (state.held) state.held.pointA = { x: e.clientX, y: e.clientY };
      }],
      ["pointerup", (e) => {
        const moved = press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10;
        if (press && (!moved || !state.held)) lost();
        else if (moved) tries = 0; // throwing pieces around is playing, not searching
        press = null;
        drop();
      }],
      ["pointercancel", drop],
      ["click", (e) => !inHud(e) && swallow(e)],
      ["wheel", (e) => {
        swallow(e);
        if (e.timeStamp - lastWheel > 350) lost(); // one try per scroll gesture
        lastWheel = e.timeStamp;
      }],
      ["touchmove", swallow],
      ["resize", () => rewind()],
      ["keydown", (e) => {
        if (e.key === "Escape") rewind();
        else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) swallow(e);
      }],
    ];
    listeners.forEach(([type, fn]) => window.addEventListener(type, fn, { capture: true, passive: false }));

    const ui = buildHud(text, setWorld, rewind);
    setWorld(WORLDS[1]);
    state.raf = requestAnimationFrame(frame);
  }

  return { start };
})();
