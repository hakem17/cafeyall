# Cafeyall.Repositioning Edit PRD (Producer, Not Brand)

**Version:** 1.0
**Status:** Draft for review
**Source document:** `Coffeeyall Website update.docx` (the "Reposition Brief")
**Supersedes (in part):** `Cafeyall_Website_Edit_PRD.md` and `Cafeyall_PRD.md`.those docs were built around an Egypt-home / Gulf-expansion narrative ("Egypt.Our Home Market", "UAE.Expansion Market"). This brief **reverses that direction**: all Gulf/expansion language comes out, and "Egyptian" comes out of marketing copy. Treat this PRD as the current instruction where the two conflict.
**Current site:** static HTML/CSS/JS, 12 pages (`en/`, `ar/`), no build step, no CMS.

---

## 1. What's actually changing

The site currently reads as a coffee **brand** ("Egyptian coffee, made for business", country-expansion map, Egypt/UAE/Saudi market cards). It needs to read as a coffee **producer/roastery** that supplies trade buyers. Two rules govern every edit below:

1. **"Egyptian" comes out** of headings, meta tags, and sales copy. It stays only where the country is a plain fact (an address, a shipping-origin note).not as a selling point.
2. **All Gulf/expansion content comes out completely**.UAE, Emirates, Saudi, Gulf, GCC, "expansion", "coming soon", "next market". No exceptions, no softened versions. The client is handling Gulf expansion in conversation, not on the site.

**Sequencing:** if the full scope can't be done in one pass, do **Sections 2, 3, and 5 (page-by-page)** first.those change how the site reads. The new **Production page** can land a week later.

**Standing rule:** anything ambiguous gets flagged, not guessed at. See §8 Open Questions.several items below already hit this.

---

## 2. Search-and-remove pass (`en/` + `ar/`, templates + meta.both languages, no exceptions)

