(function () {
  "use strict";

  window.initPortfolioAnimations = function (options) {
    const reducedMotion = options && options.reducedMotion;
    if (reducedMotion || !window.gsap) {
      document.querySelectorAll(".hero-copy, .section-heading, .about-layout, .skill-card, .ai-copy, .project-card, .timeline-item, .contact-heading, .contact-form")
        .forEach(function (element) { element.classList.add("is-visible"); });
      return;
    }

    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
      if (window.Lenis) {
        const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.2 });
        lenis.on("scroll", window.ScrollTrigger.update);
        gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      }

      gsap.from(".hero-eyebrow, .hero-intro, .hero h1, .hero-description, .role-line, .hero-actions, .hero-socials", {
        y: 22, opacity: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", delay: 0.3
      });

      if (window.SplitType) {
        document.querySelectorAll(".section-heading h2, .ai-copy h2, .contact-heading h2").forEach(function (heading) {
          const split = new window.SplitType(heading, { types: "words" });
          gsap.from(split.words, {
            yPercent: 115, opacity: 0, duration: 0.78, stagger: 0.045, ease: "power4.out",
            scrollTrigger: { trigger: heading, start: "top 82%", once: true }
          });
        });
      }

      document.querySelectorAll(".section-heading, .about-layout, .interest-strip, .ai-copy, .neural-visual, .project-card, .timeline-item, .experience-card, .contact-heading, .contact-form")
        .forEach(function (element) {
          gsap.fromTo(element, { y: 28, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          });
        });

      const skillGrid = document.querySelector(".skill-grid");
      if (skillGrid) {
        gsap.fromTo(skillGrid.querySelectorAll(".skill-card"), { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.075, ease: "power2.out",
          scrollTrigger: { trigger: skillGrid, start: "top 86%", once: true }
        });
      }

      const portrait = document.querySelector(".about-portrait");
      if (portrait) {
        gsap.fromTo(portrait, { clipPath: "inset(0 0 100% 0)", scale: 1.035 }, {
          clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.1, ease: "power4.out",
          scrollTrigger: { trigger: portrait, start: "top 84%", once: true }
        });
        gsap.to(portrait.querySelector("img"), {
          y: -10, ease: "none",
          scrollTrigger: { trigger: portrait, start: "top bottom", end: "bottom top", scrub: 0.7 }
        });
      }

      document.querySelectorAll(".hero, .ai-lab, .project-preview").forEach(function (element) {
        gsap.to(element, {
          backgroundPosition: "50% 70%", ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.5 }
        });
      });

      const title = document.querySelector("#hero-title");
      if (title && window.SplitType) {
        const split = new window.SplitType(title, { types: "words" });
        gsap.from(split.words, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.08, ease: "power4.out", delay: 0.48 });
      }
    }

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll("[data-tilt]").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          card.style.transform = "perspective(900px) rotateY(" + (x * 2.5) + "deg) rotateX(" + (y * -2.5) + "deg)";
        });
        card.addEventListener("pointerleave", function () { card.style.transform = ""; });
      });
    }
  };
}());
