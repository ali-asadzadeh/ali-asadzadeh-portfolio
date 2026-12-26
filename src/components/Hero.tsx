import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";
import { faDigits } from "@/utils/digits";
import { cn } from "@/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const TRANS = { duration: 0.95, ease: EASE } as const;

/* ------------------------------- copy --------------------------------------- */
/* Hero-only copy. Kept beside the component so the rest of the i18n dictionary
   (and every other page) stays untouched. */

const COPY = {
  fa: {
    titleLines: ["ایده‌ها را به", "تجربه‌های دیجیتال", "تبدیل می‌کنم."],
    emphasis: 1,
    altPhrases: ["ابزارهای معاملاتی", "محصولات دیجیتال"],
    subtitle:
      "ترکیبی از برنامه‌نویسی، مهندسی ابزارهای معاملاتی و نگاه تحلیلی به بازارهای مالی؛ برای ساخت راهکارهایی کاربردی و دقیق.",
    chartCaption: "نمودار نمونه تصویری",
    ctaWork: "مشاهده پروژه‌ها",
    ctaContact: "ارتباط با من",
  },
  en: {
    titleLines: ["I turn ideas into", "digital experiences."],
    emphasis: 1,
    altPhrases: ["trading tools.", "digital products."],
    subtitle:
      "A blend of software engineering, trading-tool development and an analytical view of financial markets — building practical, precise solutions.",
    chartCaption: "Illustrative chart",
    ctaWork: "View projects",
    ctaContact: "Contact me",
  },
} as const;

type Pair = { fa: string; en: string };

type FocusFooter = { kind: "link"; to: string; label: Pair } | { kind: "status"; label: Pair };
type FocusItem = {
  title: "Development" | "Trading";
  faTitle: string;
  sub: Pair;
  icon: CraftIconName;
  items: Pair[];
  footer: FocusFooter;
};

/* Persian mode uses Persian words only. Product names are transliterated. */
const FOCUS: FocusItem[] = [
  {
    title: "Development",
    faTitle: "توسعه نرم‌افزار",
    sub: { fa: "برنامه‌نویسی و محصولات دیجیتال", en: "Code and digital products" },
    icon: "frontend",
    items: [
      { fa: "توسعه وب", en: "Web development" },
      { fa: "مهندسی نرم‌افزار", en: "Software engineering" },
      { fa: "محصولات دیجیتال", en: "Digital products" },
    ],
    footer: { kind: "link", to: "/projects", label: { fa: "مشاهده نمونه‌کارها", en: "View selected work" } },
  },
  {
    title: "Trading",
    faTitle: "بازارهای مالی",
    sub: { fa: "تحلیل بازار و ابزارهای معاملاتی", en: "Market analysis and trading tools" },
    icon: "trading",
    items: [
      { fa: "تحلیل ساختار بازار", en: "Market structure analysis" },
      { fa: "نمونه‌کد اندیکاتور", en: "Indicator sample code" },
      { fa: "ابزارهای معاملاتی", en: "Trading tools" },
    ],
    footer: { kind: "status", label: { fa: "در دست ساخت", en: "In development" } },
  },
];

/* ------------------------------ code panel ---------------------------------- */

/** Real code: the opening example from the repository's Pine Script article. */
const CODE_LINES = [
  "//@version=5",
  'indicator("First Tool", overlay=true)',
  "",
  "emaFast = ta.ema(close, 20)",
  "emaSlow = ta.ema(close, 50)",
  "",
  "plot(emaFast, color=color.new(#087455, 0), linewidth=2)",
  "plot(emaSlow, color=color.new(#E2B369, 0), linewidth=2)",
];

const TOKEN = /(\/\/.*$|"[^"]*"|#[0-9A-Fa-f]{6}\b|\b\d+\b|\b(?:indicator|plot|color\.new|ta\.ema)\b|\b(?:close|overlay|linewidth|color)\b)/g;

function tokenColor(part: string): string {
  if (part.startsWith("//")) return "var(--mute)";
  if (part.startsWith('"') || part.startsWith("#") || /^\d+$/.test(part)) return "#E2B369";
  if (/^(indicator|plot|color\.new|ta\.ema)$/.test(part)) return "var(--fresh)";
  if (/^(close|overlay|linewidth|color)$/.test(part)) return "#9FD8C4";
  return "rgba(217,242,231,0.92)";
}

