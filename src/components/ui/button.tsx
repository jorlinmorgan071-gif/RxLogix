"use client";

/**
 * shadcn/ui — Button (https://ui.shadcn.com, MIT), themed dark-glass.
 * All variants share the tactile system: layered translucency, specular
 * inset highlight, hairline border, sheen sweep on hover, press scale.
 * GPU-composited only (transform/opacity) — never width/height/filter
 * on interaction.
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "sheen group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold outline-none select-none "
  + "transition-[transform,box-shadow,background-color,border-color] duration-300 [transition-timing-function:var(--ease-smooth)] "
  + "focus-visible:ring-2 focus-visible:ring-precision-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 "
  + "disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 "
  + "active:scale-[0.98]",
  {
    variants: {
      variant: {
        // Primary — luminous cyan glass (the one saturated surface on the site)
        default:
          "border border-precision-300/40 bg-precision-500/90 text-obsidian-950 backdrop-blur-xl",
        // Secondary — dark glass per spec
        outline:
          "border border-white/15 bg-white/[0.06] text-alabaster backdrop-blur-xl hover:border-precision-500/40 hover:bg-white/[0.09]",
        ghost: "text-mist hover:text-alabaster hover:bg-white/[0.06] active:bg-white/[0.08]",
        link: "text-precision-400 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 px-7 text-[15px]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/* Deep-glass shadows per variant (kept here, not in cva, for readability) */
const GLASS_SHADOWS: Record<string, string> = {
  default:
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(7,11,18,0.18),0_8px_24px_-10px_rgba(56,189,248,0.55)] " +
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(7,11,18,0.18),0_12px_32px_-10px_rgba(56,189,248,0.7)]",
  outline:
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_28px_-12px_rgba(2,6,16,0.9)] " +
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_14px_36px_-12px_rgba(2,6,16,1)]",
  ghost: "",
  link: "",
};

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const v = variant ?? "default";
  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        GLASS_SHADOWS[v],
        className,
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
