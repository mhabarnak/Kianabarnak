// Live code card.
"use strict";

// --------------------------------------------------------------------------
// Interactive Click-to-Type Live Code Terminal in About Section
// --------------------------------------------------------------------------
let codeTypingTimer = null;

function getCodeLines(lang) {
  if (lang === "fa") {
    return [
      { cls: "tk-kw", text: "const " },
      { cls: "tk-fn", text: "developer" },
      { cls: "", text: " = {\n  " },
      { cls: "tk-key", text: "name" },
      { cls: "", text: ": " },
      { cls: "tk-str", text: '"کیان ابرناک (Kianabarnak)"' },
      { cls: "", text: ",\n  " },
      { cls: "tk-key", text: "role" },
      { cls: "", text: ": " },
      { cls: "tk-str", text: '"برنامه‌نویس و سازنده کامل وب‌سایت"' },
      { cls: "", text: ",\n  " },
      { cls: "tk-key", text: "implementation" },
      { cls: "", text: ": " },
      { cls: "tk-num", text: '"100% از صفر تا صد با خودم"' },
      { cls: "", text: ",\n  " },
      { cls: "tk-key", text: "skills" },
      { cls: "", text: ": [\n    " },
      { cls: "tk-str", text: '"Web Development"' },
      { cls: "", text: ", " },
      { cls: "tk-str", text: '"UI & Motion"' },
      { cls: "", text: ",\n    " },
      { cls: "tk-str", text: '"3D Interactive"' },
      { cls: "", text: ", " },
      { cls: "tk-str", text: '"AI Tools"' },
      { cls: "", text: "\n  ],\n  " },
      { cls: "tk-key", text: "liveWork" },
      { cls: "", text: ": " },
      { cls: "tk-str", text: '"euroturkcapital.com"' },
      { cls: "", text: "\n};\n\n" },
      { cls: "tk-ok", text: "// ✓ آماده پیاده‌سازی وب‌سایت اختصاصی شما!" },
    ];
  }
  return [
    { cls: "tk-kw", text: "export const " },
    { cls: "tk-fn", text: "Kianabarnak" },
    { cls: "", text: " = {\n  " },
    { cls: "tk-key", text: "role" },
    { cls: "", text: ": " },
    { cls: "tk-str", text: '"Full Website Builder"' },
    { cls: "", text: ",\n  " },
    { cls: "tk-key", text: "ownership" },
    { cls: "", text: ": " },
    { cls: "tk-num", text: '"100% End-to-End"' },
    { cls: "", text: ",\n  " },
    { cls: "tk-key", text: "craft" },
    { cls: "", text: ": [\n    " },
    { cls: "tk-str", text: '"UI & Visual Design"' },
    { cls: "", text: ", " },
    { cls: "tk-str", text: '"Clean Modern Code"' },
    { cls: "", text: ",\n    " },
    { cls: "tk-str", text: '"3D & Smooth Motion"' },
    { cls: "", text: ", " },
    { cls: "tk-str", text: '"AI & Speed"' },
    { cls: "", text: "\n  ],\n  " },
    { cls: "tk-key", text: "featured" },
    { cls: "", text: ": " },
    { cls: "tk-str", text: '"euroturkcapital.com"' },
    { cls: "", text: "\n};\n\n" },
    { cls: "tk-ok", text: "// ✓ Ready to build your next website!" },
  ];
}

function renderCodeStatic() {
  const out = document.getElementById("liveCodeOutput");
  const hint = document.getElementById("codeRunHint");
  if (!out) return;
  clearTimeout(codeTypingTimer);
  out.innerHTML = getCodeLines(currentLang)
    .map((t) => (t.cls ? `<span class="${t.cls}">${t.text}</span>` : t.text))
    .join("");
  if (hint) {
    hint.textContent = currentLang === "fa" ? "▶ کلیک برای کدنویسی زنده" : "▶ Click to Type Live";
  }
}

function runLiveCodeTyping() {
  const out = document.getElementById("liveCodeOutput");
  const hint = document.getElementById("codeRunHint");
  if (!out) return;
  clearTimeout(codeTypingTimer);
  out.innerHTML = "";
  if (hint) {
    hint.textContent = currentLang === "fa" ? "● در حال کدنویسی..." : "● TYPING...";
  }

  const tokens = getCodeLines(currentLang);
  let tokIdx = 0;
  let charIdx = 0;
  let currentSpan = null;

  function step() {
    if (tokIdx >= tokens.length) {
      if (hint) {
        hint.textContent = currentLang === "fa" ? "✓ اجرا شد · کلیک برای تکرار" : "✓ Done · Click to Replay";
      }
      return;
    }
    const tok = tokens[tokIdx];
    if (charIdx === 0) {
      if (tok.cls) {
        currentSpan = document.createElement("span");
        currentSpan.className = tok.cls;
        out.appendChild(currentSpan);
      } else {
        currentSpan = document.createTextNode("");
        out.appendChild(currentSpan);
      }
    }
    const chunk = tok.text.slice(charIdx, charIdx + 2);
    if (currentSpan.nodeType === 3) {
      currentSpan.nodeValue += chunk;
    } else {
      currentSpan.textContent += chunk;
    }
    charIdx += 2;
    if (charIdx >= tok.text.length) {
      tokIdx++;
      charIdx = 0;
    }
    codeTypingTimer = setTimeout(step, 22);
  }
  step();
}

const codeCardEl = document.getElementById("aboutCodeCard");
if (codeCardEl) {
  codeCardEl.addEventListener("click", runLiveCodeTyping);
  codeCardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      runLiveCodeTyping();
    }
  });
}
