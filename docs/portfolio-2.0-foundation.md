# Portfolio 2.0 — engineering foundation

Status: development only; do not merge or promote to production.

## Preservation
- Legacy main baseline: f03ee38a8a74eaeab1c0bd0bedd85ca24d1042a9
- Keep existing my-portfolio application and deployment configuration intact until Vercel project mappings, production branch, root directory, runtime and rollback deployment are verified.
- New implementation is staged separately in portfolio-v2/ until cutover is explicitly approved.
- Public repository: do not commit private CVs, contact numbers, employer source, client records, secrets or unapproved case studies.

## Architecture
Next.js 16.5.1 App Router, React 19.3.1, strict TypeScript, Tailwind CSS 4.3.5, and Node.js 22.12+ are pinned in `portfolio-v2/package.json`; the lockfile is generated and must be installed with `npm ci`. Static/server rendering is the default. The Executive Editorial design uses ivory, porcelain, charcoal, champagne gold, and bronze. Public-safe professional content is centralized and typed from Master CV v1.4. Private telephone numbers and confidential employer/client source material are excluded.

## Gates
1. Verify Vercel production mappings and rollback availability.
2. Verify supported dependencies and advisories, install with `npm ci`, run production audit, typecheck, lint, mocked contact API tests, desktop/mobile Playwright and axe checks, and production build. CI runs from `portfolio-v2/`.
3. Review content and public resume variant; keep detailed case studies and unpublished articles out of public commits until authorized.
4. Confirm preview protection, perform desktop/mobile UAT, contact and download validation.
5. Explicit authorization before merge, production deployment or publication of withheld assets.

The replacement includes an App Router contact endpoint with bounded JSON input, validation, a honeypot, a shared Redis rate limit, and Resend delivery. It is not operational until the documented Resend and Upstash environment variables are configured. Automated tests mock both providers; no external test email is sent. The contact form now labels required fields, validates email natively, and collects a typed inquiry category. Email actions offer Gmail compose and a `mailto:` fallback.

The implementation adds a CV-derived portrait hero, chronological experience timeline, eight capability categories, conceptual case-study visuals, a credential gallery, Sovereign OS and Google Developer Program entries, four approved LinkedIn embeds and two article links in Software Diaries, and a résumé route/PDF. The contact flow rejects incomplete email domains in the browser and API, associates visible field-level errors with their controls, preserves values on failure, and uses mocked email delivery in tests. The direct LinkedIn messaging CTA uses the user-supplied recipient URL while ordinary profile links remain in place.

The profile keeps eight competency categories and distinguishes practical implementation from architecture evaluation and foundational familiarity. It includes Laravel Auth, Sanctum, Facades, Fortify, OAuth 2.0, OpenID Connect, authentication middleware and external API integration. The LinkLens AI description identifies the custom LinkedIn OAuth 2.0 authorization-code flow implemented with Laravel's native HTTP client. Sanctum is owner-reported; independent repository confirmation is pending.

Google Developer Program achievements are grouped by the personal and work-linked accounts the user identified and separated from professional certifications. Each achievement has separately labelled account-profile and official badge-information links. Public fetches of the supplied Google profile and badge pages redirect to Google sign-in; ownership cannot be independently verified without authentication. Official Google badge artwork was not publicly available, and no substitute was fabricated. AWS professional certification is distinguished from AWS Partner training and accreditation; the Credly profile URL was supplied by the user. CodeSpace course completion in December 2023 is distinguished from certificate award in January 2024. The user explicitly approved publication of the résumé, AWS certificate and CodeSpace certificate PDFs. The legacy application remains untouched.

The legacy `/aboutme/[aboutId]` route remains untouched. The replacement application now provides a temporary 307 redirect for `/aboutme/:path*` to `/#about`, covering legacy tab deep links without retaining the broken legacy route. The redirect behavior is covered by desktop/mobile Playwright tests. No Vercel settings, production deployment, or legacy files are changed by this foundation work.

ESLint 9.39.5 currently passes lint but npm marks the release unsupported. The Next.js 16.5.1 ESLint plugin dependencies still declare peer ranges ending at ESLint 9; moving to ESLint 10 produces incompatible peer declarations. Revisit once the Next.js plugin stack supports a maintained ESLint release.

## Refinement verification
- `npm ci`: passed with the committed lockfile.
- `npm run typecheck`, `npm run lint`, and `npm run test:unit`: passed; 10 unit tests.
- `npm run test:e2e`: passed; 10 desktop/mobile Playwright tests, including axe, contact validation and failure value preservation, responsive navigation and résumé checks.
- Certificate documents: AWS and CodeSpace PDFs copied into `portfolio-v2/public/certifications/`, linked from the credential gallery, and covered by desktop/mobile assertions.
- `npm run build`: passed; home, Diaries and résumé prerendered, contact API server-rendered.
- `npm audit --omit=dev --audit-level=high`: passed; zero production vulnerabilities.
- `npm run export:resume`: generated `portfolio-v2/public/resume/Otshepeng-Setuke-Resume.pdf` (three pages).
- `git diff --check`: passed. `my-portfolio/` has no changes. The implementation remains uncommitted on `feature/portfolio-2.0`; HEAD and `origin/feature/portfolio-2.0` remain `47546e1cdf08c15c73da60014d2f155047bd9f54`.
- Desktop and 390px mobile layouts were rendered; automated mobile overflow and axe checks passed. The reported Next.js “Load failed” issue was not reproduced in Playwright. A browser-preview tool injected caret styles into inputs and triggered a hydration warning there; that warning was not present in the Playwright run, so the exact user-reported overlay still needs confirmation in the user's browser.

## Remaining release/content gates
- Google Developer profile and badge-information pages require sign-in in unauthenticated checks; official badge artwork is unresolved, while owner-provided profile and official information links remain distinct and labelled.
- The Master CV v1.4 file is not present in the current workspace, so the existing employment dates/titles—previously reconciled from that source—could not be re-audited line by line in this closure pass.
- GitHub deployment records show Vercel production deployments for the legacy baseline and Preview deployments for the feature branch. There is no tracked Vercel project/root configuration in the repository; exact project mappings and automatic production-branch behavior must be confirmed in the Vercel dashboard before any merge.
- Configure and verify Resend/Upstash in an authorized preview; do not send external test email without authorization.
- Verify Vercel project/root/production mappings, preview protection and rollback deployment before any migration decision.
- Obtain explicit authorization before merging, deploying, changing production settings, or publishing withheld material.
