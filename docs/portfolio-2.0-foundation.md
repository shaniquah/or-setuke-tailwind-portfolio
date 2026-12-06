# Portfolio 2.0 — engineering foundation

Status: development only; do not merge or promote to production.

## Preservation
- Legacy main baseline: f03ee38a8a74eaeab1c0bd0bedd85ca24d1042a9
- Keep existing my-portfolio application and deployment configuration intact until Vercel project mappings, production branch, root directory, runtime and rollback deployment are verified.
- New implementation is staged separately in portfolio-v2/ until cutover is explicitly approved.
- Public repository: do not commit private CVs, contact numbers, employer source, client records, secrets or unapproved case studies.

## Architecture
Next.js 16 active LTS, App Router, TypeScript, React, Tailwind CSS, Node 22; exact dependency versions and lockfile require registry validation. Static/server rendering by default. No database or authentication for initial portfolio. Executive Editorial design: cream, charcoal, champagne-gold. Centralized typed content sourced from Master CV v1.4; preserve distinctions between practical implementation, evaluation and familiarity.

## Gates
1. Verify Vercel production mappings and rollback availability.
2. Resolve supported patched dependencies, commit lockfile, run npm ci, typecheck, lint, build, unit and Playwright accessibility tests.
3. Review content and public resume variant; keep detailed case studies and unpublished articles out of public commits until authorized.
4. Confirm preview protection, perform desktop/mobile UAT, contact and download validation.
5. Explicit authorization before merge, production deployment or publication of withheld assets.

Contact integration and MDX article architecture deferred in initial scope. No publication or commercial commitments authorized.
