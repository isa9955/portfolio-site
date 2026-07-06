# Isabella — Portfolio

Personal portfolio for a Computer Science major, implemented from the
Claude Design project `Portfolio.dc.html`. Next.js 15 (App Router) +
TypeScript + Tailwind, with Sanity as the CMS, Clerk guarding the admin
Studio, and a Resend-backed contact form.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything degrades gracefully
npm run dev
```

The site runs with zero env vars: content falls back to `src/lib/site.ts`,
the contact form reports "not configured", and `/studio` shows setup steps.

## Architecture

| Piece | Where | Notes |
| --- | --- | --- |
| Page sections | `src/components/*` | Hero, NeonRoom, Pathway, ProjectsRail, SkillsMarquee, ResumeCta, OnRepeat, Writing, Contact |
| Fallback content | `src/lib/site.ts` | Hand-editable source of truth when the CMS is off |
| CMS | `src/sanity/*`, `/studio` | Schemas validate lengths/formats so entries can't break the layout |
| Contact API | `src/app/api/contact/route.ts` | Zod validation → honeypot → Turnstile → rate limit → Resend |
| Security headers | `next.config.mjs` | HSTS, X-Frame-Options, nosniff, referrer/permissions policies |
| CSP + Clerk gate | `middleware.ts` | Per-request nonce CSP; `/studio` requires Clerk sign-in when keys exist |

## Content management

- **Studio**: `/studio` — add/edit Projects, Writing, and On-Repeat songs.
  Schema validation rejects oversized or malformed entries before they can
  distort the layout.
- **Fallback / hand-editing**: edit `src/lib/site.ts`; it renders whenever
  Sanity is unconfigured, empty, or erroring.

## Design assets

Two assets are optional drop-ins from the original design project
(claude.ai/design → download, then place in `public/`):

- `public/images/pathway.png` — the golden-hour garden path (a generated
  SVG placeholder renders until then)
- `public/images/room-figures.png` — silhouette figures for the neon room
  (section renders without them)

Also drop `public/resume.pdf` for the résumé button, and update the
LinkedIn URL in `src/lib/site.ts`.

## Animation & performance principles

- Only `transform`/`opacity` are animated (marquees, reveals, pins, parallax).
- IntersectionObserver gates reveals so offscreen elements never animate.
- Lenis provides smooth scrolling; it is skipped entirely — along with
  parallax, kinetic letters, and pinned effects — under
  `prefers-reduced-motion` (pinned sections fall back to static/native
  scrolling layouts).
- Fonts via `next/font` (self-hosted), CMS images via `next/image`.
- Verify with Lighthouse + network throttling during development, and test
  the neon room on a real mid-range phone — blur/glow stacks are the most
  likely mobile bottleneck.

## Security model

- HTTPS forced via HSTS (+ `upgrade-insecure-requests` in the CSP).
- Nonce-based CSP with `strict-dynamic`; third-party allowances limited to
  Turnstile (script/frame) and Sanity (connect/img).
- Contact email address exists only in server env vars; the form posts to a
  serverless function which validates with the same Zod schema as the client.
- Spam defense in depth: rate limit → schema caps → honeypot → Turnstile.
- Auth is Clerk-hosted, nothing hand-rolled.
- Run `npm audit` regularly; CI-friendly: `npm audit --audit-level=high`.

## Git workflow

Branch per feature (`feature/<name>`), merged to `main` with `--no-ff`;
small imperative commits (`feat: …`, `build: …`, `chore: …`).
