import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BRAND,
  PLATFORM_PRODUCTS,
  PLATFORM_AI,
} from "@/lib/content";
import { Navbar } from "@/components/sections/navbar";
import { PageHero } from "@/components/sections/page-hero";
import { FooterCta } from "@/components/sections/footer-cta";
import { BorderBeam } from "@/components/magicui/border-beam";
import { KokonutStatusPill } from "@/components/kokonut/status-pill";
import { ProductTour, type TourSlide } from "@/components/motion/product-tour";

const TOUR_SLIDES: TourSlide[] = [
  {
    id: "slide-intake",
    eyebrow: "tour · 01",
    title: "A case lands. The platform does the paperwork.",
    body: "Intake automation reads every channel — E2B gateways, call centers, literature, medical inquiries — extracts the fields, flags duplicates and hands the reviewer a prepared case, not a blank form.",
    chips: ["E2B(R3)", "CIOMS I", "auto-extract 96%*", "dedupe"],
  },
  {
    id: "slide-triage",
    eyebrow: "tour · 02",
    title: "Priority is computed, not guessed.",
    body: "Every case is scored against severity, expectedness and the submission clock per regulator. Reviewers open the day pre-ranked; nothing urgent hides at the bottom of the queue.",
    chips: ["P1–P3", "SLA clocks", "risk-ranked"],
  },
  {
    id: "slide-signal",
    eyebrow: "tour · 03",
    title: "Signals surface with their evidence attached.",
    body: "Disproportionality analytics and AI models scan the cumulative dataset. Safety physicians review AI-ranked candidates with complete evidence trails — validation decisions document themselves.",
    chips: ["18.4M refs*", "confidence 0.93*", "evidence trails"],
  },
  {
    id: "slide-submission",
    eyebrow: "tour · 04",
    title: "Submissions leave only when they are clean.",
    body: "Gateway validations check schema, narrative completeness and causality before anything is transmitted. Acknowledgements are reconciled automatically; the audit trail closes itself.",
    chips: ["zero rejections*", "audit trail", "auto-ack"],
  },
];

export const metadata: Metadata = {
  title: "Platform — RxLogix Safety Platform",
  description:
    "The RxLogix safety platform: PV Case Management, PV Signal, PV Reports, PV Publisher, PV Analytics, PV Data Hub, PV Risk Manager and Safety-In-A-Box, unified by the PVOne.AI layer.",
};

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <PageHero
          eyebrow="the platform"
          title="One safety platform. Every step of the lifecycle."
          lede="RxLogix&#39;s product suite covers pharmacovigilance end to end — case intake, signal detection, aggregate reporting, submission and the data warehouse behind it all. Every product lists below with what it actually does."
        />

        {/* Embla product tour — swipe/drag, autoplay (reduced-motion aware) */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <span className="sys-tag text-precision-400">the 30-second tour</span>
                <h2 className="mt-2 text-[24px] font-bold tracking-tight text-alabaster sm:text-[28px]">
                  Watch the lifecycle, end to end.
                </h2>
              </div>
              <span className="hidden font-mono text-[10.5px] text-mist-dark sm:block">
                swipe / drag · values simulated
              </span>
            </div>
            <ProductTour slides={TOUR_SLIDES} />
            <p className="mt-4 font-mono text-[10.5px] text-mist-dark">
              * illustrative values in simulated previews — see /resources.
            </p>
          </div>
        </section>

        {/* PVOne.AI band */}
        <section className="relative py-10 lg:py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="panel relative overflow-hidden rounded-2xl p-6 sm:p-10">
              <BorderBeam size={140} duration={9} colorFrom="#38bdf8" colorTo="#2dd4bf" borderWidth={1.2} />
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <span className="sys-tag text-precision-400">the AI layer</span>
                  <h2 className="mt-3 text-balance text-[28px] font-bold tracking-tight text-alabaster sm:text-[34px]">
                    {PLATFORM_AI.name}
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-mist">
                    {PLATFORM_AI.summary}
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {PLATFORM_AI.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-mist">
                        <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-precision-500" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 rounded-xl border border-hairline bg-obsidian-900/55 p-5">
                  <div className="flex items-center justify-between">
                    <KokonutStatusPill label="Agentic workflow · demo" tone="cyan" busy />
                    <span className="sys-tag text-mist-dark">simulated data</span>
                  </div>
                  <dl className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-hairline bg-obsidian-900/60 p-3.5">
                      <dt className="sr-only">Case automation</dt>
                      <dd className="text-[22px] font-bold tabular-nums text-precision-400">80%†</dd>
                      <dd className="mt-1 text-[11px] leading-tight text-mist-dark">less manual work</dd>
                    </div>
                    <div className="rounded-lg border border-hairline bg-obsidian-900/60 p-3.5">
                      <dt className="sr-only">Productivity</dt>
                      <dd className="text-[22px] font-bold tabular-nums text-verified-400">75%†</dd>
                      <dd className="mt-1 text-[11px] leading-tight text-mist-dark">productivity increase</dd>
                    </div>
                  </dl>
                  <p className="text-[11px] leading-relaxed text-mist-dark">
                    †RxLogix-published PVOne.AI figures — vendor marketing material, see /resources.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section className="relative py-10 pb-20 lg:py-14 lg:pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-balance text-[28px] font-bold tracking-tight text-alabaster sm:text-[32px]">
              The suite, product by product
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-mist">
              Composition of the suite follows RxLogix&#39;s official product listing; each card says what the product does, not what it might do.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_PRODUCTS.map((prod) => (
                <li key={prod.id} className="panel card-lift flex flex-col rounded-2xl p-6">
                  <span className="sys-tag text-mist-dark">{prod.category}</span>
                  <h3 className="mt-2 text-[19px] font-bold tracking-tight text-alabaster">
                    {prod.name}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-mist">
                    {prod.summary}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {prod.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[12.5px] leading-snug text-mist-dark">
                        <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-verified-500" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-hairline pt-4">
                    <span className="text-[20px] font-bold tabular-nums text-precision-400">
                      {prod.stat.value}
                    </span>{" "}
                    <span className="text-[11.5px] text-mist-dark">{prod.stat.label}</span>
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-hairline bg-obsidian-900/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[52ch] text-[14px] leading-relaxed text-mist">
                Want the full platform walkthrough with your own case mix? A
                10-minute demo reaches the people who build {BRAND.name}.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-precision-500 px-6 text-[14.5px] font-semibold text-obsidian-950 outline-none transition-colors hover:bg-precision-400 focus-visible:ring-2 focus-visible:ring-precision-500/70"
              >
                Request Demo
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
