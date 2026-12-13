import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { CellLabel } from "./bento";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * What the build log streams. Each row is a real part of the practice rather
 * than decoration, and the mix spans interface, data, locale and tooling so the
 * block reads as a survey of the work in one glance.
 */
const BUILD_LOG: Array<{
  mark: string;
  tone: string;
  file: string;
  fa: string;
  en: string;
  ms?: string;
}> = [
  {
    mark: "+",
    tone: "text-fresh",
    file: "src/components/ProductCard.tsx",
    fa: "رابط",
    en: "UI",
    ms: "12ms",
  },
  {
    mark: "+",
    tone: "text-fresh",
    file: "src/lib/rtlDirection.ts",
    fa: "راست‌چین",
    en: "RTL",
    ms: "3ms",
  },
  {
    mark: "+",
    tone: "text-fresh",
    file: "app/Http/Controllers/CheckoutController.php",
    fa: "بک‌اند",
    en: "API",
    ms: "8ms",
  },
  {
    mark: "→",
    tone: "text-[#E2B369]",
    file: "db/migrations/2026_01_cafshan_orders.sql",
    fa: "پایگاه‌داده",
    en: "DB",
    ms: "21ms",
  },
  {
    mark: "+",
    tone: "text-fresh",
    file: "src/styles/tokens.css",
    fa: "سیستم طراحی",
    en: "Design",
    ms: "4ms",
  },
  {
    mark: "→",
    tone: "text-[#E2B369]",
    file: "sitemap.xml · structured data",
    fa: "سئو",
    en: "SEO",
    ms: "9ms",
  },
];

type TypeSpec = { text: string; className?: string };

/** Motion UI: the masthead types itself in, corrects one line, then resets. */
function LoopingTitle({
  lines,
  initialDelay = 280,
}: {
  lines: TypeSpec[];
  initialDelay?: number;
}) {
  const reduce = useReducedMotion();
  const [counts, setCounts] = useState(() =>
    lines.map((line) => (reduce ? Array.from(line.text).length : 0)),
  );
  const [activeLine, setActiveLine] = useState(reduce ? -1 : 0);

  useEffect(() => {
    if (reduce) {
      setCounts(lines.map((line) => Array.from(line.text).length));
      setActiveLine(-1);
      return;
    }
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => window.setTimeout(resolve, ms));
    const typeLine = async (lineIndex: number, from = 0) => {
      const length = Array.from(lines[lineIndex].text).length;
      setActiveLine(lineIndex);
      for (let n = from; n <= length && !cancelled; n += 1) {
        setCounts((current) =>
          current.map((value, i) => (i === lineIndex ? n : value)),
        );
        await wait(66);
      }
    };
    const eraseLine = async (lineIndex: number, to = 0) => {
      const length = Array.from(lines[lineIndex].text).length;
      setActiveLine(lineIndex);
      for (let n = length; n >= to && !cancelled; n -= 1) {
        setCounts((current) =>
          current.map((value, i) => (i === lineIndex ? n : value)),
        );
        await wait(32);
      }
    };
    const run = async () => {
      await wait(initialDelay);
      while (!cancelled) {
        for (let i = 0; i < lines.length && !cancelled; i += 1)
          await typeLine(i);
        setActiveLine(-1);
        await wait(2100);
        const last = lines.length - 1;
        await eraseLine(last);
        await wait(360);
        await typeLine(last);
        setActiveLine(-1);
        await wait(2300);
        for (let i = lines.length - 1; i >= 0 && !cancelled; i -= 1)
          await eraseLine(i);
        setActiveLine(-1);
        await wait(600);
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
          <span
            key={`${i}-${line.text}`}
            className="relative block overflow-hidden pb-[0.1em]"
          >
            <span className={cn("invisible block", line.className)} aria-hidden>
              {line.text}
            </span>
            <span
              className={cn("absolute inset-0 block", line.className)}
              aria-hidden
            >
              {chars.slice(0, counts[i] ?? 0).join("")}
              {typing && (
                <span className="ms-1 inline-block h-[0.74em] w-[2px] animate-pulse rounded-full bg-fresh align-middle" />
              )}
            </span>
          </span>
        );
      })}
    </>
  );
}

