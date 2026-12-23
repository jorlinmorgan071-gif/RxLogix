import type { NextConfig } from "next";

/**
 * EXPORT_MODE=static (used by the Pages deploy workflow) emits
 * next-static-out/ — a fully static site: plain HTML + assets, no server
 * needed. The default build stays a standard Next build so the contest
 * exports (`npm run build` + `next start`) keep working unchanged.
 */
const isStatic = process.env.EXPORT_MODE === "static";

const nextConfig: NextConfig = {
  // cacheComponents removed: it conflicts with the `export const dynamic =
  // "force-static"` segment configs robots/sitemap need for static export.
  // partialPrefetching explicitly OFF: it is on by default in Next 16 and
  // requests `__next._*.txt` segment artifacts this build does not emit —
  // every route change then logs console 404s. The pages here are tiny;
  // full prefetch of the RSC payload is fast enough.
  cacheComponents: false,
  partialPrefetching: false,
  ...(isStatic ? { output: "export", distDir: "next-static-out" } : {}),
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
