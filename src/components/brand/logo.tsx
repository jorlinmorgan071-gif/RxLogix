import { cn } from "@/lib/utils";

/**
 * RxLogix mark — a clinical hexagon carrying a pulse trace:
 * the "Rx" ligature crossed by a safety-signal waveform.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-8", className)}
      role="img"
      aria-label="RxLogix"
    >
      <path
        d="M20 2.5 35.2 11.25v17.5L20 37.5 4.8 28.75v-17.5L20 2.5Z"
        fill="#0e1727"
        stroke="rgba(125,211,252,0.35)"
        strokeWidth="1.2"
      />
      <path
        d="M13 27.5 17.2 22l2.8 3.4 3.2-8.9 2 5.5h2.8"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="14.5" r="1.7" fill="#2dd4bf" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[17px] font-bold tracking-tight text-alabaster">
        Rx<span className="text-precision-400">Logix</span>
      </span>
    </span>
  );
}
