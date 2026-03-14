(function () {
  "use strict";

  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  var themeBtn = document.getElementById("themeBtn");
  var contactForm = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");
  var backTop = document.getElementById("backTop");
  var yearDisplay = document.getElementById("yearDisplay");
  var latencyHint = document.getElementById("latencyHint");

  /* Year */
  if (yearDisplay) {
    yearDisplay.textContent = String(new Date().getFullYear());
  }

  /* Rough “latency” hint (navigation timing — demo only) */
  if (latencyHint && window.performance && performance.getEntriesByType) {
    window.addEventListener("load", function () {
      var nav = performance.getEntriesByType("navigation")[0];
      if (nav && nav.responseStart != null) {
        var ms = Math.round(nav.responseStart);
        latencyHint.textContent = ms + " ms (local)";
      } else {
        latencyHint.textContent = "Edge";
      }
    });
  }

  /* Mobile nav */
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  /* Theme: persist in localStorage */
  var THEME_KEY = "mycloudflare-theme";
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeBtn.textContent = theme === "light" ? "Dark mode" : "Light mode";
    }
  }

  var saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  } else {
    applyTheme(
      window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
    );
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "dark"
          : "light";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* Contact form (demo — no backend) */
  if (contactForm && formNote) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("email");
      var message = document.getElementById("message");
      if (!email.value.trim()) {
        formNote.textContent = "Please enter an email (demo only).";
        return;
      }
      formNote.textContent =
        "Thanks — this is a static demo; hook up Workers or a form service to send mail.";
      email.value = "";
      message.value = "";
    });
  }

  /* Back to top visibility */
  if (backTop) {
    function onScroll() {
      backTop.classList.toggle("is-visible", window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
