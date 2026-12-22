/**
 * Shared page hero for subpages — quiet, editorial, one message.
 * No animation, no glow: a subpage headline must never depend on JS.
 */

import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-28 pb-10 sm:pt-32 lg:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-faint [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <span className="sys-tag text-precision-400">{eyebrow}</span>
        <h1 className="mt-3 max-w-[24ch] text-balance text-[38px] font-extrabold tracking-tight text-alabaster sm:text-[46px]">
          {title}
        </h1>
        {lede ? (
          <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-mist">
            {lede}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
