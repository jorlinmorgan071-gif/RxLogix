"use client";

/**
 * Band 2 — Interactive Platform Diagram (the 10-second tour).
 * A clickable 4-node lifecycle (Intake → Triage → Signal Detection →
 * Submission). Each node swaps the preview card to a distinct UI state —
 * no paragraphs, just instruments. A Uilora classic selector switches the
 * role lens; Magic UI's BorderBeam traces the architecture card; Anime.js
 * pulses the live node and eases state changes.
 */

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { Check, ChevronRight, Radar, ShieldCheck } from "lucide-react";
import { PIPELINE_NODES, ROLES, ROLE_NOTES, type RoleId } from "@/lib/content";
import { cn } from "@/lib/utils";
import { PillSegmented } from "@/components/uilora/classic-selectors";
import { KokonutStatusPill } from "@/components/kokonut/status-pill";
import { KokonutQuickAction } from "@/components/kokonut/quick-action";
import { BorderBeam } from "@/components/magicui/border-beam";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type NodeId = (typeof PIPELINE_NODES)[number]["id"];

/* ------------------------------------------------------------------ */
/* Micro-UI previews — one instrument per lifecycle node               */
/* ------------------------------------------------------------------ */

function IntakePreview() {
  const rows = [
    { src: "E2B", id: "RX-88412", note: "auto-extracted", tone: "cyan" },
    { src: "CALL", id: "RX-88411", note: "caller center", tone: "plain" },
    { src: "LIT", id: "RX-88409", note: "literature", tone: "plain" },
    { src: "PORT", id: "RX-88405", note: "partner portal", tone: "plain" },
    { src: "MED", id: "RX-88401", note: "medical inquiry", tone: "plain" },
  ];
  return (
    <div className="flex flex-col gap-1.5" aria-hidden="true">
      {rows.map((r, i) => (
        <div
          key={r.id}
          className={cn(
            "flex items-center justify-between rounded-lg border px-2.5 py-2 font-mono text-[10.5px]",
            r.tone === "cyan"
              ? "border-precision-500/35 bg-precision-500/10 text-precision-400"
              : "border-hairline bg-obsidian-900/60 text-mist",
            i > 2 && "opacity-70",
          )}
        >
          <span className="flex items-center gap-2">
            <span className="rounded border border-hairline px-1 text-[9px] text-mist-dark">
              {r.src}
            </span>
            {r.id}
          </span>
          <span className="text-mist-dark">{r.note}</span>
        </div>
      ))}
    </div>
  );
}

function TriagePreview() {
  const tiers = [
    { tier: "P1", count: 3, w: "34%", tone: "bg-amber-warm" },
    { tier: "P2", count: 8, w: "62%", tone: "bg-precision-500" },
    { tier: "P3", count: 12, w: "88%", tone: "bg-graphite-700 border border-hairline" },
  ];
  return (
    <div className="flex flex-col justify-center gap-4 py-2" aria-hidden="true">
      {tiers.map((t) => (
        <div key={t.tier} className="flex items-center gap-3">
          <span className="w-7 font-mono text-[11px] text-mist">{t.tier}</span>
          <div className="h-7 flex-1 overflow-hidden rounded-md bg-obsidian-900/70">
            <div
              className={cn("flex h-full items-center justify-end rounded-md px-2", t.tone)}
              style={{ width: t.w }}
            >
              <span className="font-mono text-[10px] font-semibold text-obsidian-950">
                {t.count}
              </span>
            </div>
          </div>
        </div>
      ))}
      <p className="font-mono text-[10px] text-mist-dark">
        ranked by severity · sla clock · reviewer load
      </p>
    </div>
  );
}

