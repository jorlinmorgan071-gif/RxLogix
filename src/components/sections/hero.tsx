"use client";

/**
 * Band 1 — Hero (the 10-second pitch).
 * Left: one headline, one line of value, two CTAs, three KPI chips.
 * Right: floating product-preview panel with the three.js signal canvas,
 * Kokonut status pills and a compact command bar — all figures are
 * simulated demo data, labeled as such in the panel.
 *
 * ENTRANCE CHOREOGRAPHY — fail-safe contract (learned the hard way):
 * content is ALWAYS visible by default; the pre-hide + reveal happens
 * only inside the same frame/tick that starts the animation, and every
 * code path (reduced motion, unmount, replay) clears the inline styles.
 * This component can never leave the page visually blank.
 */

import { useEffect, useRef } from "react";
import { createTimeline, utils } from "animejs";
import Link from "next/link";
import { ArrowRight, Radio, Zap } from "lucide-react";
import { HERO } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SignalCanvas } from "@/components/three/signal-canvas";
import { KokonutStatusPill } from "@/components/kokonut/status-pill";
import { KokonutQuickAction } from "@/components/kokonut/quick-action";
import { KokonutCommandBar } from "@/components/kokonut/command-bar";
import { MotionCount } from "@/components/motion/motion-bits";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const KPI_TONE: Record<string, string> = {
  cyan: "text-precision-400",
  teal: "text-verified-400",
  amber: "text-amber-warm",
};

/** Unconditionally clear entrance inline styles — the safety net. */
function clearEntrance(scope: HTMLElement | null) {
  if (!scope) return;
  for (const el of scope.querySelectorAll<HTMLElement>(
    "[data-hero-copy] > *, [data-hero-panel]",
  )) {
    el.style.opacity = "";
    el.style.transform = "";
  }
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const scope = root.current;
    if (!scope) return;

    // Reduced motion (or any non-animatable state): content simply stays
    // visible. No pre-hide ever happens outside the animation tick.
    if (reduced) {
      clearEntrance(scope);
      return;
    }

    let tl: ReturnType<typeof createTimeline> | null = null;
    let disposed = false;

    // Run after paint: pre-hide + timeline start in the same tick, so
    // there is no render where content is hidden without an animation
    // running toward visible.
    const raf = requestAnimationFrame(() => {
      if (disposed || !root.current) return;
      const entrance =
        "[data-hero-copy] > *, [data-hero-panel]";
      utils.set(entrance, { opacity: 0, translateY: 26 });
      tl = createTimeline({ defaults: { duration: 720, ease: "outExpo" } });
      tl.add(
        "[data-hero-copy] > *",
        { opacity: [0, 1], translateY: [26, 0] },
        90,
      ).add(
        "[data-hero-panel]",
        { opacity: [0, 1], translateY: [30, 0], scale: [0.985, 1] },
        "-=520",
      );
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      tl?.pause();
      tl?.revert();
      // Always sweep inline styles even if revert misbehaves.
      clearEntrance(scope);
    };
  }, [reduced]);

  return (
    <section
      ref={root}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* Backdrop: faint blueprint grid + two restrained glows (signature look) */}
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

          <h1 className="max-w-[13ch] text-balance text-[44px] leading-[1.04] font-extrabold tracking-tight text-alabaster sm:text-[58px]">
            Enterprise <span className="text-glow-cyan">AI</span> for Drug Safety
          </h1>

          <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-mist">
            {HERO.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                {HERO.primaryCta}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/platform">{HERO.secondaryCta}</Link>
            </Button>
          </div>

          <dl className="grid w-full max-w-lg grid-cols-3 gap-3 pt-2" aria-label="Platform metrics (illustrative)">
            {HERO.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="panel-flat sheen card-lift rounded-xl px-3.5 py-3"
              >
                <dt className="sr-only">{kpi.label}</dt>
                <dd
                  className={cn(
                    "text-[24px] font-bold tabular-nums leading-none",
                    KPI_TONE[kpi.tone],
                  )}
                >
                  <MotionCount value={kpi.value} duration={1.15} />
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
          aria-label="RxLogix product preview — simulated case intake and safety signal data"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between gap-2 border-b border-hairline px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <KokonutStatusPill label="Case intake · demo" tone="cyan" busy />
              <KokonutStatusPill label="Signal validated" tone="teal" />
            </div>
            <span className="sys-tag text-mist-dark">simulated data</span>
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
