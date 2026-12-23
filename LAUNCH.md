# Launch Readiness — RxLogix site

Handoff notes: what changed, what is enforced technically, and what still
needs a human decision. Updated after the multi-page upgrade (Dec 2026).

## Verification checklist

```bash
npm install
npm run lint    # zero errors
npx tsc --noEmit          # clean
npm run build   # zero errors (standard)
EXPORT_MODE=static npm run build   # static export -> next-static-out/
npm run dev     # http://localhost:3000
```

**Server discipline**: `next start` must be restarted after every
`rm -rf .next && npm run build` — a stale server serving a changed disk
causes 500s on every chunk (looks like a broken, unstyled page: the
"stuck stats" incident of Dec 2026 was exactly this).

Key flows to click through after any change:

1. Load `/` — hero visible immediately (never blank); KPI chips carry † markers.
2. Click all four lifecycle stages; switch the role lens — copy swaps.
3. Navigate `/platform → /solutions → /resources → /about → /contact`.
4. Narrow to <768px — hamburger menu opens, links navigate, dialog closes.
5. Tab from the address bar — skip link first, focus rings visible, no trap.
6. Emulate `prefers-reduced-motion` — hero stays fully visible; animations stop.
7. Disable WebGL — hero panel falls back to the static SVG network.
8. Visit `/no-such-page` — branded 404 renders.
9. Watch the devtools console across all of the above — zero errors is the bar.

## Motion/perf upgrade (Dec 2026)

- `partialPrefetching: false` + `cacheComponents: false` in next.config.ts:
  on Next 16.5.3 the per-segment prefetcher requests `__next._*.txt`
  artifacts from the standard server, which does not emit them (console 404
  noise on every route change). The static export emits them and is clean.
- Hero three.js scene: one InstancedMesh (46 nodes) + one merged
  LineSegments lattice = 2 draw calls. Idle FPS went 17 → 60 in
  software-GL. dpr clamped [1,1.5], antialias off, `frameloop="demand"`
  under reduced motion.
- New: `motion` (counters/reveals), `lenis` (smooth scroll, off under
  reduced motion), `embla-carousel-react` + autoplay (product tour on
  /platform). Glass system in globals.css (`.sheen`, `.panel`,
  `.card-lift`); buttons rewritten with dark-glass shadows + press scale.
- Touch targets: all interactive elements ≥40px (menu 44px). Verified at
  375px; no horizontal overflow at 375/768/1024/1280 on all routes.

## The blank-page bug (fixed — keep it fixed)

The original hero entrance pre-hid content and animated it visible. When the
client `prefers-reduced-motion` snapshot flipped at hydration, the reveal never
ran and the page rendered blank at `opacity: 0`. The fix is a contract, now
documented in `hero.tsx`: content is visible by default; pre-hide + timeline
start happen in the same `requestAnimationFrame` tick; every code path
(reduced motion, unmount, replay) clears inline styles. Do not reintroduce a
persistent pre-hide state in any future animation.

## Build modes

- Standard (`npm run build`): full Next build for the contest exports.
- Static (`EXPORT_MODE=static`): `output: "export"` into `next-static-out/`,
  used by the Pages workflow. `robots.ts` / `sitemap.ts` carry
  `export const dynamic = "force-static"`, which is why `cacheComponents` is
  disabled in `next.config.ts`. `partialPrefetching` is off: on this
  Next 16.5.3 canary it requested `__next._*.txt` artifacts the build does
  not emit (console 404 noise).

## Consent architecture

The site is static: no analytics, no pixels, no tag managers, no chat
widgets, no cookies, no local storage. Nothing can execute or persist before
consent because nothing runs at all (fonts self-hosted via `next/font`;
all visuals first-party). If trackers are ever added, a consent gate must
ship in the same change and the Cookie Policy updated first.

## Research basis

All claims are classified on `/resources` with sources:
- † RxLogix-published vendor figures (60% faster detection, 15–20h per signal
  cycle, 50% audit-prep, 80% manual work, 75% productivity) — attributed,
  never presented as verified guarantees.
- `*` illustrative values in simulated UI previews.
- Company facts (founded 2010, CEO Raj More) from public profiles.
rxlogix.com itself blocks non-browser traffic (WAF); research relied on its
search-engine-indexed pages.

## Remaining `[TODO]` items — need the owner

- **Deployed domain**: `rxlogix.example.com` placeholder is rewritten to the
  Pages URL by the workflow; on a custom domain, update `layout.tsx` and
  `sitemap.ts` directly.
- **Enable GitHub Pages** on the repo (Settings → Pages → Source:
  GitHub Actions) — the workflow deploys on push to `main` once enabled.
- **Full mailing address / phone**: published listings show 20801 Biscayne
  Blvd, Aventura, FL 33180 — confirm with the client before publishing.
- **Brand marks**: the logo is an original placeholder; swap for official
  RxLogix assets if provided.
- **Certifications**: only claim GxP / Part 11 / GDPR certification with the
  certificate in hand (currently worded as alignment targets).
- **Client references**: only swap in named references with written
  clearance (currently organization types).
- **OG image**: add a 1200×630 asset and reference it in `layout.tsx`.
- **† metrics**: replace with client-verified figures when available; until
  then they stay attributed to RxLogix's published materials.
- **Counsel review**: legal pages are drafts; have qualified counsel approve
  final wording.

## Security posture

Static output, no server-side input, no forms, no auth, no secrets in the
repo (`.env*` gitignored). Rate limiting / CSRF not applicable while there
is no intake endpoint; revisit if a form or API route is added.
