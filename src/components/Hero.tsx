import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrowserFrame, ChartCard, CodeCard, PaletteCard, StorefrontUI } from "./mockups";

const EASE = [0.22, 1, 0.36, 1] as const;

type TypeSpec = { text: string; className?: string };

function LoopingTitle({ lines, initialDelay = 280 }: { lines: TypeSpec[]; initialDelay?: number }) {
  const reduce = useReducedMotion();
  const [counts, setCounts] = useState(() => lines.map((line) => reduce ? Array.from(line.text).length : 0));
  const [activeLine, setActiveLine] = useState(reduce ? -1 : 0);

  useEffect(() => {
    if (reduce) {
      setCounts(lines.map((line) => Array.from(line.text).length));
      setActiveLine(-1);
      return;
    }
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
    const typeLine = async (lineIndex: number, from = 0) => {
      const length = Array.from(lines[lineIndex].text).length;
      setActiveLine(lineIndex);
      for (let n = from; n <= length && !cancelled; n += 1) {
        setCounts((current) => current.map((value, i) => i === lineIndex ? n : value));
        await wait(68);
      }
    };
    const eraseLine = async (lineIndex: number, to = 0) => {
      const length = Array.from(lines[lineIndex].text).length;
      setActiveLine(lineIndex);
      for (let n = length; n >= to && !cancelled; n -= 1) {
        setCounts((current) => current.map((value, i) => i === lineIndex ? n : value));
        await wait(34);
      }
    };
    const run = async () => {
      await wait(initialDelay);
      while (!cancelled) {
        // Full headline, one calm line at a time.
        for (let i = 0; i < lines.length && !cancelled; i += 1) await typeLine(i);
        setActiveLine(-1);
        await wait(1900);

        // A short correction: erase and retype only the final thought.
        const last = lines.length - 1;
        await eraseLine(last);
        await wait(380);
        await typeLine(last);
        setActiveLine(-1);
        await wait(2100);

        // Reset the complete composition from bottom to top.
        for (let i = lines.length - 1; i >= 0 && !cancelled; i -= 1) await eraseLine(i);
        setActiveLine(-1);
        await wait(650);
      }
    };
    setCounts(lines.map(() => 0));
    void run();
    return () => {
      cancelled = true;
    };
  }, [lines.map((line) => line.text).join("|"), initialDelay, reduce]);

  return (
    <>
      {lines.map((line, i) => {
        const chars = Array.from(line.text);
        const typing = activeLine === i;
        return (
          <span key={`${i}-${line.text}`} className="relative block overflow-hidden pb-[0.12em]">
            <span className={cn("invisible block", line.className)} aria-hidden>{line.text}</span>
            <span className={cn("absolute inset-0 block", line.className)} aria-hidden>
              {chars.slice(0, counts[i] ?? 0).join("")}
              {typing && <span className="ms-1 inline-block h-[0.78em] w-[2px] animate-pulse rounded-full bg-fresh align-middle" />}
            </span>
          </span>
        );
      })}
    </>
  );
}

