# Portfolio 2.1 — Project context and approved decisions

## Product objective

Turn the Portfolio 2.0 public MVP into a distinctive, evidence-led professional portfolio for Otshepeng Setuke. The site should quickly communicate Product Engineer positioning, then make relevant engineering proof, independent work, credentials, writing and contact routes easy to inspect.

This is not a generic developer template or a marketing microsite. The approved direction is **Executive Editorial**, elevated as **The Sovereign Edition**: confident, restrained, technically precise, editorial and quietly luxurious.

## Approved visual system

Preserve these anchors:

- Ivory: `#F8F4EB`
- Porcelain: `#FFFFFF`
- Charcoal: `#24201C`
- Champagne: `#D2AE6D`
- Bronze: `#89652F`
- Georgia display typography with a restrained system sans-serif body.
- The existing approved portrait.
- Signature headline: **Engineering beyond the code.**
- Signature tagline: **Code. Create. Captivate.**
- Dark charcoal evidence/achievement band.
- Editorial cadence, generous whitespace and deliberate hierarchy.

Design principles:
- Authority, understated luxury, editorial sophistication and engineering precision.
- Use bronze on light surfaces and champagne accents on charcoal only where contrast is verified.
- No excessive gold, crowns, ornamental monograms, clutter, gratuitous gradients or unnecessary animation.
- Keep content concise and scannable, but do not hide material evidence behind decorative UI.
- Responsive layouts must work from 320 CSS px upward, with no horizontal clipping in the page or important nested components.
- Preserve the actual portrait and its intended crop; do not replace it with generated imagery.

## Professional positioning and factual guardrails

The public proposition is:

**Product Engineer · Full-stack SaaS · Applied AI · AWS Cloud**

This is professional positioning, not a claim that every phrase is a formal employment title or credential. The authoritative private Master CV v1.4 remains the employment and skills baseline; it is not checked into this repository.

Public-safe claims currently used in the portfolio and approved for the current presentation:

- **7 production products** — always say “contributed to” products; do not imply sole ownership.
- **910 pull requests authored**; **859 of 890 analysed PRs merged (96.5%)**, per the December 2026 activity audit. Preserve the denominator and audit qualifier.
- **159 schools supported** through document-generation workflows and summary reporting. This is team-delivery reach, not sole ownership.
- **30+ browser test cases**, with a 100% pass rate after debugging/correcting the test scenarios. Do not present this as an unqualified universal test pass claim.

Employment chronology currently displayed:
- HashData: Dec 2025–present, functional engineering and technical operations scope.
- HashData Software Developer Intern: Dec 2024–Nov 2025.
- CodeSpace Academy: Jan–Dec 2023 learnership.

**Do not invent or silently change the formal appointment date/title** for Technical Support Analyst. The distinction between formal role title and functional responsibilities needs owner confirmation before changing public chronology.

Contribution wording must accurately distinguish “led”, “owned”, “built”, “contributed”, “supported” and collaborative delivery. The seven-product figure must retain “contributed to”.

## Work and case-study boundaries

### Education document workflows

The current flagship route is `/work/education-workflows`.

It is a **conceptual, public-safe case study**, not a disclosure of production architecture. It may describe:
- school-fee exemption calculation rules;
- authorized digital signing;
- migration validation;
- permission/access checks;
- document-rendering validation;
- document generation and summary reporting;
- reported reach of 159 schools, clearly qualified as team-delivery reach.

Do not invent system architecture, customer identities, internal process details, performance improvements or sole ownership. Diagrams must be labelled conceptual unless independently approved as accurate production architecture.

### LinkLens AI

LinkLens is an independent PHP/Laravel project using OAuth. Laravel Sanctum is confirmed practical experience. Laravel Fortify and the custom LinkedIn OAuth flow have source/context support. Do not claim Laravel Passport or Laravel Socialite usage. Do not attribute OpenID Connect to this project without separate integration evidence. The previously supplied public repository URL was not accessible in the audit; do not invent a replacement or expose private source.

### Sovereign OS

Sovereign OS is a prototype-stage Android and web product. The public description may discuss its offline core, media/library experience, transcript and Court Notes capabilities, and the Android/web delivery work at an appropriately high level. Always label its maturity accurately as a prototype; do not present it as a production customer product. Do not expose private voices, credentials, local secrets, private content, or detailed internal architecture.

### Other work

