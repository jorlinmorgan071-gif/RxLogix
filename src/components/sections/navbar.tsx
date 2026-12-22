"use client";

/**
 * Floating navbar + Motion Primitives ScrollProgress rail.
 */

import { NAV_LINKS } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Motion Primitives — scroll progress rail */}
      <div className="relative h-[2px] w-full bg-graphite-800/60">
        <ScrollProgress className="h-[2px] bg-gradient-to-r from-precision-500 via-precision-400 to-verified-500" />
      </div>
      <div className="border-b border-hairline bg-obsidian-950/72 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5"
        >
          <a href="#top" className="outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-md">
            <Logo />
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-mist transition-colors hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
          <Button asChild size="sm" className="h-9 rounded-full px-4">
            <a href="#cta">Request Demo</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
