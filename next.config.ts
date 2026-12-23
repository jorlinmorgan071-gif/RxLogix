import type { NextConfig } from "next";

/**
 * EXPORT_MODE=static (used by the Pages deploy workflow) emits
 * next-static-out/ — a fully static site: plain HTML + assets, no server
 * needed. The default build stays a standard Next build so the contest
 * exports (`npm run build` + `next start`) keep working unchanged.
 */
const isStatic = process.env.EXPORT_MODE === "static";

// GitHub Pages project sites serve under /<repo>/ — the static export must
// prefix every asset and link with it or the page ships as bare HTML with
// 404-ing CSS/JS (the exact "unstyled stuck stats" failure mode, in prod).
// PAGES_BASE_PATH lets CI override it; default is this repo's name.
const pagesBasePath = process.env.PAGES_BASE_PATH || "/RxLogix";

const nextConfig: NextConfig = {
  // cacheComponents removed: it conflicts with the `export const dynamic =
  // "force-static"` segment configs robots/sitemap need for static export.
  // partialPrefetching explicitly OFF: it is on by default in Next 16 and
  // requests `__next._*.txt` segment artifacts this build does not emit —
  // every route change then logs console 404s. The pages here are tiny;
  // full prefetch of the RSC payload is fast enough.
  cacheComponents: false,
  partialPrefetching: false,
  ...(isStatic
    ? {
        output: "export",
        distDir: "next-static-out",
        // Serve every route as <route>/index.html — the canonical GitHub
        // Pages form; no reliance on the host's .html fallback.
        trailingSlash: true,
        basePath: pagesBasePath,
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
