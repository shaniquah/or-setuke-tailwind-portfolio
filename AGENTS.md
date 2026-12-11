# Repository-wide agent instructions

Before making any change, read `docs/sovereign/README.md` and all four documents it points to. They are the current Portfolio 2.1 handover and supersede the stale PR description.

For code under `portfolio-v2/`, also read `portfolio-v2/AGENTS.md` and the relevant installed Next.js guide under `portfolio-v2/node_modules/next/dist/docs/` before editing. Preserve the generated Next.js agent blocks.

## Hard boundaries

- Work only on `feature/portfolio-2.1-sovereign`. Never commit to `main`.
- PR #2 already exists. Do not create a second PR, change its draft/open state, merge it, close it, or deploy production.
- The current immediate authorization is development work on the existing feature branch. Production merge/deployment requires separate explicit owner authorization.
- Do not change Vercel project settings, root directories, domains, production branch mappings, secrets, DNS, billing or infrastructure.
- Do not send real contact emails, LinkedIn messages, calendar invitations, or other external communications. Do not create calendar events or incur expenditure.
- Do not change GitHub account settings, authenticated identity, email settings, or repository/user Git configuration. A local `git config user.email` changes commit metadata only; it does not change the authenticated GitHub account. If attribution is uncertain, inspect and report; do not guess or expose an email address.
- Never use destructive Git operations (`reset --hard`, force-push, history rewrite, destructive rebase, or deleting/stashing user changes) to reconcile a local checkout. Inspect `git status`, local commits and remote refs first; preserve and report local work.
- This is a public repository. Never add private Master CV files, phone numbers, credential identifiers, private account data, employer source, confidential client details, secrets, internal URLs or unapproved work disclosures.
- `noindex` is a crawler directive, not access control. Do not put confidential material in a preview.
- Do not fabricate ownership, job titles, dates, product metrics, architecture, outcomes, credential verification or personal contribution.
- Batch related edits into one atomic commit. Preserve CI path filters, cancellation groups and existing test gates. Avoid unnecessary preview deployments.
- Report what was actually tested. Do not turn blocked, partial or unexecuted checks into passes.

When an owner-dependent fact or authorization is missing, stop that specific item and report the exact decision needed. Continue with independent, already-approved work where safe.
