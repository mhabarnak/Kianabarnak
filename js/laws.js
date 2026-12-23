/**
 * ============================================================================
 * KIAN — LAWS OF PHYSICS
 * Three live simulations: gravity slingshot, chaos (double pendulums) and the
 * double-slit experiment. Loaded by lab.js only when the lab is near the screen.
 * One shared loop draws whichever canvases are visible; the others keep no bitmap.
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

  // --------------------------------------------------------------------------
  // Chaos: identical double pendulums released a thousandth of a radian apart
  // --------------------------------------------------------------------------
  function createChaos(canvas) {
    const COUNT = lite ? 5 : 9;
    const TRAIL = lite ? 130 : 270; // three points a frame
    const G = 9.81;
    let arms = [];
    let w = 1;
    let h = 1;

    const accel = (s) => {
      const [a, b, va, vb] = s;
      const d = a - b;
      const den = 3 - Math.cos(2 * d); // equal masses, equal rods of length 1
      return [
        va,
        vb,
        (-3 * G * Math.sin(a) - G * Math.sin(a - 2 * b) - 2 * Math.sin(d) * (vb * vb + va * va * Math.cos(d))) / den,
        (2 * Math.sin(d) * (2 * va * va + 2 * G * Math.cos(a) + vb * vb * Math.cos(d))) / den,
      ];
    };
    const rk4 = (s, dt) => {
      const add = (u, v, k) => u.map((x, i) => x + v[i] * k);
      const k1 = accel(s);
      const k2 = accel(add(s, k1, dt / 2));
      const k3 = accel(add(s, k2, dt / 2));
      const k4 = accel(add(s, k3, dt));
      return s.map((x, i) => x + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    };
    const release = () => {
      const a = (Math.random() < 0.5 ? -1 : 1) * (1.9 + Math.random() * 0.8);
      const b = a + (Math.random() - 0.5) * 1.2;
      arms = Array.from({ length: COUNT }, (_, i) => ({ s: [a + i * 0.001, b, 0, 0], trail: [] }));
    };
    release();
    const restart = () => {
      release();
      toy.playing = true;
      wake();
    };
    canvas.addEventListener("click", restart);
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        restart();
      }
    });

    const toy = {
      playing: false,
      resize(nw, nh) {
        w = nw;
        h = nh;
        arms.forEach((a) => (a.trail = []));
      },
      step(dt) {
        const L = Math.min(w, h) * 0.235;
        for (const arm of arms) {
          for (let k = 0; k < 6; k++) {
            arm.s = rk4(arm.s, (dt * 1.15) / 6);
            if (k % 2 && k < 5) {
              const [a, b] = arm.s;
              arm.trail.push((Math.sin(a) + Math.sin(b)) * L, (Math.cos(a) + Math.cos(b)) * L);
            }
          }
          const [a, b] = arm.s;
          arm.x1 = Math.sin(a) * L;
          arm.y1 = Math.cos(a) * L;
          arm.x2 = arm.x1 + Math.sin(b) * L;
          arm.y2 = arm.y1 + Math.cos(b) * L;
          arm.trail.push(arm.x2, arm.y2);
          if (arm.trail.length > TRAIL * 2) arm.trail.splice(0, arm.trail.length - TRAIL * 2);
        }
      },
      draw(c) {
        if (arms[0].x1 === undefined) this.step(0);
        c.clearRect(0, 0, w, h);
        c.save();
        c.translate(w / 2, h * 0.47);
        c.lineCap = c.lineJoin = "round";
        arms.forEach((arm, i) => {
          const t = i / (COUNT - 1);
          const color = `hsl(${352 + t * 48} 95% ${72 - t * 14}%)`;
          const n = arm.trail.length / 2;
          c.strokeStyle = color;
          c.lineWidth = 2;
          for (let k = 0; k < 4; k++) {
            const a = Math.floor((n * k) / 4);
            const b = Math.min(n - 1, Math.floor((n * (k + 1)) / 4));
            if (b <= a) continue;
            c.globalAlpha = [0.1, 0.25, 0.5, 0.95][k];
            c.beginPath();
            c.moveTo(arm.trail[a * 2], arm.trail[a * 2 + 1]);
            for (let j = a + 1; j <= b; j++) c.lineTo(arm.trail[j * 2], arm.trail[j * 2 + 1]);
            c.stroke();
          }
          c.globalAlpha = 0.5;
          c.strokeStyle = "#cfcbd3";
          c.lineWidth = 1.4;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(arm.x1, arm.y1);
          c.lineTo(arm.x2, arm.y2);
          c.stroke();
          c.globalAlpha = 1;
          c.fillStyle = color;
          c.beginPath();
          c.arc(arm.x2, arm.y2, 6, 0, 6.29);
          c.arc(arm.x1, arm.y1, 4, 0, 6.29);
          c.fill();
        });
        c.fillStyle = "#f4f3f0";
        c.beginPath();
        c.arc(0, 0, 4.5, 0, 6.29);
        c.fill();
        c.restore();
      },
    };
    return toy;
  }

  // --------------------------------------------------------------------------
  // Double slit: a wave when nobody looks, particles when the eye is open
  // --------------------------------------------------------------------------
  function createSlit(canvas, isWatched) {
    const FW = lite ? 84 : 132; // wave field resolution
    const FH = lite ? 60 : 94;
    const WALL = 0.34;
    const SCREEN = 0.86;
    const GAP = 0.13; // slit distance from the middle, in heights
    const K = 1.02 * (132 / FW);
    const MAX_DOTS = lite ? 700 : 1300;
    const field = document.createElement("canvas");
    field.width = FW;
    field.height = FH;
    const fx = field.getContext("2d");
    const img = fx.createImageData(FW, FH);
    const wallCol = Math.round(FW * WALL);
    let w = 1;
    let h = 1;
    let time = 0;
    let watched = 0; // eases between 0 and 1
    let debt = 0;
    let dots = [];
    let balls = [];

    // Distances never change, so work them out once.
    const r0 = new Float32Array(FW * FH);
    const r1 = new Float32Array(FW * FH);
    const r2 = new Float32Array(FW * FH);
    for (let y = 0; y < FH; y++) {
      for (let x = 0; x < FW; x++) {
        const i = y * FW + x;
        r0[i] = Math.hypot(x + 6, y - FH / 2);
        r1[i] = Math.hypot(x - wallCol, y - FH * (0.5 - GAP));
        r2[i] = Math.hypot(x - wallCol, y - FH * (0.5 + GAP));
        img.data[i * 4 + 3] = 255;
      }
    }

    const paintField = () => {
      const phase = time * 9;
      const d = img.data;
      for (let i = 0; i < r0.length; i++) {
        const x = i % FW;
        let v;
        if (x < wallCol) {
          v = Math.cos(r0[i] * K - phase) * 0.55;
        } else {
          const a = r1[i] + 2;
          const b = r2[i] + 2;
          v = (Math.cos(a * K - phase) / Math.sqrt(a) + Math.cos(b * K - phase) / Math.sqrt(b)) * 2.5;
        }
        const up = v > 0 ? Math.min(1, v) : 0;
        const down = v < 0 ? Math.min(1, -v) : 0;
        d[i * 4] = 12 + up * 243 + down * 46;
        d[i * 4 + 1] = 6 + up * up * 96;
        d[i * 4 + 2] = 10 + up * up * 88 + down * 16;
      }
      fx.putImageData(img, 0, 0);
    };

    // Where a particle lands, as a fraction of the height
    const landing = () => {
      if (isWatched()) {
        const slit = Math.random() < 0.5 ? -1 : 1;
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 0.09;
        return { y: 0.5 + slit * GAP * 1.55 + spread, slit };
      }
      for (;;) {
        const y = Math.random();
        const yy = y * FH;
        const dx = FW * (SCREEN - WALL);
        const a = Math.hypot(dx, yy - FH * (0.5 - GAP));
        const b = Math.hypot(dx, yy - FH * (0.5 + GAP));
        const envelope = Math.exp(-(((y - 0.5) / 0.3) ** 2));
        if (Math.random() < Math.cos(((a - b) * K) / 2) ** 2 * envelope) return { y, slit: 0 };
      }
    };

    const toy = {
      playing: false,
      resize(nw, nh) {
        w = nw;
        h = nh;
      },
      step(dt) {
        time += dt;
        const goal = isWatched() ? 1 : 0;
        watched += (goal - watched) * Math.min(1, dt * 7);
        debt += dt * (goal ? 26 : 120);
        while (debt > 1) {
          debt--;
          const hit = landing();
          if (hit.slit) balls.push({ ...hit, t: 0, wobble: Math.random() });
          else dots.push(SCREEN + Math.random() * (1 - SCREEN), hit.y);
        }
        balls.forEach((b) => (b.t += dt * 1.7));
        balls = balls.filter((b) => {
          if (b.t < 1) return true;
          for (let i = 0; i < 4; i++) dots.push(SCREEN + Math.random() * (1 - SCREEN), b.y + (Math.random() - 0.5) * 0.03);
          return false;
        });
        if (dots.length > MAX_DOTS * 2) dots.splice(0, dots.length - MAX_DOTS * 2);
      },
      draw(c) {
        c.clearRect(0, 0, w, h);
        c.fillStyle = "#0c060a";
        c.fillRect(0, 0, w, h);
        if (watched < 0.98) {
          paintField();
          c.globalAlpha = 1 - watched;
          c.imageSmoothingEnabled = true;
          c.drawImage(field, 0, 0, FW * SCREEN, FH, 0, 0, w * SCREEN, h);
          c.globalAlpha = 1;
        }
        balls.forEach((b) => {
          const slitY = 0.5 + b.slit * GAP;
          const cut = WALL / SCREEN;
          const y = b.t < cut ? 0.5 + (slitY - 0.5) * (b.t / cut) : slitY + (b.y - slitY) * ((b.t - cut) / (1 - cut));
          c.fillStyle = "#ffd3c7";
          c.beginPath();
          c.arc(b.t * SCREEN * w, y * h, 3.6, 0, 6.29);
          c.fill();
        });
        // Wall with two slits
        const wx = w * WALL;
        const open = h * 0.032;
        const s1 = h * (0.5 - GAP);
        const s2 = h * (0.5 + GAP);
        c.fillStyle = "#d9d5da";
        c.fillRect(wx - 3, 0, 6, s1 - open);
        c.fillRect(wx - 3, s1 + open, 6, s2 - s1 - 2 * open);
        c.fillRect(wx - 3, s2 + open, 6, h - s2 - open);
        // Detector screen
        c.fillStyle = "#050305";
        c.fillRect(w * SCREEN, 0, w * (1 - SCREEN), h);
        c.fillStyle = "#ff8b98";
        for (let i = 0; i < dots.length; i += 2) c.fillRect(dots[i] * w, dots[i + 1] * h, 1.6, 1.6);
      },
    };
    return toy;
  }

  function init(options) {
    lite = options.lite;
    const orbit = document.getElementById("lawOrbit");
    const chaos = document.getElementById("lawChaos");
    const slit = document.getElementById("lawSlit");
    const eye = document.getElementById("lawSlitEye");
    mount(orbit, createOrbit(orbit));
    mount(chaos, createChaos(chaos));
    const slitToy = createSlit(slit, () => eye.getAttribute("aria-pressed") === "true");
    mount(slit, slitToy);
    const toggle = () => {
      eye.setAttribute("aria-pressed", String(eye.getAttribute("aria-pressed") !== "true"));
      slitToy.playing = true;
      wake();
    };
    eye.addEventListener("click", toggle);
    slit.addEventListener("click", toggle);
    document.addEventListener("visibilitychange", () => !document.hidden && wake());
  }

  return { init };
})();
