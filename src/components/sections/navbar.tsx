"use client";

/**
 * Fixed navbar + Motion Primitives ScrollProgress rail.
 * Below md the anchor links collapse into a Radix/shadcn Dialog sheet —
 * the only overlay surface on the site.
 */

import { ArrowRight, Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Motion Primitives — scroll progress rail */}
      <div className="relative h-[2px] w-full bg-graphite-800/60">
        <ScrollProgress className="h-[2px] bg-precision-500" />
      </div>
      <div className="border-b border-hairline bg-obsidian-950/72 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5"
        >
          <a
            href="#top"
            className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
          >
            <Logo />
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-sm text-[13.5px] font-medium text-mist transition-colors hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <Button asChild size="sm" className="h-9 rounded-full px-4">
              <a href="/contact">Request Demo</a>
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Open site menu"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-hairline bg-graphite-800/60 text-mist outline-none transition-colors hover:border-hairline-strong hover:text-alabaster focus-visible:ring-2 focus-visible:ring-precision-500/60 md:hidden"
                >
                  <Menu aria-hidden="true" className="size-4" />
                </button>
              </DialogTrigger>
              <DialogContent
                aria-describedby={undefined}
                className="top-8 w-[min(24rem,calc(100vw-2.5rem))] translate-y-0 rounded-2xl"
              >
                <DialogTitle className="sr-only">Site menu</DialogTitle>
                <nav aria-label="Mobile" className="flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <DialogClose asChild key={link.href}>
                      <a
                        href={link.href}
                        className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-mist transition-colors hover:bg-graphite-700 hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
                      >
                        {link.label}
                      </a>
                    </DialogClose>
                  ))}
                </nav>
                <div className="mt-1 border-t border-hairline pt-3">
                  <DialogClose asChild>
                    <Button asChild size="lg" className="w-full">
                      <a href="/contact">
                        Request Demo
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </a>
                    </Button>
                  </DialogClose>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </nav>
      </div>
    </header>
  );
}
