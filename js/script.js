(function () {
  "use strict";

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const preloader = document.querySelector(".preloader");
  const roleElement = document.querySelector(".role-text");
  const roles = ["Full Stack Developer", "Python Developer", "AI/ML Enthusiast", "Software Developer"];
  let roleIndex = 0;

  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add("is-hidden");
    window.setTimeout(function () { preloader.remove(); }, 750);
  }

  if (reducedMotion) {
    hidePreloader();
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(hidePreloader, 550);
    }, { once: true });
  }
  window.setTimeout(hidePreloader, 3000);

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());

  if (roleElement && !reducedMotion) {
    window.setInterval(function () {
      roleIndex = (roleIndex + 1) % roles.length;
      roleElement.classList.add("is-changing");
      window.setTimeout(function () {
        roleElement.textContent = roles[roleIndex];
        roleElement.classList.remove("is-changing");
      }, 180);
    }, 3000);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  function closeMenu() {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });
    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", function (event) {
      if (menuToggle.getAttribute("aria-expanded") === "true" &&
          !navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  const skillTabs = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");
  skillTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const category = tab.dataset.skillFilter;
      skillTabs.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === tab));
      });
      skillCards.forEach(function (card) {
        card.classList.toggle("is-filtered", category !== "all" && card.dataset.category !== category);
      });
    });
  });

  const projectGallery = document.querySelector(".project-gallery");
  if (projectGallery) {
    const projectCards = Array.from(projectGallery.querySelectorAll(".project-card"));
    const projectButtons = document.querySelectorAll("[data-project-direction]");
    const position = document.querySelector(".gallery-position");
    const positionCurrent = position && position.querySelector("span:first-child");
    const positionTotal = position && position.querySelector("span:last-child");
    let activeProject = 0;
    function cardOffset(card) {
      return card.getBoundingClientRect().left - projectGallery.getBoundingClientRect().left + projectGallery.scrollLeft;
    }
    function updateProjectControls() {
      const galleryBounds = projectGallery.getBoundingClientRect();
      const galleryCenter = galleryBounds.left + galleryBounds.width / 2;
      activeProject = projectCards.reduce(function (closest, card, index) {
        const cardCenter = card.getBoundingClientRect().left + card.getBoundingClientRect().width / 2;
        const closestCenter = projectCards[closest].getBoundingClientRect().left +
          projectCards[closest].getBoundingClientRect().width / 2;
        return Math.abs(cardCenter - galleryCenter) < Math.abs(closestCenter - galleryCenter) ? index : closest;
      }, 0);
      projectButtons.forEach(function (button) {
        const direction = Number(button.dataset.projectDirection);
        button.disabled = direction < 0 ? activeProject === 0 : activeProject === projectCards.length - 1;
      });
      if (positionCurrent) positionCurrent.textContent = String(activeProject + 1).padStart(2, "0");
      if (positionTotal) positionTotal.textContent = String(projectCards.length).padStart(2, "0");
    }
    function setProject(index) {
      activeProject = Math.max(0, Math.min(projectCards.length - 1, index));
      const card = projectCards[activeProject];
      projectGallery.scrollTo({
        left: cardOffset(card),
        behavior: reducedMotion ? "auto" : "smooth"
      });
      updateProjectControls();
    }
    projectButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        setProject(activeProject + Number(button.dataset.projectDirection));
      });
    });
    projectGallery.addEventListener("scroll", updateProjectControls, { passive: true });
    updateProjectControls();
  }

  const form = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  if (form && formStatus) {
    const fields = Array.from(form.querySelectorAll("input, textarea"));
    fields.forEach(function (field) {
      field.addEventListener("input", function () {
        field.removeAttribute("aria-invalid");
        formStatus.classList.remove("is-error", "is-valid");
        formStatus.textContent = "Submitting opens your email app with the message ready. You’ll send it from there.";
      });
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const invalidFields = fields.filter(function (field) {
        const valid = field.checkValidity();
        field.setAttribute("aria-invalid", String(!valid));
        return !valid;
      });
      if (invalidFields.length) {
        formStatus.textContent = "Please check the highlighted fields. Name, subject and message are required; enter a valid email address.";
        formStatus.classList.remove("is-valid");
        formStatus.classList.add("is-error");
        invalidFields[0].focus();
        return;
      }
      const formData = new FormData(form);
      const name = String(formData.get("name")).trim();
      const email = String(formData.get("email")).trim();
      const subject = String(formData.get("subject")).trim();
      const message = String(formData.get("message")).trim();
      const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      const emailLink = document.createElement("a");
      emailLink.href = "mailto:anujbendre2007@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      emailLink.hidden = true;
      document.body.appendChild(emailLink);
      emailLink.click();
      emailLink.remove();
      formStatus.textContent = "Your email app should open with the message addressed to Anuj. Review it and press Send to deliver.";
      formStatus.classList.remove("is-error", "is-valid");
    });
  }

  const progress = document.querySelector(".scroll-progress");
  let progressTicking = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = amount + "%";
    progressTicking = false;
  }
  window.addEventListener("scroll", function () {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  updateProgress();

  if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glow = document.querySelector(".cursor-glow");
    if (glow) {
      let pointerTicking = false;
      let pointerX = 0;
      let pointerY = 0;
      document.addEventListener("pointermove", function (event) {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (pointerTicking) return;
        window.requestAnimationFrame(function () {
          glow.style.left = pointerX + "px";
          glow.style.top = pointerY + "px";
          pointerTicking = false;
        });
        pointerTicking = true;
      }, { passive: true });
    }

    document.querySelectorAll(".magnetic").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.transform = "translate(" + (x * 0.1) + "px, " + (y * 0.12) + "px)";
      });
      button.addEventListener("pointerleave", function () { button.style.transform = ""; });
    });
  }

  if (window.lucide) window.lucide.createIcons();
  if (window.initPortfolioAnimations) window.initPortfolioAnimations({ reducedMotion: reducedMotion });
}());
