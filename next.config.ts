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
  // partialPrefetching removed: on this Next 16.5.3 canary it requests
  // `__next._*.txt` segment artifacts the build does not emit (console 404
  // noise). Neither is needed — every page on this site is static.
  ...(isStatic ? { output: "export", distDir: "next-static-out" } : {}),
  // Static export cannot emit dynamic server routes; robots/sitemap switch
  // to `export const dynamic = "force-static"` and are prerendered.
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
