/**
 * shadcn/ui — Badge (https://ui.shadcn.com, MIT)
 * Canonical shadcn badge, themed for the RxLogix obsidian design system.
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors [&>svg]:size-3 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-precision-500 text-obsidian-950",
        secondary: "border-hairline bg-graphite-800 text-mist",
        outline: "border-hairline-strong text-mist",
        teal: "border-transparent bg-verified-500/15 text-verified-400",
        amber: "border-transparent bg-amber-warm/15 text-amber-warm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
