# Cafeyall.Website Revision PRD (Brand, Content & Scope Update)

**Version:** 1.0
**Status:** Draft for review
**Source documents:** `Cafeyall Final Website.docx` ("the Brief") vs. current live build (`en/`, `ar/`, `assets/`) and the original `Cafeyall_PRD.md` (v1.0)
**Purpose:** Gap analysis between the existing built website and the client's final copy/scope brief, turned into a prioritized edit plan.

---

## 1. Executive Summary

The site already exists (6 bilingual EN/AR pages, static HTML/CSS/JS, responsive, with a contact form). The Brief is a **newer, more detailed content and scope document** that changes the brand name, rewrites most on-page copy section-by-section, adds a compliance rule about market positioning, and introduces scope items (CMS, optional pages, SEO/analytics deliverables) that were not part of the original build.

This is **not a rebuild**.it's a structured edit pass. The work breaks into four tracks, in priority order:

| Priority | Track                                                                                                                            | Why first                                                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| P0       | **Rebrand**: "Coffee Y'all" → "Cafeyall" everywhere                                                                              | Wrong brand name is on every page, every title tag, every footer, the logo alt text, and email/domain references                        |
| P0       | **Positioning compliance fix**: remove any language implying Cafeyall already operates/sells in UAE or Saudi Arabia              | About page currently states the opposite of the Brief's explicit rule.reputational/legal risk if published as-is                        |
| P1       | **Copy & structure alignment**: rewrite headlines/body copy and reorder Home page sections to match the Brief section-by-section | Brief specifies exact H1/H2 text and a 9-section Home page; current Home has different copy and is missing a dedicated Products section |
| P2       | **Scope additions**: CMS decision, optional pages, SEO/analytics deliverables, legal pages                                       | New requirements not in original build; some need a client decision before work starts (see §7)                                         |

---

## 2. P0.Rebrand: "Coffee Y'all" → "Cafeyall"

Every current page uses the brand name **"Coffee Y'all"**. The Brief's brand is **"Cafeyall"**. This must be fixed sitewide, in both languages, including:

- `<title>` tags and `<meta name="description">` on all 12 pages (6 EN + 6 AR)
- Header logo `alt` text and `aria-label` ("Coffee Y'all.Home")
- Footer brand name, tagline, copyright line ("© 2026 Coffee Y'all. All rights reserved.")
- Footer sub-line "Suits Your Moods".not in the Brief at all; confirm whether to keep, replace, or drop
- Any body copy that names the brand (e.g. About page: "Coffee Y'all started in Egypt…")
- Email placeholders (`info@coffeeyall.com`).update domain/handle once the client confirms a real address (see §7)
- The actual **logo image file** (`assets/images/logo.png`).needs a new asset if "Cafeyall" is a different visual logo, not just an alt-text change
- `index.html` root redirect page (`<title>Coffee Y'all</title>`, `<noscript>` text)

**Action:** global find/replace across `en/`, `ar/`, `index.html`, plus a design check on the logo asset itself.

---

## 3. P0.Positioning Compliance Fix (UAE/Saudi claims)

The Brief is explicit and repeated (§2, §9 Export page, §19 Dummy Brand Content):

> "Do not imply that Cafeyall currently has established UAE or Saudi Arabia operations, customers, offices, distributors, or market share unless verified."

**Current violation found** in `en/about.html` (and presumably `ar/about.html`):

> "Today, that same standard extends beyond Egypt. As demand grew from partners across the Gulf, Coffee Y'all built the export, wholesale, and private-label capability needed to **serve the UAE and Saudi Arabia**…"

This reads as an active, established Gulf operation.the opposite of the Brief's required framing (Egypt = established home market; UAE/Saudi = future expansion only). Needs rewriting to match the Brief's language pattern, e.g. "Egypt.Our Home Market" / "UAE.Expansion Market" / "Saudi Arabia.Expansion Market" used consistently on Home, About, and Export pages.

**Action:** audit all copy (both languages) for present-tense claims about UAE/Saudi operations, customers, or distribution and rewrite to future/aspirational framing. Apply the Brief's exact market labels (§5 Section 7, §9 Markets) consistently across Home, About, and Export pages.

Also per Brief §19: no fabricated testimonials, customer logos, certifications, awards, or named partnerships anywhere on the site.confirm none currently exist (spot-checked pages show none, but re-check Products/HORECA/Export before launch).

---

## 4. P1.Page-by-Page Copy & Structure Alignment

