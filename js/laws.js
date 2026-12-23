/**
 * ============================================================================
 * KIAN — LAWS OF PHYSICS
 * The gravity slingshot, and the shared canvas loop that craft.js uses too.
 * Loaded by lab.js only when the lab is near the screen.
 * The loop draws whichever canvases are visible; the others keep no bitmap.
 * ============================================================================
 */
window.KianLaws = (function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tight = document.documentElement.classList.contains("perf-min"); // 1-2 GB devices
  let lite = false;
  let toys = [];
  let raf = 0;
  let last = 0;

  // --------------------------------------------------------------------------
  // Shared loop
  // --------------------------------------------------------------------------
  function mount(canvas, toy) {
    const ctx = canvas.getContext("2d");
    const entry = { canvas, ctx, toy, visible: false, w: 0, h: 0 };
    const fit = () => {
      if (!entry.visible) return;
      const dpr = tight ? 0.75 : lite ? 1 : Math.min(2, window.devicePixelRatio || 1);
      entry.w = canvas.clientWidth;
      entry.h = canvas.clientHeight;
      canvas.width = Math.round(entry.w * dpr);
      canvas.height = Math.round(entry.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      toy.resize(entry.w, entry.h);
      toy.draw(ctx, entry.w, entry.h);
    };
    new ResizeObserver(fit).observe(canvas);
    new IntersectionObserver(([e]) => {
      entry.visible = e.isIntersecting;
      if (entry.visible) {
        fit();
        wake();
      } else {
        canvas.width = canvas.height = 1; // give the bitmap back
      }
    }, { rootMargin: tight ? "0px" : "60px" }).observe(canvas);
    toys.push(entry);
  }

  function wake() {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  }

  function loop(now) {
    raf = 0;
    let active = toys.filter((t) => t.visible && (!reducedMotion || t.toy.playing));
    if (!active.length) return;
    raf = requestAnimationFrame(loop);
    const minGap = lite ? 30 : 0;
    if (last && now - last < minGap) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    if (document.documentElement.classList.contains("is-falling")) return;
    if (tight && isActivelyScrolling) return; // scrolling needs the memory for page tiles
    if (tight && active.length > 1) active = [nearestToMiddle(active)]; // each moving canvas costs extra buffers
    active.forEach((t) => {
      t.toy.step(dt);
      t.toy.draw(t.ctx, t.w, t.h);
    });
  }

  function nearestToMiddle(list) {
    const off = (t) => {
      const r = t.canvas.getBoundingClientRect();
      return Math.abs(r.top + r.height / 2 - window.innerHeight / 2);
    };
    return list.reduce((a, b) => (off(b) < off(a) ? b : a));
  }

  function glowSprite(size, stops) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([at, color]) => g.addColorStop(at, color));
    x.fillStyle = g;
    x.fillRect(0, 0, size, size);
    return c;
  }

  // --------------------------------------------------------------------------
  // Gravity: tap for a circular orbit, drag to launch a planet
  // --------------------------------------------------------------------------
  function createOrbit(canvas) {
    const GM = 5.2e6;
    const STAR_R = 24;
    const MAX = lite ? 6 : 10;
    const TRAIL = lite ? 60 : 110;
    const COLORS = ["#ff5c70", "#ffd3c7", "#8fa4ff", "#ffb14a", "#f4f3f0", "#6fe0c8"];
    const star = glowSprite(256, [[0, "#fff"], [0.1, "#ffe3dc"], [0.16, "#ff4a3d"], [0.24, "rgba(229,9,37,.55)"], [0.5, "rgba(229,9,37,.14)"], [1, "rgba(229,9,37,0)"]]);
    let w = 1;
    let h = 1;
    let planets = [];
    let flashes = [];
    let dust = [];
    let aim = null;
    let hue = 0;
    let first = true;

    const spawn = (x, y, vx, vy, r) => {
      planets.push({ x, y, vx, vy, r: r || 6 + Math.random() * 6, color: COLORS[hue++ % COLORS.length], trail: [] });
      if (planets.length > MAX) planets.shift();
    };
    const circular = (x, y, spin = 1) => {
      const r = Math.max(STAR_R + 16, Math.hypot(x, y));
      const v = Math.sqrt(GM / r);
      spawn((x / Math.hypot(x, y)) * r, (y / Math.hypot(x, y)) * r, (-y / r) * v * spin, (x / r) * v * spin);
    };
    const pull = (p, dt) => {
      const r2 = p.x * p.x + p.y * p.y;
      const a = -GM / (r2 * Math.sqrt(r2));
      p.vx += p.x * a * dt;
      p.vy += p.y * a * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    };

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left - w / 2, y: e.clientY - r.top - h / 2 };
    };
    canvas.addEventListener("pointerdown", (e) => {
      const p = local(e);
      aim = { x0: p.x, y0: p.y, x: p.x, y: p.y };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => aim && Object.assign(aim, local(e)));
    canvas.addEventListener("pointercancel", () => (aim = null));
    canvas.addEventListener("pointerup", () => {
      if (!aim) return;
      const dx = aim.x0 - aim.x;
      const dy = aim.y0 - aim.y;
      if (Math.hypot(dx, dy) < 8) circular(aim.x0, aim.y0 || 1, Math.random() < 0.8 ? 1 : -1);
      else spawn(aim.x0, aim.y0, dx * 3.2, dy * 3.2, 7);
      aim = null;
      toy.playing = true;
      wake();
    });
    canvas.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      const a = Math.random() * 6.28;
      const r = 60 + Math.random() * (h / 2 - 80);
      circular(Math.cos(a) * r, Math.sin(a) * r);
      toy.playing = true;
      wake();
    });

    const toy = {
      playing: false,
      resize(nw, nh) {
        w = nw;
        h = nh;
        dust = Array.from({ length: lite ? 50 : 110 }, () => [Math.random() * w, Math.random() * h, Math.random() * 1.3 + 0.3]);
        if (first) {
          first = false;
          const m = h / 2;
          circular(m * 0.36, 1);
          circular(-m * 0.62, m * 0.12);
          const wide = w > h * 1.6;
          spawn(m * 0.9, 0, 0, Math.sqrt(GM / (m * 0.9)) * (wide ? 1.2 : 1), 10);
          if (wide) {
            spawn(-m * 1.25, 0, 0, -Math.sqrt(GM / (m * 1.25)) * 1.06, 13);
            spawn(0, -m * 0.5, Math.sqrt(GM / (m * 0.5)) * 1.12, 0, 7);
          }
        }
      },
      step(dt) {
        const SUB = 6;
        for (const p of planets) {
          for (let s = 0; s < SUB; s++) {
            pull(p, dt / SUB);
            if (Math.hypot(p.x, p.y) < STAR_R) {
              p.dead = true;
              flashes.push({ x: p.x, y: p.y, t: 0, color: p.color });
              break;
            }
          }
          p.trail.push(p.x, p.y);
          if (p.trail.length > TRAIL * 2) p.trail.splice(0, 2);
          if (Math.hypot(p.x, p.y) > Math.max(w, h) * 1.6) p.dead = true;
        }
        planets = planets.filter((p) => !p.dead);
        flashes.forEach((f) => (f.t += dt * 1.8));
        flashes = flashes.filter((f) => f.t < 1);
      },
      draw(c) {
        c.clearRect(0, 0, w, h);
        c.fillStyle = "rgba(255,255,255,.34)";
        dust.forEach(([x, y, s]) => c.fillRect(x, y, s, s));
        c.save();
        c.translate(w / 2, h / 2);
        c.lineCap = "round";
        for (const p of planets) {
          const n = p.trail.length / 2;
          const PARTS = 6;
          c.strokeStyle = p.color;
          for (let k = 0; k < PARTS; k++) {
            const a = Math.floor((n * k) / PARTS);
            const b = Math.min(n - 1, Math.floor((n * (k + 1)) / PARTS));
            if (b <= a) continue;
            c.globalAlpha = ((k + 1) / PARTS) ** 2 * 0.75;
            c.lineWidth = (p.r * 0.7 * (k + 1)) / PARTS;
            c.beginPath();
            c.moveTo(p.trail[a * 2], p.trail[a * 2 + 1]);
            for (let i = a + 1; i <= b; i++) c.lineTo(p.trail[i * 2], p.trail[i * 2 + 1]);
            c.stroke();
          }
          c.globalAlpha = 1;
          c.fillStyle = p.color;
          c.beginPath();
          c.arc(p.x, p.y, p.r, 0, 6.29);
          c.fill();
          // Night side: away from the star
          const a = Math.atan2(p.y, p.x);
          c.fillStyle = "rgba(4,2,4,.62)";
          c.beginPath();
          c.arc(p.x, p.y, p.r + 0.3, a - 1.35, a + 1.35);
          c.fill();
        }
        c.drawImage(star, -130, -130, 260, 260);
        flashes.forEach((f) => {
          c.globalAlpha = 1 - f.t;
          c.strokeStyle = f.color;
          c.lineWidth = 3 * (1 - f.t);
          c.beginPath();
          c.arc(f.x, f.y, 8 + f.t * 60, 0, 6.29);
          c.stroke();
        });
        c.globalAlpha = 1;
        if (aim) {
          const ghost = { x: aim.x0, y: aim.y0, vx: (aim.x0 - aim.x) * 3.2, vy: (aim.y0 - aim.y) * 3.2 };
          c.strokeStyle = "rgba(255,255,255,.8)";
          c.lineWidth = 1.5;
          c.beginPath();
          c.moveTo(aim.x0, aim.y0);
          c.lineTo(aim.x, aim.y);
          c.stroke();
          c.fillStyle = "#fff";
          for (let i = 0; i < 260; i++) {
            pull(ghost, 0.006);
            if (Math.hypot(ghost.x, ghost.y) < STAR_R) break;
            if (i % 6 === 0) {
              c.globalAlpha = 1 - i / 260;
              c.fillRect(ghost.x - 1, ghost.y - 1, 2.4, 2.4);
            }
          }
          c.globalAlpha = 1;
          c.beginPath();
          c.arc(aim.x0, aim.y0, 7, 0, 6.29);
          c.fill();
        }
        c.restore();
      },
    };
    return toy;
  }

  function init(options) {
    lite = options.lite;
    const orbit = document.getElementById("lawOrbit");
    mount(orbit, createOrbit(orbit));
    document.addEventListener("visibilitychange", () => !document.hidden && wake());
  }

  return { init, mount, wake };
})();