export default function Hero() {
  const { t, isFa } = useApp();
  const reduce = useReducedMotion();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const ease = reduce ? { duration: 0 } : { duration: 0.9, ease: EASE };

  return (
    <section id="top" className="relative overflow-x-clip" aria-label="Hero">
      {/* ---------------------------- atmosphere ---------------------------- */}
      {/* 1. an aurora: two slow-drifting colour fields, masked so they never
             become a flat wash across the whole page */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <motion.div
          className="absolute -top-[18rem] end-[-12rem] size-[46rem] rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(57,169,130,0.30), rgba(57,169,130,0) 62%)",
          }}
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.08, 1], x: [0, -22, 0], y: [0, 18, 0] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -top-[6rem] start-[-10rem] size-[34rem] rounded-full blur-[64px]"
          style={{
            background:
              "radial-gradient(circle, rgba(168,129,63,0.20), rgba(168,129,63,0) 64%)",
          }}
          animate={reduce ? undefined : { scale: [1, 1.12, 1], x: [0, 26, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* 2. a hairline measure grid — the drawing board under the type */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] opacity-[0.5] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--ink) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "clamp(80px, 8.33vw, 138px) 100%",
        }}
      />

      {/* 3. the dot field, kept for texture */}
      <div
        className="dotgrid pointer-events-none absolute inset-x-0 top-0 h-[34rem] opacity-[0.45] [mask-image:radial-gradient(58%_70%_at_72%_8%,black,transparent)]"
        aria-hidden
      />

      {/* 4. a hairline horizon that the composition sits on */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[26rem] hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-5 pb-12 pt-24 text-center sm:px-8 sm:pb-14 sm:pt-32">
        {/* status chip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={ease}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
        >
          <span className="flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5">
            <span className="live-dot size-1.5 rounded-full bg-fresh" />
            <span className="text-[11px] font-bold text-ink2">
              {t.hero.kickerFa}
            </span>
          </span>
          <span className="font-en text-[10px] font-medium uppercase tracking-[0.3em] text-mute">
            {t.hero.kickerEn}
          </span>
        </motion.div>

        {/* a prompt line: a developer's portfolio should open like a prompt */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.25 }}
          className="mt-9 flex items-center gap-2"
          dir="ltr"
          aria-hidden
        >
          <span className="font-en text-[11px] font-semibold text-fresh">
            ❯
          </span>
          <span className="font-en text-[10.5px] font-medium tracking-[0.05em] text-mute">
            ali@asadzadeh<span className="text-mute/45">:~$</span>
          </span>
          <span className="font-en text-[10.5px] tracking-[0.03em] text-ink2/65">
            whoami
          </span>
          <motion.span
            className="ms-0.5 inline-block h-3 w-[6px] bg-fresh"
            animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        <h1
          aria-label={`${t.hero.titleTop} ${t.hero.titleOutline} ${t.hero.titleBottom}`}
          className={cn(
            "mt-6 text-balance font-black tracking-[-0.03em] text-ink",
            isFa
              ? "text-[clamp(2.3rem,6.8vw,5.2rem)] leading-[1.3]"
              : "text-[clamp(2.25rem,6.2vw,4.9rem)] leading-[1.08]",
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

        {/* The intro is set as a statement rather than a paragraph: a hairline
            on each side frames it like a pull quote, and the key phrases carry
            the accents so the sentence can be read in one glance. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.7 }}
          className="mt-9 flex w-full max-w-2xl items-center gap-4 sm:gap-6"
        >
          <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-acc/45 sm:block" aria-hidden />
          <p className="text-[15.5px] leading-[1.75] text-balance text-ink2 sm:text-[17px] sm:leading-[1.7]">
            {isFa ? (
              <>
                از <b className="font-black text-ink">طراحی رابط</b> تا{" "}
                <b className="font-black text-ink">توسعه زیرساخت</b> — ایده‌ها را به محصولاتی{" "}
                <b className="font-black text-acc">کاربردی، زیبا و قابل توسعه</b> تبدیل می‌کنم.
              </>
            ) : (
              <>
                From <b className="font-black text-ink">interface design</b> to{" "}
                <b className="font-black text-ink">web infrastructure</b> — ideas become products
                that are <b className="font-black text-acc">useful, beautiful and built to last</b>.
              </>
            )}
          </p>
          <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-acc/45 sm:block" aria-hidden />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.78 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/projects"
            className="group relative inline-flex h-[3.15rem] items-center gap-2.5 overflow-hidden rounded-full bg-accdeep ps-5 pe-1.5 text-[13px] font-black text-onacc shadow-[0_18px_40px_-22px_rgba(6,72,53,0.85)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <span
              className="absolute inset-0 -translate-x-full bg-fresh/25 transition-transform duration-500 group-hover:translate-x-0 rtl:translate-x-full rtl:group-hover:-translate-x-0"
              aria-hidden
            />
            <FolderGit2 size={16} className="relative" />
            <span className="relative whitespace-nowrap">{t.hero.ctaWork}</span>
            <span className="relative ms-1.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-forest transition-transform duration-300 group-hover:rotate-45">
              <Arrow size={14} />
            </span>
          </Link>
          <Link
            to="/contact"
            className="group inline-flex h-[3.15rem] items-center gap-2.5 rounded-full border border-line bg-card/60 ps-5 pe-4 text-[13px] font-bold text-ink transition-colors duration-300 hover:border-acc hover:text-acc"
          >
            <span>{t.hero.ctaStart}</span>
            <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

      </div>

      <div className="relative mx-auto max-w-[1380px] px-5 pb-14 sm:px-8 sm:pb-16">
        {/* ---------------- the live build log ----------------
            Replaces the old bento collage. Where that repeated a storefront
            card the page already shows twice below, this continues the
            terminal metaphor the headline opens with: a console that streams
            what the practice actually consists of. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.8 }}
          className="mt-12 sm:mt-14"
        >
          <div className="bento-card bento-rim bento-forest overflow-hidden">
            {/* console chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 sm:px-5">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2 rounded-full bg-[#e5766c]/70" />
                <span className="size-2 rounded-full bg-[#e2b369]/70" />
                <span className="size-2 rounded-full bg-fresh/70" />
              </span>
              <span className="font-en ms-2 text-[10px] font-medium tracking-[0.06em] text-mint/60">
                ali@asadzadeh — {isFa ? "گزارش ساخت" : "build log"}
              </span>
              <span className="ms-auto flex items-center gap-1.5">
                <span
                  className="live-dot size-1.5 rounded-full bg-fresh"
                  aria-hidden
                />
                <span className="font-en text-[8.5px] font-semibold uppercase tracking-[0.2em] text-mint/50">
                  live
                </span>
              </span>
            </div>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_18rem]">
              {/* the log */}
              <ol className="min-w-0 divide-y divide-white/[0.06]" dir="ltr">
                {BUILD_LOG.map((row, i) => (
                  <motion.li
                    key={row.file}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      delay: reduce ? 0 : 0.05 * i,
                      duration: 0.45,
                      ease: EASE,
                    }}
                    className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.03] sm:px-5"
                  >
                    <span className="font-en tabular shrink-0 text-[9px] text-mint/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-en text-[11px] font-bold",
                        row.tone,
                      )}
                      aria-hidden
                    >
                      {row.mark}
                    </span>
                    <span className="font-en min-w-0 flex-1 truncate text-[11.5px] tracking-tight text-[#EAF3EC] transition-colors group-hover:text-mint">
                      {row.file}
                    </span>
                    {row.ms && (
                      <span className="font-en tabular shrink-0 text-[9.5px] text-mint/25">
                        {row.ms}
                      </span>
                    )}
                    <span className="shrink-0 text-end text-[9.5px] text-mint/40 sm:w-16">
                      {isFa ? row.fa : row.en}
                    </span>
                  </motion.li>
                ))}
              </ol>

              {/* the summary panel */}
              <div className="flex flex-col justify-between gap-5 border-t border-white/10 p-4 sm:p-5 lg:border-s lg:border-t-0">
                <div>
                  <div className="flex items-center gap-2">
                    <CellLabel tone="mint">{isFa ? "جمع‌بندی" : "Summary"}</CellLabel>
                    <span className="h-px flex-1 bg-white/10" aria-hidden />
                  </div>
                  <p className="mt-3 text-[12px] leading-[1.8] text-mint/60">
                    {isFa
                      ? "از رابط تا زیرساخت؛ یک محصول کامل، با یک استاندارد."
                      : "Interface through to infrastructure — one product, one standard."}
                  </p>
                </div>

                <dl className="my-1 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/[0.07]">
                  {[
                    {
                      k: isFa ? "حوزه تخصص" : "Disciplines",
                      v: isFa ? "۶" : "6",
                    },
                    {
                      k: isFa ? "مسیر محصول" : "Product paths",
                      v: isFa ? "۲" : "2",
                    },
                    { k: isFa ? "جهت‌گیری" : "Direction", v: "RTL" },
                    { k: isFa ? "از" : "Since", v: isFa ? "۲۰۱۶" : "2016" },
                  ].map((stat) => (
                    <div key={stat.k} className="bg-[#08241b] px-3 py-2.5">
                      <dt className="text-[9.5px] leading-tight text-mint/40">
                        {stat.k}
                      </dt>
                      <dd className="font-en tabular mt-1 text-[15px] font-extrabold leading-none text-mint">
                        {stat.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-mint px-4 py-2.5 text-[11.5px] font-black text-forest transition-transform duration-300 hover:scale-[1.02]"
                >
                  {isFa ? "دیدن کارها" : "See the work"}
                  <Arrow
                    size={13}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