function CodeLine({ line }: { line: string }) {
  return (
    <>
      {line.split(TOKEN).map((part, i) =>
        part ? (
          <span key={i} style={{ color: tokenColor(part) }}>
            {part}
          </span>
        ) : null,
      )}
    </>
  );
}

function CodePanel({ reduce }: { reduce: boolean }) {
  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-[1.5rem] border border-mint/15 bg-accdeep shadow-[0_30px_70px_-34px_rgba(4,30,22,0.7),inset_0_1px_0_rgba(185,228,208,0.12)]"
    >
      <div className="flex items-center gap-2 border-b border-mint/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-mint/30" />
        <span className="size-2.5 rounded-full bg-mint/30" />
        <span className="size-2.5 rounded-full bg-mint/30" />
      </div>
      <div className="px-4 py-4 font-mono text-[12.5px] leading-[1.8] sm:px-5">
        {CODE_LINES.map((line, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: reduce ? 0 : 0.6 + i * 0.12, ease: EASE }}
            className="flex gap-4"
          >
            <span className="w-4 shrink-0 select-none text-right tabular-nums text-mint/30">{i + 1}</span>
            <span className="whitespace-pre">{line ? <CodeLine line={line} /> : " "}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ chart panel --------------------------------- */

/** Illustrative price path from a fixed seed. No market data is used. The EMA
 *  lines are computed from these closes with the same periods as the code. */
const SERIES = (() => {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const bars: { open: number; close: number; high: number; low: number; vol: number }[] = [];
  let p = 100;
  for (let i = 0; i < 44; i += 1) {
    const open = p;
    const close = open + Math.sin(i / 6) * 0.3 + (rnd() - 0.5) * 3.4;
    const high = Math.max(open, close) + rnd() * 1.2;
    const low = Math.min(open, close) - rnd() * 1.2;
    bars.push({ open, close, high, low, vol: 0.35 + rnd() * 0.65 });
    p = close;
  }
  return bars;
})();

function ema(values: number[], n: number): number[] {
  const k = 2 / (n + 1);
  const out: number[] = [];
  values.forEach((v, i) => out.push(i === 0 ? v : v * k + out[i - 1] * (1 - k)));
  return out;
}
const CLOSES = SERIES.map((b) => b.close);
const EMA_FAST = ema(CLOSES, 20);
const EMA_SLOW = ema(CLOSES, 50);

function ChartPanel({ isFa, reduce, caption }: { isFa: boolean; reduce: boolean; caption: string }) {
  const W = 480;
  const H = 214;
  const TOP = 12;
  const PRICE_H = 150;
  const VOL_BASE = 200;
  const step = W / SERIES.length;
  const hi = Math.max(...SERIES.map((b) => b.high));
  const lo = Math.min(...SERIES.map((b) => b.low));
  const y = (v: number) => TOP + ((hi - v) / (hi - lo)) * PRICE_H;
  const cx = (i: number) => i * step + step / 2;
  const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${cx(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");

  return (
    <div className="glass rounded-[1.5rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-[11px] font-bold text-ink2" dir={isFa ? "rtl" : "ltr"}>
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-4 rounded-full" style={{ background: "var(--acc)" }} />
            {isFa ? "میانگین ۲۰" : "EMA 20"}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-4 rounded-full" style={{ background: "var(--gold)" }} />
            {isFa ? "میانگین ۵۰" : "EMA 50"}
          </span>
        </div>
        <span className="text-[10px] text-mute" dir={isFa ? "rtl" : "ltr"}>
          {caption}
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-auto w-full" aria-hidden>
        {[0, 1, 2, 3].map((k) => (
          <line
            key={k}
            x1="0"
            x2={W}
            y1={TOP + (k * PRICE_H) / 3}
            y2={TOP + (k * PRICE_H) / 3}
            strokeDasharray="2 6"
            style={{ stroke: "var(--line-soft)" }}
          />
        ))}

        {SERIES.map((b, i) => {
          const up = b.close >= b.open;
          const color = up ? "var(--fresh)" : "var(--ink2)";
          const top = y(Math.max(b.open, b.close));
          const bottom = y(Math.min(b.open, b.close));
          return (
            <motion.g
              key={i}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.02 }}
            >
              <rect x={cx(i) - 0.5} y={VOL_BASE - b.vol * 26} width="1" height={b.vol * 26} style={{ fill: color, opacity: 0.28 }} />
              <line x1={cx(i)} x2={cx(i)} y1={y(b.high)} y2={y(b.low)} strokeWidth="1" style={{ stroke: color }} />
              <rect
                x={cx(i) - 3.2}
                y={top}
                width="6.4"
                height={Math.max(bottom - top, 1.5)}
                rx="1"
                style={{ fill: color, opacity: up ? 0.95 : 0.6 }}
              />
            </motion.g>
          );
        })}

        <motion.path
          d={line(EMA_FAST)}
          fill="none"
          strokeWidth="1.8"
          strokeLinejoin="round"
          style={{ stroke: "var(--acc)" }}
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.9, ease: "easeOut" }}
        />
        <motion.path
          d={line(EMA_SLOW)}
          fill="none"
          strokeWidth="1.8"
          strokeLinejoin="round"
          style={{ stroke: "var(--gold)" }}
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 1.1, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

/* --------------------------- composition helpers ---------------------------- */

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return fine;
}

/** Two panels stacked with no overlap: the code sits top-start, the chart
 *  bottom-end. Desktop only. On desktop the panels drift a few pixels with the
 *  pointer, in opposite directions. Nothing moves on touch or reduced motion. */
function Composition({ isFa, reduce, caption }: { isFa: boolean; reduce: boolean; caption: string }) {
  const fine = useFinePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.6 });

  const codeX = useTransform(sx, (v) => v * 6);
  const codeY = useTransform(sy, (v) => v * 4);
  const chartX = useTransform(sx, (v) => v * -8);
  const chartY = useTransform(sy, (v) => v * -5);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!fine || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative hidden flex-col gap-6 lg:flex">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -inset-y-12 hidden opacity-90 blur-[60px] lg:block"
        style={{
          background:
            "radial-gradient(closest-side at 40% 40%, rgba(57,169,130,0.22), rgba(57,169,130,0) 70%), radial-gradient(closest-side at 82% 88%, rgba(168,129,63,0.16), rgba(168,129,63,0) 70%)",
        }}
      />

      <motion.div style={{ x: codeX, y: codeY }} className="relative w-[92%]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ ...TRANS, delay: 0.5 }}>
          <CodePanel reduce={reduce} />
        </motion.div>
      </motion.div>

      <motion.div style={{ x: chartX, y: chartY }} className="relative ms-auto w-[82%]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ ...TRANS, delay: 0.7 }}>
          <ChartPanel isFa={isFa} reduce={reduce} caption={caption} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------- typed title --------------------------------- */