function SignalPreview() {
  // Disproportionality needle: dots above the threshold line are candidates.
  const points = [
    { x: 14, y: 66, hot: false }, { x: 30, y: 52, hot: false },
    { x: 46, y: 40, hot: false }, { x: 60, y: 24, hot: true },
    { x: 74, y: 34, hot: false }, { x: 88, y: 12, hot: true },
    { x: 100, y: 44, hot: false }, { x: 118, y: 58, hot: false },
    { x: 134, y: 20, hot: true }, { x: 150, y: 48, hot: false },
  ];
  return (
    <div aria-hidden="true" className="rounded-lg border border-hairline bg-obsidian-900/60 p-3">
      <svg viewBox="0 0 160 80" className="h-36 w-full">
        <line x1="8" y1="30" x2="152" y2="30" stroke="rgba(245,158,11,0.55)" strokeWidth="1" strokeDasharray="4 4" />
        <text x="8" y="26" fill="#94a3b8" fontSize="7" fontFamily="monospace">threshold</text>
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x + 6}
            cy={p.y}
            r={p.hot ? 3.4 : 2.2}
            fill={p.hot ? "#38bdf8" : "#3f5474"}
          />
        ))}
      </svg>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px]">
        <span className="text-mist-dark"> disproportionality · 18.4M refs</span>
        <span className="text-precision-400">3 candidates · top score 0.93</span>
      </div>
    </div>
  );
}

