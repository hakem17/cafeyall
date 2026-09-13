# Design Brief: Coffee Y'all Corporate Website

## Problem

A B2B buyer.a café owner in Cairo, a hotel F&B manager in Dubai, a distributor scouting new suppliers in Riyadh.needs to quickly answer three questions about an unfamiliar coffee supplier: _Are they credible? Can they supply what I need, at the volume I need? How do I start a conversation with them?_ Right now there is no way to answer any of that about Coffee Y'all online. A consumer-facing coffee brand with playful packaging gives the wrong first impression to someone evaluating a wholesale/export partner.it reads as retail, not trade.

## Solution

A fast, static 6-page bilingual (EN/AR) site that reframes Coffee Y'all as a serious regional coffee supplier: clear product categories, an explicit HORECA service offering, explicit export/wholesale capability across Egypt/UAE/Saudi Arabia, and one obvious path to start a business conversation (the contact form) from anywhere on the site. The existing brand identity (dark charcoal + gold, the wordmark) is preserved for recognition, but the _voice_ shifts from consumer-playful to trade-confident.

## Experience Principles

1. **Trade-serious over retail-cute**.Every page should read like it's speaking to a procurement decision-maker, not a coffee-shop customer. Drop consumer-facing playfulness ("Suits Your Moods") from primary content; keep it, if at all, as a small footer easter egg.
2. **One CTA, everywhere**.No matter which page a visitor lands on, "Get in Touch" / "Talk to Our HORECA Team" / "Become a Partner" should be reachable within one scroll or one click. Business inquiries are the only KPI that matters (PRD §11); the site should never let a qualified visitor get lost without a path to contact.
3. **Photography-honest, not photography-dependent**.Only two real product photos and one texture exist. The design must look intentionally minimal/editorial with what's real (bold color blocks, large type, coffee-bean texture, product bags as hero elements) rather than faking stock-photo abundance or leaving obvious gaps where "real" photography should go.

## Aesthetic Direction

- **Philosophy**: Editorial trade-corporate.closer to a specialty import/export company's site (think a premium spice or specialty-foods exporter) than a coffee-shop site. Bold, confident, dark-and-gold, generous whitespace, large serif/display headlines paired with a clean grotesk for body and UI.
- **Tone**: Warm but authoritative. Confident, not corporate-sterile; premium, not playful.
- **Reference points**: Specialty export/B2B sites for premium food & beverage goods; dark-mode-first product sites (e.g. premium spirits, specialty roasters selling wholesale); the existing packaging's black/gold palette as the anchor.
- **Anti-references**: Generic light-and-blue "SaaS corporate" template look; e-commerce coffee-shop sites (product grids with "Add to Cart," star ratings, price tags); the Black Friday retail promo asset in `images/01` (wrong language, wrong register, wrong purpose.excluded entirely).

## Existing Patterns

No existing codebase.this is a greenfield build. Starting vocabulary comes from brand assets only:

