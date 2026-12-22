"use client";

/**
 * shadcn/ui — Button (https://ui.shadcn.com, MIT)
 * Canonical shadcn button, themed for the RxLogix obsidian design system.
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        default:
          "bg-precision-500 text-obsidian-950 shadow-[0_8px_24px_-8px_rgba(56,189,248,0.55)] hover:bg-precision-400 hover:shadow-[0_10px_28px_-8px_rgba(56,189,248,0.65)]",
        outline:
          "border border-hairline-strong bg-graphite-800/60 text-alabaster hover:border-precision-500/50 hover:bg-graphite-700",
        ghost: "text-mist hover:bg-graphite-800 hover:text-alabaster",
        link: "text-precision-400 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-xl px-7 text-[15px]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
