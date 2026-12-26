import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { CraftIcon } from "./CraftIcon";

/**
 * The footer signature: "Design & Development · Ali Asadzadeh". Always Latin text,
 * set in the Latin font in both languages (a brand line, like the logo).
 *
 * Two behaviours, both requested explicitly:
 *  - the golden hairline under the name is revealed on hover (no hover, no line);
 *  - the name gives a small periodic shiver, like a bell that has been rung,
 *    every few seconds. Hovering stiffens it once for feedback.
 *
 * Everything collapses to a single still frame for `prefers-reduced-motion`.
 */

/** Seconds between two rings — "every few seconds". */
const RING_EVERY = 5;

/** A damped pendulum: big swing, then smaller and smaller, then rest. */
const BELL = {
  rotate: [0, -6, 5.4, -4.2, 3.2, -2.2, 1.4, -0.8, 0.4, 0],
  x: [0, -1, 0.9, -0.7, 0.55, -0.4, 0.25, -0.15, 0.06, 0],
  y: [0, 0.6, -0.5, 0.4, -0.3, 0.22, -0.14, 0.08, -0.04, 0],
};

const BELL_TIMING = {
  duration: 1.15,
  ease: [0.36, 0.07, 0.19, 0.97] as [number, number, number, number],
  times: [0, 0.1, 0.22, 0.34, 0.46, 0.58, 0.68, 0.78, 0.88, 1],
};

export default function Signature({
  className,
  align = "start",
  invert = false,
}: {
  className?: string;
  /** `center` centres the block on narrow screens where it sits alone. */
  align?: "start" | "center";
  /** Light-on-forest variant for the mobile menu. */
  invert?: boolean;
}) {
  const { isFa } = useApp();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const controls = useAnimationControls();

  /** Play the bell once. `controls.start` restarts cleanly on every call. */
  const ring = () => {
    if (reduce) return;
    void controls.start(BELL, BELL_TIMING);
  };

  useEffect(() => {
    if (reduce) return;
    // First ring lands a beat early so the effect is discoverable, then it
    // settles into a steady every-few-seconds rhythm.
    const first = window.setTimeout(ring, 2600);
    const id = window.setInterval(ring, RING_EVERY * 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
    // `ring` is recreated each render but only reads `reduce` and `controls`,
    // both stable enough for this timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div
      className={cn(
        // Full-width on phones so the centred text is truly centred; shrink-wrap
        // from `sm` up where it sits inline in the footer row.
        "flex items-center gap-2",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
      dir="ltr"
      aria-label={isFa ? "تیم طراحی و توسعه، علی اسدزاده" : "Design and Development Team, Ali Asadzadeh"}
    >
      <motion.span
        className={cn("flex shrink-0", invert ? "text-fresh" : "text-acc")}
        animate={reduce ? undefined : { rotate: [0, 0, -14, 12, -8, 4, 0] }}
        transition={{
          duration: 1.1,
          times: [0, 0.55, 0.66, 0.76, 0.86, 0.94, 1],
          repeat: Infinity,
          repeatDelay: RING_EVERY - 1.1,
          ease: "easeInOut",
        }}
        aria-hidden
      >
        <CraftIcon name="frontend" size={14} />
      </motion.span>

      <p className="font-en text-[10px] leading-none sm:text-[11px]" style={{ fontFamily: "var(--font-en)" }}>
        <span className={cn("font-medium tracking-[0.01em]", invert ? "text-mint/45" : "text-mute")}>
          {"Design & Development"} <span className={invert ? "text-mint/30" : "text-mute/60"}>·</span>{" "}
        </span>

        <span
          className="relative inline-block cursor-default"
          onMouseEnter={() => {
            setHovered(true);
            ring();
          }}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.span
            animate={controls}
            className={cn(
              "relative z-10 inline-block font-[800] tracking-tight transition-colors duration-300",
              hovered ? (invert ? "text-mint" : "text-acc") : invert ? "text-[#EAF3EC]" : "text-ink",
            )}
            style={{ transformOrigin: "top center", willChange: "transform" }}
          >
            {"Ali Asadzadeh"}
          </motion.span>

          {/* The hairline lives under the name and only surfaces on hover. */}
          <span
            className="pointer-events-none absolute -bottom-[3px] left-0 h-[2px] w-full overflow-hidden rounded-full bg-[#D0A75C]/20"
            aria-hidden
          >
            <span
              className={cn(
                "block h-full w-full origin-left rounded-full bg-[#D0A75C] transition-transform duration-500",
                hovered ? "scale-x-100" : "scale-x-0",
              )}
              style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
            />
          </span>
        </span>
      </p>
    </div>
  );
}
