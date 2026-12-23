# RxLogix — Website

**Enterprise AI for Drug Safety.** The RxLogix website (RxLogix Corporation,
enterprise Pharmacovigilance / Drug Safety & AI platform, Miami Beach, FL, USA).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # zero errors
npm run build    # zero errors (standard build)

EXPORT_MODE=static npm run build   # static export -> next-static-out/
```

The landing page must land its value proposition in **under 10 seconds**: one
headline, one line of value, two CTAs, three KPI chips and a simulated
product-preview panel. Multi-page navigation covers the rest.

## Site map

| Route | What it is |
| --- | --- |
| `/` | Hero (3D signal canvas, KPI chips) + interactive 4-stage lifecycle tour + outcomes + trust |
| `/platform` | The real product suite: PV Signal, PV Case Management, PV Reports, PV Publisher, PV Analytics, PV Data Hub, PV Risk Manager, Safety-In-A-Box + the PVOne.AI layer |
| `/solutions` | By audience (Ops / Signal Safety / Compliance / IT) + services (Cloud Ops, Support, Managed Services, Inspection Support) |
| `/resources` | Research & sources: every claim classified — †vendor-published, third-party, or *illustrative demo |
| `/about` | Company page: founded 2010, leadership, focus — only what public sources support |
| `/contact` | Verified rxlogix.com contact routes (info@ / sales@ / dpo@) |
| `/privacy` `/terms` `/cookies` `/accessibility` | Legal & compliance pages |

## Motion & interaction stack (this upgrade)

| Layer | Library | Why |
| --- | --- | --- |
| Springs/reveals/counters | `motion` v15 | `MotionCount` stat tickers, `MotionReveal` entrances, `layoutId` pill morph in the Uilora selector |
| Smooth scrolling | `lenis` | lerp-based wheel smoothing on a rAF loop; disabled under `prefers-reduced-motion` |
| Carousel physics | `embla-carousel-react` + `embla-carousel-autoplay` | drag/momentum/snap on the /platform product tour; autoplay off under reduced motion |
| Hero 3D | `three` + `@react-three/fiber` | rewritten to 2 draw calls (InstancedMesh + merged LineSegments): idle 17fps → 60fps |
| Micro pulses | Anime.js v5 | pipeline heartbeat & preview easing, reduced-motion guarded |
| Glass system | Tailwind v4 utilities | `.sheen` sweep, `.panel/.panel-flat` smoked glass, `.card-lift` |

GPU-only animated properties (`transform`, `opacity`); site-wide easing curve
`cubic-bezier(0.22, 1, 0.36, 1)`; every animation honors reduced motion.

## Design language — "Clinical Precision Luxury"

Obsidian canvas, hairline borders, restrained motion. The hero carries the
signature look: blueprint grid + dual glows, gradient "AI" headline accent,
gradient scroll-progress rail. All motion honors `prefers-reduced-motion`;
WebGL-degraded browsers get a static SVG network. The hero entrance uses a
**fail-safe contract**: content is visible by default and pre-hide only ever
exists inside the same tick that starts the reveal animation — the page can
never render blank (this was a real bug; see git history).

## Library roles (all vendored/adapted from official sources, MIT)

| Library | Role in this build |
| --- | --- |
| `three` + `@react-three/fiber` | Hero safety-signal network — 2 draw calls via instancing (WebGL-detected, static SVG fallback) |
| shadcn/ui + Radix UI | Button + Dialog primitives; the Dialog powers the mobile menu |
| Kokonut UI | Status pills, quick-action triggers, command/filter bar |
| Uilora | Classic-selector pattern — the pill segmented role selector |
| Motion Primitives | Scroll progress rail (gradient) |
| Magic UI | Border beam on the architecture card + marquee |
| Anime.js v5 | Pipeline pulse/state easing, isolated refs, cleanup, reduced-motion guarded (hero entrance now CSS-safe by default) |
| 21st.dev / Vengence UI | Split-screen architecture card layout + footer structure patterns |

## Research basis & truth-in-advertising

Every claim is classified on `/resources`: † figures are RxLogix-published
vendor figures repeated with attribution (never presented as verified
guarantees); `*` values are simulated demo data; company facts come from
public profiles. No invented testimonials, no scarcity counters, no
certification claims (GxP/Part 11/GVP are worded as alignment targets).

## Accessibility & resilience

Skip-to-content link, semantic landmarks, focus-visible rings, WCAG AA
secondary text (≥4.99:1 on every surface), reduced-motion honored everywhere,
WebGL fallback, no-JS renders fully (static export). Full statement:
`/accessibility`.

## Performance notes

- three.js is isolated to the home route via `next/dynamic` (`ssr: false`) —
  verified: it never loads on /platform or /about.
- No raster images exist on the site (all visuals are canvas/SVG/CSS), so
  there are zero image downloads, zero CLS from media, and nothing to
  lazy-load or blur-up. The image-loading checklist is satisfied by design.
- Backdrop blur is dropped below 768px (cost > depth on mid-range phones).
- Touch targets ≥40px everywhere (menu 44px, logo 40px, footer links padded
  to 40px+); verified at 375px across every interactive element.
- Responsive verified at 375/768/1024/1280 across all 11 routes: zero
  horizontal overflow.

## Submission exports

`exports/submission/` contains the contest-ready captures (also mirrored to
`download/rxlogix-submission/`): hero 1440×900, fullpage desktop PNG/WebP,
interactive pipeline, mobile 390×844 full page, and a ~600 KB preview reel
GIF. Captured from the production build with Playwright, zero console errors.
Full per-page screenshots live in `download/rxlogix-screenshots/`
(desktop 1440 + mobile 390, every route including 404).

## Deployment

Pushing to `main` triggers `.github/workflows/pages.yml`: lint → static
export (`EXPORT_MODE=static`) → rewrite the placeholder domain to the Pages
URL → deploy to GitHub Pages. See `LAUNCH.md` for the handoff details.
