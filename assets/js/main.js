/* Coffee'yall.shared vanilla JS. No build step, no dependencies. */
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
        overlay.querySelectorAll("a[href], button:not([disabled])"),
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
      link.setAttribute(
        "href",
        link.getAttribute("href").split("?")[0] + search,
      );
    });
  }

  /* ------------------------------------------------------------------
     Contact form: validation, ?interest= prefill, Formspree submit
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    ["interest", "enquiry_type"].forEach(function (key) {
      var value = params.get(key);
      if (!value) return;
      var select = form.querySelector('[name="' + key + '"]');
      if (!select) return;
      var option = select.querySelector('option[value="' + value + '"]');
      if (option) select.value = value;
    });

    // Lead-tracking context: page the inquiry came from, plus any UTM
    // parameters present in the URL. Silently no-ops on pages/forms that
    // don't carry these hidden fields.
    var pageSourceField = form.querySelector('[name="page_source"]');
    if (pageSourceField) pageSourceField.value = window.location.pathname;
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ].forEach(function (key) {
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
        setError(
          field,
          field.dataset.errorRequired || "This field is required.",
        );
        return false;
      }
      if (field.type === "email" && value && !emailPattern.test(value)) {
        setError(
          field,
          field.dataset.errorEmail || "Enter a valid email address.",
        );
        return false;
      }
      setError(field, "");
      return true;
    }

    var fields = Array.prototype.slice.call(
      form.querySelectorAll(".form__input, .form__select, .form__textarea"),
    );

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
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
              statusEl.textContent =
                statusEl.dataset.successText ||
                "Thank you.we'll be in touch shortly.";
              statusEl.focus();
            }
            // Conversion tracking: push to GTM/GA4's dataLayer if present, and
            // fire a plain DOM event so any other analytics snippet can listen
            // without this file needing to know which tool is wired up.
            if (
              window.dataLayer &&
              typeof window.dataLayer.push === "function"
            ) {
              window.dataLayer.push({
                event: "contact_form_submit",
                form_id: form.id || "contact",
              });
            }
            document.dispatchEvent(
              new CustomEvent("cafeyall:form_submit", {
                detail: { form: form },
              }),
            );
          } else {
            throw new Error("submit-failed");
          }
        })
        .catch(function () {
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.textContent =
              statusEl.dataset.errorText ||
              "Something went wrong. Please try again or email us directly.";
            statusEl.focus();
          }
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  /* ------------------------------------------------------------------
     Thin scroll-progress bar fixed to the top of the viewport.
     Injected at runtime.no HTML changes needed on any page.
     ------------------------------------------------------------------ */
  function initScrollProgress() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.insertBefore(bar, document.body.firstChild);

    function update() {
      var scrollTop = window.scrollY;
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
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
    initScrollProgress();
    initPageTransitions();
  });
})();
