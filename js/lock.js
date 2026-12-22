// Scroll-driven padlock that reveals the slider cards.
"use strict";

// --------------------------------------------------------------------------
// Scroll-Scrubbed 3D Obsidian & Crimson Treasure Chest Unboxing
// (Closed chest first -> scroll slowly opens lid -> each scroll pops 1 card!)
// --------------------------------------------------------------------------
let projectsChestOpened = false;
let coverflowChestReady = false;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function spawnChestSparks(sparksId) {
  const container = document.getElementById(sparksId);
  if (!container || prefersReducedMotion) return;
  container.innerHTML = "";
  const count = isTouchDevice ? 10 : 18;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement("span");
    spark.className = "chest-spark";
    const angle = ((i / (count - 1)) - 0.5) * 145 + (Math.random() - 0.5) * 20;
    const dist = 85 + Math.random() * 115;
    const rad = (angle * Math.PI) / 180;
    const tx = Math.sin(rad) * dist;
    const ty = -Math.cos(rad) * dist - 24;
    spark.style.setProperty("--tx", `${tx.toFixed(0)}px`);
    spark.style.setProperty("--ty", `${ty.toFixed(0)}px`);
    spark.style.setProperty("--sz", `${(4 + Math.random() * 5).toFixed(0)}px`);
    spark.style.setProperty("--dur", `${(0.95 + Math.random() * 0.55).toFixed(2)}s`);
    spark.style.animationDelay = `${(Math.random() * 0.18).toFixed(2)}s`;
    container.appendChild(spark);
    setTimeout(() => spark.remove(), 1700);
  }
}