Potential future case studies include enterprise SaaS/tenant boundaries, real-time support and escalation, QA automation, workflow automation and independent products. Create them only from verified, public-safe facts. Each should explain problem, bounded contribution, decisions/trade-offs, validation and outcome. Do not use generic diagrams as a substitute for substantive evidence.

## Credentials and recognition

Keep the categories distinct:
1. Professional certification and formal education.
2. Training and accreditation (including AWS Partner learning).
3. Developer achievements and community recognition.

Specific guardrails:
- AWS Certified Cloud Practitioner is a professional certification.
- AWS Partner training/accreditation is not an AWS certification.
- CodeSpace course completion was December 2023; the qualification/certificate award was January 2024. Do not claim the PDF itself states January if it only records course completion in December.
- GitHub Silver Pull Shark and Gold Pair Extraordinaire were verified in the comparative audit. Other achievements may be omitted if they do not add value.
- Google Developer Program profiles exist as separate personal and work-linked profiles. Public fetches of supplied Google profile/badge URLs redirected to sign-in; reachability is not independent proof of badge ownership.
- The current website's Credly badge index works, but a separate Credly URL in the private Master CV returned 404. Do not edit the private Master CV or invent a replacement URL.
- Review public certificate identifiers with the owner before changing or republishing certificate files. Never reproduce certificate IDs in audit logs/screenshots.

## Software Diaries

The canonical five-entry catalogue currently contains:

1. **Volume 02 — The Human Bottleneck in Agentic Engineering** (latest article; article URL and separate discussion link are in the content registry).
2. **Special Edition — On the Other Side of the Table** (first hackathon judging experience; article and Credify announcement are related, not duplicate catalogue entries).
3. **Volume 01 — Beyond the Code**.
4. **Breaking into QA Automation** (original technical post).
5. **Credify3 System Thinking Challenge recognition** (Credify's announcement, distinct from the author's Special Edition article).

Keep stable IDs and direct primary links. The four approved LinkedIn post embeds are progressive/on-demand; every embed must have a direct LinkedIn fallback. The article itself must remain readable when LinkedIn is blocked. Prefer one expanded embed at a time and reserve space appropriately. Do not invent URLs or post identifiers.

## Application architecture and key paths

The repository contains the legacy application and the new application. The legacy `my-portfolio/` directory is untouched and must remain so.

The new application lives in `portfolio-v2/`:
- Next.js App Router, TypeScript, React and Tailwind CSS.
- `src/content/profile.ts`: central profile, experience, achievements, competencies, work and credential registry.
- `src/content/editorial.ts`: canonical Software Diaries catalogue.
- `src/app/page.tsx`: homepage.
- `src/app/diaries/page.mdx`: Software Diaries.
- `src/app/resume/page.tsx`: HTML résumé.
- `src/app/work/education-workflows/page.tsx`: flagship case study.
- `src/app/api/contact/route.ts`: contact endpoint.
- `src/lib/contact-contract.ts`, `contact-config.ts`, `contact-rate-limit.ts`: validation/configuration/rate-limit contract.
- `src/lib/site-metadata.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`: canonical/indexing behavior.
- `scripts/export-resume.mjs`: generates the public PDF from the HTML résumé route.
- `public/resume/Otshepeng-Setuke-Resume.pdf`: current downloadable artifact.

At the audited checkpoint, package versions include Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.5, Playwright 1.65.2, Vitest 5.1.2 and ESLint 9.39.5. Node requirement is `>=22.12.0 <23`. Read the installed Next.js documentation before editing because this version's conventions may differ from prior versions.

ESLint is pinned to 9.39.5 because the installed Next ESLint plugin peer range excludes ESLint 10; npm warns this ESLint release is unsupported. Do not force an incompatible major upgrade. Revisit when the Next plugin stack supports a maintained version.

## Contact and privacy

- Contact tests must use mocked/intercepted requests and synthetic data.
- Actual Resend provider delivery and owner inbox receipt have not been verified.
- No real external test email may be sent without separate explicit owner authorization.
- Secrets belong only in deployment environment variables, never source or docs.
- The rate limiter uses Upstash Redis; review the trusted-proxy handling of client IP before production.
- Direct email, LinkedIn and mail-client fallbacks must remain usable if form delivery is unavailable.
- Preview `noindex` does **not** make a deployment private. Do not publish confidential material in a preview.
- The public PDF must not include the private Master CV phone number or other data outside the approved public-data allowlist.
