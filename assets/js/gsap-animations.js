/* Coffee'yall.GSAP-driven animation, loaded alongside main.js (CDN, no build step). */
(function () {
  "use strict";

  if (typeof gsap === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------
     Logo intro (Home only): the logo image opens full-screen in place of
     the header logo and hero content/video. The first scroll, swipe, or
     down/space keypress (or a 2.6s fallback, so it never gets stuck)
     dismisses it.the mark FLIPs into the header's actual logo
     position/size while the overlay fades, then the normal hero
     entrance (initHero) plays right after. Built entirely at runtime —
     nothing here exists in the HTML.so a no-JS visitor never sees a
     hidden header/hero waiting on script that didn't run.
     ------------------------------------------------------------------ */
  function initLogoIntro(onDone) {
    var hero = document.querySelector(".hero");
    var headerLogo = document.querySelector(".header__logo .logo-img");
    if (!hero || !headerLogo) return false;

    var heroContent = hero.querySelector(".hero__content");
    var video = hero.querySelector(".hero__bg-video");

    var overlay = document.createElement("div");
    overlay.className = "logo-intro";
    overlay.setAttribute("aria-hidden", "true");
    var bg = document.createElement("div");
    bg.className = "logo-intro__bg";
    var mark = document.createElement("img");
    mark.className = "logo-intro__mark";
    mark.src = headerLogo.src;
    mark.alt = "";
    overlay.appendChild(bg);
    overlay.appendChild(mark);
    document.body.appendChild(overlay);
    document.documentElement.classList.add("intro-locked");

    var toInert = Array.prototype.slice
      .call(document.body.children)
      .filter(function (el) {
        return el !== overlay;
      });
    toInert.forEach(function (el) {
      el.inert = true;
    });

    gsap.set(headerLogo, { autoAlpha: 0 });
    if (heroContent) gsap.set(heroContent, { autoAlpha: 0 });
    if (video) gsap.set(video, { autoAlpha: 0 });

    var dismissed = false;
    var fallback = setTimeout(dismiss, 2600);

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(fallback);

      var markRect = mark.getBoundingClientRect();
      var logoRect = headerLogo.getBoundingClientRect();
      var dx =
        logoRect.left +
        logoRect.width / 2 -
        (markRect.left + markRect.width / 2);
      var dy =
        logoRect.top +
        logoRect.height / 2 -
        (markRect.top + markRect.height / 2);
      var scale = logoRect.width / markRect.width;

      var tl = gsap.timeline({
        defaults: { ease: "power3.inOut", duration: 0.9 },
        onComplete: function () {
          document.documentElement.classList.remove("intro-locked");
          toInert.forEach(function (el) {
            el.inert = false;
          });
          overlay.remove();
          gsap.set(headerLogo, { autoAlpha: 1 });
          if (heroContent) gsap.set(heroContent, { autoAlpha: 1 });
          onDone();
        },
      });
      tl.to(bg, { opacity: 0 }, 0)
        .to(mark, { x: dx, y: dy, scale: scale }, 0)
        .to(mark, { autoAlpha: 0, duration: 0.2 }, 0.7);
      if (video) tl.to(video, { autoAlpha: 1, duration: 0.6 }, 0.4);
    }

    function onKeydown(e) {
      if (["ArrowDown", "PageDown", " "].indexOf(e.key) !== -1) {
        window.removeEventListener("keydown", onKeydown);
        dismiss();
      }
    }

    window.addEventListener("wheel", dismiss, { passive: false, once: true });
    window.addEventListener("touchmove", dismiss, {
      passive: false,
      once: true,
    });
    window.addEventListener("keydown", onKeydown);

    return true;
  }

  /* ------------------------------------------------------------------
     Cinematic hero: a single choreographed system —
       1. Load-time entrance timeline (title/subtitle/CTAs + the
          background video's initial zoom), independent of scroll.
       2. A scrub-linked ScrollTrigger timeline that takes over once the
          user scrolls, pushing the content up/out while the video
          deepens its zoom and fades.foreground and background move
          at different rates for parallax depth.
     One gsap.matchMedia() controls both pieces so desktop/mobile get
     proportionate (not identical) intensity. Reduced-motion users never
     reach this code at all.the whole script no-ops at the top of this
     file, and `.hero__bg-video` is already `display:none` under
     `prefers-reduced-motion` in CSS.so the hero simply renders static
     and fully visible for them.
     ------------------------------------------------------------------ */
  function initHero() {
    var hero = document.querySelector(".hero");
    var content = hero && hero.querySelector(".hero__content");
    if (!hero || !content) return;

    var title = hero.querySelector(".hero__title");
    var subtitle = hero.querySelector(".hero__subtitle");
    var ctas = hero.querySelectorAll(".hero__actions .btn");
    var video = hero.querySelector(".hero__bg-video");

    var mm = gsap.matchMedia();

    mm.add({ isDesktop: "(min-width: 900px)" }, function (context) {
      var isDesktop = context.conditions.isDesktop;

      var titleScaleFrom = isDesktop ? 1.3 : 1.15;
      var videoScaleFrom = isDesktop ? 1.15 : 1.05;
      var videoScaleTo = isDesktop ? 1.35 : 1.2;
      var contentRise = isDesktop ? -90 : -40;
      var videoRise = isDesktop ? -25 : -10;

      if (video) {
        gsap.set(video, { scale: videoScaleFrom, transformOrigin: "50% 50%" });
      }

      /* 1. Entrance.the title is the one strong visual moment: it
         scales down from oversized to normal while fading + rising.
         Everything after it lands fast so nothing feels like a wait. */
      var entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      entrance
        .from(title, {
          opacity: 0,
          scale: titleScaleFrom,
          y: 40,
          duration: 1.1,
          ease: "expo.out",
        })
        .from(subtitle, { opacity: 0, y: 30, duration: 0.7 }, "-=0.55")
        .from(
          ctas,
          { opacity: 0, y: 25, scale: 0.95, duration: 0.6, stagger: 0.12 },
          "-=0.35",
        );

      /* 2. Scroll takeover.content and video are separate targets so
         neither timeline fights the other for the same properties. */
      var scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      scrollTl.to(
        content,
        { y: contentRise, scale: 0.94, opacity: 0, ease: "none" },
        0,
      );
      if (video) {
        scrollTl.to(
          video,
          { scale: videoScaleTo, y: videoRise, opacity: 0.2, ease: "none" },
          0,
        );
      }

      return function () {
        entrance.kill();
      };
    });
  }

  /* ------------------------------------------------------------------
     Hero mouse parallax: on pointer-fine devices only, the title/CTA
     block and the video drift horizontally in opposite directions as
     the cursor moves.a light tilt-like depth cue layered on top of
     the scroll system. Deliberately x-only: the scroll timeline above
     already owns y/scale/opacity on these same two elements, so this
     never fights it for the same property.
     ------------------------------------------------------------------ */
  function initHeroParallaxTilt() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var content = hero.querySelector(".hero__content");
    var video = hero.querySelector(".hero__bg-video");
    if (!content && !video) return;

    var contentX =
      content &&
      gsap.quickTo(content, "x", { duration: 0.9, ease: "power2.out" });
    var videoX =
      video && gsap.quickTo(video, "x", { duration: 1.2, ease: "power2.out" });

    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      var rel = (e.clientX - rect.left) / rect.width - 0.5;
      if (contentX) contentX(rel * 16);
      if (videoX) videoX(rel * -22);
    });
    hero.addEventListener("mouseleave", function () {
      if (contentX) contentX(0);
      if (videoX) videoX(0);
    });
  }

  /* ------------------------------------------------------------------
     Shared helpers used by the section-specific systems below.
     ------------------------------------------------------------------ */
  var isRTL = document.documentElement.dir === "rtl";

  function sectionHeadFor(el) {
    var scope = el.closest(".container, .container--narrow");
    return scope ? scope.querySelector(".section__head") : null;
  }

  function markDone(el) {
    if (el) el.dataset.gsapDone = "1";
  }

  /* Standard secondary-tier heading treatment, reused everywhere a section
     doesn't get a signature typographic moment of its own. */
  function revealHead(el, trigger, vars) {
    if (!el) return;
    markDone(el);
    gsap.from(
      el,
      Object.assign(
        {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: trigger || el, start: "top 85%" },
        },
        vars || {},
      ),
    );
  }

  /* ------------------------------------------------------------------
     Split sections (image + text, used for About/Products on the home
     page and reused on inner pages): the image settles from a cinematic
     zoom inside its own overflow-hidden frame while the text column
     rises in behind it at a different tempo.that timing gap is the
     depth cue. `.split--reverse` nudges the zoom from the opposite side
     so the two split sections on the home page don't feel identical.
     A `.tag-list` (Products only) gets its own quick pop-in stagger.
     ------------------------------------------------------------------ */
  function initSplitSections() {
    document.querySelectorAll(".split").forEach(function (split) {
      revealHead(sectionHeadFor(split), split);

      var img = split.querySelector(".split__media img");
      var content = split.querySelector(".split__content");
      var reversed = split.classList.contains("split--reverse");

      if (img) {
        gsap.from(img, {
          scale: 1.15,
          xPercent: reversed ? -3 : 3,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: split, start: "top 80%" },
        });
      }

      if (content) {
        gsap.from(content.children, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: split, start: "top 80%" },
        });

        var tags = content.querySelectorAll(".tag-list li");
        if (tags.length) {
          gsap.from(tags, {
            scale: 0.9,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.05,
            delay: 0.4,
            scrollTrigger: { trigger: split, start: "top 80%" },
          });
        }
      }
    });
  }

  /* ------------------------------------------------------------------
     Bento tile grid ("What We Do"): the featured tile scales up from
     center like a title card, the rest alternate in from either side —
     an assembling composition rather than a uniform fade stack.
     ------------------------------------------------------------------ */
  function initTileGrid() {
    document.querySelectorAll(".tile-grid").forEach(function (grid) {
      revealHead(sectionHeadFor(grid), grid);

      var tiles = grid.querySelectorAll(":scope > .tile");
      if (!tiles.length) return;

      tiles.forEach(function (tile, i) {
        var icon = tile.querySelector(".tile__icon");
        var vars =
          i === 0
            ? { scale: 0.92, opacity: 0, duration: 0.9, ease: "power3.out" }
            : {
                x: i % 2 === 1 ? -36 : 36,
                rotate: i % 2 === 1 ? -1.5 : 1.5,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.12 + i * 0.08,
              };
        vars.scrollTrigger = { trigger: grid, start: "top 80%" };
        gsap.from(tile, vars);

        if (icon) {
          gsap.from(icon, {
            scale: 0.6,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            delay: (vars.delay || 0) + 0.3,
            scrollTrigger: { trigger: grid, start: "top 80%" },
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Two-column lists (HORECA): the one purely typographic moment on the
     page.the heading wipes open like a title card instead of fading,
     direction-aware for RTL. Everything under it stays deliberately
     quiet (short rise, fast, minimal stagger).this section is the
     page's "breathing room" beat between the tile grid and the numbers.
     ------------------------------------------------------------------ */
  function initTwoColLists() {
    document.querySelectorAll(".two-col-lists").forEach(function (layout) {
      var head = sectionHeadFor(layout);
      var heading = head && head.querySelector("h2");

      if (heading) {
        markDone(head);
        var closedClip = isRTL ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
        var openClip = "inset(0 0% 0 0%)";
        gsap.set(heading, { clipPath: closedClip });
        gsap.to(heading, {
          clipPath: openClip,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: layout, start: "top 85%" },
        });
        var lede = head.querySelector("p");
        if (lede) {
          gsap.from(lede, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            delay: 0.2,
            scrollTrigger: { trigger: layout, start: "top 85%" },
          });
        }
      }

      layout.querySelectorAll(".plain-list").forEach(function (list, i) {
        var heading2 = list.previousElementSibling;
        if (heading2) {
          gsap.from(heading2, {
            y: 16,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: layout, start: "top 80%" },
          });
        }
        gsap.from(list.querySelectorAll("li"), {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.06,
          delay: i * 0.08,
          scrollTrigger: { trigger: layout, start: "top 80%" },
        });
      });

      var trailingCta = layout.parentElement.querySelector(":scope > .btn");
      if (trailingCta) {
        gsap.from(trailingCta, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          delay: 0.15,
          scrollTrigger: { trigger: layout, start: "top 75%" },
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     Card grids: a 3-up grid (Market & Expansion) spreads its cards
     outward from center.a small thematic echo of geographic
     expansion.while any other card grid uses a plain vertical stack.
     ------------------------------------------------------------------ */
  function initCardsGrid() {
    document.querySelectorAll(".cards-grid").forEach(function (grid) {
      revealHead(sectionHeadFor(grid), grid);

      var items = grid.querySelectorAll(":scope > .card");
      if (!items.length) return;
      var spread = grid.classList.contains("cards-grid--3") && items.length > 1;
      var mid = (items.length - 1) / 2;

      items.forEach(function (item, i) {
        var vars = spread
          ? {
              x: (i - mid) * 24,
              y: 30,
              scale: 0.94,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            }
          : { y: 28, opacity: 0, duration: 0.7, ease: "power2.out" };
        vars.delay = i * 0.15;
        vars.scrollTrigger = { trigger: grid, start: "top 80%" };
        gsap.from(item, vars);
      });

      var trailingCta = grid.parentElement.querySelector(
        ":scope > .text-center .btn, :scope > .btn",
      );
      if (trailingCta) {
        gsap.from(trailingCta, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          delay: items.length * 0.15,
          scrollTrigger: { trigger: grid, start: "top 75%" },
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     Stat grid ("Coffee'yall in numbers"): the page's one big punctuation
     mark. Numbers start oversized and settle into place while counting
     up, and.desktop only.the section pins briefly so the count-up
     actually gets seen rather than scrolling past mid-count. Mobile
     skips the pin (per-brief: simpler, no risk of feeling stuck on a
     touch scroll) but keeps the same oversized count-up.
     ------------------------------------------------------------------ */
  function initStatGrid() {
    document.querySelectorAll(".stat-grid").forEach(function (grid) {
      revealHead(sectionHeadFor(grid), grid);

      var items = grid.querySelectorAll(":scope > .stat-item");
      if (!items.length) return;

      var mm = gsap.matchMedia();
      mm.add({ isDesktop: "(min-width: 900px)" }, function (context) {
        if (context.conditions.isDesktop) {
          var section = grid.closest(".section") || grid;
          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=380",
            pin: true,
          });
        }
      });

      gsap.from(items, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.09,
        scrollTrigger: { trigger: grid, start: "top 85%" },
      });

      items.forEach(function (item) {
        var el = item.querySelector(".stat-item__number");
        if (!el) return;
        var text = el.textContent.trim();
        var match = text.match(/\d+/);
        if (!match) return;

        var target = parseInt(match[0], 10);
        var prefix = text.slice(0, match.index);
        var suffix = text.slice(match.index + match[0].length);
        var proxy = { val: 0 };

        gsap.from(el, {
          scale: 1.4,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 85%" },
        });

        gsap.to(proxy, {
          val: target,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
          onUpdate: function () {
            el.textContent = prefix + Math.round(proxy.val) + suffix;
          },
          onComplete: function () {
            el.textContent = prefix + target + suffix;
          },
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     Pillar list ("More than coffee. A partnership."): on the home page
     this sits inside the site's one oxblood accent band, so it gets the
     strongest secondary-tier treatment on the page.the emotional
     high point right before the final CTA. Elsewhere (About) it gets
     the standard, quieter version.
     ------------------------------------------------------------------ */
  function initPillarList() {
    document.querySelectorAll(".pillar-list").forEach(function (list) {
      var isAccent = !!list.closest('[data-surface="accent"]');
      var head = sectionHeadFor(list);

      revealHead(
        head,
        list,
        isAccent ? { scale: 0.97, duration: 1, ease: "expo.out" } : {},
      );

      var pillars = list.querySelectorAll(":scope > .pillar");
      gsap.from(
        pillars,
        isAccent
          ? {
              y: 34,
              opacity: 0,
              scale: 0.96,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.14,
              scrollTrigger: { trigger: list, start: "top 80%" },
            }
          : {
              y: 28,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              stagger: 0.1,
              scrollTrigger: { trigger: list, start: "top 80%" },
            },
      );
    });
  }

  /* ------------------------------------------------------------------
     CTA banners: the full-photo variant (home page, Final CTA) echoes
     the hero's own recipe.title scales down from oversized while
     fading in, the whole banner settles from a slight zoom.so the
     page's closing scene visually rhymes with its opening one. The
     plain banner used on inner pages gets the standard, quieter fade.
     ------------------------------------------------------------------ */
  function initCtaBanner() {
    document.querySelectorAll(".cta-banner").forEach(function (banner) {
      var title = banner.querySelector(".cta-banner__title");
      var text = banner.querySelector(".cta-banner__text");
      var cta = banner.querySelector(".cta-banner__inner .btn");
      var isPhoto = banner.classList.contains("cta-banner--photo");

      if (isPhoto) {
        gsap.from(banner, {
          scale: 1.04,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: banner, start: "top 85%" },
        });
        if (title) {
          gsap.from(title, {
            scale: 1.15,
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
            delay: 0.15,
            scrollTrigger: { trigger: banner, start: "top 85%" },
          });
        }
      } else if (title) {
        gsap.from(title, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: banner, start: "top 85%" },
        });
      }

      if (text) {
        gsap.from(text, {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          delay: isPhoto ? 0.35 : 0.15,
          scrollTrigger: { trigger: banner, start: "top 85%" },
        });
      }
      if (cta) {
        gsap.from(cta, {
          y: 20,
          opacity: 0,
          scale: 0.96,
          duration: 0.6,
          ease: "power2.out",
          delay: isPhoto ? 0.5 : 0.25,
          scrollTrigger: { trigger: banner, start: "top 85%" },
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     Fallback reveal for anything not covered by a section-specific
     system above (page-banner headers, the contact form layout, narrow
     text blocks).same restrained secondary-tier fade + rise.
     ------------------------------------------------------------------ */
  function initGenericReveal() {
    var selector = [
      ".section__head:not([data-gsap-done])",
      ".page-banner__inner",
      ".container--narrow",
    ].join(", ");

    document.querySelectorAll(selector).forEach(function (el) {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    document.querySelectorAll(".contact-layout").forEach(function (layout) {
      gsap.from(layout.children, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: { trigger: layout, start: "top 85%" },
      });
    });
  }

  /* ------------------------------------------------------------------
     Magnetic primary buttons: on pointer-fine devices, the button drifts
     a few px toward the cursor while hovered and snaps back with a
     quick, small elastic release on leave.restrained (capped travel,
     low elastic amplitude), not a cartoon bounce. Mobile/touch gets none
     of this and relies on the site's existing tap states.
     ------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    document
      .querySelectorAll(".btn--primary, .btn--secondary")
      .forEach(function (btn) {
        gsap.set(btn, { transformOrigin: "50% 50%" });

        var xTo = gsap.quickTo(btn, "x", {
          duration: 0.4,
          ease: "power2.out",
        });

        var yTo = gsap.quickTo(btn, "y", {
          duration: 0.4,
          ease: "power2.out",
        });

        btn.addEventListener("mousemove", function (e) {
          var rect = btn.getBoundingClientRect();

          xTo((e.clientX - rect.left - rect.width / 2) * 0.3);
          yTo((e.clientY - rect.top - rect.height / 2) * 0.3);
        });

        btn.addEventListener("mouseenter", function () {
          gsap.to(btn, {
            scale: 1.04,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        btn.addEventListener("mouseleave", function () {
          xTo(0);
          yTo(0);

          gsap.to(btn, {
            scale: 1,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)",
          });
        });
      });
  }

  /* ------------------------------------------------------------------
     Easter egg: five quick clicks on the hero title triggers a hidden
     moment.the title pulses once and a shower of brand-colored bean
     shapes (drawn in CSS, no emoji) falls and fades. Purely visual, no
     text/toast. No hint given.
     ------------------------------------------------------------------ */
  function initEasterEgg() {
    var title = document.querySelector(".hero__title");
    if (!title) return;

    var count = 0;
    var resetTimer = null;

    title.addEventListener("click", function () {
      count++;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        count = 0;
      }, 700);
      if (count >= 5) {
        count = 0;
        burst();
      }
    });

    function burst() {
      gsap.fromTo(
        title,
        { scale: 1 },
        {
          scale: 1.04,
          duration: 0.18,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
        },
      );

      var beanCount = 22;
      for (var i = 0; i < beanCount; i++) {
        var bean = document.createElement("span");
        bean.className = "bean-particle";
        document.body.appendChild(bean);
        gsap.set(bean, {
          x: Math.random() * window.innerWidth,
          y: -40,
          rotation: Math.random() * 360,
          scale: 0.7 + Math.random() * 0.7,
        });
        gsap.to(bean, {
          y: window.innerHeight + 60,
          x: "+=" + (Math.random() * 180 - 90),
          rotation: "+=" + (Math.random() * 500 - 250),
          opacity: 0,
          duration: 1.5 + Math.random() * 1.1,
          ease: "power1.in",
          onComplete: function () {
            this.targets()[0].remove();
          },
        });
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var introStarted = initLogoIntro(function () {
      initHero();
      initHeroParallaxTilt();
    });
    if (!introStarted) {
      initHero();
      initHeroParallaxTilt();
    }
    initSplitSections();
    initTileGrid();
    initTwoColLists();
    initCardsGrid();
    initStatGrid();
    initPillarList();
    initCtaBanner();
    initGenericReveal();
    initMagneticButtons();
    initEasterEgg();
  });
})();
