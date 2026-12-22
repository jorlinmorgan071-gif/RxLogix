# Launch Readiness — RxLogix showcase site

Audit + upgrade pass, December 2026. This file is the handoff: what changed,
what is enforced technically, and what still needs a human decision.

## Verification checklist

```bash
npm install
npm run lint   # zero errors
npm run build  # zero errors
npm run dev    # http://localhost:3000
```

Key flows to click through after any change:

1. Load `/` — hero animates once; KPI chips and asterisks visible.
2. Click all four lifecycle nodes; switch the role lens — copy swaps.
3. Narrow to <768px — hamburger menu opens, links navigate, dialog closes.
4. Tab from the address bar — skip link first, then logo, nav, CTAs; focus
   rings visible throughout; no trap.
5. Keyboard through the mobile menu — Esc closes; focus returns to trigger.
6. Visit `/privacy`, `/terms`, `/cookies`, `/accessibility`, `/contact`,
   `/no-such-page` (404) — each renders with navbar + footer.
7. Emulate `prefers-reduced-motion` — entrance and marquee stop; content
   stays visible.
8. Disable WebGL — hero panel falls back to the static SVG network.

## Consent architecture

The site is static: no analytics, no pixels, no tag managers, no chat
widgets, no map or media embeds, no cookies, no local storage. Nothing can
execute or persist before consent because nothing runs at all — verified by
inspection (all fonts self-hosted via `next/font`; every visual is
first-party SVG/WebGL). If trackers are ever added, a consent gate must ship
in the same change and the Cookie Policy must be updated first.

## Remaining `[TODO]` items — need the owner's confirmation

- **Deployed domain** — `src/app/layout.tsx` and `src/app/sitemap.ts` use
  `https://rxlogix.example.com` as `metadataBase`/sitemap origin. Replace on
  deploy.
- **Illustrative metrics** — every `*` figure in `src/lib/content.ts` needs
  verified numbers from the official RxLogix brief before the contest
  submission; the asterisk + footer note must then be removed together.
- **Mailing address / phone** — not published on rxlogix.com's indexed pages;
  footer uses "Miami Beach, FL, USA" from the contest brief. Replace with the
  full address once confirmed (a third-party listing shows 20801 Biscayne
  Blvd, Aventura, FL 33180 — unverified, do not publish without checking).
- **Client references** — the trust marquee lists organization *types*, not
  clients. Only swap in named references with written clearance, and then
  only as logos/quotes with permission on file.
- **Compliance posture** — trust badges are worded as design-target alignment
  ("GxP-aligned"), never as certifications. Before claiming any certification,
  get the certificate in hand and change the wording in
  `src/lib/content.ts`.
- **Refund/cancellation policy** — not applicable today: the site sells
  nothing and has no checkout. If commerce is added, a refund/cancellation
  policy page and its footer link must ship with the checkout flow, along
  with price/tax/renewal disclosures.
- **OG image** — `openGraph` currently has no image asset (the export PNGs
  live outside the app). Add a 1200×630 asset and reference it in
  `layout.tsx` on deploy.

## Legal & IP notes

- All page copy, SVG/WebGL visuals, and code are original to this repo or
  vendored from MIT-licensed component libraries (Magic UI, Motion
  Primitives, Kokonut, Uilora patterns, shadcn/ui primitives) — see the
  library table in README.md.
- Fonts: Plus Jakarta Sans and JetBrains Mono, both OFL, self-hosted by
  `next/font` (no third-party font requests).
- No UGC — no DMCA/takedown path is required. If comments/uploads are ever
  added, add a designated agent contact to `/terms`.
- Legal pages are drafts for review, not legal advice; have counsel approve
  the final wording.

## Security posture

Static output, no server-side input, no forms, no auth, no secrets in the
repo (`.env*` is gitignored; the only env var is the local dev database URL).
Rate limiting / CSRF are not applicable while there is no intake endpoint;
revisit the moment a form or API route is added.
