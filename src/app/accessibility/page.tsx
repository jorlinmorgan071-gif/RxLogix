import type { Metadata } from "next";
import { BRAND } from "@/lib/content";
import { FooterCta } from "@/components/sections/footer-cta";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Accessibility Statement — RxLogix",
  description:
    "Accessibility commitments for the RxLogix showcase website: WCAG-minded contrast, keyboard support, reduced-motion and screen-reader semantics.",
};

const updated = "December 2026";

export default function AccessibilityPage() {
  return (
    <>
      <Navbar />
      <main className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">legal</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            Accessibility Statement
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            {BRAND.legalName} · Last updated {updated}.
          </p>

          <div className="mt-10 flex flex-col gap-10 text-[14.5px] leading-relaxed text-mist">
            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                1. Our approach
              </h2>
              <p className="mt-3">
                This site is built to WCAG 2.1 AA as its design target:
                body text and interface labels hold at least 4.5:1 contrast
                on every surface, all interactive elements are reachable and
                operable by keyboard with visible focus rings, headings follow
                a single logical order, decorative visuals are hidden from
                assistive technology, and every animation honors the
                reduced-motion setting.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                2. Built-in features
              </h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
                <li>A skip-to-content link as the first focusable element.</li>
                <li>
                  Full keyboard support for the lifecycle tour, role selector
                  and menu, with visible focus indicators.
                </li>
                <li>
                  The 3D hero visual is decorative — screen readers announce it
                  as a described product preview, and it never gates content.
                </li>
                <li>
                  A static fallback renders wherever WebGL is unavailable.
                </li>
                <li>
                  All entrance and looping animation is disabled when your
                  system requests reduced motion.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                3. Known limitations
              </h2>
              <p className="mt-3">
                The WebGL sculpture is a visual flourish; its information is
                duplicated as text in the adjacent panel, so nothing is lost
                if you cannot see it. If you hit a barrier we missed, tell us
                — reports are welcome and triaged as defects.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                4. Contact
              </h2>
              <p className="mt-3">
                Accessibility feedback: see the{" "}
                <a
                  href="/contact"
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  contact page
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
