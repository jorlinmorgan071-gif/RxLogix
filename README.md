# RxLogix — Contest Website

**Enterprise AI for Drug Safety.** A contest showcase site for RxLogix
(RxLogix Corporation, enterprise Pharmacovigilance / Drug Safety & AI
platform, Miami Beach, FL, USA).

The value proposition is designed to land in **under 10 seconds**: one headline,
one line of value, two CTAs, three KPI chips, and a simulated product-preview
panel — no walls of text, zero instructions needed.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # zero errors
npm run build    # fully static, zero errors
```

See `LAUNCH.md` for the verification checklist, consent architecture, and the
open `[TODO]` list (deployed domain, verified metrics, full mailing address).

## The 5 bands

1. **Hero (above the fold)** — headline + value prop + `Request Demo` /
   `Explore Platform` CTAs + 3 KPI chips (tabular numerals, asterisked);
   floating product-preview panel with a three.js safety-signal network,
   status pills and a command bar. All panel figures are labeled simulated
   demo data. Entrance choreography by Anime.js.
2. **Interactive Platform Diagram** — clickable 4-node lifecycle
   (`Intake → Triage → Signal Detection → Submission`); every node swaps the
   preview card to a distinct UI state. A role-lens selector
   (PV Operations / Signal Safety / Compliance) re-frames the copy.
3. **Visual Proof & Outcomes** — three floating cards pairing a UI
   micro-preview with one asterisked metric and one outcome sentence.
4. **Enterprise Trust & Compliance** — capability-alignment badges (not
   certifications), security posture summary, organization-types marquee.
5. **Single-Action Conversion Footer** — one CTA band, verified contact
   emails, business identity and legal links.

## Library roles (all vendored/adapted from official sources, MIT)

| Library | Role in this build |
| --- | --- |
| `three` + `@react-three/fiber` + `@react-three/drei` | Hero safety-signal molecular network (WebGL-detected, static SVG fallback) |
| shadcn/ui + Radix UI | Button + Dialog primitives (`src/components/ui`); the Dialog powers the mobile menu |
| Kokonut UI | Status pills, quick-action triggers, command/filter bar (`src/components/kokonut`) |
| Uilora | Classic-selector pattern — the pill segmented role selector (`src/components/uilora/classic-selectors.tsx`) |
| Motion Primitives | Scroll progress rail (`src/components/motion-primitives/scroll-progress.tsx`) |
| Magic UI | Border beam on the architecture card + organization-types marquee (`src/components/magicui`) |
| Anime.js v5 | Hero entrance timeline + pipeline pulse/state easing, isolated refs with cleanup, `prefers-reduced-motion` guarded |
| 21st.dev / Vengence UI | Split-screen architecture card layout + footer structure patterns (`src/components/sections/footer-cta.tsx`, `pipeline.tsx`) |

## Accessibility & resilience

- `prefers-reduced-motion` respected everywhere: Anime.js timelines are skipped,
  the 3D scene renders on demand (no rotation/pulse), CSS animations are
  neutralized via a global media query.
- WebGL capability is detected at runtime; a static SVG node-network renders
  when WebGL is unavailable.
- Skip-to-content link, semantic landmarks, `aria-live` status pills,
  focus-visible rings on all interactive controls; secondary text meets
  WCAG AA (≥ 4.5:1) on every surface.
- Full statement: `/accessibility`.

## Legal & trust

`/privacy`, `/terms`, `/cookies`, `/accessibility` and `/contact` ship with the
site. No analytics, no third-party scripts, no cookies — the site is fully
static and collects nothing. Metrics shown with an asterisk are illustrative
placeholders pending verification against the official RxLogix brief.

## Submission exports

`exports/submission/` contains the contest-ready captures:

- `01-hero-1440x900.png` — above-the-fold hero (exact 1440×900, 2× supersampled)
- `02-fullpage-desktop.png` / `.webp` — full desktop page
- `03-interactive-pipeline.png` — interactive pipeline band
- `04-mobile-390x844.png` — full mobile page (responsive)
- `05-preview-reel.gif` — lightweight animated tour (~3.8 MB)

Captured from the production build with Playwright (Chromium), zero console
errors.

## ⚠️ Manual review before uploading (contest brief compliance)

The attached brief file contained the submission repo + token only — **no
verified metrics, brand marks, or product claims were provided.** Before
submitting (full list in `LAUNCH.md`):

1. **Metrics** — every `*` metric (3.2M+ cases, 38% faster detection, 99.98%
   on-time submissions, 96% auto-extraction, 100% gate compliance) is an
   ILLUSTRATIVE PLACEHOLDER. Replace in `src/lib/content.ts` with figures
   verified against the official brief, then remove the asterisks and the
   footer note together.
2. **Brand marks** — the logo mark is an original placeholder (hexagon +
   pulse trace). Swap for official RxLogix brand assets if provided.
3. **Compliance posture** — GxP, 21 CFR Part 11, ICH E2B(R3), GVP, GDPR are
   worded as design-target alignment, not certifications. Only claim a
   certification with the certificate in hand.
4. **Client references** — the marquee lists organization *types* RxLogix
   serves, not clients. Only swap in named references with written clearance.
5. **Contact & address** — demo/sales/privacy emails are verified against
   rxlogix.com; the full mailing address and phone still need client
   confirmation (a third-party listing shows 20801 Biscayne Blvd, Aventura,
   FL 33180 — unverified, do not publish without checking).
