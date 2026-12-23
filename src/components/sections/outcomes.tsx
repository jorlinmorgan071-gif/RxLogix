"use client";

/**
 * Band 3 — Visual Proof & Outcomes Grid.
 * Three floating dark cards, each pairing a crisp UI micro-preview with one
 * metric and one outcome sentence. Metrics are illustrative placeholders
 * flagged for verification against the official contest brief.
 */

import { OUTCOMES } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MotionCount, MotionReveal } from "@/components/motion/motion-bits";

/* Micro-previews — quiet, instrument-grade visuals */

function ThroughputPreview() {
  const bars = [92, 96, 88, 97, 94, 90, 96, 85];
  return (
    <svg viewBox="0 0 220 84" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="tpb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="8" y1={14 + i * 18} x2="212" y2={14 + i * 18} stroke="rgba(125,211,252,0.08)" strokeWidth="1" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={12 + i * 25}
          y={68 - (h / 100) * 54}
          width="14"
          height={(h / 100) * 54}
          rx="3"
          fill="url(#tpb)"
        />
      ))}
      <text x="8" y="80" fill="#64748b" fontSize="7.5" fontFamily="monospace">fields auto-extracted per intake channel</text>
    </svg>
  );
}

function SignalSpeedPreview() {
  return (
    <svg viewBox="0 0 220 84" className="h-full w-full" aria-hidden="true">
      <line x1="8" y1="18" x2="212" y2="18" stroke="rgba(125,211,252,0.08)" />
      <line x1="8" y1="42" x2="212" y2="42" stroke="rgba(125,211,252,0.08)" />
      <line x1="8" y1="66" x2="212" y2="66" stroke="rgba(125,211,252,0.08)" />
      <path d="M12 22 L48 24 L84 23 L120 25 L156 22 L192 23 L208 22" fill="none" stroke="#3f5474" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 22 L48 20 L84 34 L120 44 L156 55 L192 64 L208 68" fill="none" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="120" cy="44" r="3" fill="#2dd4bf" />
      <text x="128" y="47" fill="#5eead4" fontSize="7.5" fontFamily="monospace">time-to-signal ↓</text>
      <text x="8" y="80" fill="#64748b" fontSize="7.5" fontFamily="monospace">detection latency, indexed · before vs with RxLogix*</text>
    </svg>
  );
}

function CompliancePreview() {
  const items = [
    { label: "Schema valid", ok: true },
    { label: "Audit trail sealed", ok: true },
    { label: "Latency gates met", ok: true },
    { label: "Acknowledged", ok: true },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2" aria-hidden="true">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-4 items-center justify-center rounded-full border",
              it.ok
                ? "border-verified-500/50 bg-verified-500/15 text-verified-500"
                : "border-hairline text-mist-dark",
            )}
          >
            <svg viewBox="0 0 10 10" className="size-2.5">
              <path d="M1.5 5.2 4 7.5 8.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-mono text-[10.5px] text-mist">{it.label}</span>
          <span className="ml-auto font-mono text-[10px] text-verified-500">pass</span>
        </div>
      ))}
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-obsidian-900">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-verified-500 to-precision-500" />
      </div>
      <p className="font-mono text-[9.5px] text-mist-dark">submission gate · zero rejections*</p>
    </div>
  );
}

const PREVIEW: Record<string, () => React.JSX.Element> = {
  intake: ThroughputPreview,
  signal: SignalSpeedPreview,
  compliance: CompliancePreview,
};

export function Outcomes() {
  return (
    <section id="outcomes" className="relative py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent"
      />
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 max-w-xl">
          <span className="sys-tag text-verified-400">visual proof</span>
            <h2 className="mt-3 text-balance text-[30px] font-bold tracking-tight text-alabaster sm:text-[36px]">
            Outcomes your auditors can trace.
            </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-mist">
            Three numbers a safety executive actually asks about — each backed
            by the instrument that produces it.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {OUTCOMES.map((o, i) => {
            const Preview = PREVIEW[o.preview];
            return (
              <MotionReveal key={o.id} delay={i * 0.08}>
                <article className="panel card-lift group flex h-full flex-col gap-5 rounded-2xl p-6 transition-colors duration-300 hover:border-hairline-strong">
                  <div className="flex h-24 items-center justify-center rounded-xl border border-hairline bg-obsidian-900/55 p-3">
                    <Preview />
                  </div>
                  <div>
                    <p className="sys-tag text-mist-dark">{o.eyebrow}</p>
                    <p className="mt-2 text-[40px] font-extrabold leading-none tracking-tight text-alabaster tabular-nums">
                      <MotionCount value={o.metric} duration={1.2} />
                    </p>
                    <p className="mt-1.5 text-[12.5px] text-precision-400">{o.metricLabel}</p>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-mist">{o.outcome}</p>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        <p className="mt-5 font-mono text-[10.5px] text-mist-dark">
          * Illustrative metrics — pending verification against the official RxLogix contest brief.
        </p>
      </div>
    </section>
  );
}
