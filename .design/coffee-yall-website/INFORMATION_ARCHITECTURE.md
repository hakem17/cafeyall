# Information Architecture: Coffee Y'all Website

## Site Map

Static HTML, no framework, no server routing. Two parallel language trees plus one shared assets tree and a root redirector.

- Root redirector `/index.html`.no visible content; detects `navigator.language`, redirects to `/en/index.html` (default) or `/ar/index.html`
- English `/en/`
  - Home `/en/index.html`
  - About Us `/en/about.html`
  - Products `/en/products.html`
  - HORECA `/en/horeca.html`
  - Export `/en/export.html`
  - Contact `/en/contact.html`
- Arabic `/ar/`
  - Home `/ar/index.html`
  - About Us `/ar/about.html`
  - Products `/ar/products.html`
  - HORECA `/ar/horeca.html`
  - Export `/ar/export.html`
  - Contact `/ar/contact.html`
- Shared assets (not user-facing routes)
  - `/assets/css/styles.css`.one shared stylesheet, RTL handled via logical properties + a `[dir="rtl"]` override block, not a separate stylesheet
  - `/assets/js/main.js`.nav toggle, form validation, scroll header state (shared, language-agnostic)
  - `/assets/images/`.logo, product bag photos, beans texture (shared across both languages)

Every EN page and its AR counterpart share the same filename stem (`about.html` in both trees) so the language switcher can do a simple path swap (`/en/` ⇄ `/ar/`) without a lookup table.

## Navigation Model

