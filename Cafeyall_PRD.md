# Cafeyall.Product Requirements Document (PRD)

**Version:** 1.0
**Status:** Draft for review
**Site Type:** Corporate / B2B website.no e-commerce
**Required Tech Stack:** Plain HTML / CSS / JavaScript only.no framework

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Website Goals](#2-website-goals)
3. [Target Audience](#3-target-audience)
4. [Scope](#4-scope)
5. [Sitemap & Page Details](#5-sitemap--page-details)
6. [Functional Requirements](#6-functional-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [Technical Requirements](#8-technical-requirements)
9. [Design Direction](#9-design-direction)
10. [Content Requirements](#10-content-requirements)
11. [Success Metrics (KPIs)](#11-success-metrics-kpis)
12. [Assumptions & Open Questions](#12-assumptions--open-questions)

---

## 1. Project Overview

Cafeyall is an Egyptian coffee company specializing in coffee products, HORECA supply, wholesale, and export. The company started in Egypt and is expanding into the United Arab Emirates and Saudi Arabia, targeting cafés, restaurants, hotels, catering businesses, distributors, and other B2B customers.

The website should be a simple corporate/B2B website.not an e-commerce store. Its purpose is to introduce Cafeyall, showcase its products, present HORECA solutions, highlight export capabilities and GCC expansion, and generate business inquiries.

## 2. Website Goals

- Position Cafeyall as a trusted B2B coffee brand.
- Present product categories clearly, without direct online selling.
- Explain HORECA services (supply, custom blends, private label, equipment, training).
- Highlight export capabilities and regional expansion (Egypt, UAE, Saudi Arabia).
- Convert interested visitors into real business inquiries via the contact form.

## 3. Target Audience

**HORECA sector**

- Cafés
- Hotels
- Restaurants
- Catering companies

**Wholesale & export**

- Distributors
- GCC importers
- Potential business partners

**General B2B prospects**

- Companies looking for a reliable coffee supplier
- Parties interested in private label coffee

## 4. Scope

| In Scope                                          | Out of Scope                       |
| ------------------------------------------------- | ---------------------------------- |
| A 6-page corporate website                        | Online store / e-commerce checkout |
| Contact / business inquiry form                   | Payment gateway                    |
| Fully responsive design (mobile, tablet, desktop) | User accounts / login              |
| Product presentation for informational purposes   | Complex custom admin CMS           |
| Content in one or more languages (TBD)            |                                    |

> **Note:** Since the site needs no e-commerce, checkout, or user accounts, it's a strong fit for static HTML/CSS/JS pages without a framework.faster to load, simpler to host, and easier to maintain, with no unnecessary complexity.

## 5. Sitemap & Page Details

### 1. Home

- Hero section
- Short introduction to Cafeyall
- What We Do: Coffee Products, HORECA, Export & Distribution
- Company statistics / numbers
- Our Markets: Egypt, UAE, Saudi Arabia
- Why Cafeyall
- Final CTA

### 2. About Us

- Our Story
- Mission
- Vision
- Values
- Cafeyall in Numbers

### 3. Products

- Espresso Blends
- Specialty Coffee
- Single Origin
- Coffee Beans
- Ground Coffee
- Capsules

> Products are presented for business inquiries only.not for direct online purchasing.

### 4. HORECA

- Target: Cafés, Hotels, Restaurants, Catering
- Coffee Supply
- Custom Blends
- Private Label
- Equipment
- Training
- CTA: "Talk to Our HORECA Team"

### 5. Export

- From Egypt to the Region
- Export capabilities
- Wholesale
- Private Label
- Distribution
- Markets: Egypt, UAE, Saudi Arabia
- CTA: "Become a Partner"

### 6. Contact

Form fields: `Name` · `Company` · `Email` · `Phone` · `Country` · `Area of Interest` · `Message`
CTA: "Send Inquiry"

## 6. Functional Requirements

- Main navigation: Home | About Us | Products | HORECA | Export | Contact
- Persistent header CTA: "Get in Touch"
- A working contact form (sent via email or a lightweight form-to-email service.no need for a full backend)
- Basic field validation (required fields, email format)
- Smooth in-page navigation/scrolling where relevant
- Responsive navigation (hamburger menu) on mobile

## 7. Non-Functional Requirements

| Area            | Requirement                                                                          |
| --------------- | ------------------------------------------------------------------------------------ |
| Performance     | Fast load times.static HTML pages, compressed images, no unnecessary heavy libraries |
| Responsiveness  | Fully functional on mobile, tablet, and desktop                                      |
| SEO             | Correct titles/meta tags per page, semantic HTML structure                           |
| Accessibility   | Sufficient color contrast, image alt text, keyboard navigability                     |
| Browser support | Latest versions of Chrome, Safari, Edge, Firefox                                     |
| Languages       | TBD: Arabic only / English only / bilingual                                          |

## 8. Technical Requirements

> **Client requirement:** The website must be built with plain HTML / CSS / JavaScript only.no framework (no React, no Vue, no complex CMS). This keeps the site lightweight, easy to edit and host, and appropriately scoped for a 6-page informational site with no functional complexity.

- Static HTML5 pages for each section of the site
- Custom CSS (no Bootstrap/Tailwind unless the client explicitly requests it later)
- Lightweight vanilla JavaScript for simple interactions: responsive menu, form validation, smooth scroll
- Simple static hosting.no backend server required
- Contact form connected to a simple form-to-email service.no database needed

## 9. Design Direction

- Use a modern coffee/F&B corporate template rather than a complex custom build
- Clean, modern, warm visual identity that's easy to navigate
- Professional without being overly corporate
- Strong coffee/product photography, with relatively short copy
- Recommended balance: 70% visuals / 30% text

## 10. Content Requirements

- Company statistics (years of experience, production capacity, number of markets, etc.).**open**, to be finalized after benchmarking real coffee companies/exporters
- Professional photography of products, coffee, and production facilities (if available)
- Short, focused copy for each section (no long paragraphs)
- High-resolution company logo (vector preferred)

## 11. Success Metrics (KPIs)

- Number of business inquiries submitted via the contact form per month
- Visitor-to-inquiry conversion rate
- Homepage load speed (target: under 2–3 seconds)
- Share of traffic from target markets (Egypt, UAE, Saudi Arabia)

## 12. Assumptions & Open Questions

| Item                                           | Status                            |
| ---------------------------------------------- | --------------------------------- |
| Tech approach: plain HTML/CSS/JS, no framework | ✅ Decided                        |
| Page count: 6 core pages                       | ✅ Decided                        |
| Site language(s): Arabic / English / bilingual | 🟡 Open                           |
| Real company statistics/numbers                | 🟡 Open.pending benchmarking data |
| Preferred form-to-email service/provider       | 🟡 Open                           |
| Availability of professional photography       | 🟡 Open                           |

---

_Cafeyall.Product Requirements Document · v1.0_