function initProjectsChestObserver() {
  // 1. TOP STICKY COVERFLOW TREASURE CHEST (Scroll-Scrubbed One-by-One)
  const band = document.getElementById("featuredChestBand");
  const cfStage = document.getElementById("coverflowChestStage");
  const cfBtn = document.getElementById("coverflowChestBtn");
  const cfTrack = document.getElementById("heroSliderTrack");
  const cfCaption = document.getElementById("coverflowChestCaption");
  const cfFooterCap = document.getElementById("coverflowCaption");
  const cfDots = document.getElementById("heroSliderDots");
  const cfLockCode = document.getElementById("coverflowLockCode");
  const CF_CMD = "unlock(projects)";

  let cfTargetP = 0;
  let cfSmoothP = 0;
  let cfSparked = false;
  let cfManualReplay = false;
  let cfLockedOpen = false;

  function applyCoverflowChestFrame(p) {
    if (!cfStage || !cfTrack) return;
    // Phase 1 (0.00 -> 0.22): Slow letter-by-letter typing of "unlock(projects)" + brief pause!
    if (cfLockCode) {
      const typedLen = p <= 0.01 ? 0 : Math.min(CF_CMD.length, Math.ceil(clamp01(p / 0.2) * CF_CMD.length));
      cfLockCode.textContent = typedLen === 0 ? "locked" : CF_CMD.slice(0, typedLen);
    }
    // Phase 2 (0.22 -> 0.38): Brief pause after typing, then slow dramatic chrome shackle pop!
    const lidOpen = easeOutCubic(clamp01((p - 0.22) / 0.16));
    cfStage.style.setProperty("--chest-open", lidOpen.toFixed(4));
    cfStage.classList.toggle("is-open", lidOpen > 0.15);

    if (lidOpen > 0.55 && !cfSparked) {
      cfSparked = true;
      spawnChestSparks("coverflowChestSparks");
    } else if (lidOpen < 0.15) {
      cfSparked = false;
    }

    const cards = Array.from(cfTrack.querySelectorAll(".cf-card"));
    const n = cards.length || 1;
    const isMobile = window.innerWidth <= 640;
    const stepX = isMobile ? 165 : Math.min(310, window.innerWidth * 0.24);

    if (p < 0.985) {
      coverflowChestReady = false;
      cfTrack.classList.remove("is-awaiting-chest");
      cards.forEach((card, i) => {
        // Distinct breathing pause after lock opens, then slow one-by-one card windows:
        // Card 0: 0.42->0.59 | Card 1: 0.60->0.77 | Card 2: 0.78->0.95
        const start = 0.42 + (i * 0.54) / n;
        const span = 0.51 / n;
        const localRaw = clamp01((p - start) / span);
        const t = easeOutCubic(localRaw);

        // Target Coverflow resting slot for card i
        let diff = i - heroSliderIndex;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        const abs = Math.abs(diff);
        const endTx = diff * stepX;
        const endTz = -abs * (isMobile ? 95 : 135);
        const endRy = Math.max(-28, Math.min(28, -diff * 24));
        const endSc = Math.max(0.76, 1.05 - abs * 0.14);
        const endOp = abs > 2.2 ? 0 : Math.max(0.42, 1 - abs * 0.28);

        // Graceful 3D cinema arc emerging from the unlocked padlock
        const startY = isMobile ? -155 : -190;
        const arcLift = Math.sin(localRaw * Math.PI) * -42;
        const curTx = endTx * t;
        const curTy = startY * (1 - t) + arcLift;
        const curTz = -220 * (1 - t) + endTz * t;
        const curRy = (i - 1) * 26 * (1 - t) + endRy * t;
        const curRx = 18 * (1 - t);
        const curSc = 0.24 + (endSc - 0.24) * t;
        const curOp = localRaw <= 0.01 ? 0 : Math.min(endOp, easeOutCubic(Math.min(1, localRaw * 1.65)) * endOp);

        card.style.transition = "none";
        card.style.zIndex = String(20 - Math.round(abs));
        card.style.visibility = localRaw <= 0.01 ? "hidden" : "visible";
        card.style.opacity = curOp.toFixed(3);
        card.style.pointerEvents = localRaw > 0.85 ? "auto" : "none";
        card.style.transform = `translate(-50%, -50%) translate3d(${curTx.toFixed(1)}px, ${curTy.toFixed(1)}px, ${curTz.toFixed(1)}px) rotateX(${curRx.toFixed(1)}deg) rotateY(${curRy.toFixed(1)}deg) scale(${curSc.toFixed(3)})`;
      });
    } else if (!coverflowChestReady) {
      coverflowChestReady = true;
      cfLockedOpen = true;
      cfTrack.classList.remove("is-awaiting-chest");
      cfStage.style.setProperty("--chest-open", "1");
      cfStage.classList.add("is-open");
      if (cfLockCode) cfLockCode.textContent = CF_CMD;
      cards.forEach((c) => {
        c.style.transition = "";
        c.style.visibility = "visible";
      });
      updateCoverflowLayout(0);
    }

    const revealedCount = cards.filter((_, i) => p >= 0.28 + ((i + 0.6) * 0.64) / n).length;
    if (cfFooterCap) cfFooterCap.style.opacity = clamp01((p - 0.45) / 0.3).toFixed(2);
    if (cfDots) cfDots.style.opacity = clamp01((p - 0.65) / 0.25).toFixed(2);
    if (cfCaption) {
      if (revealedCount === 0) {
        cfCaption.textContent = currentLang === "fa"
          ? "برای باز شدن قفل پروژه‌ها به پایین اسکرول کنید ↓"
          : "Scroll down to unlock projects ↓";
      } else if (revealedCount < n) {
        cfCaption.textContent = currentLang === "fa"
          ? `قفل باز شد! ادامه اسکرول... (${revealedCount} از ${n} پروژه) ↓`
          : `Unlocked! Keep scrolling... (${revealedCount} of ${n}) ↓`;
      } else {
        cfCaption.textContent = currentLang === "fa"
          ? "همه پروژه‌ها باز شدند — برای بازپخش روی قفل کلیک کنید ↻"
          : "All projects unlocked — click lock to replay ↻";
      }
    }
  }

  // On-demand RAF loop (runs ONLY while scrolling/unlocking Lock #1 -> 0% idle CPU, 0px layout jump!)
  let chestRafId = 0;

  function computeScrollTargets() {
    const vh = window.innerHeight || 800;
    const stickyLine = 74;

    if (band && !cfManualReplay && !cfLockedOpen) {
      const rect = band.getBoundingClientRect();
      const scrollable = Math.max(1, band.offsetHeight - vh);
      const computed = rect.top > stickyLine ? 0 : clamp01((stickyLine - rect.top) / scrollable);
      const snapped = computed >= 0.96 ? 1 : computed;
      if (snapped > cfTargetP) cfTargetP = snapped;
    }
  }

  function runSlowReplay() {
    if (cfManualReplay) return;
    const duration = 2800;
    const startTs = performance.now();
    cfManualReplay = true;
    cfLockedOpen = false;
    coverflowChestReady = false;
    cfSparked = false;
    cfSmoothP = 0;
    function step(now) {
      const p = clamp01((now - startTs) / duration);
      cfTargetP = p;
      cfSmoothP = p;
      applyCoverflowChestFrame(p);
      if (p < 1) requestAnimationFrame(step);
      else cfManualReplay = false;
    }
    requestAnimationFrame(step);
  }

  cfBtn?.addEventListener("click", () => runSlowReplay());

  refreshChestFrame = () => applyCoverflowChestFrame(cfSmoothP);

  if (prefersReducedMotion) {
    cfSmoothP = 1;
    applyCoverflowChestFrame(1);
    return;
  }

  function tickChests() {
    chestRafId = 0;
    computeScrollTargets();
    if (!cfManualReplay) {
      const diffCf = cfTargetP - cfSmoothP;
      if (Math.abs(diffCf) > 0.0008) {
        // Slow, velvety cinema speed: deliberate pause on lock + unhurried one-by-one card reveals!
        const step = Math.sign(diffCf) * Math.min(Math.abs(diffCf) * 0.045, 0.0055);
        cfSmoothP = clamp01(cfSmoothP + step);
        applyCoverflowChestFrame(cfSmoothP);
        chestRafId = requestAnimationFrame(tickChests);
      } else if (cfTargetP >= 1 && !cfLockedOpen) {
        cfSmoothP = 1;
        applyCoverflowChestFrame(1);
      }
    }
  }

  function wakeChestLoop() {
    computeScrollTargets();
    if (!chestRafId && !cfManualReplay && Math.abs(cfTargetP - cfSmoothP) > 0.001) {
      chestRafId = requestAnimationFrame(tickChests);
    }
  }

  window.addEventListener("scroll", wakeChestLoop, { passive: true });
  window.addEventListener("resize", wakeChestLoop, { passive: true });

  // Initial closed state before scrolling!
  applyCoverflowChestFrame(0);
}