function Float({
  depth,
  mx,
  my,
  className,
  style,
  children,
  delay = 0,
}: {
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(mx, (v) => (reduce ? 0 : v * depth * 14));
  const y = useTransform(my, (v) => (reduce ? 0 : v * depth * 10));
  return (
    <motion.div className={className} style={{ ...style, x, y }}>
      <motion.div
        initial={{ opacity: 0, y: 44, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
        style={{ height: "100%" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { t, isFa } = useApp();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.4 });
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-x-clip" aria-label="Hero">
      {/* backdrop texture */}
      <div className="dotgrid pointer-events-none absolute inset-y-0 end-0 hidden w-[46%] opacity-60 lg:block [mask-image:radial-gradient(70%_70%_at_70%_30%,black,transparent)]" aria-hidden />
      <div className="pointer-events-none absolute -top-32 -end-44 size-[480px] rounded-full opacity-[0.13]" style={{ background: "radial-gradient(circle, var(--fresh), transparent 62%)" }} aria-hidden />
      {/* vertical name rail */}
      <div className="pointer-events-none absolute bottom-10 left-5 hidden xl:block" aria-hidden>
        <span className="font-en text-[10px] font-semibold uppercase tracking-[0.5em] text-mute/70 [writing-mode:vertical-rl]">
          Ali Asadzadeh — Digital Craft
        </span>
      </div>

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 pb-16 pt-32 sm:px-8 lg:pt-36">
        {/* ============ desktop composition ============ */}
        <div className="relative hidden lg:block" style={{ minHeight: 560 }}>
          {/* main storefront window */}
          <Float depth={0.5} mx={sx} my={sy} delay={0.55} className="absolute z-10" style={{ insetInlineEnd: "1%", top: "-2%", width: isFa ? "46%" : "43%", maxWidth: 560 }}>
            <div className="relative rotate-[1.2deg]">
              <div className="absolute -inset-3 -rotate-2 rounded-[1.65rem] border border-acc/20 bg-mintfill/15" aria-hidden />
              <span className="absolute -start-5 -top-5 size-10 border-s border-t border-fresh/60" aria-hidden />
              <span className="absolute -bottom-5 -end-5 size-10 border-b border-e border-fresh/60" aria-hidden />
              <div className="relative">
                <BrowserFrame url="cafshan — storefront" >
                  <StorefrontUI compact />
                </BrowserFrame>
              </div>
              <p className="font-en mt-2.5 ps-2 text-start text-[9px] font-medium uppercase tracking-[0.24em] text-mute">
                {t.hero.stackLabel}
              </p>
            </div>
          </Float>

          {/* code slab crossing under headline — EN runs long, so LTR gets its own safe anchor */}
          <Float
            depth={0.9}
            mx={sx} my={sy} delay={0.75}
            className="absolute z-30"
            style={isFa ? { insetInlineStart: "36%", top: "66%", width: 370 } : { left: "56%", top: "66%", width: 335 }}
          >
            <div className="-rotate-[1deg]">
              <CodeCard label={t.hero.codeLabel} />
            </div>
          </Float>

          {/* chart accent — front plane */}
          <Float
            depth={1.3}
            mx={sx} my={sy} delay={0.95}
            className="absolute z-30"
            style={isFa ? { insetInlineEnd: "21%", top: "47%", width: 245 } : { right: "1.5%", top: "51%", width: 235 }}
          >
            <div className="rotate-[1.6deg]">
              <ChartCard />
            </div>
          </Float>

          {/* palette micro fragment */}
          <Float depth={1.7} mx={sx} my={sy} delay={1.1} className="absolute z-30" style={{ insetInlineEnd: "-0.5%", top: "72%", width: 235 }}>
            <div className="-rotate-[1.8deg]">
              <PaletteCard />
            </div>
          </Float>

          {/* headline block — front of storefront, behind accents */}
          <div className="relative z-20 pt-10" style={{ maxWidth: isFa ? "62%" : "54%" }}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-7 flex items-center gap-3"
            >
              <span className="flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5">
                <span className="live-dot size-1.5 rounded-full bg-fresh" />
                <span className="text-[11px] font-bold text-ink2">{t.hero.kickerFa}</span>
              </span>
              <span className="font-en hidden text-[10px] font-medium uppercase tracking-[0.3em] text-mute sm:block">
                {t.hero.kickerEn}
              </span>
            </motion.div>

            <h1
              aria-label={`${t.hero.titleTop} ${t.hero.titleOutline} ${t.hero.titleBottom}`}
              className={cn(
                "text-balance font-black tracking-tight text-ink",
                isFa ? "text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.18]" : "text-[clamp(2.2rem,4.3vw,3.75rem)] leading-[1.1]",
              )}
            >
              <LoopingTitle
                lines={[
                  { text: t.hero.titleTop },
                  { text: t.hero.titleOutline, className: "outline-word" },
                  { text: t.hero.titleBottom, className: "text-acc" },
                ]}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="mt-7 max-w-md text-[15px] text-ink2"
            >
              {t.hero.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.82 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full bg-acc px-7 text-sm font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full bg-fresh/40 transition-transform duration-500 group-hover:translate-x-0 rtl:translate-x-full rtl:group-hover:-translate-x-0" aria-hidden />
                <FolderGit2 size={16} className="relative" />
                <span className="relative">{t.hero.ctaWork}</span>
              </Link>
              <Link
                to="/contact"
                className="group inline-flex h-12 items-center gap-2 text-sm font-bold text-ink"
              >
                <span className="link-line">{t.hero.ctaStart}</span>
                <span className="flex size-8 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-acc group-hover:bg-acc group-hover:text-onacc">
                  <Arrow size={14} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ============ mobile / tablet composition ============ */}
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mb-6 flex items-center gap-2"
          >
            <span className="flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5">
              <span className="live-dot size-1.5 rounded-full bg-fresh" />
              <span className="text-[10.5px] font-bold text-ink2">{t.hero.kickerFa}</span>
            </span>
          </motion.div>

          <h1
            aria-label={`${t.hero.titleTop} ${t.hero.titleOutline} ${t.hero.titleBottom}`}
            className={cn(
              "text-balance font-black tracking-tight text-ink",
              isFa ? "text-[clamp(2.1rem,9.4vw,3.2rem)] leading-[1.25]" : "text-[clamp(1.9rem,8.6vw,2.9rem)] leading-[1.12]",
            )}
          >
            <LoopingTitle
              initialDelay={180}
              lines={[
                { text: t.hero.titleTop },
                { text: t.hero.titleOutline, className: "outline-word" },
                { text: t.hero.titleBottom, className: "text-acc" },
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-[14.5px] text-ink2"
          >
            {t.hero.intro}
          </motion.p>

          {/* bounded blueprint frame with stacked interfaces */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.72 }}
            className="relative mt-10 overflow-hidden rounded-3xl border border-line bg-paper2/60 p-3 pb-4 sm:p-5"
          >
            <div className="dotgrid pointer-events-none absolute inset-0 rounded-3xl opacity-50 [mask-image:linear-gradient(to_top,black,transparent_75%)]" aria-hidden />
            <span className="font-en relative mb-3 block truncate text-[8px] font-semibold uppercase tracking-[0.24em] text-mute">
              {t.hero.stackLabel}
            </span>
            {/* stacked composition — full storefront first, then the detail
                cards tuck under its edge so nothing important is covered. */}
            <div className="relative z-10 mx-auto w-[94%] -rotate-1 sm:w-[88%]">
              <BrowserFrame url="cafshan — storefront">
                <StorefrontUI compact />
              </BrowserFrame>
            </div>
            <div className="relative z-20 -mt-12 space-y-2.5 ps-3 sm:-mt-16 sm:space-y-3 sm:ps-6">
              <div className="relative z-10 w-[76%] rotate-1 xs:w-[72%] sm:w-[62%]">
                <CodeCard label={t.hero.codeLabel} />
              </div>
              <div className="relative z-20 -mt-5 ms-2 w-[64%] -rotate-2 xs:w-[60%] sm:-mt-7 sm:w-[52%]">
                <PaletteCard />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-12 flex flex-col gap-3.5"
          >
            <Link
              to="/projects"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-acc text-sm font-bold text-onacc"
            >
              <FolderGit2 size={16} />
              {t.hero.ctaWork}
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-bold text-ink"
            >
              {t.hero.ctaStart}
              <Arrow size={15} />
            </Link>
          </motion.div>
        </div>

        {/* bottom strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="pointer-events-none mt-14 hidden items-center justify-between border-t border-line pt-5 lg:flex"
        >
          <div className="flex items-center gap-6">
            {t.hero.fields.map((f, i) => (
              <span key={f} className="flex items-center gap-6 text-[12px] font-medium text-mute">
                {f}
                {i < t.hero.fields.length - 1 && <span className="size-1 rounded-full bg-neutral" aria-hidden />}
              </span>
            ))}
          </div>
          <span className={isFa ? "font-en text-[11px] font-medium tracking-[0.14em] text-mute" : "text-[11px] text-mute"} dir={isFa ? "ltr" : "rtl"}>
            {t.hero.enLine}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