### 4.1 Home page

Brief specifies **9 sections in a fixed order**; current Home has **7**, in a different order, with different headlines and no dedicated Products section.

| #   | Brief section                                                                                          | Current site                                                                                                                             | Gap                                                                 |
| --- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Hero.H1 "EGYPTIAN COFFEE, MADE FOR BUSINESS."                                                          | Hero.H1 "Coffee, Sourced and Supplied at Scale"                                                                                          | Rewrite headline/subtitle/buttons per Brief                         |
| 2   | About.H2 "COFFEE FROM EGYPT. MADE FOR YOUR BUSINESS." + "Discover Cafeyall" CTA, 2-col image+text      | Intro paragraph, no heading, no CTA, no image                                                                                            | Rebuild as proper section per Brief                                 |
| 3   | What We Do.H2 "MORE THAN COFFEE." (4 items: Coffee Products, HORECA, Wholesale, Export & Distribution) | "Three Ways We Support Your Business" (3 cards: Products, HORECA, Export)                                                                | Add missing **Wholesale** card; rewrite heading/subtitle            |
| 4   | **Products**.H2 "OUR COFFEE", category list, "View All Products" CTA, card CTA "Request Information"   | **Missing as a distinct section**.products are only implied via the "What We Do" card                                                    | **Add new section**                                                 |
| 5   | HORECA.H2 "COFFEE SOLUTIONS FOR YOUR BUSINESS", customers + solutions lists                            | Not present as own Home section (only via What-We-Do card)                                                                               | **Add new section**                                                 |
| 6   | Numbers.H2 "CAFEYALL IN NUMBERS": 7+ / 8+ / 120+ / 20+                                                 | Present, different numbers (10+ / 500+ / 3 / 200+), different labels                                                                     | Replace figures + labels (see §4.4)                                 |
| 7   | Market & Expansion.H2 "BUILT IN EGYPT. EXPANDING INTO THE REGION."                                     | Present as "Our Markets" / "Serving Businesses Across the Region"                                                                        | Rewrite heading + copy to match Egypt/UAE/Saudi framing in §3 above |
| 8   | Why Cafeyall.H2 "MORE THAN COFFEE. A PARTNERSHIP." (Quality, Reliability, Flexibility, Partnership)    | Present as "Why Coffee Y'all" with 4 different labels (Consistent Quality, Regional Reach, HORECA Expertise, Reliable Export Capability) | Rewrite heading + 4 pillars to match Brief wording                  |
| 9   | Final CTA.H2 "LOOKING FOR A COFFEE PARTNER?"                                                           | Present as "Ready to talk business?"                                                                                                     | Rewrite heading/copy per Brief                                      |

**Note:** the Brief's "What We Do" (section 3) and "Products" (section 4) are two separate sections with overlapping content.current site collapsed them into one. Recommend keeping them distinct as the Brief specifies, since section 4 doubles as the entry point to the product catalogue.

### 4.2 About Us page

- H1 should be "FROM EGYPT, WITH A PASSION FOR COFFEE." (currently "Our Story")
- Needs explicit **Our Story / Mission / Vision / Values** structure.current page has Mission/Vision cards but should confirm Values section exists and matches Brief wording (Quality, Consistency, Partnership, Flexibility)
- **Add "Our Journey" section** (5-step timeline: Egypt → HORECA → Export → UAE → Saudi Arabia).not currently on the page
- Fix the UAE/Saudi claim per §3 above

### 4.3 Products page

- Current 6 category cards (Espresso Blends, Specialty Coffee, Single Origin, Coffee Beans, Ground Coffee, Capsules) **already match** the Brief's category list.good, keep.
- Brief adds a **"Custom Blends"** section below the grid (H2 "YOUR BUSINESS. YOUR BLEND.", CTA "Talk to Our Team").currently missing, add it.
- Card CTA should read **"Request Information"** consistently (currently "Inquire →").standardize per Brief §22 (avoid multiple CTA labels for the same action).
- If CMS is approved (see §7), each product card needs the richer field set from Brief §12 (origin, roast/profile, available formats, gallery, SEO fields) rather than static hardcoded cards.

### 4.4 Home + About stats.numbers to update

| Stat  | Current                    | Brief (illustrative placeholder) |
| ----- | -------------------------- | -------------------------------- |
| Years | 10+ Years in Business      | 7+ Years of Experience           |
| .     | 500+ Tons Roasted Annually | 8+ Coffee Origins                |
| .     | 3 Markets Served           | 120+ Business Customers          |
| .     | 200+ Business Partners     | 20+ Coffee Products              |

