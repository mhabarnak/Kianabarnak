// Preloader and entrance animation.
"use strict";

// --------------------------------------------------------------------------
// Cinematic Preloader & First-5-Seconds Choreographed Entrance
// --------------------------------------------------------------------------
function runCinematicEntrance() {
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloaderBar");
  const preloaderPercent = document.getElementById("preloaderPercent");
  const hasGSAP = typeof window.gsap !== "undefined";

  // Immediate skip for reduced motion
  if (prefersReducedMotion) {
    preloader?.classList.add("is-done");
    document.body.classList.remove("is-loading");
    return;
  }

  if (hasGSAP && !isTouchDevice) {
    const gsap = window.gsap;
    gsap.config({ nullTargetWarn: false }); // some timeline beats target optional elements
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Initial hidden hero states for crisp entrance
    gsap.set(".hero__glow", { opacity: 0, scale: 0.78 });
    gsap.set("#heroPortraitImg", { opacity: 0, scale: 1.05 });
    gsap.set(".hero-reveal-line", { yPercent: 112 });
    gsap.set(".hero-reveal", { opacity: 0, y: 18 });
    gsap.set(".hero-slider", { opacity: 0, y: 22 });
    gsap.set(".navbar", { opacity: 0, y: -14 });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("is-loading");
        initScrollAnimations(gsap);
      },
    });

    // Beat 1: SOLO ka_ logo emerges from crimson darkness
    tl.to(".preloader__glow", {
      opacity: 1,
      scale: 1,
      duration: 0.85,
      ease: "power2.out",
    })
      .to(
        ".preloader__logo-stage",
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.72,
          ease: "expo.out",
        },
        "<0.05"
      )
      // Beat 2: "kianabarnak" glides smoothly underneath the ka_ logo
      .to(
        ".preloader__word",
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "expo.out",
        },
        "-=0.22"
      )
      // Beat 3: Bold glowing "خوش آمدید" rises cleanly underneath
      .to(
        ".preloader__welcome",
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          ease: "expo.out",
        },
        "-=0.28"
      )
      // Beat 4: Crimson laser progress bar sweeps smoothly to 100%
      .to(
        preloaderBar,
        {
          width: "100%",
          duration: 0.95,
          ease: "power2.inOut",
        },
        "-=0.25"
      )
      .to(
        counter,
        {
          val: 100,
          duration: 0.95,
          ease: "power2.inOut",
          onUpdate: () => {
            if (preloaderPercent) {
              preloaderPercent.textContent = String(Math.round(counter.val)).padStart(2, "0");
            }
          },
        },
        "<"
      )
      // Beat 5: Preloader lifts away smoothly like a cinema curtain
      .to(".preloader__inner", {
        opacity: 0,
        y: -18,
        scale: 1.03,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(preloader, {
        opacity: 0,
        duration: 0.48,
        ease: "power2.out",
        onComplete: () => preloader?.classList.add("is-done"),
      })
      // Step 4: Atmospheric burgundy-crimson light awakens from darkness
      .to(
        ".hero__glow",
        {
          opacity: 0.9,
          scale: 1,
          duration: 1.15,
          ease: "power2.out",
        },
        "-=0.35"
      )
      // Step 5: Portrait emerges from darkness with gentle scale settle
      .to(
        "#heroPortraitImg",
        {
          opacity: 1,
          scale: 1,
          duration: 1.25,
          ease: "expo.out",
        },
        "-=0.95"
      )
      // Step 6: Staggered typography glides in on both sides + navbar + bottom 4-pillar panel
      .to(
        ".navbar",
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "expo.out",
        },
        "-=0.9"
      )
      .to(
        ".hero-reveal-line",
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "expo.out",
        },
        "-=0.8"
      )
      .to(
        ".hero-reveal",
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "expo.out",
        },
        "-=0.65"
      )
      .to(
        ".hero-slider",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "expo.out",
        },
        "-=0.55"
      );
  } else {
    // Rock-solid native 3-beat preloader (used on mobile & offline — guaranteed 00% -> 100% never freezes!)
    const glow = document.querySelector(".preloader__glow");
    if (glow) {
      glow.style.transition = "opacity 0.7s ease, transform 0.7s ease";
      requestAnimationFrame(() => {
        glow.style.opacity = "1";
        glow.style.transform = "scale(1)";
      });
    }
    const seq = [
      { sel: ".preloader__logo-stage", delay: 40 },
      { sel: ".preloader__word", delay: 360 },
      { sel: ".preloader__welcome", delay: 680 },
    ];
    seq.forEach(({ sel, delay }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      setTimeout(() => {
        el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease";
        el.style.transform = "translateY(0) scale(1)";
        el.style.opacity = "1";
      }, delay);
    });
    if (preloaderBar) {
      preloaderBar.style.transition = "width 1.15s cubic-bezier(0.22, 1, 0.36, 1)";
      setTimeout(() => (preloaderBar.style.width = "100%"), 320);
    }
    const pctStart = performance.now() + 320;
    function tickPct(now) {
      const prog = Math.max(0, Math.min(1, (now - pctStart) / 1150));
      if (preloaderPercent) {
        preloaderPercent.textContent = String(Math.round(prog * 100)).padStart(2, "0");
      }
      if (prog < 1) requestAnimationFrame(tickPct);
    }
    requestAnimationFrame(tickPct);
    setTimeout(() => {
      preloader?.classList.add("is-done");
      document.body.classList.remove("is-loading");
      initNativeScrollReveals();
    }, 1750);
  }
}

function initScrollAnimations(gsap) {
  if (!window.ScrollTrigger) {
    initNativeScrollReveals();
    return;
  }

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 16,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    });
  });

  gsap.utils.toArray(".reveal-image").forEach((el) => {
    gsap.from(el, {
      clipPath: "inset(14% 0% 0% 0%)",
      opacity: 0,
      y: 26,
      duration: 1.05,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });
  });

  gsap.from(".principle-cell", {
    y: 26,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: "expo.out",
    scrollTrigger: {
      trigger: "#traitsGrid",
      start: "top 85%",
      once: true,
    },
  });

  gsap.from(".timeline-item", {
    y: 28,
    opacity: 0,
    duration: 0.8,
    stagger: 0.14,
    ease: "expo.out",
    scrollTrigger: {
      trigger: "#timelineItems",
      start: "top 85%",
      once: true,
    },
  });
}

function initNativeScrollReveals() {
  if (!("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(".reveal-up, .reveal-image");
  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)";
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => io.observe(el));
}