- **Typography**: Logo uses a bold, rounded high-contrast display serif (custom lettering, not a standard web font.will need a close Google Fonts match, e.g. **Fraunces** or **Bricolage Grotesque** for display, paired with **Inter** or **IBM Plex Sans** for body/UI). Arabic pairing: **Cairo** or **IBM Plex Sans Arabic** for body, **El Messiri** or **Rakkas**-weight-appropriate display for Arabic headlines (final pick during Design Tokens phase.needs a face with real weight range, not novelty).
- **Colors**: Derived from packaging.near-black charcoal (`#1a1a1a`–`#141414` range), warm gold/amber accent (`#c9962f`–`#d4a53a` range, from the "Premium Quality" bag's orange accents), off-white/cream backgrounds for light sections. Exact values finalized in Design Tokens phase.
- **Spacing**: None established.will be defined fresh in Design Tokens (likely an 8px base scale).
- **Components**: None exist. First components: header/nav (with language switcher + persistent "Get in Touch" CTA), footer, hero section, stat block, card (product/service), CTA banner, contact form.

## Component Inventory

| Component              | Status | Notes                                                                                                                             |
| ---------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Header / nav           | New    | Logo, 5 nav links, persistent "Get in Touch" CTA, hamburger on mobile, language switcher (EN ⇄ AR)                                |
| Footer                 | New    | Logo, nav links, contact snippet, markets served, small legal line                                                                |
| Hero section           | New    | Reusable across pages with page-specific heading/subhead; Home hero is the primary one, others are shorter "page banner" variants |
| Stat block             | New    | Row of 3–4 numbers (placeholder values, TODO-commented).used on Home and About                                                    |
| Product/service card   | New    | Reused for Products (6 categories) and HORECA (5 services) grids                                                                  |
| Market card            | New    | Egypt / UAE / Saudi.used on Home and Export                                                                                       |
| CTA banner             | New    | Full-width closing banner with heading + button, reused at bottom of every page                                                   |
| Contact form           | New    | Name, Company, Email, Phone, Country, Area of Interest (dropdown), Message; client-side validation; posts to Formspree            |
| Language switcher      | New    | Simple link swap between `/en/<page>.html` and `/ar/<page>.html` equivalents                                                      |
| Mobile nav (hamburger) | New    | Slide-in or full-screen overlay menu, vanilla JS toggle                                                                           |

## Key Interactions

- **Nav → mobile menu**: Tapping the hamburger icon toggles a full-screen (or slide-in) overlay with nav links + CTA; tapping a link or the close icon dismisses it. No JS framework.plain `classList.toggle`.
- **Language switcher**: Clicking "AR"/"EN" navigates to the equivalent page in the other language folder (e.g. `/en/products.html` → `/ar/products.html`), preserving the current page context. No content swap in place.
- **Contact form submit**: Client-side validation fires on submit (required fields, email format regex) before the native POST to Formspree; invalid fields get an inline error message and a focus ring; on successful submit, Formspree redirects to a simple "Thank you" confirmation state (either a redirect param to a thank-you page or an inline success message if using AJAX fetch.plain `fetch()` + success message is preferred to avoid a full redirect page).
- **Scroll-triggered nav state**: Header may adopt a solid background after scrolling past the hero (subtle, CSS `IntersectionObserver` or scroll-position class toggle).nice-to-have, not required.
- **Card hover (desktop)**: Product/service/market cards get a subtle lift/border-color shift on hover to signal they're informational anchors (not clickable to a product detail page, per PRD's "no e-commerce" scope, unless a card links to a relevant section like Products→Contact).

## Responsive Behavior

- **Breakpoints**: Mobile (< 640px), Tablet (640–1024px), Desktop (> 1024px).standard three-tier.
- **Nav**: Full horizontal nav + CTA on desktop/tablet-landscape; collapses to hamburger below ~900px (HORECA/Export nav labels are long.test wrap before that point).
- **Hero**: Two-column (text + product bag image) on desktop collapses to stacked single-column on mobile, image first or text first depending on page (text-first for pages without strong imagery).
- **Cards grids**: 3-column (Products: 6 items = 2 rows of 3; HORECA: up to 3 per row) on desktop → 2-column on tablet → 1-column stacked on mobile.
- **Stat block**: Horizontal row on desktop/tablet → 2x2 grid or stacked on mobile depending on stat count.
- **RTL**: Arabic pages mirror the entire layout (`dir="rtl"` at `<html>` level).nav order, card reading order, form label alignment, icon directionality (e.g. arrow icons must flip) all handled via logical CSS properties (`margin-inline-start` etc.) rather than manually mirrored per breakpoint.

## Accessibility Requirements

- Color contrast: body text ≥ 4.5:1 against its background at all times (verify gold-on-charcoal and charcoal-on-cream combinations specifically.gold accents are often used for large text/buttons only, not body copy, to stay safe).
- All images (including the two product bag photos and beans texture) get descriptive `alt` text in both languages.
- Full keyboard navigability: visible focus states on all interactive elements (nav links, form fields, buttons, language switcher, hamburger toggle); logical tab order; mobile menu traps focus while open and returns focus to the toggle on close.
- Form: every input has an associated `<label>`, required fields marked with `aria-required`, validation errors announced via `aria-describedby` + `role="alert"` on the error text, not color alone.
- Semantic HTML throughout (`<nav>`, `<header>`, `<main>`, `<footer>`, heading hierarchy starting at one `<h1>` per page).doubles as the PRD's SEO requirement.
- `lang` and `dir` attributes correctly set on every page's `<html>` tag per language.

## Out of Scope

- Any e-commerce functionality: cart, checkout, pricing, "Add to Inquiry," product detail pages with SKUs.
- User accounts, login, or any personalization.
- CMS or admin panel of any kind.all content is hand-edited in HTML.
- Real company statistics, production capacity figures, or client logos.placeholders only, clearly TODO-marked, pending real data from the client.
- Real photography beyond the two product bag shots and one beans texture already supplied.no stock photo sourcing, no AI-generated "fake facility" imagery.
- The `images/01` Black Friday retail promo asset.excluded as off-brand-register for this site.
- Blog, news, or careers pages.not in the PRD's 6-page sitemap.
- Multi-currency, multi-region pricing, or shipping calculators.
- Analytics/tag-manager integration (can be added later; not blocking launch).
