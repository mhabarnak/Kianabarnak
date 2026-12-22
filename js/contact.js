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

// Contact form handler
const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inputName").value.trim();
  const email = document.getElementById("inputEmail").value.trim();
  const message = document.getElementById("inputMessage").value.trim();
  // Write trimmed values back so spaces-only fields count as empty
  document.getElementById("inputName").value = name;
  document.getElementById("inputEmail").value = email;
  document.getElementById("inputMessage").value = message;
  if (!contactForm.reportValidity()) return;

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const mailtoLink = document.getElementById("mailtoFallbackLink");
  if (mailtoLink) {
    mailtoLink.href = `mailto:${CFG.contactInfo.email}?subject=${subject}&body=${body}`;
  }

  const feedback = document.getElementById("formFeedback");
  if (feedback) {
    feedback.hidden = false;
  }
  contactForm.reset();
});
