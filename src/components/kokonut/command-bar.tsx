"use client";

/**
 * Kokonut UI — Command/Filter Bar (https://kokonutui.com)
 * Kokonut's compact command-bar pattern: one quiet input with a scope
 * selector, inline filter chips, and a mono hint — zero clutter.
 */

import { Filter, Search } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CommandBarProps extends InputHTMLAttributes<HTMLInputElement> {
  hint?: string;
  filters?: ReactNode;
}

export function KokonutCommandBar({
  hint,
  filters,
  className,
  ...props
}: CommandBarProps) {
  return (
    <div
      className={cn(
        "flex h-10 w-full items-center gap-2 rounded-xl border border-hairline",
        "bg-obsidian-900/80 px-3 backdrop-blur-sm",
        "focus-within:border-hairline-strong",
        className,
      )}
    >
      <Search aria-hidden="true" className="size-3.5 shrink-0 text-mist-dark" />
      <input
        aria-label="Filter cases and signals"
        className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-alabaster outline-none placeholder:text-mist-dark"
        {...props}
      />
      {filters}
      {hint ? (
        <span className="hidden shrink-0 font-mono text-[10.5px] text-mist-dark sm:block">
          {hint}
        </span>
      ) : null}
      <Filter aria-hidden="true" className="size-3.5 shrink-0 text-mist-dark" />
    </div>
  );
}
