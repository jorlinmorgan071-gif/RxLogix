"use client";

/**
 * Route-level error boundary (App Router). Renders a quiet recovery
 * surface; logging/observability can be wired later (see LAUNCH.md).
 */

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="relative flex min-h-[70vh] items-center py-16">
      <div className="mx-auto max-w-3xl px-5">
        <p className="sys-tag text-amber-warm">error</p>
        <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
          Something went wrong on our side.
        </h1>
        <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-mist">
          The page failed to render. You can retry immediately — if it keeps
          happening, email us and we’ll fix it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center rounded-xl bg-precision-500 px-7 text-[15px] font-semibold text-obsidian-950 outline-none transition-colors hover:bg-precision-400 focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
          >
            Try again
          </button>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-xl border border-hairline-strong bg-graphite-800/60 px-7 text-[15px] font-semibold text-alabaster outline-none transition-colors hover:border-precision-500/50 hover:bg-graphite-700 focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
