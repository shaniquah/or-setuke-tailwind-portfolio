# Portfolio 2.1 — Prioritized backlog

This backlog reflects the approved Sovereign Edition scope and the comparative UAT. Re-check the live branch and current preview before each increment. Batch related changes into one atomic commit; do not create one commit/deployment per file.

P1.1–P1.3 and P2.1–P2.2 have been implemented and locally verified. See [PROGRESS.md](./PROGRESS.md) for evidence and the remaining acceptance checks. P1.4 remains owner-dependent.

## P1 — Trust, accessibility and document correctness

### P1.1 Fix homepage brand accessible name (A11Y-02)
- Reproduce axe `label-content-name-mismatch` on `.brand` at 390 px and desktop.
- Inspect the rendered text, accessible name and computed accessibility tree.
- Make the accessible name contain the visible label in the same order; do not hide visible words or suppress the rule.
- Add a regression assertion and rerun axe on homepage desktop/mobile.
- Preserve the brand identity and home-link behavior.

### P1.2 Synchronize and validate the public résumé PDF (DOC-02)
- Reconcile HTML résumé with the current approved public-safe content in `src/content/profile.ts`.
- Use the existing export workflow: from `portfolio-v2/`, `npm run export:resume`.
- Inspect the generated PDF visually and structurally: page count, page breaks, text extraction, reading order/tag structure, outline, link annotations, document metadata, fonts and page dimensions.
- Confirm the PDF is tagged and the heading/reading order is useful. The export script currently requests `tagged: true` and `outline: true`; verify the resulting artifact rather than trusting options.
- Ensure the public-data allowlist: no private Master CV phone number, confidential employer/client information, credential identifiers or secrets.
- Compare HTML and PDF content, test the download route, calculate the new SHA-256 and record the result.
- Only replace the public PDF artifact in the feature branch after review passes. Do not upload the private Master CV.
- If any content needs owner confirmation, leave it out and record the decision rather than guessing.

### P1.3 Correct route-specific Open Graph metadata
- Give `/diaries`, `/resume` and `/work/education-workflows` appropriate `og:title`, `og:description`, `og:url` and image policy.
- Ensure canonical URL and Open Graph URL agree for each route.
- Do not add private or unapproved social-card artwork. Reuse approved public portrait or a safe existing asset.
- Verify rendered head markup and share-card metadata on the preview.

### P1.4 Resolve Credly source discrepancy (owner-dependent)
- The website's badge-index link works, but a separate URL in the private Master CV returned 404.
- Do not modify the private CV or invent an individual badge URL. Ask the owner for the intended canonical public Credly profile URL or issuer evidence if this is to be corrected.
- Keep badge reachability separate from badge ownership verification.

## P2 — Visual quality and evidence

### P2.1 Fix credential artwork bounds
- Correct the AWS credential frame so the whole approved artwork is visible at all nine viewports.
- Preserve original aspect ratio and image quality; avoid clipping, stretching or cropping credential text.
- Test both frame and inner image dimensions, not only root scroll width.

### P2.2 Improve Software Diaries lead treatment and embeds
- Give Volume 02 a clear editorial lead treatment on the Diaries route without hiding the other four canonical entries.
- Enforce one expanded LinkedIn embed at a time if feasible with accessible native disclosure semantics.
- Keep article/post links usable with third-party requests blocked; preserve all four direct LinkedIn fallbacks.
- Do not promise inner-frame scroll behavior that has not been verified on a physical touch device.
- Avoid loading LinkedIn embeds until the visitor expands the relevant disclosure.

### P2.3 Improve evidence-led Selected Work
- Keep the education workflow case study factual and explicitly conceptual where appropriate.
- Strengthen remaining cards only with approved evidence: enterprise SaaS/tenant boundaries, real-time support, QA, workflow automation, LinkLens AI and Sovereign OS.
- For each case, show problem, bounded personal contribution, key engineering decision/trade-off, validation and outcome.
- Keep Sovereign OS clearly labelled prototype-stage.
- Do not disclose proprietary architecture, employer source, client/customer identifiers or confidential details.
- Do not claim OpenID Connect in LinkLens without evidence; Laravel Sanctum is confirmed practical experience; do not add Passport or Socialite.

### P2.4 Complete responsive and visual polish
- Inspect all nine established viewport sizes.
- Check nested horizontal overflow, image decoding, focus visibility, target sizes, line lengths, card alignment, anchor offsets and sticky header behavior.
- Preserve portrait, headline, tagline, dark evidence band and approved palette.
- Avoid unnecessary animations and visual ornament.

## P1/P2 — Release readiness evidence

### R1 Contact delivery decision
- Continue using mocked/intercepted requests in CI.
- Actual Resend and inbox delivery are unverified and require separate explicit authorization. Do not send a real email.
- Ensure direct contact alternatives remain visible if delivery is unavailable.
- Do not add secrets or modify deployment environment configuration.

### R2 Credential ownership/privacy
- Keep AWS certification distinct from AWS Partner training/accreditation.
- Keep personal and work-linked Google Developer profiles distinct.
- Do not claim badge ownership from a sign-in redirect or a profile URL alone.
- Do not publish certificate identifiers or screenshot them into evidence without owner approval.

### R3 Performance and manual accessibility
- Full manual accessibility checks and meaningful performance evidence remain outstanding.
- Use reproducible cold-run lab samples and disclose limitations; do not present proxy-inclusive measurements as field Core Web Vitals.
- A physical touch-device check is needed for LinkedIn iframe behavior if available.

## Deferred proposals — not authorized work

- Personal brand monogram or new logo.
- Advertising/conversion analytics and paid campaign instrumentation.
- New campaign setup, ad spend or any advertising-related expenditure.

These were ideas only. Advertising remains parked until the portfolio is complete and separately authorized.