Brief explicitly flags its own figures as **"illustrative placeholder figures... replace them with verified figures before launch."** Current site already has `TODO: confirm real figure` comments.keep that pattern, just swap in the Brief's placeholder set (or real figures if the client has since provided them) and keep the TODO markers until verified.

### 4.5 HORECA page

- Current customer list to confirm includes Brief's full set: Cafés, Hotels, Restaurants, Catering, **Corporate, Distributors** (current page start showed Cafés/Hotels/Restaurants/Catering only in the intro.verify the full 6-item list is rendered).
- Solutions list (Coffee Supply, Custom Blends, Private Label, Equipment, Training).confirm matches; current page shows Coffee Supply present, verify remaining 4.
- **Add Wholesale sub-section** (H2 "BUILT FOR YOUR BUSINESS", CTA "Request Wholesale Information") if not already present.
- **Add Final CTA section** (H2 "LET'S BUILD YOUR COFFEE PROGRAM.", CTA "Request a Consultation") if not already present.

### 4.6 Export page

- Confirm H1 "FROM EGYPT TO THE REGION" and subtitle match.
- Confirm Markets, Export Solutions (Wholesale, HORECA, Private Label, Distribution), and "Who We Work With" (Distributors, Importers, HORECA Suppliers, International Buyers) sections exist.
- Final CTA should be "Become a Partner".confirm this exact label is used (not a variant).
- Re-check for the same UAE/Saudi overreach issue flagged in §3.Export is the page most likely to accidentally overstate regional presence.

### 4.7 Contact page

Current form has: Name*, Company, Email*, Phone, Country, **Area of Interest** (product categories + HORECA + Export), Message\*.

Brief specifies: Name*, Company*, Email*, Phone*, Country*, **Business Type** (Café/Restaurant/Hotel/Catering/Distributor/Retail/Corporate/Other), **Interested In** (HORECA/Wholesale/Export/Private Label/Products/Custom Blend), Message*.

Gaps:

- **Company, Phone, Country are optional today but must be required** per Brief.
- **Missing "Business Type" field entirely**.needs to be added as a new dropdown.
- **"Area of Interest" dropdown has the wrong option set**.currently lists product categories; Brief wants business-line categories (HORECA, Wholesale, Export, Private Label, Products, Custom Blend). Rename field to "Interested In" and replace options.
- Submit label "Send Inquiry" already matches Brief.keep.
- Confirmation message should read exactly: _"Thank you for contacting Cafeyall. Our team will get back to you shortly."_.update `data-success-text` and rebrand.
- Lead capture should also store **Page Source and UTM parameters** where possible (Brief §11).check whether the current Formspree setup captures these, or whether hidden fields need to be added to the form.

---

## 5. Global / Sitewide Elements

- **Navigation** (Home | About Us | Products | HORECA | Export, header CTA "Get in Touch") already matches the Brief.no structural change needed, just the rebrand.
- **Footer**: rebrand tagline and links; confirm "Markets We Serve" section (Egypt/UAE/Saudi) stays consistent with the compliance framing in §3.
- **Primary CTAs**.Brief §22 lists a fixed CTA vocabulary: _Get in Touch, Explore Products, Request Information, Explore HORECA, Become a Partner, Request a Consultation._ Audit every button/link sitewide and standardize wording (e.g. Products page currently uses "Inquire →" instead of "Request Information").
- **Design direction** (modern/clean/warm, 70/30 visual-to-text ratio, large photography).current build already follows this direction; no action needed beyond continuing to source strong coffee/HORECA photography per Brief §18 (avoid generic stock photos).

---

## 6. Arabic (`ar/`) parity

Every change above must be mirrored in the Arabic version of each page. Because the Arabic pages were built from the same template as English, expect the same gaps (brand name, missing Home sections, stats, contact form fields, About page compliance issue). Treat `ar/` as an equal-priority parallel track, not an afterthought.do not ship an EN-only revision.

