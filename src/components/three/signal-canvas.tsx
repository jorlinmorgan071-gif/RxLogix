"use client";

/**
 * WebGL wrapper for the hero signal canvas.
 * - Detects WebGL support once on the client (via useSyncExternalStore with
 *   a cached snapshot — hydration-safe); falls back to a static SVG node
 *   network so the hero never renders blank.
 * - Respects prefers-reduced-motion by rendering the scene on demand
 *   (no rotation, no traveler pulse).
 */

import dynamic from "next/dynamic";
import { useMemo, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const SignalScene = dynamic(() => import("./signal-scene"), {
  ssr: false,
  loading: () => <SignalFallback />,
});

function webglSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

let webglCache: boolean | null = null;
function getWebglSnapshot(): boolean {
  if (webglCache === null) webglCache = webglSupported();
  return webglCache;
}
function subscribeNever(): () => void {
  return () => undefined;
}
function getServerSnapshot(): boolean {
  return false;
}

/** Static SVG network — the graceful fallback surface. */
function SignalFallback() {
  const nodes = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const t = (i / 26) * Math.PI * 2 * 3.4;
        const r = 26 + ((i * 37) % 100);
        return {
          x: 160 + Math.cos(t) * r * 0.95,
          y: 120 + Math.sin(t) * r * 0.62,
          hot: i % 7 === 3,
        };
      }),
    [],
  );
  return (
    <svg
      viewBox="0 0 320 240"
      className="h-full w-full"
      role="img"
      aria-label="Safety signal network (static preview)"
    >
      {nodes.slice(0, -1).map((n, i) => {
        const m = nodes[i + 1];
        return (
          <line
            key={i}
            x1={n.x}
            y1={n.y}
            x2={m.x}
            y2={m.y}
            stroke={n.hot || m.hot ? "#38bdf8" : "#243656"}
            strokeOpacity={n.hot || m.hot ? 0.7 : 0.35}
            strokeWidth={n.hot || m.hot ? 1.4 : 0.7}
          />
        );
      })}
      {nodes.map((n, i) => (
        <circle
          key={`c${i}`}
          cx={n.x}
          cy={n.y}
          r={n.hot ? 4 : 2.2}
          fill={n.hot ? "#38bdf8" : "#3f5474"}
        />
      ))}
    </svg>
  );
}

export function SignalCanvas({ className }: { className?: string }) {
  const supported = useSyncExternalStore(
    subscribeNever,
    getWebglSnapshot,
    getServerSnapshot,
  );
  const reduced = useReducedMotion();

  return (
    <div
      className={className}
      data-webgl={supported ? "yes" : "no"}
    >
      {supported ? <SignalScene reduced={reduced} /> : <SignalFallback />}
    </div>
  );
}
