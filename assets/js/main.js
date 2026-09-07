/* Cafeyall — shared vanilla JS. No build step, no dependencies. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Mobile nav overlay: open/close, focus trap, Escape to close
     ------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var overlay = document.querySelector("[data-mobile-nav]");
    var closeBtn = document.querySelector("[data-nav-close]");
    if (!toggle || !overlay) return;

    // Closed by default: remove from the tab order and accessibility tree
    // entirely (not just visually off-screen), so keyboard/AT users never
    // land on invisible links between the header and the page content.
    overlay.inert = true;

    var lastFocused = null;

    function getFocusable() {
      return Array.prototype.slice.call(
        overlay.querySelectorAll('a[href], button:not([disabled])')
      );
    }

    function openNav() {
      lastFocused = document.activeElement;
      overlay.inert = false;
      overlay.classList.add("is-open");
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      var focusable = getFocusable();
      if (focusable.length) focusable[0].focus();
      document.addEventListener("keydown", onKeydown, true);
    }

    function closeNav() {
      overlay.classList.remove("is-open");
      overlay.inert = true;
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onKeydown, true);
      if (lastFocused) lastFocused.focus();
    }

    function onKeydown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeNav();
        return;
      }
      if (e.key === "Tab") {
        var focusable = getFocusable();
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    toggle.addEventListener("click", function () {
      var isOpen = overlay.classList.contains("is-open");
      if (isOpen) closeNav();
      else openNav();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeNav);
    overlay.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  /* ------------------------------------------------------------------
     Header solid background after scrolling past the hero/banner
     ------------------------------------------------------------------ */
  function initScrollHeader() {
    var header = document.querySelector("[data-site-header]");
    if (!header) return;
    var threshold = 80;
    function onScroll() {
      if (window.scrollY > threshold) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     Language switcher: preserve the current query string (?interest=)
     when swapping between /en/ and /ar/ versions of the same page.
     ------------------------------------------------------------------ */
  function initLangSwitch() {
    var links = document.querySelectorAll("[data-lang-switch]");
    if (!links.length) return;
    var search = window.location.search;
    if (!search) return;
    links.forEach(function (link) {
      link.setAttribute("href", link.getAttribute("href").split("?")[0] + search);
    });
  }

  /* ------------------------------------------------------------------
     Contact form: validation, ?interest= prefill, Formspree submit
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    var interest = params.get("interest");
    if (interest) {
      var select = form.querySelector('[name="interest"]');
      if (select) {
        var option = select.querySelector('option[value="' + interest + '"]');
        if (option) select.value = interest;
      }
    }

    // Lead-tracking context: page the inquiry came from, plus any UTM
    // parameters present in the URL. Silently no-ops on pages/forms that
    // don't carry these hidden fields.
    var pageSourceField = form.querySelector('[name="page_source"]');
    if (pageSourceField) pageSourceField.value = window.location.pathname;
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(function (key) {
      var value = params.get(key);
      var field = form.querySelector('[name="' + key + '"]');
      if (field && value) field.value = value;
    });

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      var group = field.closest(".form__group");
      var errorEl = group ? group.querySelector(".form__error") : null;
      if (errorEl) errorEl.textContent = message || "";
      field.classList.toggle("is-invalid", !!message);
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateField(field) {
      var value = field.value.trim();
      if (field.hasAttribute("required") && !value) {
        setError(field, field.dataset.errorRequired || "This field is required.");
        return false;
      }
      if (field.type === "email" && value && !emailPattern.test(value)) {
        setError(field, field.dataset.errorEmail || "Enter a valid email address.");
        return false;
      }
      setError(field, "");
      return true;
    }

    var fields = Array.prototype.slice.call(
      form.querySelectorAll(".form__input, .form__select, .form__textarea")
    );

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var isValid = fields.reduce(function (ok, field) {
        return validateField(field) && ok;
      }, true);

      if (!isValid) {
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var statusEl = form.parentElement.querySelector("[data-form-status]");
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (response.ok) {
            form.hidden = true;
            if (statusEl) {
              statusEl.hidden = false;
              statusEl.textContent = statusEl.dataset.successText || "Thank you — we'll be in touch shortly.";
              statusEl.focus();
            }
          } else {
            throw new Error("submit-failed");
          }
        })
        .catch(function () {
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.textContent = statusEl.dataset.errorText || "Something went wrong. Please try again or email us directly.";
            statusEl.focus();
          }
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  /* ------------------------------------------------------------------
     Scroll-triggered reveal: fade + rise for section headers, hero/banner
     content, and staggered fade for cards / stat items within their grid.
     Progressive enhancement only — classes are added here, never baked
     into the HTML, so content is fully visible if this never runs.
     ------------------------------------------------------------------ */
  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    function prep(el, extraClass, delayMs) {
      el.classList.add("reveal");
      if (extraClass) el.classList.add(extraClass);
      if (delayMs) el.style.setProperty("--reveal-delay", delayMs + "ms");
      io.observe(el);
    }

    var blockSelectors = [
      ".section__head",
      ".page-banner__inner",
      ".hero__content",
      ".container--narrow",
      ".cta-banner__inner",
    ];
    blockSelectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el) {
        prep(el, null, 0);
      });
    });

    document.querySelectorAll(".hero__media").forEach(function (el) {
      prep(el, "reveal--scale", 120);
    });

    document.querySelectorAll(".contact-layout > *").forEach(function (el, i) {
      prep(el, null, Math.min(i, 4) * 120);
    });

    var STAGGER_STEP = 90;
    var STAGGER_MAX = 6;

    document.querySelectorAll(".cards-grid").forEach(function (grid) {
      grid.querySelectorAll(":scope > .card").forEach(function (card, i) {
        prep(card, null, Math.min(i, STAGGER_MAX) * STAGGER_STEP);
      });
    });

    document.querySelectorAll(".stat-grid").forEach(function (grid) {
      grid.querySelectorAll(":scope > .stat-item").forEach(function (item, i) {
        prep(item, null, Math.min(i, STAGGER_MAX) * STAGGER_STEP);
      });
    });
  }

  /* ------------------------------------------------------------------
     Stat number count-up when the stat block scrolls into view.
     Reads the existing text (e.g. "10+" or "+10"), animates the numeric
     part only, preserving whatever prefix/suffix characters surround it.
     ------------------------------------------------------------------ */
  function initStatCountUp() {
    var nums = document.querySelectorAll(".stat-item__number");
    if (!nums.length) return;
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          animate(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    nums.forEach(function (el) {
      io.observe(el);
    });

    function animate(el) {
      var text = el.textContent.trim();
      var match = text.match(/\d+/);
      if (!match) return;
      var target = parseInt(match[0], 10);
      var prefix = text.slice(0, match.index);
      var suffix = text.slice(match.index + match[0].length);
      var duration = 1200;
      var start = null;

      function step(ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(target * eased);
        el.textContent = prefix + current + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
        else el.textContent = prefix + target + suffix;
      }
      window.requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------
     Thin scroll-progress bar fixed to the top of the viewport.
     Injected at runtime — no HTML changes needed on any page.
     ------------------------------------------------------------------ */
  function initScrollProgress() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.insertBefore(bar, document.body.firstChild);

    function update() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + "%";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ------------------------------------------------------------------
     Soft cross-fade on internal navigation, so moving between static
     pages doesn't feel like a series of disconnected files. Safe by
     construction: the page is opacity:1 by default (no fade-IN on
     load), so a JS failure just means normal instant navigation —
     never a stuck-invisible page.
     ------------------------------------------------------------------ */
  function initPageTransitions() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var link = e.target.closest("a[href]");
      if (!link) return;

      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      if (href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;
      if (link.target && link.target !== "_self") return;

      e.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(function () {
        window.location.href = href;
      }, 150);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initScrollHeader();
    initLangSwitch();
    initContactForm();
    initScrollReveal();
    initStatCountUp();
    initScrollProgress();
    initPageTransitions();
  });
})();
