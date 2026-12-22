"use client";

/**
 * Band 1 — Hero (the 10-second pitch).
 * Left: one headline, one line of value, two CTAs, three KPI chips.
 * Right: floating telemetry panel with the three.js signal canvas, live
 * Kokonut status pills and a compact command bar. Entrance choreography
 * by Anime.js (isolated refs, cleanup, prefers-reduced-motion aware).
 */

import { useEffect, useRef } from "react";
import { createTimeline, utils } from "animejs";
import { ArrowRight, Radio, Zap } from "lucide-react";
import { HERO } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SignalCanvas } from "@/components/three/signal-canvas";
import { KokonutStatusPill } from "@/components/kokonut/status-pill";
import { KokonutQuickAction } from "@/components/kokonut/quick-action";
import { KokonutCommandBar } from "@/components/kokonut/command-bar";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const KPI_TONE: Record<string, string> = {
  cyan: "text-precision-400",
  teal: "text-verified-400",
  amber: "text-amber-warm",
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const scope = root.current;
    if (!scope) return;

    const entrance = "[data-hero-copy] > *, [data-hero-panel]";
    utils.set(entrance, { opacity: 0, translateY: 26 });

    const tl = createTimeline({
      defaults: { duration: 720, ease: "outExpo" },
    });
    tl.add("[data-hero-copy] > *", { opacity: [0, 1], translateY: [26, 0] }, 90)
      .add("[data-hero-panel]", { opacity: [0, 1], translateY: [30, 0], scale: [0.985, 1] }, "-=520");

    return () => {
      tl.pause();
      tl.revert();
      utils.set(entrance, { opacity: "", translateY: "" });
    };
  }, [reduced]);

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* Backdrop: faint blueprint grid + two restrained glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-faint [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
        <div className="absolute -top-40 -left-40 size-[560px] glow-cyan" />
        <div className="absolute -right-52 bottom-0 size-[520px] glow-teal" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — the pitch */}
        <div data-hero-copy className="flex flex-col items-start gap-6">
          <span className="sys-tag inline-flex items-center gap-2 rounded-full border border-hairline bg-obsidian-900/70 px-3 py-1.5 text-mist">
            <span className="size-1.5 rounded-full bg-precision-500 animate-pulse-soft" />
            {HERO.systemTag}
          </span>

          <h1 className="max-w-[13ch] text-[44px] leading-[1.04] font-extrabold tracking-tight text-alabaster sm:text-[58px]">
            Enterprise <span className="text-glow-cyan">AI</span> for Drug Safety
          </h1>

          <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-mist">
            {HERO.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#cta">
                {HERO.primaryCta}
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#platform">{HERO.secondaryCta}</a>
            </Button>
          </div>

          <dl className="grid w-full max-w-lg grid-cols-3 gap-3 pt-2" aria-label="Platform metrics (illustrative)">
            {HERO.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="panel-flat rounded-xl px-3.5 py-3"
              >
                <dt className="sr-only">{kpi.label}</dt>
                <dd
                  className={cn(
                    "text-[24px] font-bold tabular-nums leading-none",
                    KPI_TONE[kpi.tone],
                  )}
                >
                  {kpi.value}
                </dd>
                <dd className="mt-1.5 text-[11.5px] leading-tight text-mist-dark">
                  {kpi.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right — floating telemetry panel */}
        <div
          data-hero-panel
          className="panel relative overflow-hidden rounded-2xl"
          role="img"
          aria-label="RxLogix live telemetry preview: case intake and validated safety signals"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between gap-2 border-b border-hairline px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <KokonutStatusPill label="Case Intake · Live" tone="cyan" busy />
              <KokonutStatusPill label="Signal Validated" tone="teal" />
            </div>
            <span className="sys-tag hidden text-mist-dark sm:block">telemetry</span>
          </div>

          {/* 3D signal canvas */}
          <div className="relative h-[300px] sm:h-[340px]">
            <SignalCanvas className="absolute inset-0" />
            {/* Amber alert — the single warm accent in the hero */}
            <div className="absolute top-3 right-3">
              <KokonutStatusPill label="1 priority follow-up" tone="amber" />
            </div>
            <div className="absolute bottom-3 left-4 font-mono text-[10.5px] leading-relaxed text-mist-dark">
              <div>nodes 46 · edges 52 · ref 18.4M</div>
              <div className="text-precision-400/80">signal SIG-2417 · confidence 0.93</div>
            </div>
          </div>

          {/* Command surface */}
          <div className="flex flex-col gap-2.5 border-t border-hairline bg-obsidian-900/40 px-4 py-3.5">
            <KokonutCommandBar
              placeholder="Filter cases, signals, submissions…"
              hint="⌘K"
              aria-label="Search the safety workspace"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <KokonutQuickAction icon={<Radio className="size-3.5" />} kbd="⌘1">
                Open SIG-2417
              </KokonutQuickAction>
              <KokonutQuickAction icon={<Zap className="size-3.5" />} kbd="⌘2">
                Run signal scan
              </KokonutQuickAction>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
