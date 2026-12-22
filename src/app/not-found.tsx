import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { FooterCta } from "@/components/sections/footer-cta";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[70vh] items-center py-16">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">404</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            This page isn’t part of the tour.
          </h1>
          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-mist">
            The address you reached doesn’t exist on this site. The lifecycle
            tour and contact routes are one click away.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-precision-500 px-7 text-[15px] font-semibold text-obsidian-950 outline-none transition-colors hover:bg-precision-400 focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              Back to the tour
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-xl border border-hairline-strong bg-graphite-800/60 px-7 text-[15px] font-semibold text-alabaster outline-none transition-colors hover:border-precision-500/50 hover:bg-graphite-700 focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
            >
              Contact
            </Link>
          </div>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
