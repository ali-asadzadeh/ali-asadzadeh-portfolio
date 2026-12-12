import { cn } from "@/utils/cn";

/**
 * Bespoke AA monogram: two structural A-frames + a digital cursor node.
 * It is intentionally drawn in-house instead of using an icon library.
 */
export function BrandMark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span
      className={cn(
        "group/mark relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-mint/15 bg-accdeep text-mint shadow-[inset_0_1px_0_rgba(185,228,208,0.13)]",
        compact ? "size-9" : "size-10",
        className,
      )}
      aria-hidden
    >
      <span className="absolute -end-3 -top-3 size-8 rounded-full bg-fresh/25 blur-md transition-transform duration-700 group-hover/mark:scale-150" />
      <svg viewBox="0 0 48 48" className={compact ? "size-6" : "size-7"} fill="none">
        <path d="M8.5 34.5 19.2 12l9.9 22.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 27h9.4" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M24.7 34.5 34.3 14l7.2 15.2" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" opacity=".72" />
        {/* Two micro candles: trading data embedded inside the monogram. */}
        <path d="M34.8 11.5v8.2M40 14.5v9" stroke="#39A982" strokeWidth="1.25" strokeLinecap="round" />
        <rect x="33.5" y="13.5" width="2.6" height="3.8" rx=".7" fill="#39A982" />
        <rect x="38.7" y="17" width="2.6" height="4.2" rx=".7" fill="#B9E4D0" />
        {/* Angular cursor: the programming half of the mark. */}
        <path d="m33.4 30.8 4 3.7-4 3.6" stroke="#39A982" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="37.3" y="9.5" width="3.8" height="3.8" rx="1.1" fill="#39A982" />
      </svg>
      <span className="absolute inset-x-2 bottom-1 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent" />
    </span>
  );
}