Also confirm technical bilingual requirements from Brief §13 are actually in place: `hreflang` tags between EN/AR equivalents, RTL layout correctness (not just `dir="rtl"` on `<html>` but genuinely mirrored spacing/icons), and that Arabic typography renders well (current font stack is Fraunces/Inter.confirm an Arabic-appropriate face is loaded on `ar/` pages, since Latin webfonts won't cover Arabic glyphs).

---

## 7. Scope Additions Requiring a Client Decision

The Brief introduces requirements beyond the original v1.0 PRD's static-site scope. These need a decision before work starts, not mid-build:

| Item                                    | Brief requirement                                                                        | Conflict / open question                                                                                                                                                                                                                                                                                  |
| --------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CMS**                                 | Products, blog/articles, and general homepage content should be CMS-editable (Brief §12) | Original PRD (v1.0) explicitly decided **no CMS, static HTML only**. This is a direct scope conflict.confirm with client whether they now want a lightweight headless CMS (e.g. for products/stats) or whether "CMS-driven" in the Brief is aspirational language that can stay static with manual edits. |
| **Blog / Insights**                     | Listed as optional page #7                                                               | Confirm in/out of scope for this round.                                                                                                                                                                                                                                                                   |
| **Individual product pages**            | Optional page #8                                                                         | Currently products only have card-level detail; confirm if dedicated per-product pages are needed now or later.                                                                                                                                                                                           |
| **Privacy Policy / Terms & Conditions** | Optional pages #9–10                                                                     | Recommend including at minimum a basic Privacy Policy given the contact form collects personal data (GDPR/consumer-protection hygiene), even if legally lightweight.                                                                                                                                      |
| **Thank You page**                      | Optional page #11                                                                        | Currently the form shows an inline success message; confirm whether a dedicated `/thank-you` page is wanted (useful for conversion tracking in GA4).                                                                                                                                                      |
| **CRM integration**                     | "Connect forms to CRM and/or company email" (Brief §11)                                  | Current form posts to a placeholder Formspree endpoint. Confirm real endpoint/CRM (HubSpot, Zoho, etc.) or keep email-only.                                                                                                                                                                               |
| **Real contact details**                | N/A                                                                                      | `info@coffeeyall.com` and a blank phone number are placeholders.needed before rebrand + launch.                                                                                                                                                                                                           |

**Recommendation:** treat P0/P1 (rebrand + compliance + copy alignment) as immediately actionable regardless of these decisions, and gate P2 items on client answers.

---

## 8. SEO, Analytics & Performance Deliverables (net-new vs. original build)

Brief §14–17 lists deliverables not confirmed present in the current build. Audit and add as needed:

- [ ] XML sitemap (`sitemap.xml`) and `robots.txt`.**not found in project root today**
- [ ] Canonical tags on every page
- [ ] `hreflang` tags linking EN ⇄ AR equivalents
- [ ] Open Graph metadata (title/description/image) per page
- [ ] Google Analytics 4 property + tracking snippet
- [ ] Google Search Console verification + sitemap submission
- [ ] Event tracking: form submissions, CTA clicks, product inquiry clicks, contact page visits, nav clicks
- [ ] Image optimization pass: WebP/modern formats, lazy loading, compressed sizes
- [ ] SSL confirmation on production domain

---

## 9. Suggested Execution Order

1. **P0a**.Rebrand sweep across all 12 pages + root redirect + logo asset (mechanical, low-risk, do first).
2. **P0b**.Compliance fix on About/Export/Home market-positioning copy (both languages).
3. **P1**.Home page restructure to 9 sections; About "Our Journey" addition; Contact form field changes; Products "Custom Blends" section; CTA-label standardization sitewide.
4. **P1-AR**.Mirror all of the above into `ar/`.
5. **P2**.Resolve open decisions in §7, then implement whichever scope items are approved (CMS, optional pages).
6. **P2**.SEO/analytics/legal deliverables from §8.
7. **QA pass**.cross-browser/responsive check, EN/AR parity check, form submission test (including new required fields and new dropdown options), broken-link check after nav/CTA edits.

---

## 10. Acceptance Criteria

- No instance of "Coffee Y'all" remains anywhere in source, visible copy, meta tags, or asset alt text, in either language.
- No page implies Cafeyall currently operates, sells, or has customers/distributors in the UAE or Saudi Arabia.
- Home page contains all 9 Brief sections in the specified order, with Brief-matching headlines.
- Contact form collects Name, Company, Email, Phone, Country (all required), Business Type, Interested In, Message, and submits a confirmation message naming Cafeyall.
- All primary CTAs sitewide use only the six approved labels from Brief §22.
- EN and AR versions are at content parity for every change above.
- Every open item in §7 has an explicit client answer logged before P2 work begins.

---

_Cafeyall.Website Revision PRD · v1.0 · based on `Cafeyall Final Website.docx`_
