"use client";

/**
 * Motion — reveal + stat-counter primitives.
 *
 * MotionCount: animated numeral ticker for KPI/stat chips. GPU-only
 * (transform/opacity on the container; the digits themselves are text
 * swaps), spring-free by design — a counting number should settle
 * quickly and never upstages the layout. Under reduced motion it
 * renders the final value instantly.
 *
 * MotionReveal: soft spring entrance for sections/cards. One variant:
 * translateY + opacity with the site's ease-smooth feel through Motion's
 * spring (stiff/low mass), mount-once semantics, and reduced-motion
 * passthrough (no transform at all).
 */

import {
  animate,
  useInView,
  useMotionValue,
  useTransform,
  motion,
  useReducedMotion as useMotionReducedMotion,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function MotionCount({
  value,
  duration = 1.1,
  className,
}: {
  /** Plain target value, e.g. "60%" / "15–20h" / "0.93" */
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useMotionReducedMotion();

  // Numeric part → counted; any prefix/suffix renders statically.
  // (non-s flag: plain string, works on the project's ES target)
  const match = value.match(/^([^\d]*)([\d.,]+)([\s\S]*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const decimals = match?.[2]?.includes(".") ? (match[2].split(".")[1]?.length ?? 0) : 0;
  const suffix = match?.[3] ?? "";

  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) =>
    Number.isNaN(target)
      ? value
      : prefix + v.toFixed(decimals) + suffix,
  );

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;
    if (reduced) {
      if (ref.current) ref.current.textContent = value;
      return;
    }
    const controls = animate(mv, target, {
      duration,
      ease: EASE_SMOOTH as unknown as [number, number, number, number],
      onUpdate: () => {
        if (ref.current) ref.current.textContent = text.get();
      },
    });
    return () => controls.stop();
  }, [inView, reduced, mv, target, duration, value, text]);

  // Static markup for SSR/no-JS (and the reduced-motion instant case).
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

export function MotionReveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useMotionReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.72, ease: EASE_SMOOTH as unknown as [number, number, number, number], delay }}
    >
      {children}
    </motion.div>
  );
}
