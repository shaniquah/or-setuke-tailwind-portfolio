# Portfolio 2.1 — Acceptance and release gates

## Development workflow

- Work on `feature/portfolio-2.1-sovereign` only.
- PR #2 already exists, is open and draft. Do not create another PR or change its state.
- Before local work: inspect `git status --short --branch`, `git log --oneline --decorate -8`, local refs and `git fetch` results. Do not discard or overwrite local changes. If local/remote history diverges, report the exact graph and reconcile non-destructively.
- Verify current GitHub PR head/base and latest CI before editing.
- Read the relevant Next.js 16.5.1 documentation in the installed package before code changes.
- Make one coherent, atomic commit per meaningful increment. Preserve existing CI workflow path filters, concurrency/cancellation groups and gates. Avoid unnecessary repeated CI/Vercel runs.
- Run from `portfolio-v2/`: `npm ci`, `npm run typecheck`, `npm run lint`, `npm run test:unit`, Playwright E2E, `npm run build`, and `npm audit --omit=dev --audit-level=high`.
- Existing CI also runs desktop/mobile Playwright with axe. Do not weaken tests to make a build green.
- The PDF export is `npm run export:resume`; inspect the actual resulting PDF.

## Responsive visual matrix

Use these exact CSS viewport sizes and compare against the original audit evidence:

- 320 × 568
- 360 × 800
- 390 × 844
- 430 × 932
- 768 × 1024
- 1024 × 768
- 1280 × 800
- 1440 × 900
- 1920 × 1080

Check root scroll width **and nested component scroll/clipping**. Wait for fonts and image decoding before captures. Compare stable local assets with animation disabled and third-party embeds masked, then inspect the live unmasked version separately.

## Functional regression coverage

At minimum verify:
- Homepage hero, portrait, brand accessible name, navigation and evidence metrics.
- Sticky header and section-anchor offsets; mobile disclosure opens/closes after selection; Escape restores focus; browser back/forward.
- Direct load and refresh for `/`, `/diaries`, `/resume`, `/work/education-workflows`; legacy `/aboutme` and historical résumé redirect; branded 404 and recovery links.
- Engineering summary and keyboard operation of the full eight-category inventory.
- Selected Work links and case-study return navigation.
- Credential groupings, original artwork dimensions, issuer links, PDF downloads and profile-vs-badge destinations.
- Five canonical Software Diaries entries, Volume 02 lead, stable IDs, article links, all four lazy embeds, one-at-a-time disclosure and direct fallbacks with LinkedIn blocked.
- HTML résumé, downloadable PDF and print behavior as separate artifacts.
- Contact validation, boundaries (150/5,000), duplicate prevention, loading, intercepted 500, retry/value retention and intercepted success. Never forward POSTs or send real email without separate owner authorization.
- Route-specific canonical/Open Graph metadata, preview noindex headers/meta, robots and sitemap behavior.
- No uncaught application exceptions or unexpected failed first-party resources.

## Accessibility

- Automated axe on homepage, Diaries and HTML résumé at desktop and mobile.
- Manual keyboard traversal, skip link focus and destination, visible focus, menu focus restoration, headings/landmarks, accessible names, errors/live regions, contrast, reduced motion, 200% text resize and 400% zoom.
- Screen-reader speech and complete WCAG 2.2 AA review must be explicitly marked blocked/unexecuted if the required assistive technology is unavailable. Do not infer a pass from axe alone.

## Document and privacy acceptance

- HTML résumé and PDF content must agree.
- Public PDF must be tagged with sensible reading order, usable links, correct metadata, readable page breaks and extractable text.
- Confirm no private Master CV phone number, confidential employer/client details, credential identifiers, secrets or unapproved content in the PDF, repository or preview.
- AWS certificate, AWS Partner training/accreditation and CodeSpace qualification must remain correctly distinguished.
- Do not publish personal/work-linked account credentials or imply badge ownership without issuer evidence.

## Contact and third-party services

- Synthetic/intercepted contact testing only by default. Actual provider delivery and inbox receipt require separate explicit owner authorization.
- LinkedIn embeds must degrade gracefully with third-party requests blocked and preserve direct article/post links.
- Signed-in LinkedIn composer and OS mail-client handoff are not release passes unless actually tested in an owner-approved session.

## Release gate

Release remains **HOLD** until:
1. CI is green on the exact candidate SHA.
2. All critical/high defects are fixed or explicitly accepted by the owner.
3. A11Y-02 is resolved and the manual accessibility limitations are documented.
4. The public résumé PDF is regenerated, content-reconciled, tagged and visually/structurally verified.
5. Credly discrepancy and credential proof/privacy decisions are resolved or explicitly dispositioned.
6. Contact delivery is verified with separate authorization, or the owner explicitly accepts the risk and direct alternatives are clear.
7. Production project/root/domain/production-branch mapping and release-mode indexing are verified without changing infrastructure.
8. Route/PDF smoke checks and deployment ID/SHA evidence are recorded.

**No production merge or deployment is authorized by passing CI or by this handover.** A separate explicit owner instruction is required.

## External-action and identity restrictions

- Do not create calendar events, send emails/messages, change external account settings, alter GitHub identity/email settings, change Vercel configuration or incur costs.
- The connected GitHub login is `shaniquah`, and PR #2 is already authored by that account. A repo-local commit email does not change the authenticated login. Do not change local or account email configuration further without owner instruction; do not expose email addresses in public docs or logs.
- If commit attribution needs checking, inspect commit author/committer metadata and GitHub's attribution result without changing account settings. Ask the owner only if a specific verification or decision is genuinely required.
- The previous unrequested calendar event is outside project scope; do not create, update or delete calendar items unless the owner explicitly asks.
