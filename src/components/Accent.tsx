import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Marks a word for emphasis the way a developer would type it: `++word++`.
 *
 * The old approach drew a line under the word, which reads as a spelling
 * correction rather than emphasis. This puts a soft mint bloom behind the
 * glyphs and hangs a pair of typographic plus signs off each end instead —
 * the mark sits beside the word, so the Persian letterforms stay untouched.
 */
export default function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("accent-mark font-black", className)}>
      <span className="accent-mark-open" aria-hidden>
        ++
      </span>
      {children}
      <span className="accent-mark-close" aria-hidden />
    </span>
  );
}
