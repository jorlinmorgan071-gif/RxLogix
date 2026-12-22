import type { Metadata } from "next";
import { BRAND } from "@/lib/content";
import { FooterCta } from "@/components/sections/footer-cta";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Cookie Policy — RxLogix",
  description:
    "This RxLogix showcase website sets no cookies and runs no analytics or third-party trackers.",
};

const updated = "December 2026";

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">legal</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            Cookie Policy
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            {BRAND.legalName} · Last updated {updated}.
          </p>

          <div className="mt-10 flex flex-col gap-10 text-[14.5px] leading-relaxed text-mist">
            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                1. In short
              </h2>
              <p className="mt-3">
                This website sets no cookies — not even functional ones. It
                runs no analytics, no advertising pixels, no session recording,
                no chat widgets and no embedded third-party content, so there
                is nothing to consent to and nothing to manage.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                2. Why this is possible
              </h2>
              <p className="mt-3">
                The site is a static showcase: every page is pre-built and
                served as-is, with fonts self-hosted and all visuals rendered
                locally in your browser. No request is made to a third party
                while you browse, and nothing is stored on your device by us.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                3. If this changes
              </h2>
              <p className="mt-3">
                Should measurement or embedded content ever be added, a
                consent banner will appear first and non-essential trackers
                will stay switched off until you opt in. This policy will be
                updated before any such change goes live.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                4. Related pages
              </h2>
              <p className="mt-3">
                See the{" "}
                <a
                  href="/privacy"
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  Privacy Policy
                </a>{" "}
                for how data is handled on this site.
              </p>
            </section>
          </div>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
