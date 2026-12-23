"use client";

/**
 * Lenis smooth-scroll provider.
 * - Lerp-based wheel smoothing synced with a rAF loop; native touch is
 *   left alone (mobile browsers already do momentum scrolling well).
 * - Disabled entirely under prefers-reduced-motion.
 * - Tears down cleanly (destroy stops the rAF and unlocks scroll).
 */

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const lenis = new Lenis({
      duration: 1.05,
      // Long Tail-MTN: buttery with quick settle
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
