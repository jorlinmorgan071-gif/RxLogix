import type { Metadata } from "next";
import { RESEARCH_SOURCES, HERO, OUTCOMES } from "@/lib/content";
import { Navbar } from "@/components/sections/navbar";
import { PageHero } from "@/components/sections/page-hero";
import { FooterCta } from "@/components/sections/footer-cta";

export const metadata: Metadata = {
  title: "Research & Sources — RxLogix",
  description:
    "The research basis of this site: every product, service and figure used, with its source and its reliability class — RxLogix-published, third-party profile, or illustrative demo data.",
};

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <PageHero
          eyebrow="research & sources"
          title="Every claim on this site, and where it came from."
          lede="A design-contest requirement is honest research. This page separates what RxLogix publishes about its own products from third-party profiles and from simulated demo data — so nothing on the site masquerades as something it isn&#39;t."
        />

        {/* Method */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-[22px] font-bold tracking-tight text-alabaster">
                How figures are classified
              </h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-hairline bg-obsidian-900/55 p-4">
                  <dt className="sys-tag text-precision-400">† vendor-published</dt>
                  <dd className="mt-2 text-[12.5px] leading-relaxed text-mist">
                    Figures from RxLogix&#39;s own product materials, repeated with
                    attribution. They are marketing claims by the vendor, not
                    independently verified performance guarantees.
                  </dd>
                </div>
                <div className="rounded-xl border border-hairline bg-obsidian-900/55 p-4">
                  <dt className="sys-tag text-verified-400">· third-party profiles</dt>
                  <dd className="mt-2 text-[12.5px] leading-relaxed text-mist">
                    Company facts from public profiles (founding year,
                    leadership). Consistent across sources; used without
                    sensitive details like headcount or revenue.
                  </dd>
                </div>
                <div className="rounded-xl border border-hairline bg-obsidian-900/55 p-4">
                  <dt className="sys-tag text-amber-warm">* illustrative demo</dt>
                  <dd className="mt-2 text-[12.5px] leading-relaxed text-mist">
                    Values inside simulated UI previews (queue depths, model
                    confidence, gate compliance). They demonstrate the
                    interface, never presented as real system records.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Source list */}
        <section id="sources" className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-balance text-[26px] font-bold tracking-tight text-alabaster sm:text-[30px]">
              Source list
            </h2>
            <p className="mt-3 max-w-[62ch] text-[14.5px] leading-relaxed text-mist">
              Each entry lists what was drawn from the source and how it is
              used on this site.
            </p>
            <ol className="mt-8 flex flex-col gap-4">
              {RESEARCH_SOURCES.map((s, i) => (
                <li key={s.url} className="panel-flat rounded-2xl p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-mist-dark">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[15.5px] font-semibold text-alabaster">
                      {s.label}
                    </h3>
                  </div>
                  <a
                    href={s.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="mt-1.5 block break-all font-mono text-[11.5px] text-precision-400 underline underline-offset-4 hover:text-precision-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                  >
                    {s.url}
                  </a>
                  <p className="mt-3 text-[13px] leading-relaxed text-mist">{s.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Where the numbers appear */}
        <section className="relative py-10 pb-20 lg:py-14 lg:pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-balance text-[26px] font-bold tracking-tight text-alabaster sm:text-[30px]">
              Where the headline figures appear
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag mb-4 text-mist-dark">hero KPI chips</p>
                <ul className="flex flex-col gap-3">
                  {HERO.kpis.map((k) => (
                    <li key={k.label} className="flex items-baseline gap-3 border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                      <span className="text-[20px] font-bold tabular-nums text-precision-400">
                        {k.value}
                      </span>
                      <span className="text-[12.5px] text-mist">{k.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[10.5px] text-mist-dark">{HERO.kpiNote}</p>
              </div>
              <div className="panel rounded-2xl p-6">
                <p className="sys-tag mb-4 text-mist-dark">outcome cards</p>
                <ul className="flex flex-col gap-3">
                  {OUTCOMES.map((o) => (
                    <li key={o.id} className="flex items-baseline gap-3 border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                      <span className="text-[20px] font-bold tabular-nums text-verified-400">
                        {o.metric}
                      </span>
                      <span className="text-[12.5px] text-mist">{o.metricLabel}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[10.5px] text-mist-dark">
                  All † figures are vendor-published — same class, same caveat.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterCta />
    </>
  );
}