/**
 * The headline types itself in line by line. The emphasised phrase is then
 * erased and replaced by an alternate phrase, and the original comes back, so
 * the emphasised slot keeps cycling: original → alternate → original → …
 * Each line keeps a hidden copy of its current text so the layout never shifts.
 * prefers-reduced-motion gets the original headline at once, with no loop.
 */
function TypedTitle({
  lines,
  emphasis,
  alternates,
  reduce,
}: {
  lines: readonly string[];
  emphasis: number;
  alternates: readonly string[];
  reduce: boolean;
}) {
  const original = lines[emphasis];
  const len = (s: string) => Array.from(s).length;
  const key = `${lines.join("|")}#${alternates.join("|")}`;
  const [phrase, setPhrase] = useState(original);
  const [counts, setCounts] = useState<number[]>(() =>
    reduce ? lines.map(len) : lines.map(() => 0),
  );
  const [active, setActive] = useState(reduce ? -1 : 0);

  useEffect(() => {
    if (reduce) {
      setPhrase(original);
      setCounts(lines.map(len));
      setActive(-1);
      return;
    }
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
    const put = (i: number, n: number) =>
      setCounts((cur) => cur.map((v, k) => (k === i ? n : v)));
    const typeLine = async (i: number, n: number) => {
      setActive(i);
      for (let k = 0; k <= n && !cancelled; k += 1) {
        put(i, k);
        await wait(60);
      }
    };
    const eraseLine = async (i: number, n: number) => {
      setActive(i);
      for (let k = n; k >= 0 && !cancelled; k -= 1) {
        put(i, k);
        await wait(30);
      }
    };
    // After each alternate, the original returns before the next alternate.
    const sequence = alternates.flatMap((a) => [a, original]);

    const run = async () => {
      setPhrase(original);
      setCounts(lines.map(() => 0));
      await wait(280);
      while (!cancelled) {
        for (let i = 0; i < lines.length && !cancelled; i += 1) {
          await typeLine(i, len(lines[i]));
        }
        setActive(-1);
        await wait(2400);

        let current = original;
        for (const next of sequence) {
          if (cancelled) break;
          await eraseLine(emphasis, len(current));
          await wait(400);
          current = next;
          setPhrase(next);
          await typeLine(emphasis, len(next));
          setActive(-1);
          await wait(2200);
        }

        for (let i = lines.length - 1; i >= 0 && !cancelled; i -= 1) {
          await eraseLine(i, len(i === emphasis ? original : lines[i]));
        }
        setActive(-1);
        await wait(600);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [key, emphasis, reduce]);

  const texts = lines.map((l, i) => (i === emphasis ? phrase : l));

  return (
    <>
      {texts.map((text, i) => {
        const chars = Array.from(text);
        const typing = active === i;
        const isEmph = i === emphasis;
        const shown = counts[i] ?? 0;
        return (
          <span key={i} className="relative block -mb-[0.12em] pb-[0.12em]">
            <span className="relative inline-block whitespace-nowrap">
              <span className={cn("invisible block", isEmph && "text-acc")} aria-hidden>
                {text}
              </span>
              <span className={cn("absolute inset-0 block", isEmph && "text-acc")} aria-hidden>
                {chars.slice(0, shown).join("")}
                {typing && (
                  <span className="ms-1 inline-block h-[0.74em] w-[2px] animate-pulse rounded-full bg-fresh align-middle" />
                )}
              </span>
            </span>
          </span>
        );
      })}
    </>
  );
}

/* --------------------------------- focus card -------------------------------- */

function FocusCard({
  item,
  isFa,
  reduce,
  delay,
}: {
  item: FocusItem;
  isFa: boolean;
  reduce: boolean;
  delay: number;
}) {
  const Arrow = ArrowUpRight;
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...TRANS, delay }}
      className="bento-card bento-rim group flex h-full flex-col gap-6 p-5 sm:p-7"
    >
      <div className="flex items-center gap-3.5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mintfill text-acc transition-transform duration-500 group-hover:-rotate-6">
          <CraftIcon name={item.icon} size={22} />
        </span>
        <div className="min-w-0">
          <h2
            className={cn("text-[22px] font-black leading-tight tracking-tight text-ink", !isFa && "font-en")}
            dir={isFa ? "rtl" : "ltr"}
          >
            {isFa ? item.faTitle : item.title}
          </h2>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink2">{isFa ? item.sub.fa : item.sub.en}</p>
        </div>
      </div>

      <ol className="grid gap-2">
        {item.items.map((line, i) => (
          <li
            key={line.en}
            className="flex items-center gap-3 rounded-xl bg-paper/60 px-3.5 py-2.5 transition-colors duration-300 hover:bg-mintfill"
          >
            <span className="font-en w-5 shrink-0 text-[11px] font-bold tabular-nums text-acc/80" aria-hidden>
              {isFa ? faDigits(String(i + 1).padStart(2, "0")) : String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[13.5px] font-bold text-ink" dir={isFa ? "rtl" : "ltr"}>
              {isFa ? line.fa : line.en}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-auto border-t border-line pt-4">
        {item.footer.kind === "link" ? (
          <Link
            to={item.footer.to}
            className="inline-flex items-center gap-2 text-[13px] font-black text-acc transition-colors duration-300 hover:text-ink"
          >
            {isFa ? item.footer.label.fa : item.footer.label.en}
            <Arrow size={15} className="rtl:-scale-x-100 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/50 px-3.5 py-1.5 text-[12px] font-bold text-ink2">
            <span className="size-1.5 rounded-full" style={{ background: "var(--gold)" }} aria-hidden />
            {isFa ? item.footer.label.fa : item.footer.label.en}
          </span>
        )}
      </div>
    </motion.article>
  );
}

/* ----------------------------------- hero ------------------------------------ */

export default function Hero() {
  const { t, isFa, lang } = useApp();
  const reduce = !!useReducedMotion();
  const C = lang === "en" ? COPY.en : COPY.fa;
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="top" className="relative overflow-x-clip" aria-label="Hero">
      {/* ---------------------------- atmosphere ---------------------------- */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute -top-[18rem] end-[-12rem] size-[46rem] rounded-full blur-[70px]"
          style={{
            background: "radial-gradient(circle, rgba(57,169,130,0.30), rgba(57,169,130,0) 62%)",
          }}
          animate={reduce ? undefined : { scale: [1, 1.08, 1], x: [0, -22, 0], y: [0, 18, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -top-[6rem] start-[-10rem] size-[34rem] rounded-full blur-[64px]"
          style={{
            background: "radial-gradient(circle, rgba(168,129,63,0.20), rgba(168,129,63,0) 64%)",
          }}
          animate={reduce ? undefined : { scale: [1, 1.12, 1], x: [0, 26, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] opacity-[0.5] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--ink) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "clamp(80px, 8.33vw, 138px) 100%",
        }}
      />
      <div
        className="dotgrid pointer-events-none absolute inset-x-0 top-0 h-[34rem] opacity-[0.45] [mask-image:radial-gradient(58%_70%_at_72%_8%,black,transparent)]"
        aria-hidden
      />

      {/* ------------------- editorial text + composition ------------------- */}
      <div className="relative mx-auto grid max-w-[1380px] items-center gap-12 px-5 pb-12 pt-28 sm:px-8 sm:pt-40 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:pb-16">
        <div className="text-start">
          {/* status chip */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...TRANS, duration: 0.7 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2"
          >
            <span className="flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5">
              <span className="live-dot size-1.5 rounded-full bg-fresh" />
              <span className="text-[11px] font-bold text-ink2">{t.hero.kickerFa}</span>
            </span>
          </motion.div>

          <h1
            aria-label={C.titleLines.join(" ")}
            className={cn(
              "mt-5 text-center font-black tracking-[-0.03em] text-ink",
              isFa
                ? "whitespace-nowrap text-[clamp(2.1rem,9vw,3.4rem)] leading-[1.5] sm:text-[clamp(2.6rem,5.1vw,4.75rem)]"
                : "whitespace-nowrap text-[clamp(2rem,8.6vw,3rem)] leading-[1.12] sm:text-[clamp(2.2rem,4.5vw,4.1rem)]",
            )}
          >
            <TypedTitle lines={C.titleLines} emphasis={C.emphasis} alternates={C.altPhrases} reduce={reduce} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...TRANS, delay: reduce ? 0 : 0.7 }}
            className="mt-7 max-w-[34rem] border-s-2 border-acc/35 ps-4 text-[15.5px] leading-[1.85] text-ink2 sm:ps-5 sm:text-[17px] sm:leading-[1.8]"
          >
            {C.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...TRANS, delay: reduce ? 0 : 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/projects"
              className="group relative inline-flex h-[3.15rem] items-center gap-2.5 overflow-hidden rounded-full bg-accdeep ps-5 pe-1.5 text-[13px] font-black text-onacc shadow-[0_18px_40px_-22px_rgba(6,72,53,0.85)] transition-transform duration-300 hover:scale-[1.03] dark:bg-acc dark:text-forest"
            >
              <span
                className="absolute inset-0 -translate-x-full bg-fresh/25 transition-transform duration-500 group-hover:translate-x-0 rtl:translate-x-full rtl:group-hover:-translate-x-0"
                aria-hidden
              />
              <FolderGit2 size={16} className="relative" />
              <span className="relative whitespace-nowrap">{C.ctaWork}</span>
              <span className="relative ms-1.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-forest transition-transform duration-300 group-hover:rotate-45">
                <Arrow size={14} />
              </span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex h-[3.15rem] items-center gap-2.5 rounded-full border border-line bg-card/60 ps-5 pe-4 text-[13px] font-bold text-ink transition-colors duration-300 hover:border-acc hover:text-acc"
            >
              <span>{C.ctaContact}</span>
              <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        <Composition isFa={isFa} reduce={reduce} caption={C.chartCaption} />
      </div>

      {/* ----------------------- two complementary practices ----------------------- */}
      <div className="relative mx-auto grid max-w-[1380px] gap-3.5 px-5 pb-16 sm:grid-cols-2 sm:gap-4 sm:px-8 sm:pb-20">
        {FOCUS.map((item, i) => (
          <FocusCard key={item.title} item={item} isFa={isFa} reduce={reduce} delay={reduce ? 0 : 1 + i * 0.12} />
        ))}
      </div>
    </section>
  );
}
