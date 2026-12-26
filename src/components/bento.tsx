import { Link } from "react-router-dom";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { gsap, reduceMotion } from "@/utils/gsap";
import { Reveal } from "./primitives";
import { useApp } from "@/app-context";
import { faDigits } from "@/utils/digits";

/* ------------------------------- Bento grid -------------------------------- */

/**
 * The bento grid. Twelve columns at `md` and up so cards can claim tidy
 * fractions (4/6/8 wide, 1–2 rows tall); stacks to a single column on phones.
 * Rows are auto-sized but a 7.5rem base keeps the rhythm even across uneven
 * content.
 */
export function Bento({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // The cells rise in one after another as the grid reaches the viewport.
  // Same observer approach as Reveal, so a grid that is already above the
  // viewport after a route change still shows.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    const tween = gsap.fromTo(
      Array.from(el.children),
      { y: 34, autoAlpha: 0, scale: 0.985 },
      {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.09,
        clearProps: "transform,visibility,opacity",
        paused: true,
      },
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            tween.play();
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "grid gap-3.5 sm:gap-4",
        // Six columns on phones and tablets, twelve from lg up. The fractional
        // spans below all resolve against those two grids, so every cell keeps
        // its intended share of the width at every breakpoint.
        "grid-cols-6 lg:grid-cols-12 lg:auto-rows-[minmax(7.5rem,auto)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

type Tone = "paper" | "card" | "deep" | "forest";

const TONES: Record<Tone, string> = {
  paper: "bg-paper2 text-ink",
  card: "bento-card bento-rim text-ink",
  deep: "bento-card bento-rim bento-deep",
  forest: "bento-card bento-rim bento-forest",
};

/**
 * A single bento cell. `span` maps to the 12-col grid at md+; the `colSpan`
 * classes are spelled out so Tailwind can see them at build time.
 */
export function BentoCell({
  children,
  className,
  span = 4,
  tone = "card",
  interactive = false,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  span?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 12;
  tone?: Tone;
  interactive?: boolean;
  as?: "div" | "article" | "li";
} & React.HTMLAttributes<HTMLElement>) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[1.6rem] sm:rounded-[1.75rem]",
        TONES[tone],
        SPAN[span],
        interactive && "group transition-transform duration-500 hover:-translate-y-1",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Spans resolve against a 6-column grid on phones/tablets and 12 columns from
 * lg up. Phones stay a single column: a half-width card next to a full-width
 * one is exactly the ragged rhythm the bento layout is meant to avoid.
 */
const SPAN = {
  2: "col-span-3 lg:col-span-2",
  3: "col-span-3 lg:col-span-3",
  4: "col-span-3 lg:col-span-4",
  5: "col-span-6 lg:col-span-5",
  6: "col-span-3 lg:col-span-6",
  7: "col-span-6 lg:col-span-7",
  8: "col-span-6 lg:col-span-8",
  12: "col-span-6 lg:col-span-12",
} as const;

/** A whole bento cell that behaves like a link, with a hover arrow. */
export function BentoLink({
  to,
  children,
  className,
  span = 4,
  tone = "card",
  arrow = true,
  label,
  onClick,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  span?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 12;
  tone?: Tone;
  arrow?: boolean;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[1.6rem] sm:rounded-[1.75rem]",
        "transition-all duration-500 hover:-translate-y-1",
        TONES[tone],
        SPAN[span],
        className,
      )}
    >
      {children}
      {arrow && (
        <span
          className="pointer-events-none absolute end-5 top-5 flex size-8 translate-x-1 items-center justify-center rounded-full border border-current/20 text-current/70 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
          aria-hidden
        >
          <svg viewBox="0 0 16 16" className="size-3.5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12 12 4M6 4h6v6" />
          </svg>
        </span>
      )}
    </Link>
  );
}

/* ----------------------------- Editorial type ------------------------------ */

/**
 * Editorial section head: a hairline kicker row, an oversized display headline,
 * and an optional deck. In Persian the serif is skipped (Vazirmatn Black carries
 * the weight) so the voice stays native rather than costume-y.
 */
export function EditorialHead({
  index,
  kicker,
  kickerEn,
  title,
  lede,
  align = "start",
  invert = false,
  action,
  className,
}: {
  index?: string;
  kicker: string;
  kickerEn?: string;
  title: ReactNode;
  lede?: string;
  align?: "start" | "center";
  invert?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  const { isFa } = useApp();
  return (
    <div
      className={cn(
        "relative",
        align === "center" && "text-center",
        className,
      )}
    >
      <Reveal>
        <div
          className={cn(
            "flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold",
            align === "center" && "justify-center",
          )}
        >
          {index && (
            <span className={cn("tabular font-en text-[11px] tracking-[0.18em]", invert ? "text-mint/60" : "text-mute")}>
              {isFa ? faDigits(index) : index}
            </span>
          )}
          <span className={cn("h-px w-7", invert ? "bg-mint/50" : "bg-acc/55")} aria-hidden />
          <span className={cn("tracking-tight", invert ? "text-mint" : "text-acc")}>{kicker}</span>
          {kickerEn && !isFa && (
            <span
              className={cn(
                "font-en text-[10px] font-medium uppercase tracking-[0.26em]",
                invert ? "text-mint/55" : "text-mute",
              )}
            >
              {kickerEn}
            </span>
          )}
        </div>
      </Reveal>

      <div
        className={cn(
          "mt-5 flex flex-col gap-6",
          action && "lg:flex-row lg:items-end lg:justify-between",
        )}
      >
        <Reveal delay={0.06} className={cn("max-w-4xl", align === "center" && "mx-auto")}>
          <h2
            className={cn(
              "text-balance text-[clamp(1.85rem,4.2vw,3.35rem)] font-black leading-[1.28] tracking-[-0.02em]",
              invert ? "text-[#F4F8F3]" : "text-ink",
            )}
          >
            {title}
          </h2>
        </Reveal>
        {action && (
          <Reveal delay={0.12} className="shrink-0">
            {action}
          </Reveal>
        )}
      </div>

      {lede && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-4 max-w-2xl text-[14.5px] leading-[1.85]",
              align === "center" && "mx-auto",
              invert ? "text-mint/70" : "text-ink2",
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Small caps label used inside bento cells. */
export function CellLabel({
  children,
  tone = "mute",
  className,
}: {
  children: ReactNode;
  tone?: "mute" | "acc" | "mint";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-en text-[9.5px] font-semibold uppercase tracking-[0.26em]",
        tone === "mute" && "text-mute",
        tone === "acc" && "text-acc",
        tone === "mint" && "text-mint/70",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Oversized editorial figure used in stat cells. */
export function BigStat({
  value,
  label,
  tone = "ink",
}: {
  value: string;
  label: string;
  tone?: "ink" | "mint" | "acc";
}) {
  return (
    <div className="flex h-full items-end justify-between gap-3 sm:flex-col sm:items-stretch sm:justify-between sm:gap-0">
      <div
        className={cn(
          "tabular font-en text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-none tracking-[-0.03em]",
          tone === "ink" && "text-ink",
          tone === "mint" && "text-mint",
          tone === "acc" && "text-acc",
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          "text-end text-[11.5px] leading-snug sm:mt-3 sm:text-start",
          tone === "mint" ? "text-mint/65" : "text-mute",
        )}
      >
        {label}
      </div>
    </div>
  );
}

