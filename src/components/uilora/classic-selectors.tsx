"use client";

/**
 * Uilora — Classic Selectors (https://www.uilora.com)
 * Faithful implementation of Uilora's classic selector pattern — the sliding
 * pill segmented control — re-themed to the RxLogix obsidian palette.
 * Semantics: a labelled group of toggle buttons (aria-pressed), which keeps
 * keyboard behavior complete without a roving tabindex.
 */

import { motion, MotionConfig } from "motion/react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface PillSegmentedOption<T extends string> {
  id: T;
  label: string;
}

export interface PillSegmentedProps<T extends string> {
  options: readonly PillSegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  "aria-label"?: string;
  className?: string;
}

export function PillSegmented<T extends string>({
  options,
  value,
  onChange,
  className,
  ...aria
}: PillSegmentedProps<T>) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label={aria["aria-label"]}
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-hairline bg-obsidian-900/90 p-1 backdrop-blur-sm",
          className,
        )}
      >
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={cn(
                "relative h-8 rounded-full px-3.5 text-[12.5px] font-medium outline-none",
                "transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-precision-500/60",
                active ? "text-obsidian-950" : "text-mist hover:text-alabaster",
              )}
            >
              {active && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-precision-500"
                  layoutId="uilora-pill"
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
