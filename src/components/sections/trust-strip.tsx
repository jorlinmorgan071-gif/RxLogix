/**
 * Band 4 — Enterprise Trust & Compliance Strip.
 * Regulatory readiness categories, a security posture summary, and a
 * pharma/regulatory proof marquee (Magic UI). Badges are presented as
 * readiness categories, not certifications, pending brief verification.
 */

import { FileCheck2, Fingerprint, Globe2, Lock, ScrollText, ShieldCheck } from "lucide-react";
import { CLIENT_PROOF, SECURITY_POSTURE, TRUST_BADGES } from "@/lib/content";
import { Marquee } from "@/components/magicui/marquee";

const BADGE_ICONS = {
  gxp: ScrollText,
  part11: FileCheck2,
  e2b: Globe2,
  gvp: ShieldCheck,
  gdpr: Lock,
} as const;

export function TrustStrip() {
  return (
    <section id="trust" className="relative py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent"
      />
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="sys-tag text-amber-warm">enterprise trust</span>
            <h2 className="mt-3 text-[30px] font-bold tracking-tight text-alabaster sm:text-[36px]">
              Regulator-ready by design.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mist">
              The controls inspectors look for are built into the platform —
              not bolted on at audit time.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Readiness badges */}
          <div className="panel rounded-2xl p-6">
            <p className="sys-tag mb-4 text-mist-dark">regulatory readiness</p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TRUST_BADGES.map((b) => {
                const Icon = BADGE_ICONS[b.id as keyof typeof BADGE_ICONS];
                return (
                  <li
                    key={b.id}
                    className="flex items-start gap-3 rounded-xl border border-hairline bg-obsidian-900/55 p-3.5 transition-colors hover:border-hairline-strong"
                  >
                    <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-verified-500" />
                    <span>
                      <span className="block text-[13px] font-semibold text-alabaster">{b.label}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-mist-dark">{b.hint}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 font-mono text-[10px] text-mist-dark">
              Readiness categories shown — map certifications to the official brief before submission.
            </p>
          </div>

          {/* Security posture */}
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

        {/* Client proof marquee — Magic UI */}
        <div className="mt-8">
          <p className="sys-tag mb-3 text-center text-mist-dark">client proof · placeholder roster</p>
          <div className="panel-flat rounded-2xl">
            <Marquee pauseOnHover className="[--duration:34s] py-4" role="region" aria-label="Client types served">
              {CLIENT_PROOF.map((c) => (
                <span
                  key={c}
                  className="mx-1 inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-graphite-800/70 px-4 text-[12.5px] font-medium text-mist"
                >
                  <Fingerprint aria-hidden="true" className="size-3.5 text-precision-400" />
                  {c}
                </span>
              ))}
            </Marquee>
            <p className="border-t border-hairline px-4 py-2.5 text-center font-mono text-[10px] text-mist-dark">
              Client references are placeholders pending clearance — replace with cleared logos before submission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
