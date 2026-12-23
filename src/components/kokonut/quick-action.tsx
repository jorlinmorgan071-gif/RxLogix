"use client";

/**
 * Kokonut UI — Quick Action trigger (https://kokonutui.com)
 * Kokonut's compact trigger pattern: quiet pill that darkens on hover,
 * sinks 1px on press, with an optional ⌘-style key hint. No scaling.
 */

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface QuickActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  kbd?: string;
  children: ReactNode;
}

export function KokonutQuickAction({
  icon,
  kbd,
  children,
  className,
  ...props
}: QuickActionProps) {
  return (
    <button
      type="button"
      className={cn(
        "group/qa inline-flex h-10 items-center gap-2 rounded-full border border-hairline",
        "bg-graphite-800/80 px-3 text-[12.5px] font-medium text-mist",
        "transition-colors duration-150 outline-none",
        "hover:border-hairline-strong hover:bg-graphite-700 hover:text-alabaster",
        "active:translate-y-px active:bg-obsidian-900",
        "focus-visible:ring-2 focus-visible:ring-precision-500/60",
        className,
      )}
      {...props}
    >
      {icon ? <span className="text-precision-400">{icon}</span> : null}
      {children}
      {kbd ? (
        <kbd className="flex h-5 min-w-5 items-center justify-center rounded-md border border-hairline bg-obsidian-900 px-1 font-mono text-[10.5px] text-mist-dark">
          {kbd}
        </kbd>
      ) : null}
    </button>
  );
}
