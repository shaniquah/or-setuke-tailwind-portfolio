# Portfolio 2.0

Development-only App Router replacement for the legacy `my-portfolio/`
application. Do not change production hosting, merge this branch, or publish a
deployment as part of this work.

## Requirements

- Node.js `>=22.12.0 <23`
- npm 10+

## Local setup

```sh
npm ci
cp .env.example .env.local
```

Set the contact integration values in `.env.local`:

- `RESEND_API_KEY`: Resend API key.
- `CONTACT_FROM_EMAIL`: verified sender email address.
- `CONTACT_TO_EMAIL`: destination inbox.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: shared Redis
  credentials used for the contact endpoint's five-per-hour IP rate limit.

The contact API intentionally returns `503` until these values are configured.
Never commit `.env.local` or real credentials. The IP rate-limit key uses
`x-real-ip`; deploy only behind a trusted proxy that overwrites this header.

## Quality checks

```sh
npm run typecheck
npm run lint
npm run test:unit
npx playwright install chromium
npm run test:e2e
npm run build
npm audit --omit=dev --audit-level=high
```

`npm run export:resume` rebuilds the public PDF résumé at
`public/resume/Otshepeng-Setuke-Resume.pdf` from the print-styled résumé route.
Review the generated document before publishing any updated résumé content.

Playwright tests cover desktop and Pixel 7 emulation, navigation, contact-form
states with a mocked API response, responsive overflow, and automated axe
checks. Unit tests mock Resend and the rate limiter; they do not send external
email or access a Redis service.

ESLint is pinned to 9.39.5 because the Next.js 16.5.1 ESLint plugin stack
currently declares peer ranges that exclude ESLint 10. npm marks this ESLint 9
release as unsupported; revisit the upgrade when the Next.js plugin stack
supports a maintained ESLint release.

## Content and privacy

The portfolio content is sourced from Master CV v1.4 and centralized in
`src/content/profile.ts`. It uses public-safe professional summary,
experience, capability, achievement, credential and product-domain content.
The CV's private telephone number is not published. Software Diaries links to
two approved LinkedIn articles and embeds four approved posts. Google Developer
Program achievements are grouped by personal or work-linked account and kept
distinct from professional certifications. Each achievement separates the
account profile link from its official badge-information link. Public fetches
of the supplied Google profile and badge pages redirect to sign-in, so those
links are not independently accessible ownership proof. Do not add private CV
files, employer source, confidential client information, unapproved case
studies or sensitive customer details.

AWS and GitHub badge artwork is sourced from their respective official
credential/achievement pages. The AWS certification is distinguished from
AWS Partner training and accreditation, and all four link to the public Credly
profile. The CodeSpace course completion date (December 2023) is distinguished
from the certificate award date (January 2024). The uploaded résumé and
certificate PDFs have explicit owner approval for public repository
publication. Google achievement artwork was not publicly accessible, so no
substitute art is used.

The legacy dynamic `/aboutme/[aboutId]` URL remains in `my-portfolio/`. Any
legacy tab URLs are redirected by `next.config.mjs` to `/#about` in the
replacement application. This compatibility mapping is temporary and does not
recreate legacy tab state. The legacy application has not been modified.
