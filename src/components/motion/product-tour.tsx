"use client";

/**
 * Embla product tour — the interactive slideshow on /platform.
 *
 * Physics & feel:
 * - embla-carousel-react v8 (`useEmblaCarousel`) with native drag/free
 *   scroll: momentum, snap and rubber-band come from Embla's scroll
 *   surface (compositor-driven, no per-frame React work).
 * - Autoplay (4.5s) with stopOnMouseEnter + stopOnInteraction; completely
 *   disabled under prefers-reduced-motion — slides are then static.
 * - Controls (dots/arrows) reflect Embla's own snap state via
 *   on('select'), never React state on scroll — zero re-render churn.
 *
 * A11y: viewport is a horizontal scroller with tabbable controls,
 * aria-live announces the active product, arrows have real labels.
 */

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type TourSlide = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  chips: string[];
};

export function ProductTour({ slides }: { slides: TourSlide[] }) {
  const reduced = useReducedMotion();
  const [emblaRef, embla] = useEmblaCarousel(
    { loop: true, align: "start", containScroll: "trimSnaps" },
    reduced ? [] : [Autoplay({ delay: 4500, stopOnMouseEnter: true, stopOnInteraction: true })],
  );
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(1);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    // Sync snap state from Embla (events, never scroll-driven React state).
    const sync = () => {
      setSnapCount(embla.scrollSnapList().length);
      setSelected(embla.selectedScrollSnap());
    };
    sync();
    embla.on("select", onSelect);
    embla.on("reInit", sync);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", sync);
    };
  }, [embla, onSelect]);

  const prev = () => embla?.scrollPrev();
  const next = () => embla?.scrollNext();

  const ariaStatus = `${slides[selected]?.title ?? ""} — ${selected + 1} of ${snapCount}`;

  return (
    <div className="relative" data-tour="root">
      <p aria-live="polite" className="sr-only">{ariaStatus}</p>
      <div
        ref={emblaRef}
        className="overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="Product tour"
      >
        <div className="flex gap-5 backface-hidden" style={{ touchAction: "pan-y" }}>
          {slides.map((s, i) => (
            <article
              key={s.id}
              className={cn(
                "panel card-lift sheen min-w-0 flex-[0_0_100%] rounded-2xl p-6 sm:p-8",
                "md:flex-[0_0_50%] lg:flex-[0_0_33.333%]",
              )}
              aria-hidden={i !== selected ? undefined : undefined}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
            >
              <p className="sys-tag text-precision-400">{s.eyebrow}</p>
              <h3 className="mt-2.5 text-balance text-[22px] font-bold leading-tight tracking-tight text-alabaster">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-mist">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.chips.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-hairline bg-obsidian-900/60 px-3 py-1 font-mono text-[10.5px] text-mist"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Go to ${s.title}`}
              onClick={() => embla?.scrollTo(i)}
              className={cn(
                "size-2.5 rounded-full outline-none transition-[transform,background-color] duration-300 [transition-timing-function:var(--ease-smooth)]",
                "focus-visible:ring-2 focus-visible:ring-precision-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950",
                i === selected
                  ? "scale-110 bg-precision-400"
                  : "bg-graphite-700 hover:bg-mist-dark",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="sheen inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-mist backdrop-blur-xl outline-none transition-[transform,background-color,border-color] duration-300 [transition-timing-function:var(--ease-smooth)] hover:border-precision-500/40 hover:bg-white/[0.09] hover:text-alabaster focus-visible:ring-2 focus-visible:ring-precision-500/60 active:scale-[0.94]"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="sheen inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-mist backdrop-blur-xl outline-none transition-[transform,background-color,border-color] duration-300 [transition-timing-function:var(--ease-smooth)] hover:border-precision-500/40 hover:bg-white/[0.09] hover:text-alabaster focus-visible:ring-2 focus-visible:ring-precision-500/60 active:scale-[0.94]"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
