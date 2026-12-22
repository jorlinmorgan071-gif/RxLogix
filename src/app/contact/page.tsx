import type { Metadata } from "next";
import { BRAND, CONTACT } from "@/lib/content";
import { FooterCta } from "@/components/sections/footer-cta";
import { Navbar } from "@/components/sections/navbar";
import { Logo } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Contact — RxLogix",
  description:
    "Get in touch with RxLogix about the Safety Intelligence Platform: product information, sales inquiries, and privacy contacts.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="sys-tag text-precision-400">contact</p>
          <h1 className="mt-3 text-balance text-[36px] font-extrabold tracking-tight text-alabaster">
            Talk to the RxLogix team.
          </h1>
          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-mist">
            Product questions, demo requests and RFI/RFP responses are handled
            by the RxLogix team. Email is the fastest route — your message goes
            straight to the people who can answer it.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${CONTACT.emailSales}?subject=RxLogix%20demo%20request`}
              className="panel group flex flex-col gap-2 rounded-2xl p-6 transition-colors hover:border-hairline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
            >
              <span className="sys-tag text-precision-400">demos & sales</span>
              <span className="text-[17px] font-semibold text-alabaster">
                Request a demo
              </span>
              <span className="font-mono text-[13px] text-mist">
                {CONTACT.emailSales}
              </span>
              <span className="text-[13px] leading-relaxed text-mist-dark">
                Include your company, role and case mix — we reply by email.
              </span>
            </a>
            <a
              href={`mailto:${CONTACT.emailInfo}?subject=RxLogix%20product%20information`}
              className="panel group flex flex-col gap-2 rounded-2xl p-6 transition-colors hover:border-hairline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
            >
              <span className="sys-tag text-verified-400">product info</span>
              <span className="text-[17px] font-semibold text-alabaster">
                Product questions
              </span>
              <span className="font-mono text-[13px] text-mist">
                {CONTACT.emailInfo}
              </span>
              <span className="text-[13px] leading-relaxed text-mist-dark">
                RFI and RFP response requests also go here.
              </span>
            </a>
            <a
              href={`mailto:${CONTACT.emailPrivacy}?subject=RxLogix%20privacy%20request`}
              className="panel group flex flex-col gap-2 rounded-2xl p-6 transition-colors hover:border-hairline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
            >
              <span className="sys-tag text-mist-dark">privacy</span>
              <span className="text-[17px] font-semibold text-alabaster">
                Data & privacy requests
              </span>
              <span className="font-mono text-[13px] text-mist">
                {CONTACT.emailPrivacy}
              </span>
              <span className="text-[13px] leading-relaxed text-mist-dark">
                For matters involving RxLogix product data.
              </span>
            </a>
            <div className="panel flex flex-col gap-2 rounded-2xl p-6">
              <span className="sys-tag text-mist-dark">company</span>
              <span className="flex items-center gap-2.5">
                <Logo className="[&_svg]:!size-5" />
                <span className="text-[15px] font-semibold text-alabaster">
                  {BRAND.legalName}
                </span>
              </span>
              <span className="text-[13px] leading-relaxed text-mist-dark">
                {BRAND.location} · Official site:{" "}
                <a
                  href={CONTACT.officialSite}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  rxlogix.com
                </a>
              </span>
            </div>
          </div>

          <p className="mt-8 text-[12.5px] leading-relaxed text-mist-dark">
            This showcase site has no forms and sets no cookies — messages are
            sent from your own mail application, which keeps personal data out
            of the website entirely.
          </p>
        </div>
      </main>
      <FooterCta />
    </>
  );
}
