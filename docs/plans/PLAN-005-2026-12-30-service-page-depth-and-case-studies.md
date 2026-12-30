---
doc_type: plan
number: 005
status: proposed
created: 2026-12-30
author: Claude for Rob
approver: Rob (pending)
related_issues: []
---

# PLAN-005: Fuller service pages and a case study template

## Problem Statement

The seven service pages carry only 205 to 306 words each (built pages, 29/12/2026). They have no typical parts and no FAQs. PLAN-003 section 5 calls for case studies, but the site has nowhere to put them.

## Proposed Solution

### 1. Service pages: three optional fields in `src/data/services.json`

| Field | Type | Shown as |
|---|---|---|
| `details` | `{heading, text}[]` | Short sections under the description |
| `typicalParts` | `string[]` | "Typical parts" list |
| `faqs` | `{question, answer}[]` | FAQ accordion, plus FAQPage structured data (same shape as `seo-pages.json`) |

Existing fields do not change. A page without the new fields renders as it does today.

Rule: every statement comes from `equipment.json`, HQ or Rob. Typical parts come only from parts shown in the site's own photos or already named on the site.

### 2. Draft copy for `/laser-profiling/` (the pattern for the other six)

**What our laser can cut**
Our Amada LC Alpha IV is a 4 kW CO2 laser with a 5000 x 1500mm bed. It cuts mild steel and stainless steel up to 12mm and aluminium up to 10mm. We work to +/- 0.2mm on laser-cut parts.

**From flat blank to finished part**
Most laser-cut parts need another process. We fold on CNC press brakes up to 220 ton and 4 metres, weld in TIG, MIG and spot, and finish by linishing, vibratory deburring or wet blasting, all in the same workshop. You send one drawing pack and get one delivery.

**Typical parts**
- Brackets and mounting plates
- Blanks for folding
- Enclosure and cover panels
- Slotted, interlocking assemblies
- Cut and engraved plaques

**FAQs**
- *What thickness can you laser cut?* Up to 12mm in mild steel and stainless steel, and up to 10mm in aluminium.
- *What is the largest sheet you can cut?* 5000 x 1500mm.
- *What tolerance do you work to?* +/- 0.2mm on laser-cut parts. If a feature needs to be tighter, mark it on the drawing and we will tell you whether it should be machined.
- *What files do you need?* A DXF or DWG file is best. We can also draw the part from a sketch or a sample.
- *Can you fold and weld the parts as well?* Yes, in the same workshop.

### 3. Case studies: new file `src/data/case-studies.json`

| Field | Type | Required |
|---|---|---|
| `slug`, `title`, `metaTitle`, `metaDescription` | string | yes |
| `problem`, `result` | string | yes |
| `material`, `thickness`, `quantity`, `finish` | string | no: left out of the page when not known |
| `processes`, `machines` | string[] | yes |
| `services` | service slugs | yes: creates the links in both directions |
| `photos` | `{src, alt}[]` | yes, at least one |
| `permission` | `{confirmedBy, date}` | yes: the build fails without it. Never shown on the site |

- URLs: `/case-studies/` and `/case-studies/<slug>/`. The index page is published only once there is at least one case study.
- Customer names appear only with the customer's written permission. Ford and Ricardo stay out (PLAN-003 section 13).
- Structured data: breadcrumbs and `Article`, matching the visible text.

### Canonical Changes Required

| Document | Change Type | Description |
|---|---|---|
| `docs/reference/SCHEMA_AND_CONTRACTS_CANONICAL.md` | Minor | Three optional service fields and one new entity |

## Claims to settle before or during the work

These are already on the live site and no evidence was found for them in the repo or HQ:

- CNC machining tolerance of +/- 0.01mm
- Laser cutting of copper and brass on a CO2 laser
- "Coded welders"

## Verification

`astro check`, build, `npm run dates -- --check`, a link and structured data check on every page, and screenshots on desktop and phone. Rob approves the preview before merge.
