import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, COMPANY, CONTACT, CLIENT_PROOF } from "@/lib/content";
import { Marquee } from "@/components/magicui/marquee";
import { Navbar } from "@/components/sections/navbar";
import { PageHero } from "@/components/sections/page-hero";
import { FooterCta } from "@/components/sections/footer-cta";

export const metadata: Metadata = {
  title: "About — RxLogix Corporation",
  description:
    "RxLogix Corporation: a global pharmacovigilance solutions company founded in 2010, building safety software and expert services. What we publish about the company and where it comes from.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <PageHero
          eyebrow="about"
          title="Pharmacovigilance is the whole business."
          lede="RxLogix is a global pharmacovigilance solutions company: safety software and the expert services around it. This page sticks to what public sources support — no invented headcount, revenue or client logos."
        />

        {/* Company facts */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-5 md:grid-cols-3">
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag text-mist-dark">founded</p>
                <p className="mt-2 text-[34px] font-extrabold tabular-nums text-alabaster">
                  {COMPANY.founded}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-mist">
                  Consistent across public company profiles — see /resources.
                </p>
              </div>
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag text-mist-dark">leadership</p>
                <p className="mt-3 text-[15.5px] font-semibold leading-snug text-alabaster">
                  {COMPANY.leadership}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-mist">
                  Co-founded after years building safety systems; leads as CEO
                  and Chief Architect.
                </p>
              </div>
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag text-mist-dark">focus</p>
                <p className="mt-3 text-[15.5px] font-semibold leading-snug text-alabaster">
                  {COMPANY.focus}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-mist">
                  Software plus services — the platform and the teams that run
                  it with you.
                </p>
              </div>
            </div>

            <div className="mt-8 panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-[22px] font-bold tracking-tight text-alabaster">
                What we deliberately don&#39;t say
              </h2>
              <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-mist">
                Headcount, revenue figures, named customers and certification
                claims are all published somewhere by third parties — but not
                by {BRAND.legalName} on this site. Until the company itself
                publishes or confirms them, they stay off. That&#39;s the standard
                this site holds itself to, and it&#39;s the same reason every
                number on it carries a marker and a source entry on
                /resources.
              </p>
              <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-mist">
                The company&#39;s own website is the authority on the company:{" "}
                <a
                  href={CONTACT.officialSite}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-precision-400 underline underline-offset-4 hover:text-precision-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
                >
                  rxlogix.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Org types marquee */}
        <section className="relative py-10 pb-20 lg:py-14 lg:pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="sys-tag mb-3 text-center text-mist-dark">who it serves · organization types</p>
            <Marquee pauseOnHover className="[--duration:38s]">
              {CLIENT_PROOF.map((c) => (
                <span
                  key={c}
                  className="mx-2 inline-flex items-center rounded-full border border-hairline bg-obsidian-900/60 px-4 py-1.5 text-[12px] font-medium whitespace-nowrap text-mist"
                >
                  {c}
                </span>
              ))}
            </Marquee>
            <p className="mt-3 text-center font-mono text-[10px] text-mist-dark">
              Illustrative organization types RxLogix serves — not client references.
            </p>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-hairline bg-obsidian-900/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[52ch] text-[14px] leading-relaxed text-mist">
                {BRAND.legalName} — {BRAND.location}. Reach the team directly:
                {CONTACT.emailSales}
              </p>
              <Link
                href="/contact"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-precision-500 px-6 text-[14.5px] font-semibold text-obsidian-950 outline-none transition-colors hover:bg-precision-400 focus-visible:ring-2 focus-visible:ring-precision-500/70"
              >
                Contact
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterCta />
    </>
  );
}
