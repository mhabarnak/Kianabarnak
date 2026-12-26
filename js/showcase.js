// Project showcase: a looping row of tilted 3D screenshots, revealed by the padlock.
// Text comes from config.js (content.<lang>.projects and .showcase).
// Frames are drawn only while something moves.
window.KianShowcase = (function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const UNLOCK_COMMAND = "unlock(projects)";
  const AUTO_MS = 4200;
  const MIN_PANELS = window.matchMedia("(max-width: 960px)").matches ? 5 : 9; // projects repeat until the row fills the screen

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  let deps = null; // { getContent, openProject, burst }
  let el = null;
  let items = [];
  let panels = [];
  let pos = 0; // panel at the centre; fractional while moving
  let target = 0;
  let velocity = 0;
  let step = 300; // px between neighbouring panels
  let half = 700; // half the width of the visible row
  let raf = 0;
  let lastFrame = 0;
  let reveal = 0; // 0 = hidden behind the padlock, 1 = row in place
  let unlocked = false;
  let unlocking = false;
  let dragging = false;
  let didDrag = false;
  let shown = -1;
  let onscreen = false;
  let hovered = false;
  let touched = false; // the visitor took over, so stop advancing by itself
  let autoTimer = 0;

  const wrap = (n, size) => ((n % size) + size) % size;

  // --------------------------------------------------------------------------
  // Drawing
  // --------------------------------------------------------------------------
  function measure() {
    step = panels[0].offsetWidth * 0.77;
    half = el.stage.offsetWidth / 2;
  }

  function draw() {
    const total = panels.length;
    panels.forEach((panel, i) => {
      const d = wrap(i - pos + total / 2, total) - total / 2; // distance from centre, in panels
      const near = Math.max(0, 1 - Math.abs(d));
      const lift = near * near * (3 - 2 * near);
      // Panels sweep in one after another, from the left, once the padlock opens.
      const enter = easeOut(clamp01(reveal * 2.1 - (d + total / 2) / total));
      const x = d * step + (1 - enter) * 260;
      const y = -30 * lift + (1 - enter) * 60;
      const scale = 0.94 + 0.12 * lift;
      // Fade towards the edges; panels fully outside are not drawn at all.
      const reach = half + step * 0.6;
      const fade = clamp01((Math.min(reach, (total / 2) * step) - Math.abs(x)) / (step * 0.75));
      panel.style.visibility = fade * enter > 0.01 ? "visible" : "hidden";
      panel.style.transform =
        `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(1500px) rotateY(-30deg) skewY(10deg) scale(${scale.toFixed(3)})`;
      panel.style.opacity = ((0.62 + 0.38 * lift) * enter * fade).toFixed(3);
      panel.style.zIndex = Math.abs(d) < 0.5 ? 50 : 20 - Math.round(d);
    });

    const active = wrap(Math.round(pos), items.length);
    if (active !== shown) showCaption(active);
  }

  function showCaption(index) {
    shown = index;
    const proj = items[index];
    const projects = deps.getContent().projects;
    const text = deps.getContent().showcase;
    el.name.textContent = proj.title;
    el.line.textContent = proj.subtitle;
    const live = proj.isReal && /^https?:/.test(proj.liveUrl || "");
    el.live.hidden = !live;
    if (live) el.live.href = proj.liveUrl;
    el.live.textContent = text.visit;
    el.details.textContent = projects.viewCase;
    if (!reducedMotion) {
      el.caption.animate(
        [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" }
      );
    }
  }

  // --------------------------------------------------------------------------
  // Movement: a critically damped spring pulls the row to its target
  // --------------------------------------------------------------------------
  function wake() {
    if (raf) return;
    lastFrame = 0;
    raf = requestAnimationFrame(frame);
  }

  function frame(now) {
    raf = 0;
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;

    if (unlocked && reveal < 1) reveal = Math.min(1, reveal + dt / 1.5);
    if (!dragging) {
      const K = 8.5;
      const gap = pos - target;
      const temp = (velocity + K * gap) * dt;
      const decay = Math.exp(-K * dt);
      velocity = (velocity - K * temp) * decay;
      pos = target + (gap + temp) * decay;
      if (Math.abs(pos - target) < 0.0008 && Math.abs(velocity) < 0.004) {
        pos = target = wrap(target, panels.length);
        velocity = 0;
      }
    }
    draw();
    if (dragging || pos !== target || reveal < 1) raf = requestAnimationFrame(frame);
  }

  function moveTo(next) {
    target = next;
    if (reducedMotion) {
      pos = target = wrap(target, panels.length);
      draw();
      return;
    }
    wake();
  }

  function schedule() {
    clearTimeout(autoTimer);
    if (!unlocked || touched || hovered || !onscreen || reducedMotion) return;
    autoTimer = setTimeout(() => {
      if (!document.hidden) moveTo(Math.round(target) + 1);
      schedule();
    }, AUTO_MS);
  }

  function takeOver() {
    touched = true;
    clearTimeout(autoTimer);
  }

  // --------------------------------------------------------------------------
  // Padlock: types the command, pops, falls away, then the row sweeps in
  // --------------------------------------------------------------------------
  function finishUnlock() {
    unlocked = true;
    el.root.classList.add("is-unlocked");
    if (reducedMotion) {
      reveal = 1;
      draw();
    } else {
      wake();
    }
    schedule();
  }

  function unlock() {
    if (unlocked || unlocking) return;
    unlocking = true;
    if (reducedMotion) {
      finishUnlock();
      return;
    }
    let t0 = 0;
    let popped = false;
    function tick(now) {
      if (!t0) t0 = now;
      const p = (now - t0) / 1800;
      el.code.textContent = UNLOCK_COMMAND.slice(0, Math.ceil(clamp01(p / 0.5) * UNLOCK_COMMAND.length));
      el.lock.style.setProperty("--chest-open", easeOut(clamp01((p - 0.58) / 0.24)).toFixed(3));
      if (p > 0.62 && !popped) {
        popped = true;
        el.lock.classList.add("is-open");
        const r = el.lockBtn.getBoundingClientRect();
        deps.burst(r.left + r.width / 2, r.top + r.height / 2, ["</>", "{ }", "ka_", "✦"]);
      }
      if (p < 1) requestAnimationFrame(tick);
      else finishUnlock();
    }
    requestAnimationFrame(tick);
  }

  // --------------------------------------------------------------------------
  // Drag with the mouse or a finger
  // --------------------------------------------------------------------------
  function bindDrag() {
    let startX = null;
    let startPos = 0;
    let lastX = 0;
    let lastT = 0;
    let speed = 0; // panels per second

    el.stage.addEventListener("dragstart", (e) => e.preventDefault());
    el.stage.addEventListener("pointerdown", (e) => {
      if (!unlocked || (e.pointerType === "mouse" && e.button !== 0)) return;
      startX = lastX = e.clientX;
      startPos = pos;
      lastT = e.timeStamp;
      speed = 0;
      didDrag = false;
    });
    window.addEventListener("pointermove", (e) => {
      if (startX === null) return;
      if (!didDrag) {
        if (Math.abs(e.clientX - startX) < 7) return;
        didDrag = dragging = true;
        startX = e.clientX;
        startPos = pos;
        takeOver();
      }
      pos = startPos - (e.clientX - startX) / step;
      const dt = (e.timeStamp - lastT) / 1000;
      if (dt > 0) speed = speed * 0.5 - ((e.clientX - lastX) / step / dt) * 0.5;
      lastX = e.clientX;
      lastT = e.timeStamp;
      wake();
    });
    const release = (e) => {
      if (startX === null) return;
      startX = null;
      if (!dragging) return;
      dragging = false;
      if (e.timeStamp - lastT > 90) speed = 0;
      velocity = Math.max(-9, Math.min(9, speed));
      moveTo(Math.round(pos + velocity * 0.2));
      setTimeout(() => (didDrag = false), 60);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  }

  // --------------------------------------------------------------------------
  // Public API
  // --------------------------------------------------------------------------
  function render() {
    if (!el) return;
    const content = deps.getContent();
    items = content.projects.items;
    const copies = Math.ceil(MIN_PANELS / items.length);
    el.stage.innerHTML = Array.from({ length: copies }, () => items)
      .flat()
      .map((p) => `<div class="panel"><img src="${p.image}"${projectSrcset(p, "(max-width: 960px) min(87vw, 490px), min(38vw, 630px)")} alt="" width="1024" height="640" draggable="false" loading="lazy" decoding="async" /></div>`)
      .join("");
    panels = [...el.stage.children];
    el.heading.textContent = content.showcase.heading;
    el.hint.textContent = content.showcase.hint;
    el.prev.setAttribute("aria-label", content.showcase.prev);
    el.next.setAttribute("aria-label", content.showcase.next);
    el.lockBtn.setAttribute("aria-label", content.showcase.unlock);
    shown = -1;
    measure();
    draw();
  }

  function init(options) {
    const root = document.getElementById("projectShowcase");
    if (!root) return;
    deps = options;
    const $ = (id) => document.getElementById(id);
    el = {
      root,
      stage: $("showcaseStage"),
      heading: $("showcaseHeading"),
      hint: $("showcaseHint"),
      prev: $("showcasePrev"),
      next: $("showcaseNext"),
      caption: $("showcaseCaption"),
      name: $("showcaseName"),
      line: $("showcaseLine"),
      live: $("showcaseLive"),
      details: $("showcaseDetails"),
      lock: $("projectLock"),
      lockBtn: $("projectLockBtn"),
      code: $("projectLockCode"),
    };
    render();
    bindDrag();

    const go = (by) => {
      takeOver();
      moveTo(Math.round(target) + by);
    };
    el.lockBtn.addEventListener("click", unlock);
    el.prev.addEventListener("click", () => go(-1));
    el.next.addEventListener("click", () => go(1));
    el.details.addEventListener("click", () => deps.openProject(items[shown].id));
    el.stage.addEventListener("click", (e) => {
      const i = panels.indexOf(e.target.closest(".panel"));
      if (didDrag || i < 0 || !unlocked) return;
      const total = panels.length;
      const by = Math.round(wrap(i - Math.round(target) + total / 2, total) - total / 2);
      if (by) go(by);
      else {
        takeOver();
        deps.openProject(items[i % items.length].id);
      }
    });
    root.addEventListener("keydown", (e) => {
      if (!unlocked) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    });
    el.viewport = root.querySelector(".showcase__viewport");
    root.addEventListener("pointerenter", (e) => {
      hovered = e.pointerType === "mouse";
      schedule();
    });
    root.addEventListener("pointerleave", () => {
      hovered = false;
      schedule();
    });
    root.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && takeOver());
    window.addEventListener("resize", () => {
      measure();
      draw();
    }, { passive: true });

    new IntersectionObserver(
      (entries) => {
        onscreen = entries[entries.length - 1].isIntersecting;
        if (onscreen) unlock();
        schedule();
      },
      { threshold: 0.55 }
    ).observe(el.viewport);
  }

  return { init, render };
})();
