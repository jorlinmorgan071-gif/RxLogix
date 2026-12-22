import type { Metadata } from "next";
import { BRAND, CONTACT } from "@/lib/content";
import { FooterCta } from "@/components/sections/footer-cta";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Terms of Use — RxLogix",
  description:
    "Terms governing use of the RxLogix contest showcase website, including the illustrative nature of its metrics and demo data.",
};

const updated = "December 2026";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">legal</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            Terms of Use
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            {BRAND.legalName} · Last updated {updated}.
          </p>

          <div className="mt-10 flex flex-col gap-10 text-[14.5px] leading-relaxed text-mist">
            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                1. Nature of this website
              </h2>
              <p className="mt-3">
                This is a design-contest showcase website, provided for
                information only. It is not an offer of sale, does not create
                any contract, and must not be relied on as a statement of
                product specifications. If you proceed to purchase or license
                any RxLogix product, separate written agreements will govern.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                2. Illustrative metrics and demo data
              </h2>
              <p className="mt-3">
                Figures marked with an asterisk (for example cases processed,
                faster detection, on-time submissions) are illustrative and
                pending verification; they are not performance guarantees.
                Numbers shown inside product previews — queue depths, signal
                counts, confidence scores — are simulated demo data designed
                to demonstrate the interface, not records of real cases or
                live system state.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                3. Acceptable use
              </h2>
              <p className="mt-3">
                You may view and share this site. You may not misrepresent it
                as your own work, use it to imply a certification or
                endorsement that does not exist, or link to it in a way that
                suggests RxLogix endorses another product or service.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                4. Third-party marks and compliance references
              </h2>
              <p className="mt-3">
                References to standards such as GxP, 21 CFR Part 11, ICH
                E2B(R3), GVP and GDPR describe design targets and supported
                exchange formats; they are not claims of third-party
                certification. All product names and standards mentioned are
                the property of their respective owners.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                5. Liability
              </h2>
              <p className="mt-3">
                The site is provided as-is, without warranty of any kind. To
                the maximum extent permitted by law, {BRAND.legalName} is not
                liable for any loss arising from use of, or reliance on, this
                website or its illustrative content.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                6. Contact
              </h2>
              <p className="mt-3">
                Questions about these terms:{" "}
                <a
                  href={`mailto:${CONTACT.emailInfo}`}
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  {CONTACT.emailInfo}
                </a>
                . Sales:{" "}
                <a
                  href={`mailto:${CONTACT.emailSales}`}
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  {CONTACT.emailSales}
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
