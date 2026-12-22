// Starts everything; must load last.
"use strict";

// --------------------------------------------------------------------------
// Boot
// --------------------------------------------------------------------------
// Always start cleanly at the top on page load / refresh
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

const fullNameEl = document.getElementById("preloaderFullName");
if (fullNameEl && CFG.brand.fullName) fullNameEl.textContent = CFG.brand.fullName;

renderLanguage(currentLang);
renderCodeStatic();
onScroll();
initDesktopMotion();
initHero3D();
initPortrait3DStage();
initCrimsonEyes();
window.KianLibrary.init({
  getContent: () => CFG.content[currentLang],
  openProject: openProjectModal,
  burst: spawnQuantumBurst,
  logo: "assets/images/logo-ka-mark.png",
  lite: isLowEndDevice || isTouchDevice,
});
window.KianLab.init({ getContent: () => CFG.content[currentLang], burst: spawnQuantumBurst });
initNotificationsPanel();
initQuantumPlayground();
document.querySelectorAll(".code-stage-card, .manifesto-block").forEach((el) => bindTilt(el, 7));
runCinematicEntrance();
