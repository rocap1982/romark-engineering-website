---
project: romark-engineering-website
status: active
last_updated: 2026-12-30

# "Resume context" pointers (keep these current)
sprint_current_status: docs/sprints/CURRENT_STATUS.md
active_work: "SEO Phase 1 (first part) approved by Rob and merged to main 30/12/2026. PLAN-005 (fuller service pages, case studies) awaiting approval"
latest_session_log: docs/sessions/2026-11-04.md
roadmap_next_phase: "LIVE on Railway at romarkengineering.co.uk (main auto-deploys). Next: PLAN-005, five case studies, landing page keep/merge/redirect table (needs Search Console data)"
canonical_architecture_decision: ""
active_audits_dir: docs/audits/active/
skills_index: .claude/skills/
canonical_reference_root: docs/reference/
---

This file is the **fastest way to resume work** with minimal context.

## Current State

**Romark Engineering** — precision engineering & sheet metal fabrication website rebuild. Moving from WordPress (engineeringessex.co.uk) to Astro 5 + Tailwind CSS v4.

### FBS Pipeline Status

| Stage | Status |
|-------|--------|
| IDEA-001 (Website Rebuild) | accepted |
| PLAN-001 (Full Rebuild Plan) | approved |
| SPRINT-001 (Foundation Setup) | complete (done) |
| SPRINT-002 (Core Pages) | complete (done) |
| SPRINT-003 (SEO Landing Pages) | complete (done) |

### What Exists

- **Astro foundation built** (Sprint 001): project scaffolding, brand design system, master layout, SEO infrastructure, header/footer components, homepage
- **Core pages built** (Sprint 002): 9 data-driven service pages, About Us, Equipment, Gallery, Contact Us with Resend email form, JSON-LD schemas (Service + ItemList), security-hardened API endpoint
- **SEO landing pages built** (Sprint 003): 20 location-targeted pages from seo-pages.json, FAQ accordion component, Service+areaServed JSON-LD, FAQPage JSON-LD, Footer "Areas We Serve" links
- **Total pages**: 32 prerendered (7 services, 5 core, 20 SEO landing)
- **Old site archived 04/11/2026**: `archive/engineeringessex-2026-11-04/` (35 pages, 112 images, `report.md` findings, `redirect-map.csv` awaiting new paths); tool: `scripts/archive-site.py`
- **Original WordPress site** (engineeringessex.co.uk): 35 pages (9 service, 6 core, ~20 SEO landing), good SEO rankings (#2 for several location-targeted keywords), Dec 2024: 12,212 impressions, 74 clicks, 215 sessions

- **Photo update 30/12/2026 (approved by Rob, live)**: 16 machined-part photos on the Milling page, sheet metal canopy on Fabrication & Welding and Gallery, welded dome frame on Fabrication & Welding, laser etched panel on Laser Profiling (Philip Morris crest: Rob approved including it, no NDA), all seven stock photos removed from the site, XYZ 710 parts moved from Equipment to Gallery, three mislabelled Gallery photos corrected
- **More milled parts 30/12/2026 (approved by Rob, live)**: mounting plates and double-lug brackets, straightened and cleaned up, on Milling and CNC Machining, replacing one cluttered photo. New standing rule: clean up every photo Rob sends (`.claude/rules/seo.md`)
- **Gallery rebuild 30/12/2026 (approved by Rob, live)**: all 58 work photos grouped by process with jump buttons and a full-size viewer, filled from the service galleries in `services.json`; 13 earlier photos straightened, cropped and brightened
- **Banner video on every page, photos of Rob cut to one (on branch, awaiting Rob's approval 30/12/2026)**; **41 more photos live 30/12/2026 (Rob approved, no customer objections)**: 11 Milling, 3 Turning, 17 Fabrication, 4 Folding, 5 Laser, 1 Workshop; materials not known, so left out

### What's Next

- Source missing service images (5 of 9 services)
- Rate limiting for contact form API
- ~~Deployment~~ **DONE — the site is LIVE**: Railway project "Romark Engineering Website", custom domain `romarkengineering.co.uk`, `main` auto-deploys (verified 22/11/2026 via Railway deployments + domains). A merge to main changes what customers see.
- Photo intake (22/11/2026): Rob drops photos from his iPhone into the `Website Photos` folder in his work OneDrive; a session reads them with the ms365 connector (`read_resource` saves the file to disk). iCloud is blocked by the cloud session network policy.
- **SEO Phase 1 (merged to main 30/12/2026)**: breadcrumbs, full business record on every page, real sitemap dates, laser tolerance corrected to +/- 0.2mm (Rob), BS EN 1090 certificate number and EXC2, 14 unlinked landing pages now linked, smaller phone images, favicon, company number in footer
- **Open questions for Rob**: founding year, named people and history for /about-us/; evidence for CNC +/- 0.01mm, laser cutting copper and brass, and "coded welders"
- engineeringessex.co.uk belongs to Safetech and cannot be redirected: out of scope
- Google Analytics integration

Update this file when:
- priorities change,
- the active sprint changes,
- a major decision is made,
- an audit opens/closes meaningful P0/P1 issues,
- canonical references move.
