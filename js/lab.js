/**
 * ============================================================================
 * KIAN — MINI LAB
 * Three hands-on physics toys: Newton's cradle, Schrödinger's cat, black hole.
 * Every loop stops as soon as its toy is at rest or off screen.
 * Also loads the heavier pieces when they are needed: laws.js and gravity.js.
 * ============================================================================
 */
window.KianLab = (function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SELF = document.currentScript.src; // .../js/lab.js?v=N
  let deps = null; // { getContent, burst, lite }
  let root = null;

  // --------------------------------------------------------------------------
  // Newton's cradle: five pendulums with equal-mass elastic collisions
  // --------------------------------------------------------------------------
  const cradle = {
    count: 5,
    angle: [0, 0, 0, 0, 0],
    speed: [0, 0, 0, 0, 0],
    held: -1,
    raf: 0,
    last: 0,
    visible: false,

    init() {
      this.svg = root.querySelector("#labCradle");
      const LENGTH = 150;
      const GAP = 34;
      const x0 = 150 - GAP * 2;
      this.svg.querySelector(".cradle__balls").innerHTML = this.angle
        .map((_, i) => {
          const x = x0 + i * GAP;
          return `<g class="cradle__unit" data-i="${i}" transform="rotate(0 ${x} 24)">
            <path d="M${x} 24V${24 + LENGTH - 16}" stroke="rgba(255,255,255,.42)" stroke-width="1.3"/>
            <circle cx="${x}" cy="${24 + LENGTH}" r="16.6" fill="url(#cradleBall${i === 0 || i === 4 ? "Red" : ""})"/>
          </g>`;
        })
        .join("");
      this.units = [...this.svg.querySelectorAll(".cradle__unit")].map((g, i) => ({ g, x: x0 + i * GAP }));

      this.svg.addEventListener("pointerdown", (e) => {
        const unit = e.target.closest(".cradle__unit");
        if (!unit) return;
        this.held = Number(unit.dataset.i);
        this.svg.setPointerCapture(e.pointerId);
        this.aim(e);
        this.wake();
      });
      this.svg.addEventListener("pointermove", (e) => this.held >= 0 && this.aim(e));
      const drop = () => (this.held = -1);
      this.svg.addEventListener("pointerup", drop);
      this.svg.addEventListener("pointercancel", drop);
      this.svg.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        this.lift();
      });
    },

    aim(e) {
      const r = this.svg.getBoundingClientRect();
      const scale = 300 / r.width;
      const dx = (e.clientX - r.left) * scale - this.units[this.held].x;
      const dy = Math.max(20, (e.clientY - r.top) * scale - 24);
      this.target = Math.max(-1.05, Math.min(1.05, Math.atan2(dx, dy)));
    },

    lift() {
      this.angle[0] = -0.75;
      this.speed.fill(0);
      this.wake();
    },

    wake() {
      if (this.raf) return;
      this.last = 0;
      this.raf = requestAnimationFrame((t) => this.frame(t));
    },

    frame(now) {
      this.raf = 0;
      const dt = this.last ? Math.min(0.032, (now - this.last) / 1000) : 0.016;
      this.last = now;
      const STEPS = 6;
      const h = dt / STEPS;
      const a = this.angle;
      const v = this.speed;
      for (let s = 0; s < STEPS; s++) {
        for (let i = 0; i < this.count; i++) {
          if (i === this.held) {
            v[i] = 0;
            a[i] += (this.target - a[i]) * 0.09;
          } else {
            v[i] += -26 * Math.sin(a[i]) * h;
            v[i] *= 1 - 0.09 * h;
            a[i] += v[i] * h;
          }
        }
        for (let pass = 0; pass < this.count; pass++) {
          for (let i = 0; i < this.count - 1; i++) {
            if (a[i] <= a[i + 1]) continue;
            if (this.held === i) a[i + 1] = a[i];
            else if (this.held === i + 1) a[i] = a[i + 1];
            else a[i] = a[i + 1] = (a[i] + a[i + 1]) / 2;
            if (v[i] > v[i + 1]) [v[i], v[i + 1]] = [v[i + 1], v[i]];
          }
        }
      }
      let energy = 0;
      this.units.forEach(({ g, x }, i) => {
        energy += v[i] * v[i] + 26 * a[i] * a[i];
        g.setAttribute("transform", `rotate(${((-a[i] * 180) / Math.PI).toFixed(2)} ${x} 24)`);
      });
      if (this.visible && (energy > 0.004 || this.held >= 0)) {
        this.raf = requestAnimationFrame((t) => this.frame(t));
      }
    },
  };

  // --------------------------------------------------------------------------
  // Schrödinger's cat: awake or asleep, decided only when the box is opened
  // --------------------------------------------------------------------------
  function initCat() {
    const btn = root.querySelector("#labCat");
    const readout = root.querySelector("#labCatState");
    const show = (state) => {
      btn.dataset.state = state;
      readout.textContent = deps.getContent().lab.cat[state];
    };
    btn.addEventListener("click", () => {
      if (btn.dataset.state !== "unknown") {
        show("unknown");
        return;
      }
      show(Math.random() < 0.5 ? "awake" : "asleep");
      if (btn.dataset.state === "awake") {
        const r = btn.getBoundingClientRect();
        deps.burst(r.left + r.width / 2, r.top + r.height * 0.35, ["|ψ⟩", "?", "ħ", "✦"]);
      }
    });
    return () => show(btn.dataset.state);
  }

  // --------------------------------------------------------------------------
  // Black hole: swallows every word in the section, then gives them back
  // --------------------------------------------------------------------------
  function initBlackHole() {
    const btn = root.querySelector("#labHole");
    let busy = false;
    btn.addEventListener("click", () => {
      if (busy || reducedMotion) return;
      busy = true;
      btn.classList.add("is-feeding");
      const h = btn.getBoundingClientRect();
      const cx = h.left + h.width / 2;
      const cy = h.top + h.height / 2;

      const texts = [...root.querySelectorAll("[data-matter]")].filter((t) => {
        const r = t.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      const originals = texts.map((t) => t.textContent);
      const words = [];
      texts.forEach((t) => {
        const parts = t.textContent.trim().split(/\s+/);
        t.textContent = "";
        parts.forEach((w, i) => {
          const s = document.createElement("span");
          s.className = "lab__word";
          s.textContent = w;
          t.append(s, i < parts.length - 1 ? " " : "");
          words.push(s);
        });
      });

      const jobs = words
        .map((s) => {
          const r = s.getBoundingClientRect();
          return { s, dx: cx - (r.left + r.width / 2), dy: cy - (r.top + r.height / 2) };
        })
        .sort((a, b) => Math.hypot(a.dx, a.dy) - Math.hypot(b.dx, b.dy))
        .map(({ s, dx, dy }, i) => {
          // A quarter-turn sideways offset halfway makes the path spiral in.
          const anim = s.animate(
            [
              { transform: "none", opacity: 1 },
              { transform: `translate(${dx * 0.5 - dy * 0.24}px, ${dy * 0.5 + dx * 0.24}px) rotate(80deg) scale(.7)`, opacity: 1, offset: 0.55 },
              { transform: `translate(${dx}px, ${dy}px) rotate(300deg) scale(0)`, opacity: 0.4 },
            ],
            { duration: 1050, delay: i * 26, easing: "cubic-bezier(.6,0,.9,.5)", fill: "both" }
          );
          return anim.finished.then(() => anim);
        });

      const restore = () => {
        // Read the text again: the language may have changed meanwhile.
        texts.forEach((t, i) => (t.textContent = getByPath(deps.getContent(), t.dataset.i18n) || originals[i]));
        btn.classList.remove("is-feeding");
        busy = false;
      };
      Promise.all(jobs)
        .then((anims) => new Promise((ok) => setTimeout(() => ok(anims), 550)))
        .then((anims) => {
          deps.burst(cx, cy, ["✦", "E=mc²", "G", "c"]);
          anims.forEach((a) => {
            a.effect.updateTiming({ delay: 0, endDelay: 0 });
            a.updatePlaybackRate(-1.25);
            a.play();
          });
          return Promise.all(anims.map((a) => a.finished));
        })
        .then(restore, restore);
    });
  }

  // --------------------------------------------------------------------------
  // Loaded on demand, so the page opens as fast as it would without them
  // --------------------------------------------------------------------------
  const loading = {};
  function load(file) {
    loading[file] ||= new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SELF.replace("lab.js", file);
      s.onload = resolve;
      s.onerror = () => {
        delete loading[file];
        s.remove();
        reject(new Error(`Could not load ${file}`));
      };
      document.head.append(s);
    });
    return loading[file];
  }

  function initLaws() {
    const stage = root.querySelector(".laws");
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        load("laws.js")
          .then(() => {
            window.KianLaws.init({ lite: deps.lite });
            return load("craft.js");
          })
          .then(() => window.KianCraft.init({ lite: deps.lite, getContent: deps.getContent }))
          .catch(() => {});
      },
      { rootMargin: "900px" }
    );
    near.observe(stage);
  }

  function initGravity() {
    document.querySelectorAll("[data-gravity]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        if (trigger.getAttribute("aria-busy") === "true") return;
        trigger.setAttribute("aria-busy", "true");
        load("vendor/matter.min.js")
          .then(() => load("gravity.js"))
          .then(() => window.KianGravity.start({
            text: deps.getContent().lab.gravity,
            lite: deps.lite,
            source: trigger,
            burst: deps.burst,
          }))
          .catch(() => {})
          .then(() => trigger.removeAttribute("aria-busy"));
      });
    });
  }

  let refreshCat = null;

  function render() {
    if (refreshCat) refreshCat();
    if (window.KianCraft) window.KianCraft.render();
  }

  function init(options) {
    root = document.getElementById("lab");
    if (!root) return;
    deps = options;
    cradle.init();
    refreshCat = initCat();
    initBlackHole();
    initLaws();
    initGravity();
    render();

    let greeted = false;
    new IntersectionObserver(
      ([entry]) => {
        cradle.visible = entry.isIntersecting;
        root.classList.toggle("is-onscreen", entry.isIntersecting);
        if (!entry.isIntersecting) return;
        if (!greeted && !reducedMotion) {
          greeted = true;
          setTimeout(() => cradle.lift(), 500);
        } else {
          cradle.wake();
        }
      },
      { threshold: 0.25 }
    ).observe(root.querySelector(".lab__bench"));
  }

  return { init, render };
})();
