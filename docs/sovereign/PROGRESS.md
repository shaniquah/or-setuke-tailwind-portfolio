# Portfolio 2.1 — Verified progress checkpoint

**Checkpoint date:** 10 December 2026  
**Repository:** `shaniquah/or-setuke-tailwind-portfolio`  
**Branch:** `feature/portfolio-2.1-sovereign`  
**PR:** [#2 — Portfolio 2.1 — The Sovereign Edition](https://github.com/shaniquah/or-setuke-tailwind-portfolio/pull/2)  
**PR state:** Open, draft, unmerged  
**PR base SHA:** `62bd1f5efef4155395d571aab71e14b3e6c5a0a9`  
**Last verified application-code checkpoint:** `becfddb5f2e6c760f92c4059f63b872161ae8862`  
**Handover:** Public-safe repository instructions and four persistent project handover documents were added in documentation-only commits. No application source changed. Always query the live feature-branch HEAD before syncing.  
**Latest reported successful CI run:** [48597025776](https://github.com/shaniquah/or-setuke-tailwind-portfolio/actions/runs/48597025776)  
**Development preview:** https://or-setuke-portfolio-kmzs1obkc-otshepeng-setukes-projects.vercel.app/  
**Production baseline:** https://or-setuke.vercel.app/

Always re-query GitHub before acting; these values are a checkpoint, not permission to overwrite a newer remote state. Inspect local `git status`, local commits and remote refs before synchronizing. Preserve any local changes.

## 11 December 2026 development increment

Started from `652ac86`, with matching local, fetched and PR heads. The [handover CI run](https://github.com/shaniquah/or-setuke-tailwind-portfolio/actions/runs/48639787140) and Vercel status checks were green. PR #2 was open and draft. Existing untracked files were preserved outside the commits.

- **P1.1:** The brand home link now derives its accessible name from the visible name and role. Playwright verifies the exact name and destination. Automated axe passed at desktop and 390 × 844 on the candidate. The previously reported issue was not reproduced with the baseline suite's default emulated mobile viewport.
- **P1.2:** The public résumé is now a two-page A4 PDF with tagged structure, an English language tag, heading bookmarks, embedded fonts and three contact/profile links. Both pages were rendered and reviewed. Extracted text matched the HTML source in order after normalizing whitespace and the print-styled tagline. The public content review found no telephone number, credential identifiers or other private additions. Both download paths served SHA-256 `1da897f95da9469a9edb46aaaec3976ebbabda2fc61d964fcfe839288e266476` from the local production build.
- **P1.3:** Diaries, résumé and education workflows now provide route-specific Open Graph and Twitter titles and descriptions, use the approved portrait, and emit matching canonical and Open Graph URLs. Verified in the browser and in the local production HTTP response.
- **P2.1:** Removed the AWS artwork's oversized positioning and polygon mask. Verified the decoded, uncropped artwork fits its frame at all nine acceptance viewports.
- **P2.2:** Volume 02 leads the five-entry catalogue. The four native disclosures form a single group and mount their iframe on expansion. Tests opened each with the keyboard while intercepting LinkedIn, verified the selected request and direct fallback, and confirmed that closing the last disclosure removed the iframe.

Locked install, production dependency audit, TypeScript, ESLint and 10 unit tests passed. The 28 desktop/mobile Playwright tests, including axe and intercepted contact, passed against the local production build. The default Turbopack build could not bind its local MDX worker port in this environment. The local production build passed with Next.js Webpack. Use the GitHub quality job to verify the default build on the candidate SHA.

**Release remains HOLD.** Verify the candidate preview and deployment SHA, manual and assistive-technology accessibility, performance, physical touch behavior in LinkedIn frames, and the production mappings/indexing gate. Keep real contact delivery untested unless separately authorized. Owner decisions remain the intended canonical Credly URL or issuer evidence, credential proof and identifier privacy, formal role title and appointment date if public wording is to change, and whether to authorize live contact verification or accept the delivery risk.

## Completed increments in the current feature branch

- Portfolio 2.0 replacement scaffold under `portfolio-v2/`; legacy `my-portfolio/` remains untouched.
- Historical résumé URL redirect and branded missing-route recovery.
- Mobile navigation closes after same-page selection; Escape/focus behavior implemented.
- Contact form validation, error/retry states, request bounds and duplicate-submit protection; automated tests use mocked/intercepted requests.
- Public-safe résumé HTML route and export script.
- Sticky navigation, section offsets and responsive positioning.
- Product Engineer / full-stack SaaS / applied AI / AWS Cloud positioning.
- Five-entry Software Diaries catalogue with stable IDs and direct links, four progressive LinkedIn embeds.
- Flagship education workflow case study with explicit team-contribution qualification and conceptual workflow labels.
- Canonical/robots/sitemap environment-aware implementation.
- Capability-led engineering summary with expandable eight-category technical inventory.
- Credential hierarchy for certification/education, AWS Partner training/accreditation and developer achievements.
- Résumé HTML additions for independent engineering work and print stylesheet/export-script changes.
- Latest technical-inventory regression test correction.

## CI baseline

The latest reported application-code PR workflow run `48597025776` completed successfully on `becfddb`. The subsequent `bae9aa4` commit adds only public-safe handover documentation and repository agent instructions; it does not change application source. Re-check whether path filters triggered a workflow for that documentation-only commit. The pipeline includes locked dependency installation, production dependency audit, TypeScript, ESLint, Vitest, Playwright desktop/mobile with axe, and production build. Re-check current status before treating it as green.

The PR description is stale and describes only the foundation increment. This document and the comparative UAT report supersede it.

## Comparative E2E result

The private report `Portfolio_2.1_Comparative_UAT.md` recorded the same 55 original check IDs against the deployed preview:

| Result | Original production audit | Sovereign preview |
|---|---:|---:|
| Pass | 37 | 45 |
| Fail | 10 | 3 |
| Blocked | 3 | 5 |
| Unexecuted | 5 | 2 |
| Total | 55 | 55 |

The comparison used Cloud Chrome plus automated Chromium 158, exact CSS viewports, intercepted non-GET/HEAD requests for contact testing, live HTTP/PDF inspection and axe. It was audit-only: no source changes, PR state changes, deployments, external mail or expenditure.

### Original defects with preview remediation evidenced

- NAV-09: mobile menu remains open after same-page selection — resolved in preview; keyboard and Escape behavior sampled.
- NAV-10: static header — sticky header verified on desktop and mobile.
- NAV-16: historical résumé URL 404 — old path now redirects with HTTP 308 to the current public PDF.
- NAV-17: generic dead-end 404 — branded 404 and Home/Résumé recovery links work.
- DIA-02: incomplete publication catalogue — five first-class records with stable fragment IDs and Volume 02 leading.
- PERF-02: missing metadata/crawler endpoints — preview route canonicals, Open Graph, noindex, robots and sitemap behavior verified. Production-mode candidate output still needs release verification.

CRED-03 did not reproduce as a failure in the comparative audit: the GitHub links reached item-specific achievement dialogs and showed Silver Pull Shark / Gold Pair Extraordinaire. Do not claim a code fix for this item.

### Three failing checks on the preview

1. **A11Y-02 — homepage brand accessible name.** axe still reports `label-content-name-mismatch` on `.brand` at 390 px; the finding was observed on both deployments. Fix the actual accessible-name/visible-label mismatch and rerun, rather than suppressing the rule.
2. **DOC-02 — downloadable PDF stale and untagged.** HTML résumé improvements are not in the downloaded PDF. Both hosts return the same old three-page PDF (SHA-256 `ba93d3c82310f9b3b0b3238b5af030aa921db9461908070212f0afcc3eb52e8a`); it remains untagged, with large unused space on page 1 and dense skills/education on page 3.
3. **CRED-02 — stale Credly URL in the private Master CV.** The current website badge-index link returns 200; the separate URL recorded in the approved private Master CV returns 404. Do not edit the private CV or invent a replacement. Report the precise owner decision needed.

### Five blocked checks

- NAV-18: native browser print dialog cannot be inspected in headless Chromium; print event and back action were observed.
- FORM-06: actual Resend provider and owner inbox delivery unverified; sending requires separate owner authorization.
- FORM-08: authenticated LinkedIn composer and OS mail-client handoff not verified; links exist; no external message was sent.
- CRED-05: complete badge-by-badge ownership, work-linked account positioning and all issuer claims remain unverified.
- DIA-03: four embeds and direct fallbacks work, but inner-frame wheel/touch scrolling behavior is not fully established.

### Two unexecuted checks

- A11Y-05: full manual WCAG matrix (screen-reader speech, 200% text resize, 400% zoom, complete contrast and keyboard traversal).
- PERF-03: Lighthouse/HAR/cache evidence and field Core Web Vitals; existing proxy-inclusive lab samples are not a performance claim.

## Additional regressions and refinement findings

- Secondary pages `/diaries`, `/resume` and `/work/education-workflows` use route-specific canonicals but the shared Open Graph metadata still advertises homepage title/URL. Add route-specific social metadata.
- AWS credential artwork is clipped: wrapper/frame is 72 px wide with 94 px content scroll width; at 390 px the raster renders about 115 × 115 inside a clipped 72 px frame. Recheck all nine widths.
- Multiple LinkedIn embed disclosures can remain open simultaneously. Prefer one open at a time, with direct fallbacks and reserved space.
- At 390 px the LinkedIn iframe can appear blank in headless screenshots despite readable frame DOM; wheel scrolling did not move its inner document. Native touch behavior remains unverified.
- The Diaries page could use stronger visual emphasis for the Volume 02 lead story while retaining all five entries.
- The public résumé PDF has not been regenerated; HTML and PDF are currently out of sync.
- Selected Work beyond the education case study still relies on compact generic/conceptual diagrams. Improve only with approved, evidence-backed public facts.

## Measured homepage height (collapsed disclosures)

| Viewport | Production height | Preview height | Reduction |
|---|---:|---:|---:|
| 320 × 568 | 16,340 | 14,641 | 1,699 (10.4%) |
| 360 × 800 | 15,196 | 13,512 | 1,684 (11.1%) |
| 390 × 844 | 14,386 | 12,723 | 1,663 (11.6%) |
| 430 × 932 | 13,915 | 12,288 | 1,627 (11.7%) |
| 768 × 1024 | 9,922 | 9,049 | 873 (8.8%) |
| 1024 × 768 | 9,252 | 8,743 | 509 (5.5%) |
| 1280 × 800 | 9,243 | 8,627 | 616 (6.7%) |
| 1440 × 900 | 9,412 | 8,697 | 715 (7.6%) |
| 1920 × 1080 | 9,412 | 8,697 | 715 (7.6%) |

At 390 px the preview remains roughly 15 viewport heights; Selected Work alone is about 3,804 px. The engineering section fell from 2,585 to 949 px. Root horizontal overflow was not observed at any of the nine widths, but nested clipping (notably AWS artwork) still exists.
