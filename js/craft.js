/**
 * ============================================================================
 * KIAN — LIVE CODE
 * 1. A small site that writes itself with the visitor's own business name: the
 *    code shown in the editor is the exact code that runs in the preview.
 * 2. A portrait drawn with the letters of the function that draws it.
 * Loaded by lab.js after laws.js, only when the lab is near the screen.
 * ============================================================================
 */
window.KianCraft = (function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lite = false;
  let getContent;
  let builder = null;

  const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // --------------------------------------------------------------------------
  // Live site builder
  // --------------------------------------------------------------------------
  const THEMES = [
    { brand: "#2f5bff", on: "#ffffff", paper: "#eaf0ff", ink: "#0c1a40" },
    { brand: "#c8f04b", on: "#12261d", paper: "#12261d", ink: "#f1f7ea" },
    { brand: "#ff5a1f", on: "#1d0f08", paper: "#ffffff", ink: "#1d0f08" },
    { brand: "#ff8fc7", on: "#2a0b2f", paper: "#2a0b2f", ink: "#ffeaf5" },
  ];

  const colours = (t) => `.site {
  --brand: ${t.brand};
  --on-brand: ${t.on};
  --paper: ${t.paper};
  --ink: ${t.ink};
  color: var(--ink);
  background: var(--paper);
}`;

  // Each step is typed into the editor, then run in the preview.
  function writeSteps(name, page, font) {
    const n = escapeHtml(name);
    return [
      {
        html: `<nav>
  <b>${n}</b>
  <a>${page.a}</a>
  <a>${page.b}</a>
</nav>
<main>
  <h1>${page.title.replace("{name}", () => n)}</h1>
  <p>${page.text}</p>
  <button>${page.button}</button>
</main>
<div class="art">${escapeHtml(name.match(/[\p{L}\p{N}]/u)?.[0] || "✦")}</div>
<ul>
${page.cards.map((c) => `  <li>${c}</li>`).join("\n")}
</ul>`,
      },
      {
        css: `/* layout */
.site {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 22px 28px;
  align-items: center;
  align-content: space-between;
  box-sizing: border-box;
  min-height: 100%;
  padding: 26px 32px;
}
nav {
  grid-column: 1 / -1;
  display: flex;
  gap: 20px;
}
nav b { margin-inline-end: auto; }`,
      },
      { css: colours(THEMES[0]), theme: true },
      {
        css: `/* type */
.site { font: 14px/1.7 ${font}; }
nav b { font-size: 17px; }
h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.35;
  text-wrap: balance;
}
p { margin: 10px 0 20px; }`,
      },
      {
        css: `button {
  padding: 11px 24px;
  border: 0;
  border-radius: 99px;
  color: var(--on-brand);
  background: var(--brand);
  font: inherit;
  font-weight: 700;
  transition: scale .3s;
}
button:hover { scale: 1.07; }`,
      },
      {
        css: `/* artwork: no picture, only code */
.art {
  display: grid;
  place-items: center;
  width: 220px;
  aspect-ratio: 1;
  margin: auto;
  border-radius: 50% 50% 18% 50%;
  color: var(--on-brand);
  background: var(--brand);
  font-size: 118px;
  font-weight: 800;
  line-height: 1;
  animation: pop .9s cubic-bezier(.2, 1, .3, 1);
}
@keyframes pop {
  from { scale: 0; rotate: -90deg; }
}`,
      },
      {
        css: `ul {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding-top: 12px;
  border-top: 3px solid var(--brand);
  font-weight: 600;
}`,
      },
      {
        phone: true,
        css: `/* phones */
@container (max-width: 420px) {
  .site {
    grid-template-columns: 1fr;
    padding: 20px;
  }
  h1 { font-size: 25px; }
  .art { order: 1; width: 104px; font-size: 56px; }
  ul { order: 2; grid-template-columns: 1fr; }
}`,
      },
    ];
  }

  const span = (cls, text) => (text ? `<i class="${cls}">${escapeHtml(text)}</i>` : "");

  function highlight(line, isCss) {
    if (!isCss) {
      return line
        .split(/(<[^>]*>?)/)
        .map((part) => (part[0] === "<" ? span("c-tag", part) : part.trim() ? span("", part) : part))
        .join("");
    }
    if (/^\s*\/\*/.test(line)) return span("c-note", line);
    const pair = line.match(/^(.*?[{\s]|\s*)([\w-]+)(:\s)([^;}]*)(.*)$/);
    if (pair && !/[@]/.test(line)) return escapeHtml(pair[1]) + span("c-prop", pair[2]) + pair[3] + span("c-val", pair[4]) + escapeHtml(pair[5]);
    return span("c-tag", line);
  }

  function createBuilder() {
    const root = document.getElementById("build");
    const form = document.getElementById("buildForm");
    const input = document.getElementById("buildName");
    const editor = document.getElementById("buildCode");
    const host = document.getElementById("buildPage");
    const status = document.getElementById("buildStatus");
    const themes = document.getElementById("buildThemes");
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    const site = document.createElement("div");
    site.className = "site";
    shadow.append(style, site);

    let text;
    let steps = [];
    let step = 0;
    let at = 0;
    let lines = 0;
    let spent = 0;
    let rest = 0;
    let row = null;
    let timer = 0;
    let visible = false;
    let started = false;

    const source = (s) => s.html || s.css;
    const css = () => steps.filter((s) => s.css && s.ran).map((s) => s.css).join("\n");

    function run(s) {
      s.ran = true;
      if (s.html) site.innerHTML = s.html;
      else style.textContent = css();
      if (s.phone && root.clientWidth > 760) {
        host.classList.add("is-phone");
        setTimeout(() => host.classList.remove("is-phone"), reducedMotion ? 0 : 3200);
      }
    }

    function newRow(s) {
      row?.classList.remove("is-typing");
      row = document.createElement("div");
      row.className = "is-typing";
      row.step = s;
      editor.append(row);
      editor.scrollTop = editor.scrollHeight;
      lines++;
    }

    // Types the next characters; one call may finish a line but never two.
    function type(count) {
      const s = steps[step];
      const code = source(s);
      if (at === 0) newRow(s);
      const lineStart = code.lastIndexOf("\n", at - 1) + 1;
      const next = code.indexOf("\n", at);
      const lineEnd = next < 0 ? code.length : next;
      at = Math.min(at + count, lineEnd);
      row.innerHTML = highlight(code.slice(lineStart, at), !s.html);
      if (at < lineEnd) return;
      if (lineEnd < code.length) {
        at++;
        newRow(s);
        return;
      }
      run(s);
      step++;
      at = 0;
      rest = 0.45;
    }

    function tick() {
      timer = 0;
      if (!visible || document.hidden) return;
      if (step >= steps.length) return finish();
      timer = setTimeout(tick, 33);
      if (document.documentElement.classList.contains("is-falling")) return;
      spent += 0.033;
      if (rest > 0) rest -= 0.033;
      else type(7);
    }

    function finish() {
      row?.classList.remove("is-typing");
      if (root.classList.contains("is-done")) return;
      root.classList.add("is-done");
      const number = new Intl.NumberFormat(document.documentElement.lang);
      status.textContent = text.done.replace("{lines}", number.format(lines)).replace("{seconds}", number.format(Math.max(1, Math.round(spent))));
    }

    function start() {
      const fa = document.documentElement.lang === "fa";
      const name = input.value.trim() || text.sample;
      clearTimeout(timer);
      timer = 0;
      started = true;
      steps = writeSteps(name, text.page, fa ? "Vazirmatn, sans-serif" : "Satoshi, sans-serif");
      step = at = lines = spent = rest = 0;
      row = null;
      editor.textContent = "";
      style.textContent = "";
      site.textContent = "";
      site.dir = fa ? "rtl" : "ltr";
      host.classList.remove("is-phone");
      root.classList.remove("is-done");
      status.textContent = text.writing;
      press(0);
      if (reducedMotion) {
        while (step < steps.length) type(999);
        spent = 1;
        finish();
      } else {
        tick();
      }
    }

    function press(i) {
      [...themes.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    }

    // A colour button rewrites the real lines in the editor, then runs them.
    function setTheme(i) {
      const s = steps.find((x) => x.theme);
      s.css = colours(THEMES[i]);
      press(i);
      const code = s.css.split("\n");
      const rows = [...editor.children].filter((r) => r.step === s);
      rows.forEach((r, k) => {
        r.innerHTML = highlight(code[k], true);
        r.classList.toggle("is-hot", k > 0 && k < 5);
      });
      editor.scrollTo({ top: rows[0].offsetTop - 60, behavior: reducedMotion ? "auto" : "smooth" });
      style.textContent = css();
    }

    themes.innerHTML = THEMES.map((t, i) => `<button type="button" style="--a:${t.brand};--b:${t.paper}" aria-label="${i + 1}"></button>`).join("");
    themes.addEventListener("click", (e) => {
      const i = [...themes.children].indexOf(e.target.closest("button"));
      if (i >= 0) setTheme(i);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      input.blur(); // closes the phone keyboard so the build is in view
      start();
    });

    function wake() {
      if (visible && started && !timer) tick();
    }
    new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started) start();
        else wake();
      },
      { threshold: 0.25 }
    ).observe(root.querySelector(".build__stage"));
    document.addEventListener("visibilitychange", wake);

    return {
      render() {
        text = getContent().lab.build;
        input.placeholder = text.sample;
        themes.setAttribute("aria-label", text.themes);
        themes.title = text.themes;
        if (started) start();
      },
    };
  }

  // --------------------------------------------------------------------------
  // Portrait made of its own code
  // --------------------------------------------------------------------------
  // Brightness of the portrait, 160 x 88, one base64 digit per point.
  const FACE_W = 160;
  const FACE_H = 88;
  const FACE = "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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASgOAAAAAAACgx576222344444343345520zwwvvxxvuuwwxxwvturYAAAAADECIQOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKXMMHAAAADRs025655666776643455541332111210yyyxvvvvxzytTAAAAAAAAOKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMPFAAAAEAWyz2788899/++88989878+8765663465431zyywww50vmGAAAAAAAPGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGTBAAAAALo113+++98/////////////////+4xv0wvwwsohjkmw72tUAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANIAAAAOr//zzhYdflpnjijkku///9///4zqhXEGCLMJGAAAAFMm5vbAAAAAAFbbAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADMAACAg4/dBPXAAAAAAEAAEFIn476987iFGOEAEAAAAAAAIGEAEm4oIAAAATz733TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQmUAHDq/ZAFOYfSHAAAAAAAJJby387zwnSTNBCAGKMTVcgheccVYw0XAAAT/+jo85FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAV//9jAAt7VZjosnnicaYSOMRUbkuy981tjbaTLMMNOONKJMOTbcabp7oAAAi6ny0//hAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAs////wIv4mhidSMBQBEKALUIPTcmx9/2mTWXLTVwnACAHmPGEJQZejzyJAIch//t//xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2//8//SoxngbPAGl/eAFCy9idbbkt590kLVVQTl23eLTutSHMQTdmmr3YALLa+/v3/rAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9//7//UqyrrgWMIdy4fTZrfWahjfq241qMFPVcghljdZTPOMTbfjonp5mAOGU3/zv/bAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA49/8//VpyuwqkhbZTTTYjgehqnejr13ysZFNVoolliigeecddgknnmq4qAPLKs/6z/DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAi/6///bexutroooonommtsoqoknov374ykPUYYjqqqrqpoonmnppols5vAYVCs/1/sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9////1bwwvursvxwxxyyxwssvst05851oWWdjkmtxxutttssuttqns5uFYSA0/4/QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAR/////cmyxzyxzz000zz0yxyvuvy364xmXYdksutvwxwwxyywvtpop2lLNEc+5/sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAu//+/qezy2541z1z111123yuurv3+6vodVZhqwyxzz0100yyuponr2hMAi3gz+MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO///1cb0w0442355654441xvrry38+2ujQKQt32221100zxxvrolrzbAFy/6+lAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAu///5bwuv0356667765434qjoz4+/4umUUPU19322000yuutqnkq1bMWy///MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAF////kkvuz344444455792prv29///4vnopVH161110ywusonomtvNAg///fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAx///0g0vz233232458/7y3502////8xtqqqAg/5310yxvroommtnMKc1tUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEr///Wxxy001222459/70wszx39//zbTnucTy872100yvroommjeTFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMZbPrxw121354558985tluvy1rpneYaim01131zxyxurppolagWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEbxx34354445677663ndjrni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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJTcnsodMOMDAAAAAABAAAAAAAAAAAAOoqrtttuvvutronpssssrpppnnlifdejnppomljgeaRAAAAAAABCAACDFEIaVHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFSfgehfVGAASDAAAAAAABAAAAAAAAAAAAAUrooppqqrrromklnqqrrrqomljfdbdilmlkjhgdbYMAAAAAAAACBAACCDDFZkgVOFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALTYeibXWSIAAACRSABAAAAAAAAAAAAAAAAAAAAASlnlmnnmlmmligiklnnmmkkifbYYdhiiihfdbaYVCAAAAAAAAAAAABBABDHQVZbecOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQaadcYUMMOGAAAAADRKBCBABAAAAAAAAAAAAAAAAAAALhliiijkjjifeeffghhgfecYWWZbefffecbZYYMAAAAAAAAAAAAAABAACCBGMPUcfcQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACIQYbZRMONLHFFAAAAAAACBEFADBCBAAAAAAAAAAAAAAAAAAADWhhffggfedcbbbbbbaZYWUUWZbcddbZZYZZQAAAAAAAAABBBBBBBAAADHNKJMEISbWIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHMSUXVOHFHKHHGCAAAAAAAAAAACDCABCBAAAAAAAAAAAAAAAAAAAAALZddcddcbZZZZYYXXWUTUUVYabaZXYYYVKAAAAAAAABBBBBBABBBCHKMQRFABCDGNQTQGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEIKNQQMIFCFIIGDEFBAAAAAAAAAAAAACDEBABBBAAAAAAAAAAAAAAAAAAAAAIRXZaZZXXWWWVVVUUUUUVWZZXVUTPIAAAAAAAAAABBBBBBCDEFGFDAACDAAAACCFLSSOJCAAAAAAAAAAAAAAAAAAAAAAAAAACDFHHIIGGFEEGHFCABDDAAAAAAAAAAAAAABAABCCABBAAAAAAAAAAAAAAAAAAAAAAACJPTVWWWVVUTTTTTTUVWWTPJEBAAAAAAAAAAAAABBCDDDDCBAABCDAAAAAAAABDGMOQQLGAAAAAAAAAAAAAAAAAAAAAABCCCDDDDEDDDECBAAAABBAAAAAAAAAAAAAABBAAAABDBBBAAAAAAAAAABAAAAAAAAAAAAAAAEGJMNNOOPPONMMKIFBAAAAAAAAAAAAAAABBCDCCCBCCCCBAAAAAAAAAAAABCEHIKMOOLEAAAAAAAAAAAAAAAAAAABBBBBCCCBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBDDDDBAAAAAAAAAAAAAAAAAABEEEGHKLJHDBAAAAAAAAAAAAAAAAAAABBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBCDCCBAAAAAAAAAAAAAAAAAAAABABCBBBBCFGGFECBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAABBCCCBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  const DIGITS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  // Shadow to light: dark wine, red, warm skin, cream.
  const RAMP = [[0, 14, 5, 9], [0.22, 74, 11, 24], [0.45, 172, 34, 40], [0.66, 236, 104, 78], [0.84, 252, 184, 148], [1, 255, 240, 226]];
  const TONES = 26;

  function createPortrait(canvas) {
    const code = createPortrait.toString().replace(/[^!-~]/g, "");
    canvas.getContext("2d", { alpha: false, willReadFrequently: true }); // plain memory, no GPU copy
    const shapes = ["face", "k/a_", "</>"];
    let shape = 0;
    let cols = 0, rows = 0, cw = 5, ch = 8, scale = 1;
    let sw = 5, sh = 8; // one letter in device pixels
    let level, goal, heat, wait, glyph;
    let shownInk, shownLetter;
    let shapesOf = null; // how strongly each letter covers each of its pixels, 0-15
    let strip = null; // pixels of one row
    let full = true;
    let clock = 0;

    // Colour of every tone at every coverage, ready to copy.
    // Int32 on purpose: these values stay small integers, so copying them makes no garbage.
    const inks = new Int32Array(TONES * 16);
    for (let t = 0; t < TONES; t++) {
      const v = t / (TONES - 1);
      const k = Math.max(1, RAMP.findIndex((s) => s[0] >= v));
      const [p, q] = [RAMP[k - 1], RAMP[k]];
      for (let a = 0; a < 16; a++) {
        // A dimmer block behind each letter carries the tone between the strokes.
        const back = 0.52 * Math.min(1, v * 6);
        const [red, green, blue] = [1, 2, 3].map((j) => {
          const full = p[j] + ((q[j] - p[j]) * (v - p[0])) / (q[0] - p[0]);
          return Math.min(255, Math.round(full * (back + ((1 - back) * a) / 15) + (14 * v * a) / 15));
        });
        inks[t * 16 + a] = (255 << 24) | (blue << 16) | (green << 8) | red;
      }
    }

    function readLetters() {
      const sheet = document.createElement("canvas");
      sheet.width = 95 * sw;
      sheet.height = sh;
      const a = sheet.getContext("2d", { willReadFrequently: true });
      a.font = `700 ${sh * 1.02}px "JetBrains Mono", monospace`;
      a.textBaseline = "middle";
      a.textAlign = "center";
      a.fillStyle = "#fff";
      for (let g = 0; g < 95; g++) a.fillText(String.fromCharCode(32 + g), (g + 0.5) * sw, 0.52 * sh);
      const px = a.getImageData(0, 0, sheet.width, sh).data;
      shapesOf = new Uint8Array(95 * sw * sh);
      for (let i = 0; i < shapesOf.length; i++) shapesOf[i] = px[i * 4 + 3] >> 4;
    }

    function drawShape() {
      const out = new Uint8Array(cols * rows); // brightness, 0-255
      if (shapes[shape] === "face") {
        // Whole numbers only (1/64 of a point), again to spare weak devices the garbage.
        const face = new Uint8Array(FACE_W * FACE_H);
        for (let i = 0; i < face.length; i++) face[i] = DIGITS.indexOf(FACE[i]);
        const wide = (rows * ch * 504) / 396;
        const left = (cols * cw - wide) / 2;
        const stepU = Math.round((cw / wide) * FACE_W * 64);
        const startU = Math.round((-left / wide) * FACE_W * 64) + (stepU >> 1) - 32;
        const maxU = (FACE_W - 1) * 64;
        for (let r = 0; r < rows; r++) {
          const v = Math.max(0, Math.min((FACE_H - 1) * 64 - 1, Math.round(((r + 0.5) / rows) * FACE_H * 64) - 32));
          const line = (v >> 6) * FACE_W;
          const fv = v & 63;
          for (let c = 0, u = startU; c < cols; c++, u += stepU) {
            if (u < 0 || u >= maxU) continue;
            const i = line + (u >> 6);
            const fu = u & 63;
            const upper = face[i] * (64 - fu) + face[i + 1] * fu;
            const lower = face[i + FACE_W] * (64 - fu) + face[i + FACE_W + 1] * fu;
            out[r * cols + c] = (upper * (64 - fv) + lower * fv) >> 10; // 63 * 64 * 64 -> 0-252
          }
        }
        return out;
      }
      const t = document.createElement("canvas");
      t.width = cols;
      t.height = rows;
      const x = t.getContext("2d", { willReadFrequently: true });
      x.scale(1 / cw, 1 / ch);
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.font = `800 ${Math.min(rows * ch * 0.72, cols * cw * 0.34)}px "JetBrains Mono", monospace`;
      x.fillText(shapes[shape], (cols * cw) / 2, (rows * ch) / 2);
      const px = x.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] * (0.62 + 0.38 * (1 - ((i / cols) | 0) / rows));
      return out;
    }

    // Rows are composed in memory and copied once. Drawing thousands of single
    // letters would queue as many canvas commands, which weak devices cannot hold.
    function paintRow(ctx, r, from, to) {
      const out = strip.pixels;
      const line = cols * sw;
      const sheet = 95 * sw;
      for (let c = from; c <= to; c++) {
        const i = r * cols + c;
        const tone = shownInk[i] * 16;
        const src = shownLetter[i] * sw;
        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) out[y * line + c * sw + x] = inks[tone + shapesOf[src + y * sheet + x]];
        }
      }
      ctx.putImageData(strip.image, 0, r * sh, from * sw, 0, (to - from + 1) * sw, sh);
    }

    // The new picture spreads out from the pointer, letter by letter.
    function morph(px, py) {
      goal = drawShape();
      for (let i = 0; i < wait.length; i++) {
        const d = Math.hypot((i % cols) * cw - px, ((i / cols) | 0) * ch - py);
        wait[i] = clock + (reducedMotion ? 0 : d / 900 + Math.random() * 0.35);
      }
      toy.playing = true;
      window.KianLaws.wake();
    }

    function stir(px, py) {
      if (!heat || reducedMotion) return;
      const R = lite ? 44 : 62;
      for (let r = Math.max(0, ((py - R) / ch) | 0); r < Math.min(rows, (py + R) / ch); r++) {
        for (let c = Math.max(0, ((px - R) / cw) | 0); c < Math.min(cols, (px + R) / cw); c++) {
          const k = 1 - Math.hypot(c * cw - px, r * ch - py) / R;
          if (k > 0) heat[r * cols + c] = Math.max(heat[r * cols + c], k);
        }
      }
    }

    const toy = {
      playing: false,
      resize(w, h) {
        scale = canvas.width / w;
        cw = w > 700 ? 4 : 3;
        ch = w > 700 ? 7 : 5;
        // Whole device pixels per letter keep the text sharp.
        sw = Math.ceil(cw * scale);
        sh = Math.ceil(ch * scale);
        cw = sw / scale;
        ch = sh / scale;
        full = true;
        if (Math.ceil(w / cw) === cols && Math.ceil(h / ch) === rows) return; // back in view, same size
        cols = Math.ceil(w / cw);
        rows = Math.ceil(h / ch);
        const n = cols * rows;
        glyph = new Uint8Array(n);
        for (let i = 0; i < n; i++) glyph[i] = code.charCodeAt(i % code.length) - 32;
        heat = new Float32Array(n);
        wait = new Float32Array(n).fill(-1);
        level = goal = drawShape();
        shownInk = new Uint8Array(n);
        shownLetter = new Uint8Array(n);
        const image = new ImageData(cols * sw, sh);
        strip = { image, pixels: new Int32Array(image.data.buffer) };
        readLetters();
      },
      step(dt) {
        clock += dt;
        this.dt = dt;
      },
      draw(ctx) {
        const cool = (this.dt || 0.03) * 1.5;
        const top = TONES - 1;
        let moving = false;
        if (level === goal) level = goal.slice();
        if (!reducedMotion && !full) {
          // At rest, a few short words keep rewriting themselves.
          const i = (Math.random() * (glyph.length - 8)) | 0;
          for (let k = 0; k < 7; k++) heat[i + k] = Math.max(heat[i + k], 0.5);
        }
        for (let r = 0; r < rows; r++) {
          let from = full ? 0 : -1;
          let to = full ? cols - 1 : -1;
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c;
            if (!full && wait[i] < 0 && heat[i] <= 0) continue;
            let letter = glyph[i];
            let ink = level[i] / 252;
            if (wait[i] >= 0) {
              moving = true;
              if (reducedMotion || clock >= wait[i] + 0.22) {
                level[i] = goal[i];
                ink = goal[i] / 252;
                wait[i] = -1;
              } else if (clock >= wait[i]) {
                ink = Math.max(0.36, goal[i] / 252);
                letter = 1 + ((Math.random() * 94) | 0);
              }
            }
            if (heat[i] > 0) {
              heat[i] = Math.max(0, heat[i] - cool);
              if (heat[i] > 0) ink += 0.08 + heat[i] * 0.4;
              if (heat[i] > 0.35) letter = 1 + ((Math.random() * 94) | 0);
            }
            ink = Math.min(top, Math.round(ink * top));
            if (!full && ink === shownInk[i] && letter === shownLetter[i]) continue;
            shownInk[i] = ink;
            shownLetter[i] = letter;
            if (from < 0) from = c;
            to = c;
          }
          if (from >= 0) paintRow(ctx, r, from, to);
        }
        full = false;
        if (reducedMotion && !moving) toy.playing = false;
      },
    };

    const spot = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const change = (px, py) => {
      shape = (shape + 1) % shapes.length;
      morph(px, py);
    };
    canvas.addEventListener("pointermove", (e) => stir(...spot(e)));
    canvas.addEventListener("click", (e) => change(...spot(e)));
    canvas.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      change(canvas.clientWidth / 2, canvas.clientHeight / 2);
    });
    return toy;
  }

  function init(options) {
    lite = options.lite;
    getContent = options.getContent;
    builder = createBuilder();
    builder.render();
    const portrait = document.getElementById("codePortrait");
    // Load the font first, so the letters are drawn with it.
    const ready = document.fonts ? document.fonts.load('700 12px "JetBrains Mono"') : Promise.resolve();
    ready.catch(() => {}).then(() => window.KianLaws.mount(portrait, createPortrait(portrait)));
  }

  return { init, render: () => builder && builder.render() };
})();