function SubmissionPreview() {
  const gates = [
    { label: "E2B(R3) schema", state: "pass" },
    { label: "Narrative completeness", state: "pass" },
    { label: "Causality & seriousness", state: "pass" },
    { label: "Gateway validation", state: "run" },
    { label: "Acknowledgement match", state: "pass" },
  ];
  return (
    <div className="flex flex-col gap-1.5" aria-hidden="true">
      {gates.map((g) => (
        <div
          key={g.label}
          className="flex items-center justify-between rounded-lg border border-hairline bg-obsidian-900/60 px-2.5 py-2"
        >
          <span className="text-[11.5px] text-mist">{g.label}</span>
          {g.state === "pass" ? (
            <span className="flex items-center gap-1 font-mono text-[10px] text-verified-500">
              <Check className="size-3" /> pass
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-precision-400">
              <span className="size-2.5 animate-spin rounded-full border border-precision-500/40 border-t-precision-400" />
              validating
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

const PREVIEWS: Record<NodeId, () => React.JSX.Element> = {
  intake: IntakePreview,
  triage: TriagePreview,
  signal: SignalPreview,
  submission: SubmissionPreview,
};

/* ------------------------------------------------------------------ */
/* The band                                                            */
/* ------------------------------------------------------------------ */

export function Pipeline() {
  const [active, setActive] = useState<NodeId>("signal");
  const [role, setRole] = useState<RoleId>("signal-safety");
  const reduced = useReducedMotion();
  const previewRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);

  const node = PIPELINE_NODES.find((n) => n.id === active) ?? PIPELINE_NODES[0];
  const Preview = PREVIEWS[node.id];

  // Ease the preview between lifecycle states (Anime.js, isolated ref).
  useEffect(() => {
    if (reduced || !previewRef.current) return;
    const anim = animate(previewRef.current, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 420,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
      anim.revert();
    };
  }, [active, reduced]);

  // Live pulse on the active node (CSS-driven; Anime.js heartbeat ring).
  useEffect(() => {
    if (reduced || !pulseRef.current) return;
    const anim = animate(pulseRef.current, {
      scale: [1, 1.9],
      opacity: [0.7, 0],
      duration: 1400,
      ease: "outQuad",
      loop: true,
    });
    return () => {
      anim.pause();
      anim.revert();
    };
  }, [active, reduced]);

  return (
    <section id="platform" className="relative py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent"
      />
      <div className="mx-auto max-w-6xl px-5">
        {/* Band header + Uilora role selector */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="sys-tag text-precision-400">the 10-second tour</span>
            <h2 className="mt-3 text-balance text-[30px] font-bold tracking-tight text-alabaster sm:text-[36px]">
              One lifecycle. Four instruments.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mist">
              Click a stage — every instrument responds. No pages, no manuals,
              zero instructions needed.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="sys-tag text-mist-dark">viewing lens</span>
            <PillSegmented
              aria-label="Select a role lens"
              options={ROLES.map((r) => ({ id: r.id, label: r.label }))}
              value={role}
              onChange={setRole}
            />
          </div>
        </div>

        {/* Stepper */}
        <ol className="relative mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Safety lifecycle stages">
          {PIPELINE_NODES.map((n, i) => {
            const isActive = n.id === active;
            return (
              <li key={n.id} className={cn(i > 0 && "sm:before:absolute")}>
                <button
                  type="button"
                  onClick={() => setActive(n.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`View ${n.title} stage`}
                  className={cn(
                    "group relative flex h-full w-full flex-col gap-2 rounded-xl border p-4 text-left outline-none",
                    "transition-[transform,background-color,border-color,box-shadow] duration-300 [transition-timing-function:var(--ease-smooth)]",
                    "focus-visible:ring-2 focus-visible:ring-precision-500/60 active:scale-[0.98]",
                    isActive
                      ? "border-precision-500/45 bg-graphite-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_36px_-16px_rgba(56,189,248,0.35)]"
                      : "border-hairline bg-graphite-800/45 hover:border-hairline-strong hover:bg-graphite-800/80",
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] text-mist-dark">{n.index}</span>
                    {isActive ? (
                      <span className="relative flex size-2">
                        <span
                          ref={pulseRef}
                          className="absolute inset-0 rounded-full bg-precision-400"
                        />
                        <span className="relative size-2 rounded-full bg-precision-500" />
                      </span>
                    ) : (
                      <ChevronRight className="size-3.5 text-mist-dark transition-transform group-hover:translate-x-0.5" />
                    )}
                  </span>
                  <span
                    className={cn(
                      "text-[15px] font-semibold",
                      isActive ? "text-alabaster" : "text-mist",
                    )}
                  >
                    {n.title}
                  </span>
                  <span className="text-[11.5px] leading-snug text-mist-dark">{n.role}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Preview card with Magic UI border beam */}
        <div className="panel relative overflow-hidden rounded-2xl">
          <BorderBeam
            size={140}
            duration={9}
            colorFrom="#38bdf8"
            colorTo="#2dd4bf"
            borderWidth={1.2}
          />
          <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
            {/* Left: what this stage is */}
            <div className="border-b border-hairline p-6 lg:border-r lg:border-b-0 lg:p-8">
              <div className="flex items-center gap-3">
                <KokonutStatusPill label={node.status.label} tone={node.status.tone} busy={node.status.tone === "cyan"} />
                <span className="sys-tag text-mist-dark">stage {node.index}</span>
              </div>
              <h3 className="mt-4 text-[24px] font-bold tracking-tight text-alabaster">
                {node.title}
              </h3>
              <p className="mt-2 max-w-[42ch] text-[14px] leading-relaxed text-mist">
                {node.description}
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {node.detail.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[13.5px] text-mist">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-verified-500" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-lg border border-hairline-teal bg-verified-500/[0.06] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-verified-400">
                <span className="font-semibold">{ROLES.find((r) => r.id === role)?.label}</span> — {ROLE_NOTES[role][node.id]}
              </p>
            </div>

            {/* Right: the instrument */}
            <div ref={previewRef} className="bg-obsidian-900/45 p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="sys-tag text-mist-dark">simulated state</span>
                <div className="flex gap-2">
                  <KokonutQuickAction icon={<Radar className="size-3.5" />}>Scan</KokonutQuickAction>
                  <KokonutQuickAction icon={<ShieldCheck className="size-3.5" />}>Audit</KokonutQuickAction>
                </div>
              </div>
              <Preview />
              <dl className="mt-5 grid grid-cols-3 gap-2">
                {node.telemetry.map((t) => (
                  <div key={t.label} className="rounded-lg border border-hairline bg-graphite-800/60 px-2.5 py-2">
                    <dt className="text-[10px] uppercase tracking-wide text-mist-dark">{t.label}</dt>
                    <dd className="mt-0.5 font-mono text-[13px] font-semibold text-alabaster tabular-nums">
                      {t.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
