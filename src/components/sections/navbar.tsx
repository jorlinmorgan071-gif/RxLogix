"use client";

/**
 * Fixed navbar + Motion Primitives ScrollProgress rail.
 * Route navigation via next/link; below md the links collapse into a
 * Radix/shadcn Dialog sheet — the only overlay surface on the site.
 */

import Link from "next/link";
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

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-sm text-[13.5px] font-medium text-mist transition-colors hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Motion Primitives — scroll progress rail (signature gradient) */}
      <div className="relative h-[2px] w-full bg-graphite-800/60">
        <ScrollProgress className="h-[2px] bg-gradient-to-r from-precision-500 via-precision-400 to-verified-500" />
      </div>
      <div className="border-b border-hairline bg-obsidian-950/72 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5"
        >
          <Link
            href="/"
            className="inline-flex min-h-10 items-center px-1 py-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
          >
            <Logo />
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <Button asChild size="sm" className="h-10 rounded-full px-4">
              <Link href="/contact">
                Request Demo
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Open site menu"
                  className="inline-flex size-11 items-center justify-center rounded-lg border border-hairline bg-graphite-800/60 text-mist outline-none transition-[transform,background-color,border-color] duration-300 [transition-timing-function:var(--ease-smooth)] hover:border-hairline-strong hover:bg-graphite-800 hover:text-alabaster focus-visible:ring-2 focus-visible:ring-precision-500/60 active:scale-[0.94] md:hidden"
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
                      <Link
                        href={link.href}
                        className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-mist transition-colors hover:bg-graphite-700 hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
                      >
                        {link.label}
                      </Link>
                    </DialogClose>
                  ))}
                  <DialogClose asChild>
                    <Link
                      href="/contact"
                      className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-precision-400 transition-colors hover:bg-graphite-700 hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60"
                    >
                      Contact
                    </Link>
                  </DialogClose>
                </nav>
                <div className="mt-1 border-t border-hairline pt-3">
                  <DialogClose asChild>
                    <Button asChild size="lg" className="w-full">
                      <Link href="/contact">
                        Request Demo
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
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
