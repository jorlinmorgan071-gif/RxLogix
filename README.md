# RxLogix — Contest Website

**Enterprise AI for Drug Safety.** A contest showcase site for RxLogix
(enterprise Pharmacovigilance / Drug Safety & AI platform, Miami Beach, FL, USA).

The value proposition is designed to land in **under 10 seconds**: one headline,
one line of value, two CTAs, three KPI chips, and a live telemetry panel —
no walls of text, zero instructions needed.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # zero errors
npm run build    # fully static, zero errors
```

## The 5 bands

1. **Hero (above the fold)** — headline + value prop + `Request Demo` /
   `Explore Platform` CTAs + 3 KPI chips (tabular numerals); floating
   telemetry panel with a three.js safety-signal network, live status pills
   and a command bar. Entrance choreography by Anime.js.
2. **Interactive Platform Diagram** — clickable 4-node lifecycle
   (`Intake → Triage → Signal Detection → Submission`); every node swaps the
   preview card to a distinct UI state. A role-lens selector
   (PV Operations / Signal Safety / Compliance) re-frames the copy.
3. **Visual Proof & Outcomes** — three floating cards pairing a UI
   micro-preview with one metric and one outcome sentence.
4. **Enterprise Trust & Compliance** — regulatory readiness badges, security
   posture summary, client proof marquee.
5. **Single-Action Conversion Footer** — one CTA band + minimal links.

## Library roles (all vendored/adapted from official sources, MIT)

| Library | Role in this build |
| --- | --- |
| `three` + `@react-three/fiber` + `@react-three/drei` | Hero safety-signal molecular network (WebGL-detected, static SVG fallback) |
| shadcn/ui + Radix UI | Button, Card, Badge, Dialog primitives (`src/components/ui`) |
| Kokonut UI | Status pills, quick-action triggers, command/filter bar (`src/components/kokonut`) |
| Uilora | Classic-selector patterns — pill segmented role selector, underline selector, chips, dropdown (`src/components/uilora/classic-selectors.tsx`) |
| Motion Primitives | Scroll progress rail (`src/components/motion-primitives/scroll-progress.tsx`) |
| Magic UI | Border beam on the architecture card + client proof marquee (`src/components/magicui`) |
| Anime.js v5 | Hero entrance timeline + pipeline pulse/state easing, isolated refs with cleanup, `prefers-reduced-motion` guarded |
| 21st.dev / Vengence UI | Split-screen architecture card layout + footer structure patterns (`src/components/sections/footer-cta.tsx`, `pipeline.tsx`) |

## Accessibility & resilience

- `prefers-reduced-motion` respected everywhere: Anime.js timelines are skipped,
  the 3D scene renders on demand (no rotation/pulse), CSS animations are
  neutralized via a global media query.
- WebGL capability is detected at runtime; a static SVG node-network renders
  when WebGL is unavailable.
- Semantic landmarks, `aria-live` status pills, focus-visible rings on all
  interactive controls.

## Submission exports

`exports/submission/` contains the contest-ready captures (also mirrored in
the release notes):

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
submitting:

1. **Metrics** — every `*` metric (3.2M+ cases, 38% faster detection, 99.98%
   on-time submissions, 96% auto-extraction, 100% gate compliance) is an
   ILLUSTRATIVE PLACEHOLDER. Replace in `src/lib/content.ts` with figures
   verified against the official brief.
2. **Brand marks** — the logo mark is an original placeholder (hexagon +
   pulse trace). Swap for official RxLogix brand assets if provided.
3. **Compliance badges** — GxP, 21 CFR Part 11, ICH E2B(R3), GVP, GDPR are
   shown as *readiness categories*, not certifications. Map to the client's
   actual certifications.
4. **Client proof** — the marquee roster ("Top-20 Global Pharma", …) is a
   placeholder list. Replace with cleared client references/logos.
5. **Contact** — the footer CTA points to `hello@rxlogix.example`; wire up the
   real demo-request destination.
6. **Product naming** — copy references the platform generically ("RxLogix
   Safety Intelligence Platform"); align with official product names
   (e.g. SafetyEasy) if the brief requires them.
