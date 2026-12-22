import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS_AUDIENCES, SERVICES, TRUST_BADGES, SECURITY_POSTURE, CLIENT_PROOF } from "@/lib/content";
import { Marquee } from "@/components/magicui/marquee";
import { Navbar } from "@/components/sections/navbar";
import { PageHero } from "@/components/sections/page-hero";
import { FooterCta } from "@/components/sections/footer-cta";

export const metadata: Metadata = {
  title: "Solutions — RxLogix",
  description:
    "Who RxLogix serves and what comes with it: solutions by role, the service lines (cloud operations, 24/7 support, managed services, inspection support) and the security posture.",
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <PageHero
          eyebrow="solutions"
          title="Built for the people who live in the case list."
          lede="Different teams measure success differently. Operations wants flat queues, safety wants earlier signals, compliance wants inspection-proof evidence, IT wants fewer risk surfaces. The platform is the same; the lens changes."
        />

        {/* Audiences */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <ul className="grid gap-5 md:grid-cols-2">
              {SOLUTIONS_AUDIENCES.map((a) => (
                <li key={a.id} className="panel rounded-2xl p-6 sm:p-7">
                  <h2 className="text-[20px] font-bold tracking-tight text-alabaster">
                    {a.title}
                  </h2>
                  <p className="mt-3 rounded-lg border border-hairline bg-obsidian-900/50 px-3.5 py-2.5 text-[13px] leading-relaxed text-amber-warm">
                    {a.pain}
                  </p>
                  <p className="mt-3.5 text-[14px] leading-relaxed text-mist">
                    {a.answer}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-balance text-[28px] font-bold tracking-tight text-alabaster sm:text-[32px]">
              What comes with it
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-mist">
              The service lines around the software, per RxLogix&#39;s published services offering.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <li key={s.id} className="panel-flat rounded-2xl p-6">
                  <h3 className="text-[16.5px] font-bold tracking-tight text-alabaster">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-mist">
                    {s.summary}
                  </p>
                  <p className="mt-3 font-mono text-[10.5px] text-mist-dark">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Trust & security */}
        <section id="trust" className="relative py-10 pb-20 lg:py-14 lg:pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag mb-4 text-mist-dark">regulatory readiness</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {TRUST_BADGES.map((b) => (
                    <li
                      key={b.id}
                      className="rounded-xl border border-hairline bg-obsidian-900/55 p-3.5 transition-colors hover:border-hairline-strong"
                    >
                      <span className="block text-[13px] font-semibold text-alabaster">{b.label}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-mist-dark">{b.hint}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[10px] text-mist-dark">
                  Capability alignment targets — not third-party certifications.
                </p>
              </div>
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag mb-4 text-mist-dark">security posture</p>
                <dl className="flex flex-col gap-3.5">
                  {SECURITY_POSTURE.map((s) => (
                    <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                      <dt className="text-[12.5px] text-mist">{s.label}</dt>
                      <dd className="font-mono text-[11.5px] text-verified-400">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-8">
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
            </div>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-hairline bg-obsidian-900/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[52ch] text-[14px] leading-relaxed text-mist">
                Tell us which lens matters most to you — the demo follows your
                role, not a fixed script.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-precision-500 px-6 text-[14.5px] font-semibold text-obsidian-950 outline-none transition-colors hover:bg-precision-400 focus-visible:ring-2 focus-visible:ring-precision-500/70"
              >
                Talk to us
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