- **Primary navigation** (5 items, max.matches PRD §6): Home | About Us | Products | HORECA | Export. "Contact" is deliberately _not_ in the primary nav list as a plain link.it's elevated to the persistent header CTA instead ("Get in Touch"), so the site's single most important action isn't just one of six equal-weight links.
- **Utility navigation**: Language switcher (EN / AR text toggle, top-right of header, always visible) + the "Get in Touch" CTA button (top-right, styled distinctly from the switcher.CTA is filled/gold, switcher is a plain text toggle).
- **Secondary navigation**: None.each page is a single scrolling document with in-page anchor sections (per PRD's "smooth in-page navigation/scrolling"), not sub-navigated. HORECA and Export each end in their own page-specific CTA (per PRD §5) in addition to the global header CTA.
- **Mobile navigation**: Hamburger icon (top-right, replaces the horizontal nav at <900px). Tapping it opens a full-screen overlay: the 5 nav links stacked, the language switcher, and the "Get in Touch" CTA.in that order, largest tap targets last so the CTA is the final, most prominent thing a mobile visitor sees before leaving the menu.
- **Footer navigation** (all pages): Logo + one-line positioning statement, the same 5 primary links repeated, a "Markets We Serve" list (Egypt / UAE / Saudi Arabia, linking to Export), contact snippet (email/phone placeholders, TODO-marked), language switcher repeated, small legal line. Footer is the IA's safety net.anyone who scrolls to the bottom of any page can still get anywhere.

## Content Hierarchy

### Home (`/en/index.html`)

1. **Hero**.headline + subhead establishing "regional B2B coffee supplier," primary CTA ("Get in Touch") and secondary CTA ("Explore Products"), product bag photo as visual anchor.this is the 3-second pitch.
2. **Short intro**.2–3 sentences: who Coffee Y'all is, Egypt roots, GCC expansion. Sets context before asking the visitor to absorb anything else.
3. **What We Do** (3 cards: Coffee Products, HORECA, Export & Distribution).the visitor's first branching point; each card links to its full page.
4. **Company statistics**.credibility signal, placed after "what we do" so the numbers have context (years/capacity/markets.placeholders, TODO-marked).
5. **Our Markets** (Egypt / UAE / Saudi Arabia).reinforces regional credibility, links to Export for depth.
6. **Why Coffee Y'all**.differentiation/trust content, comes late because it's persuasion for someone already engaged, not a hook.
7. **Final CTA banner**."Get in Touch," last thing before the footer, catches anyone who scrolled the whole page without converting.

### About Us (`/en/about.html`)

1. **Our Story**.narrative hook, establishes founding/Egypt origin.
2. **Mission** / **Vision**.short, paired side-by-side on desktop (stacked on mobile).
3. **Values**.3–4 value cards, reinforces trustworthiness.
4. **Coffee Y'all in Numbers**.same stat-block component as Home but can carry a slightly different/expanded number set if available later.
5. **CTA banner**.generic "Get in Touch," closing every page consistently.

### Products (`/en/products.html`)

1. **Intro line**.one sentence reiterating "for business inquiries only, not direct purchase" (sets expectation immediately, avoids confused e-commerce intent).
2. **6 product category cards** (Espresso Blends, Specialty Coffee, Single Origin, Coffee Beans, Ground Coffee, Capsules).the core content of the page, grid layout.
3. **CTA banner**."Inquire About Our Products," links to Contact with Area of Interest pre-selected (see User Flows).

### HORECA (`/en/horeca.html`)

1. **Intro**.names the target audience explicitly (Cafés, Hotels, Restaurants, Catering) so visitors self-identify immediately.
2. **5 service cards** (Coffee Supply, Custom Blends, Private Label, Equipment, Training).
3. **Page-specific CTA**: "Talk to Our HORECA Team".distinct button copy from the generic CTA, links to Contact with Area of Interest = "HORECA Services."

### Export (`/en/export.html`)

1. **Intro**: "From Egypt to the Region".narrative framing before the capability list.
2. **Capability list**: Export capabilities, Wholesale, Private Label, Distribution (4 items.can reuse the service-card component from HORECA for visual consistency).
3. **Markets block**: Egypt / UAE / Saudi Arabia.same component as Home's "Our Markets," but this is its canonical/detailed home; Home's version links here.
4. **Page-specific CTA**: "Become a Partner".links to Contact with Area of Interest = "Export/Distribution Partnership."

### Contact (`/en/contact.html`)

1. **Form**.Name, Company, Email, Phone, Country, Area of Interest, Message, "Send Inquiry" submit button. This _is_ the page; everything else is secondary.
2. **Direct contact info** (email/phone, placeholder).for visitors who prefer not to use a form.
3. **Markets served reminder**.small trust-reinforcement, not a distraction from the form.

No CTA banner at the bottom of Contact.the page's entire purpose is already the CTA.

## User Flows

### Primary conversion flow: "Business inquiry from any entry point"

1. Visitor lands on any page (Home, or deep link from search/referral to Products/HORECA/Export).
2. Visitor reads page content, self-identifies their need (product interest, HORECA service, or export partnership).
3. Visitor clicks a CTA:
   - From Products page card → Contact, with Area of Interest pre-selected to that product category via URL query param (`/en/contact.html?interest=espresso-blends`)
   - From HORECA CTA → Contact, `?interest=horeca`
   - From Export CTA → Contact, `?interest=export`
   - From header "Get in Touch" (any page) → Contact, no pre-selection (defaults to first/blank option)
4. Contact page JS reads the `interest` query param on load and pre-selects the matching `<option>` in the Area of Interest dropdown (progressive enhancement.form works fine without JS, just without the pre-fill).
5. Visitor fills required fields, submits.
6. Client-side validation passes → form POSTs to Formspree.
   - If validation fails → inline error shown under the offending field, focus moves to first invalid field, submission blocked.
7. Successful submission → inline success message replaces the form (via `fetch()` + `preventDefault()`, not a full-page redirect)."Thank you, we'll be in touch" in the visitor's current language.

### Secondary flow: "Language switch mid-browse"

1. Visitor is on any AR or EN page.
2. Visitor clicks the language switcher in the header.
3. Browser navigates to the exact equivalent page in the other language tree (same filename, other folder).visitor does _not_ get bounced to that language's homepage, preserving context.
4. If the visitor had a `?interest=` query param on Contact, the switcher preserves it across the swap (link is constructed with the current query string intact).

### Tertiary flow: "First-time visitor, unknown language preference"

1. Visitor navigates to the bare domain root `/`.
2. `/index.html` JS checks `navigator.language`; if it starts with `ar`, redirect to `/ar/index.html`; otherwise redirect to `/en/index.html`.
3. This redirect is instant (no visible splash screen) and only fires from the bare root.every other URL is language-explicit and never redirects.

## Naming Conventions

| Concept                        | Label in UI (EN)          | Label in UI (AR)                                                            | Notes                                                                                                        |
| ------------------------------ | ------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Primary conversion action      | "Get in Touch"            | "تواصل معنا"                                                                | Used in header CTA everywhere; do not vary the wording site-wide                                             |
| HORECA-specific CTA            | "Talk to Our HORECA Team" | "تواصل مع فريق الخدمات"                                                     | Only on HORECA page                                                                                          |
| Export-specific CTA            | "Become a Partner"        | "كن شريكًا"                                                                 | Only on Export page                                                                                          |
| Contact form submit            | "Send Inquiry"            | "إرسال الطلب"                                                               | Per PRD §5, do not relabel as "Submit"                                                                       |
| Product categories page        | "Products"                | "منتجاتنا"                                                                  | Not "Shop" or "Catalog".avoids e-commerce framing                                                            |
| HORECA page                    | "HORECA"                  | "الخدمات الفندقية" (HORECA kept as loanword/acronym alongside Arabic gloss) | Industry-standard acronym, kept untranslated in nav even on AR pages, with a short Arabic gloss in body copy |
| Business customer, generically | "partner" / "business"    | "شريك" / "عميل تجاري"                                                       | Never "customer" in the retail sense, never "user"                                                           |

## Component Reuse Map

| Component                              | Used on                                                                       | Behavior differences                                                                                                                                                      |
| -------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header (nav + language switcher + CTA) | All 12 pages                                                                  | Identical everywhere; only the `dir` attribute and link labels change between EN/AR                                                                                       |
| Footer                                 | All 12 pages                                                                  | Identical everywhere                                                                                                                                                      |
| Hero (full, two-column)                | Home only                                                                     | Larger, includes both primary and secondary CTA                                                                                                                           |
| Page banner (hero variant, shorter)    | About, Products, HORECA, Export, Contact                                      | Single-column, headline + one-line subhead, no product image                                                                                                              |
| Stat block                             | Home, About                                                                   | Same component; About may show a superset of numbers                                                                                                                      |
| Category/service card                  | Products (6), HORECA (5), Export (4, reusing service-card visual style)       | Card click target differs: Products cards deep-link to Contact with a query param, HORECA/Export cards are informational-only (page-level CTA handles conversion instead) |
| Market card                            | Home ("Our Markets," 3 cards, brief), Export ("Markets," same 3, more detail) | Export version includes more copy per market; Home version links to Export                                                                                                |
| CTA banner                             | Home, About, Products (all as page-closer)                                    | Copy varies per page; HORECA/Export use a page-specific CTA banner instead of the generic one                                                                             |
| Contact form                           | Contact only                                                                  | N/A                                                                                                                                                                       |
| Mobile nav overlay                     | All 12 pages (triggered <900px)                                               | Identical everywhere                                                                                                                                                      |

## Content Growth Plan

This is a fixed 6-page/12-file informational site with no CMS (explicitly out of scope per the brief).no pagination, filtering, or search is needed at launch. The only anticipated growth vectors:

- **Company statistics**: placeholder numbers get swapped for real ones in place.no structural change, just content edit.
- **Product categories**: if a 7th category is ever added, the Products grid degrades gracefully (3-column grid simply gets an uneven last row; no layout rework needed up to ~9 categories before a redesign is warranted).
- **Additional markets**: if a 4th market (e.g. Kuwait, Jordan) is added, the market-card component repeats identically; the 3-card layout was chosen as a floor, not a hard cap.
- Should the client eventually want a blog/news section or careers page, that would be a new IA pass, not an extension of this one.explicitly out of scope per the brief.

## URL Strategy

- Pattern: `/<lang>/<page-slug>.html`.`lang` is `en` or `ar`, `page-slug` is one of `index`, `about`, `products`, `horeca`, `export`, `contact`.
- Dynamic segments: none (fully static filenames.no server-side routing exists).
- Query parameters: `?interest=<slug>` on `contact.html` only, used purely as a progressive-enhancement pre-fill hint for the Area of Interest dropdown. Valid values match the dropdown's option values exactly (e.g. `espresso-blends`, `specialty-coffee`, `single-origin`, `coffee-beans`, `ground-coffee`, `capsules`, `horeca`, `export`, `other`). Unrecognized or missing values simply leave the dropdown at its default/blank state.never an error.
- No trailing slashes, no extensionless URLs (plain static hosting assumption.`.html` kept explicit for maximum host compatibility per PRD's "simple static hosting" requirement).
