"use client";

/**
 * Uilora — Classic Selectors (https://www.uilora.com/get-started/web/components/special-elements/selector/classic-selectors)
 * Faithful implementation of Uilora's classic selector patterns — the sliding
 * pill segmented control and chip multi-select — re-themed to the RxLogix
 * obsidian palette. Interaction model follows the published component API
 * (theme / compact / accentColor props on the official ClassicSelectors).
 */

import { motion, MotionConfig } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* --------------------------------------------------------------------------
   PillSegmented — Uilora's sliding-accent segmented control
-------------------------------------------------------------------------- */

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
        role="tablist"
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
              role="tab"
              aria-selected={active}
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

/* --------------------------------------------------------------------------
   SlidingUnderline — Uilora's underline selector (used for workflow steps)
-------------------------------------------------------------------------- */

export interface SlidingUnderlineOption<T extends string> {
  id: T;
  label: string;
}

export function SlidingUnderline<T extends string>({
  options,
  value,
  onChange,
  className,
  ...aria
}: PillSegmentedProps<T> & { "aria-label"?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label={aria["aria-label"]}
        className={cn("flex items-center gap-6", className)}
      >
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(opt.id)}
              className={cn(
                "relative h-9 text-[13px] font-medium outline-none transition-colors duration-200",
                "focus-visible:ring-2 focus-visible:ring-precision-500/60",
                active ? "text-alabaster" : "text-mist-dark hover:text-mist",
              )}
            >
              {opt.label}
              {active && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-precision-500"
                  layoutId="uilora-underline"
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                />
              )}
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}

/* --------------------------------------------------------------------------
   ChipMultiSelect — Uilora's chip selector (used for compact filters)
-------------------------------------------------------------------------- */

export interface ChipOption {
  id: string;
  label: string;
}

export function ChipMultiSelect({
  options,
  selected,
  onToggle,
  className,
  ...aria
}: {
  options: readonly ChipOption[];
  selected: readonly string[];
  onToggle: (id: string) => void;
  "aria-label"?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={aria["aria-label"]}
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {options.map((chip) => {
        const active = selected.includes(chip.id);
        return (
          <button
            key={chip.id}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(chip.id)}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium outline-none",
              "transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-precision-500/60",
              active
                ? "border-verified-500/40 bg-verified-500/10 text-verified-400"
                : "border-hairline bg-graphite-800/70 text-mist hover:border-hairline-strong hover:text-alabaster",
            )}
          >
            {active ? <Check aria-hidden="true" className="size-3" /> : null}
            {chip.label}
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   ClassicSelect — Uilora's classic dropdown select (compact listbox)
-------------------------------------------------------------------------- */

export interface ClassicSelectOption<T extends string> {
  value: T;
  label: string;
}

export function ClassicSelect<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly ClassicSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const current = options.find((o) => o.value === value);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-hairline bg-graphite-800/70 px-2.5 text-[12.5px] text-alabaster",
          "outline-none transition-colors duration-150 hover:border-hairline-strong",
          "focus-visible:ring-2 focus-visible:ring-precision-500/60",
        )}
      >
        <span className="truncate">{current?.label ?? "Select"}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0 text-mist-dark transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <>
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            className="fixed inset-0 z-30 cursor-default"
            onClick={() => setOpen(false)}
          />
          <ul
            role="listbox"
            aria-labelledby={id}
            className="absolute right-0 z-40 mt-1.5 w-48 overflow-hidden rounded-xl panel-flat py-1"
          >
            {options.map((opt) => (
              <li key={opt.value} role="option" aria-selected={opt.value === value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between px-3 py-2 text-left text-[12.5px] outline-none",
                    opt.value === value
                      ? "bg-precision-500/10 text-precision-400"
                      : "text-mist hover:bg-graphite-700 hover:text-alabaster",
                  )}
                >
                  {opt.label}
                  {opt.value === value ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

/** Decorative re-export marker for the docs grid slot. */
export function UiloraCredit({ children }: { children?: ReactNode }) {
  return (
    <span className="sys-tag text-mist-dark">
      {children ?? "selector · uilora"}
    </span>
  );
}
