// Copy email and contact form.
"use strict";

// Copy email
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn?.addEventListener("click", async () => {
  const label = document.getElementById("copyBtnLabel");
  try {
    await navigator.clipboard.writeText(CFG.contactInfo.email);
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = CFG.contactInfo.email;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  if (label) {
    label.textContent = CFG.content[currentLang].contact.copiedBtn;
    setTimeout(() => {
      label.textContent = CFG.content[currentLang].contact.copyBtn;
    }, 1800);
  }
});

// Contact form. With contactInfo.formEndpoint set, the message is delivered by
// backend/order-form.gs. Without it, or if that fails, the visitor gets the
// message ready to send in Telegram or email.
const contactForm = document.getElementById("contactForm");
const FORM_TIMEOUT = 15000;

function showFormFeedback(state) {
  const text = CFG.content[currentLang].contact.form;
  for (const [id, key] of [["formFeedbackTitle", `${state}Title`], ["formFeedbackText", `${state}Text`]]) {
    const el = document.getElementById(id);
    el.dataset.i18n = `contact.form.${key}`; // Keeps the right text when the language changes
    el.textContent = text[key];
  }
  document.getElementById("formFallback").hidden = state === "sent";
  document.getElementById("formFeedback").hidden = false;
}

function formMessageText({ name, email, message }) {
  const isFa = currentLang === "fa";
  return `${isFa ? "نام" : "Name"}: ${name}\n${isFa ? "ایمیل" : "Email"}: ${email}\n\n${message}`;
}

function prepareFallbackLinks(order) {
  const text = formMessageText(order);
  const subject = currentLang === "fa" ? `سفارش سایت از ${order.name}` : `Website inquiry from ${order.name}`;
  document.getElementById("mailtoFallbackLink").href =
    `mailto:${CFG.contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  const telegram = (CFG.contactInfo.telegram || "").trim().replace(/^@/, "");
  const telegramLink = document.getElementById("telegramFallbackLink");
  telegramLink.hidden = !telegram;
  if (telegram) telegramLink.href = `https://t.me/${telegram}?text=${encodeURIComponent(text)}`;
}

async function deliverOrder(order) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FORM_TIMEOUT);
  try {
    // A plain string body avoids a CORS preflight, which Apps Script can't answer
    const res = await fetch(CFG.contactInfo.formEndpoint, {
      method: "POST",
      body: JSON.stringify(order),
      signal: controller.signal,
    });
    return res.ok && (await res.json()).ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = contactForm.querySelector('[type="submit"]');
  if (submitBtn.disabled) return;

  const order = {};
  for (const [key, id] of [["name", "inputName"], ["email", "inputEmail"], ["message", "inputMessage"]]) {
    const input = document.getElementById(id);
    input.value = input.value.trim(); // Spaces-only fields count as empty
    order[key] = input.value;
  }
  if (!contactForm.reportValidity()) return;
  order.website = document.getElementById("inputWebsite").value;

  document.getElementById("formFeedback").hidden = true;
  prepareFallbackLinks(order);
  if (!CFG.contactInfo.formEndpoint) {
    showFormFeedback("ready");
    return;
  }

  const label = document.getElementById("formSubmitLabel");
  submitBtn.disabled = true;
  label.dataset.i18n = "contact.form.sending";
  label.textContent = CFG.content[currentLang].contact.form.sending;
  const delivered = await deliverOrder(order);
  submitBtn.disabled = false;
  label.dataset.i18n = "contact.form.submitBtn";
  label.textContent = CFG.content[currentLang].contact.form.submitBtn;

  showFormFeedback(delivered ? "sent" : "failed");
  if (delivered) contactForm.reset();
});
