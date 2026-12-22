/**
 * Band 5 — Single-Action Conversion Footer.
 * Structure pattern: Vengence UI footer (https://www.vengenceui.com) —
 * a clean CTA band over a minimal link row and bottom bar.
 */

import { ArrowRight } from "lucide-react";
import { BRAND, FOOTER_LINKS, FOOTER_NOTE } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export function FooterCta() {
  return (
    <footer id="cta" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent"
      />
      {/* CTA band */}
      <div className="relative py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-faint [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 size-[560px] -translate-x-1/2 glow-cyan" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
          <span className="sys-tag text-precision-400">see it live</span>
          <h2 className="mt-4 text-[34px] font-extrabold tracking-tight text-alabaster sm:text-[44px]">
            See your cases the{" "}
            <span className="text-glow-cyan">RxLogix</span> way.
          </h2>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-mist">
            A 10-minute walkthrough with your own case mix — intake to
            submission, on screen, no slideware.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <a href="mailto:hello@rxlogix.example?subject=RxLogix%20demo%20request">
                Request Demo
                <ArrowRight />
              </a>
            </Button>
          </div>
          <p className="mt-4 font-mono text-[10.5px] text-mist-dark">
            typical response: one business day
          </p>
        </div>
      </div>

      {/* Minimal link row + bottom bar (Vengence structure) */}
      <div className="border-t border-hairline bg-obsidian-900/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <Logo />
            <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {FOOTER_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[13px] font-medium text-mist transition-colors hover:text-alabaster focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-precision-500/60 rounded-sm"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-center sm:flex-row sm:text-left">
            <p className="text-[12px] text-mist-dark">
              © 2026 {BRAND.name} · {BRAND.location} · {BRAND.platformName}
            </p>
            <p className="font-mono text-[10px] text-mist-dark">{FOOTER_NOTE}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
