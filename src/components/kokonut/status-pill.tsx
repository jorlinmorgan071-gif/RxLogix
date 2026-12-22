"use client";

/**
 * Kokonut UI — Status Pill (https://kokonutui.com)
 * Adapted from the official MIT-licensed `save-status` component
 * (github.com/kokonut-labs/kokonutui) — the Pill crossfade/layout pattern,
 * re-themed to the RxLogix obsidian palette for live telemetry states.
 */

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { AlertTriangle, Check, Loader2, Radio } from "lucide-react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type StatusTone = "cyan" | "teal" | "amber";

export interface StatusPillProps {
  label: ReactNode;
  tone: StatusTone;
  /** Renders a spinner instead of a static icon. */
  busy?: boolean;
  className?: string;
}

const TONES: Record<
  StatusTone,
  { pill: string; icon: string; dot: string }
> = {
  cyan: {
    pill: "bg-precision-500/10 text-precision-400 border border-precision-500/20",
    icon: "text-precision-400",
    dot: "bg-precision-500",
  },
  teal: {
    pill: "bg-verified-500/10 text-verified-400 border border-verified-500/20",
    icon: "text-verified-500",
    dot: "bg-verified-500",
  },
  amber: {
    pill: "bg-amber-warm/10 text-amber-warm border border-amber-warm/20",
    icon: "text-amber-warm",
    dot: "bg-amber-warm",
  },
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function KokonutStatusPill({
  label,
  tone,
  busy = false,
  className,
}: StatusPillProps) {
  const t = TONES[tone];
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-live="polite"
        role="status"
        className={cn(
          "flex h-7 items-center gap-1.5 rounded-full px-2.5 font-medium text-[12px] tabular-nums",
          t.pill,
          className,
        )}
        layout
        transition={{ type: "spring", stiffness: 500, damping: 40 }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={`${tone}-${busy}-${String(label)}`}
            className="flex items-center gap-1.5 whitespace-nowrap"
            initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            {busy ? (
              <Loader2 aria-hidden="true" className={cn("size-3 animate-spin", t.icon)} />
            ) : tone === "teal" ? (
              <Check aria-hidden="true" className={cn("size-3", t.icon)} />
            ) : tone === "amber" ? (
              <AlertTriangle aria-hidden="true" className={cn("size-3", t.icon)} />
            ) : (
              <Radio aria-hidden="true" className={cn("size-3", t.icon)} />
            )}
            {label}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </MotionConfig>
  );
}