| Search for                                | Action                                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `Egyptian`, `Egypt's`                     | Remove from headings, meta, sales copy. Keep only as a factual detail (e.g. a shipping-origin mention). |
| `UAE`, `Emirates`, `Saudi`, `Gulf`, `GCC` | Delete. If a whole section exists only to carry this (e.g. Home's Markets section), delete the section. |
| `expansion`, `expanding`, `new markets`   | Delete.                                                                                                 |
| `"coming soon"`, `"next market"`          | Delete.                                                                                                 |

**Confirmed hits in the current build** (from a repo-wide search, both languages carry the same copy so both need the pass):

- Home hero subtitle, meta description, `og:description`: "...across Egypt" / "Egyptian coffee, made for business" (`og:title`).
- Home **Section 7.Market & Expansion**: full section with Egypt/UAE/Saudi `market-card`s and an "Explore Our Markets" CTA → delete entirely (replaced per §5).
- **Footer, every page**: a "Markets" column listing Egypt / United Arab Emirates / Saudi Arabia, each linking to `export.html`, plus a tagline "An Egyptian coffee company for HORECA, wholesale, and export.built in Egypt, expanding into the region." → replace footer tagline with the exact line in §5; drop the Markets column.
- About page timeline has an "Export" entry and (per the prior PRD's own gap-analysis) Gulf-operations language that reads as present-tense.remove/rewrite per §2 rule regardless of what the old PRD said to do with it.
- Products, HORECA pages: same footer Markets block.

### Navigation

- Rename **"Export" → "Supply & Distribution"** in both the desktop nav and mobile nav, all 12 pages. Old URL (`export.html`) must keep working.see §4 (redirect), and the new page replaces it in place (`export.html` content changes, filename can stay or the brief's redirect requirement is satisfied by a same-path change.see Open Questions).
- Add **"Production"** immediately after **"About"** in both navs, all 12 pages, both languages.

---

## 3. Three technical fixes (unrelated to copy, same release)

1. **Canonical tags**: currently `https://www.cafeyall.com/...` on every page. The brief says the site is served from `coffee-yall.com`.self-referencing canonical per page, per language. **Needs a domain decision before editing**.see §8.
2. **`noindex`**: root `index.html` (`<meta name="robots" content="noindex">`).confirmed present. **Leave it in place until the copy work is done**; removing it is the last item in the release checklist, not something to do now.
3. **hreflang**: `en/*.html` already carry `hreflang="en"` self + `hreflang="ar"` alternate; need to confirm the reverse exists on every `ar/*.html` page, and add `hreflang="x-default"` (currently missing sitewide) pointing at one of the two per the site's default-language choice.
4. **While in the `<head>`**: add `og:image` / `twitter:card` tags referencing the new hero images (currently missing entirely.only `og:title`/`og:description`/`og:type` exist), and `Organization` JSON-LD schema (name, description, contact, product categories). **No review/rating schema**.none exists to mark up and none should be fabricated.

---

## 4. Images

New photography lands in numbered slots **01–13**, each with art-director-supplied alt text.use that alt text verbatim when it arrives. **If a slot's image is late, leave it empty**.do not backfill with stock café-interior or lifestyle-coffee shots; that undercuts the whole repositioning.

Slot → page mapping called out in the brief:

| Slot   | Page / placement                                                                                          |
| ------ | --------------------------------------------------------------------------------------------------------- |
| 01     | Home hero                                                                                                 |
| 02     | Home, full-width band below the new production strip                                                      |
| 03–08  | Production (new page).six process sections: Sourcing, Roasting, Blending, Packing, Quality, plus one more |
| 09     | About, next to the opening copy                                                                           |
| 10     | Supply & Distribution, top of page                                                                        |
| 11     | HORECA, top of page                                                                                       |
| 12, 13 | Products.replace the branded-packaging shots                                                              |

### Visual audit of the 20 numbered files already in `assets/images/`

I opened all 20 (`1, 2, 3, 4, 6, 7, 9–15, 17–23.png`.5, 8, 16 don't exist). **These are not usable as a drop-in for the brief's 13 alt-texted slots as-is.** They read as AI-generated stock imagery, not the art director's shot list, and several actively conflict with the repositioning:

| #   | Content                                                                                                                                                         | Verdict                                                                                                                              |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Roaster drum, close-up of beans, no branding                                                                                                                    | ✅ usable.Roasting                                                                                                                   |
| 2   | Worker inspecting pouches on a packing line, no visible branding                                                                                                | ✅ usable.Packing                                                                                                                    |
| 3   | Worker adjusting a valve on a packing line, no branding (9.7 MB.needs compression)                                                                              | ✅ usable.Packing                                                                                                                    |
| 4   | Café-counter + roastery hybrid scene, **"Coffee yall / Suits Your Moods" branding visible** on bags and signage                                                 | ❌ old brand baked in; also reads as café-lifestyle, which the brief says to avoid                                                   |
| 6   | Generic electronics/industrial factory floor, workers in orange hi-vis.not coffee-related at all                                                                | ❌ wrong industry entirely                                                                                                           |
| 7   | Rows of foil-window black pouches with beans visible, no branding                                                                                               | ✅ usable.Packing/Products                                                                                                           |
| 9   | Empty industrial ceiling/pipework, generic factory.not coffee-specific                                                                                          | ❌ too generic/off-topic                                                                                                             |
| 10  | Close-up roasted-bean texture, no branding                                                                                                                      | ✅ usable.texture/background only, not a process shot                                                                                |
| 11  | Worker walking away from roaster, **"Coffee yall" logo on t-shirt back**                                                                                        | ❌ old brand baked in                                                                                                                |
| 12  | Same worker/shirt, different angle, **"Coffee yall" logo**                                                                                                      | ❌ old brand baked in                                                                                                                |
| 13  | Hand scooping beans into a **"Coffee yall"-branded pouch**                                                                                                      | ❌ old brand baked in                                                                                                                |
| 14  | Worker at a large batch roaster, roastery hall, no branding                                                                                                     | ✅ usable.Roasting (strong)                                                                                                          |
| 15  | Warehouse worker handling burlap sacks of green coffee, no branding                                                                                             | ✅ usable.Sourcing/Storage (strong)                                                                                                  |
| 17  | Hands doing a manual pour-over/filter brew, no branding                                                                                                         | ⚠️ usable but café/brew-bar styled, not a production shot.borderline against the "no lifestyle coffee shot" rule                     |
| 18  | Two workers examining beans by hand near a roaster, **wearing shirts printed with unrelated fictitious brand text** ("Black Label", "Filter", "stimulus blend") | ❌ foreign branding visible, not ours                                                                                                |
| 19  | Stacked burlap sacks printed with **real-looking third-party marks** ("ROBCO", "Companhia Têxtil")                                                              | ❌ implies a specific named supplier/company we have no relationship with                                                            |
| 20  | Worker pouring green beans from a burlap sack into the roaster hopper, no branding                                                                              | ✅ usable.Sourcing/Roasting (strong)                                                                                                 |
| 21  | Conveyor line of **"Coffee yall"-branded pouches**                                                                                                              | ❌ old brand baked in                                                                                                                |
| 22  | Capsules with a **"Coffee yall"-branded** box                                                                                                                   | ❌ old brand baked in; also visually implies in-house capsule production, which contradicts the co-packing correction in §5 Products |
| 23  | Close-up of filling-machine nozzles, no branding                                                                                                                | ✅ usable.Packing                                                                                                                    |

**Net: 9 clean, on-brand, usable images** (1, 2, 3, 7, 10, 14, 15, 20, 23) against 13 requested slots, **1 borderline** (17), and **10 that must not be used** (4, 6, 9, 11, 12, 13, 18, 19, 21, 22).six of those specifically because they carry the old "Coffee y'all" brand, which this repositioning is moving away from, not toward.

**Open questions (see §8):**

- These files have no accompanying alt text and no numbering that maps to the brief's 01–13 slots.they appear to be a placeholder/reference set, not the art director's actual delivery. Confirm whether real photography is still incoming, or whether a subset of these 9 clean shots should be used as a stand-in until then.
- None of these are real production photos of _this_ roastery.they're generic/stock-style. If the brief's "new photography" means bespoke shoot with the actual facility, none of these 9 satisfy that; they'd only work as a temporary placeholder.
- The old-brand images (4, 11, 12, 13, 21, 22) should not be deleted blindly.confirm they're not referenced anywhere else before removing from the repo.

---

## 5. Page-by-page changes

### Home

- New H1: **"Roasted at source. Supplied to trade."**
- New sub-heading: **"Beans, blends and own-brand production for cafés, restaurants, hotels, catering companies and distributors. Sourcing, roasting, blending and packing under one roof."**
- Meta title: **"Coffeeyall.Coffee Roasting and Supply for HORECA and Trade"**
- Meta description: **"A family-owned coffee roastery supplying cafés, restaurants, hotels and distributors with beans, blends, ground coffee and own-brand production."**
- Delete the Markets section (map, country list, growth graphic) entirely.
- Replace it with a **four-block production strip** (Roasting / Packing / Storage / Quality.copy below), hero image = slot 01, and slot 02 as a full-width band further down the page.
- **Leave the product grid and the contact CTA as they are.**

### About

- Replace the opening paragraph with the "About.opening" copy below; delete the expansion paragraph entirely.
- Add the "About.ownership" line below.don't drop it; it's the line that explains why a 7-year-old business is doing marketing now.
- **Four stats stay exactly as-is**: 7+ years, 8+ origins, 120+ business customers, 20+ products.
- Slot 09 sits next to the opening copy.

### Products

- Structure unchanged.six categories stay.
- Add the "Products.formats line" copy under the grid.
- **Correction**: the Capsules entry must say capsules are produced with a co-packing partner.not made in-house. Check current Capsules copy for an implication of in-house production and fix it.
- Branded packaging shots (currently `bag-black.png` / `bag-cream.png` / `bag-kraft.png` and similar) come out; slots 12 and 13 replace them.

### HORECA

- Keep the page. Strip any Gulf/growth mentions (per §2).
- Add the "HORECA.consistency block" copy below.
- Slot 11 at the top.

### Export → Supply & Distribution

- **Do not edit in place.rebuild.** Once expansion content is stripped there's almost nothing left of the current page.
- New page is about how supply works: standing orders, wholesale volumes, distributor/importer relationships. No countries, no timeline, no map.
- Full replacement copy below (heading + intro + three blocks: Direct supply / Wholesale / Distribution partners).
- Slot 10 at the top.
- Nav label becomes "Supply & Distribution"; **old `export.html` URL must redirect** (see §8 for how, given static hosting).

### Production.new page

- Doesn't exist today; biggest content gap on the site.
- Use the HORECA page template/layout.
- Copy: "One plant, one standard" intro, then five sections in order.Sourcing, Roasting, Blending, Packing, Quality (copy below).
- Slots 03–08 live here (six slots, five listed sections.confirm the 6th placement, see §8).
- Add to nav (see §2) and to both language versions.

### Contact

- Add an **enquiry-type field** to the form: _Supply my business / Wholesale or distribution / Own-brand production / Something else._ Client wants it for routing and as an agency tracking signal.
- Remove the country selector **if it only lists expansion markets**.current build's "Country" field is a free-text input, not a market-limited dropdown; confirm before removing anything (see §8).
- Ensure the form fires a trackable event on submit (conversion tracking).check current Formspree integration (`action="https://formspree.io/f/YOUR_FORM_ID"` is still a placeholder) and add a GA4/GTM event or equivalent on successful submit.

---

## 6. Copy blocks (paste verbatim.do not trim to fit; if it doesn't fit the layout, flag it rather than editing it)

**About.opening**

> Coffeyall is a family-owned coffee roastery. For more than seven years we have sourced green coffee, roasted it in-house and supplied it to trade buyers.cafés, restaurants, hotels, catering companies, corporate accounts, wholesalers and distributors. We do not sell to consumers. Every customer is a business buying coffee to serve, resell or brand as their own.

**About.ownership**

> The business is now in its second generation and has taken on external investment, putting capacity and commercial capability behind what has, until now, grown almost entirely on referral.

**Home.production strip** (four blocks)

| Block    | Copy                                                                                                                                    |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Roasting | A 30 kg batch drum roaster on production and a 3 kg sample roaster for developing and approving blend profiles.                         |
| Packing  | Auger filling for ground coffee, weight filling for whole bean, pre-valved pouches sealed and date-coded in-house.                      |
| Storage  | Capacity for 40 tons of green coffee and 8 tons of finished goods, so supply is held against origin rather than against the next order. |
| Quality  | Head roaster, cupping table and batch logs. Every batch is profiled against an approved reference before it ships.                      |

**Products.formats line**

> Formats: 250 g and 1 kg pouches, 5 kg HORECA bags and 25 kg sacks, in whole bean, espresso, filter and Turkish grinds.

**HORECA.consistency block**

> A blend approved once is reordered against the same specification. Sourcing, roasting and packing sit in one facility under one team, so the cup your customer gets in month one is the cup they get in month twelve.

**Supply & Distribution.whole page**

Heading: _Supply built around how you operate_

Intro:

> Most of what we produce leaves the roastery on a standing arrangement rather than as a one-off order. Volumes, formats, grind profiles and delivery schedules are set per account and then held, so buying coffee becomes a routine rather than a decision that has to be made again every month.

| Block                 | Copy                                                                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Direct supply         | A standing order for daily operations, from a single site to a multi-location group. Formats and grind profiles set per account.                    |
| Wholesale             | Bulk beans, ground coffee and blends in 5 kg bags and 25 kg sacks, packed and priced for volume.                                                    |
| Distribution partners | Ongoing arrangements with distributors, importers and foodservice suppliers who carry a coffee line, including own-brand production where required. |

**Production.whole page**

Intro heading: _One plant, one standard_

> Sourcing, roasting, blending and packing happen in one facility under one team. That is why a blend approved once can be reordered against the same specification, and why changing a profile takes days rather than a change of supplier.

| Section  | Copy                                                                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sourcing | Green coffee from more than eight origins, selected against a brief rather than bought on availability. Storage capacity of 40 tons means a buying position held against origin, not against the next order. |
| Roasting | A 30 kg batch drum roaster runs production. A 3 kg sample roaster is used to develop and approve profiles before anything reaches the production line. Output is 350–400 kg roasted on a normal working day. |
| Blending | Profiles are built around a buyer's taste, preparation method and volume, approved on the sample roaster, then documented so the same result is reproducible batch after batch.                              |
| Packing  | A semi-automatic line: auger filling for ground coffee, weight filling for whole bean, pre-valved pouches sealed and date-coded in-house. Retail, HORECA and bulk formats run on the same line.              |
| Quality  | A head roaster, a cupping table and batch logs. Every production batch is profiled against an approved reference before it ships.                                                                            |

---

## 7. Release checklist (order matters)

1. Sections 2 (search-and-remove + nav) and 5 (page copy/structure), both languages.
2. Section 3 technical fixes **except** removing `noindex` on root.
3. Section 4 images as they land; leave slots empty rather than filling with stock shots.
4. Production page (can follow a week later).
5. **Last step**: remove `noindex` from the root document, once everything above is live.

---

## 8. Open questions (confirm before touching.per the brief's own "message me first" instruction)

0. **New photography is not what was expected.** Of the 20 numbered files already sitting in `assets/images/`, only 9 are clean/on-brand; 6 of the rest carry the _old_ "Coffee y'all / Suits Your Moods" branding baked into the image itself.the exact opposite direction of this repositioning.and 4 more show unrelated or third-party content. See the full table in §4. **Before any image work starts**: confirm whether real bespoke photography (with the art director's alt text) is still coming, or whether the 9 clean shots should be used as a placeholder set in the meantime. This blocks all of §4/§5's slot placements.
1. **Canonical domain**: brief says live domain is `coffee-yall.com`; current canonical/OG/hreflang tags all use `cafeyall.com`. Which is the actual production domain? This determines every canonical/hreflang/OG URL edit in §3.
2. **Export→Supply&Distribution redirect mechanism**: this is a static HTML site with no server config in the repo (no visible `.htaccess`/`_redirects`/host rules). "Keep a redirect from the old URL" needs a hosting-level answer (host redirect rule vs. a static meta-refresh/JS redirect page).which platform serves this site?
3. **13 image slots vs. 20 numbered files**: `assets/images/1.png`–`23.png` (20 files, missing 5/8/16) already exist in the repo, but the brief only defines slots 01–13. Confirm whether the extra files map to something else before wiring any of them in.
4. **Production page slot count**: brief allocates slots 03–08 (six slots) to the Production page but lists five copy sections (Sourcing, Roasting, Blending, Packing, Quality). Confirm the sixth image's placement (e.g. a header/hero shot for the page itself).
5. **Contact form fields**: current "Interested In" dropdown includes an `export` option and a free-text "Country" field. The brief asks for a new enquiry-type dropdown and to remove a country selector "if it only lists expansion markets".current Country field doesn't fit that description. Confirm whether the new enquiry-type field replaces "Interested In" (with `export` renamed) or is added alongside it, and whether "Country" should stay as a plain business-address field.
6. **Formspree endpoint**: `action="https://formspree.io/f/YOUR_FORM_ID"` is still a placeholder in the live form.flagging since conversion tracking (§5 Contact) can't be verified against a real submission until this is a real endpoint.

---

_Compiled from `Coffeeyall Website update.docx`.English/Arabic parity required on every copy change; nothing in this PRD should be applied to `en/` without the matching `ar/` edit in the same pass._
