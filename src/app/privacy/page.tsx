import type { Metadata } from "next";
import { BRAND, CONTACT } from "@/lib/content";
import { FooterCta } from "@/components/sections/footer-cta";
import { Navbar } from "@/components/sections/navbar";

export const metadata: Metadata = {
  title: "Privacy Policy — RxLogix",
  description:
    "How this RxLogix contest showcase website handles data: it is static, sets no cookies or analytics, and collects no personal data through the site itself.",
};

const updated = "December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">legal</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            Privacy Policy
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            {BRAND.legalName} · Last updated {updated}.
          </p>

          <div className="mt-10 flex flex-col gap-10 text-[14.5px] leading-relaxed text-mist">
            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                1. Scope of this policy
              </h2>
              <p className="mt-3">
                This policy covers the present website only. This is a
                static showcase site built for the RxLogix design contest. It
                consists of a single page plus informational pages, contains no
                account system, no checkout flow, and no embedded third-party
                content. It does not describe the data handling of the RxLogix
                SignalSense / Safety Intelligence product itself, which is
                governed by the agreements each customer signs — for the
                product privacy notice see{" "}
                <a
                  href={CONTACT.officialPrivacy}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  rxlogix.com/rxlogix-privacy-policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                2. Data collected through this site
              </h2>
              <p className="mt-3">
                None. The site renders entirely in your browser and operates
                without analytics, advertising pixels, session recording, chat
                widgets, or any other measurement tool. No personal data is
                transmitted to us while you browse it.
              </p>
              <p className="mt-3">
                The only way personal data can reach RxLogix through this site
                is if you choose to email us — the contact links open your own
                mail application. Those emails are handled per the notice
                above and applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                3. Cookies and local storage
              </h2>
              <p className="mt-3">
                This site sets no cookies and uses no local storage. Nothing
                is persisted on your device by us. If this ever changes, a
                consent mechanism will be added before any non-essential
                storage or tracker is activated, and this policy will be
                updated first.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                4. Your rights
              </h2>
              <p className="mt-3">
                Because no data is collected through the site, there is
                nothing for us to access, correct, or delete on request. For
                matters concerning RxLogix product data or any direct
                correspondence, contact{" "}
                <a
                  href={`mailto:${CONTACT.emailPrivacy}`}
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  {CONTACT.emailPrivacy}
                </a>{" "}
                and we will respond under the applicable data-protection law.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] font-bold text-alabaster">
                5. Contact
              </h2>
              <p className="mt-3">
                {BRAND.legalName} — {BRAND.location}. Product information:{" "}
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
