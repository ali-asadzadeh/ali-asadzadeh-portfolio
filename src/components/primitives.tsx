import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, reduceMotion } from "@/utils/gsap";
import { cn } from "@/utils/cn";
import { useApp } from "@/app-context";

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // GSAP tween, started when the block reaches the viewport. An IntersectionObserver
  // decides when to start it. It reads the element's current position, so blocks
  // that are already above the viewport (after a route change) still show.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    const tween = gsap.fromTo(
      el,
      { y, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        delay,
        ease: "power3.out",
        clearProps: "transform,visibility,opacity",
        paused: true,
      },
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const above = e.boundingClientRect.top < 0;
          if (e.isIntersecting || above) {
            tween.play();
            if (once) io.disconnect();
          } else if (!once) {
            tween.reverse();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween.kill();
    };
  }, [delay, y, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Kicker({ en, children, invert = false }: { en: string; children: ReactNode; invert?: boolean }) {
  const { isFa } = useApp();
  return (
    <div className="flex items-center gap-3">
      <span className={cn("h-px w-8", invert ? "bg-mint" : "bg-acc")} aria-hidden />
      <span className={cn("text-sm font-bold tracking-tight", invert ? "text-mint" : "text-acc")}>{children}</span>
      {/* The English kicker is an EN-only decoration; Persian pages show nothing Latin. */}
      {!isFa && (
        <span className={cn("font-en text-[10px] font-medium uppercase tracking-[0.22em]", invert ? "text-mint/70" : "text-mute")}>
          {en}
        </span>
      )}
    </div>
  );
}

export function SectionHead({
  kicker,
  kickerEn,
  title,
  lede,
  invert = false,
}: {
  kicker: string;
  kickerEn: string;
  title: string;
  lede?: string;
  invert?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <Kicker en={kickerEn} invert={invert}>{kicker}</Kicker>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "mt-5 text-balance text-3xl font-black leading-[1.4] tracking-tight sm:text-5xl sm:leading-[1.35]",
            invert ? "text-[#F2F7F2]" : "text-ink",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.16}>
          <p className={cn("mt-4 max-w-xl text-[14px] sm:mt-5 sm:text-base", invert ? "text-mint/70" : "text-ink2")}>
            {lede}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-ink2 transition-colors duration-300 hover:border-acc/50 hover:text-acc",
        className,
      )}
    >
      {children}
    </span>
  );
}
