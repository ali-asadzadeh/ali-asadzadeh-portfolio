import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrowserFrame, CodeCard, StorefrontUI } from "./mockups";
import { CellLabel } from "./bento";
import { CraftIcon } from "./CraftIcon";

const EASE = [0.22, 1, 0.36, 1] as const;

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

/* --------------------------- mini bento stat tiles -------------------------- */

function HairlineStat({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 p-4 sm:p-5">
      <span className="font-en tabular text-[9.5px] font-semibold tracking-[0.22em] text-mute">
        {index}
      </span>
      <div>
        <div className="tabular font-en text-[1.55rem] font-extrabold leading-none tracking-[-0.03em] text-ink">
          {value}
        </div>
        <div className="mt-1.5 text-[10.5px] leading-snug text-mute">
          {label}
        </div>
      </div>
    </div>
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

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.7 }}
          className="mt-8 max-w-xl text-[14.5px] leading-[1.9] text-ink2"
        >
          {t.hero.intro}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.78 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/projects"
            className="group relative inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-full bg-acc px-6 text-[13px] font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]"
          >
            <span
              className="absolute inset-0 -translate-x-full bg-fresh/35 transition-transform duration-500 group-hover:translate-x-0 rtl:translate-x-full rtl:group-hover:-translate-x-0"
              aria-hidden
            />
            <FolderGit2 size={15} className="relative" />
            <span className="relative">{t.hero.ctaWork}</span>
          </Link>
          <Link
            to="/contact"
            className="group inline-flex h-11 items-center gap-2 text-[13px] font-bold text-ink"
          >
            <span className="link-line">{t.hero.ctaStart}</span>
            <span className="flex size-8 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-acc group-hover:bg-acc group-hover:text-onacc">
              <Arrow size={13} />
            </span>
          </Link>
        </motion.div>

        {/* a quiet status line closes the composition */}
        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-9"
        >
          {(isFa
            ? [
                { k: "از ۲۰۱۶", v: "در حال ساختن" },
                { k: "بیرجند", v: "خراسان جنوبی" },
                { k: "RTL", v: "بومی، نه الحاقی" },
              ]
            : [
                { k: "Since 2016", v: "still shipping" },
                { k: "Birjand", v: "South Khorasan" },
                { k: "RTL", v: "native, not retrofitted" },
              ]
          ).map((item) => (
            <li key={item.k} className="flex items-center gap-2 text-[10.5px]">
              <span className="size-1 rounded-full bg-fresh/70" aria-hidden />
              <span className="font-bold text-ink2">{item.k}</span>
              <span className="text-mute">{item.v}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      <div className="relative mx-auto max-w-[1380px] px-5 pb-14 sm:px-8 sm:pb-16">
        {/* ---------------- bento collage ---------------- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.8 }}
          className="mt-10 grid grid-cols-6 gap-3.5 sm:mt-12 sm:gap-4 sm:grid-cols-12"
        >
          {/* the shipped thing — wide */}
          <div className="bento-card bento-rim col-span-6 flex flex-col justify-between gap-5 p-4 sm:col-span-7 sm:p-5 sm:row-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <CellLabel tone="acc">
                  {isFa ? "آخرین محصول" : "Latest release"}
                </CellLabel>
                <h2
                  className="font-display mt-2 text-[1.6rem] font-semibold leading-none text-ink sm:text-[1.9rem]"
                  dir="ltr"
                >
                  Cafshan<span className="text-fresh">.</span>
                </h2>
                <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-ink2">
                  {isFa
                    ? "فروشگاه زعفران و زرشک خراسان جنوبی — ساخته‌شده برای اعتماد در اولین نگاه."
                    : "A saffron & barberry storefront from South Khorasan — built to earn trust on sight."}
                </p>
              </div>
              <span className="hidden shrink-0 rounded-full border border-line bg-paper px-2.5 py-1 text-[9.5px] font-bold text-acc sm:inline-block">
                {isFa ? "منتشر شده" : "Live"}
              </span>
            </div>
            <Link
              to="/projects/cafshan"
              className="group relative -mb-6 overflow-hidden rounded-t-xl transition-transform duration-700 hover:-translate-y-1 sm:-mb-7"
              aria-label="Cafshan case study"
            >
              <BrowserFrame url="cafshan — storefront">
                <StorefrontUI compact />
              </BrowserFrame>
            </Link>
          </div>

          {/* code craft — tall */}
          <div className="bento-card bento-rim col-span-6 flex flex-col p-4 sm:col-span-5 sm:p-5">
            <CellLabel>{isFa ? "دست‌نوشته‌ها" : "The craft"}</CellLabel>
            <p className="mt-2 text-[13px] font-bold leading-snug text-ink">
              {isFa
                ? "کدی که می‌شود به آن برگشت."
                : "Code you can come back to."}
            </p>
            <div
              className="relative mt-3 -mb-5 flex-1 overflow-hidden rounded-t-xl"
              dir="ltr"
            >
              <CodeCard label={t.hero.codeLabel} className="h-full" />
            </div>
          </div>

          {/* stat trio */}
          <div className="col-span-6 grid grid-cols-3 divide-x divide-line overflow-hidden rounded-[1.6rem] border border-line bg-card sm:col-span-5">
            <HairlineStat
              index="01"
              value={isFa ? "۶" : "6"}
              label={isFa ? "حوزه تخصص" : "Disciplines"}
            />
            <HairlineStat
              index="02"
              value={isFa ? "۲" : "2"}
              label={isFa ? "مسیر محصول" : "Product paths"}
            />
            <HairlineStat
              index="03"
              value="RTL"
              label={isFa ? "بومی و راست‌چین" : "Native RTL"}
            />
          </div>

          {/* trading accent — deep forest */}
          <Link
            to="/trading"
            className="bento-card bento-rim bento-deep group col-span-6 flex items-center justify-between gap-4 p-4 sm:col-span-12 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mint/15 text-mint transition-transform duration-500 group-hover:rotate-6">
                <CraftIcon name="trading" size={17} />
              </span>
              <div>
                <div className="text-[13px] font-bold text-[#F4F8F3]">
                  {isFa ? "استراتژی‌های معاملاتی" : "Trading strategies"}
                </div>
                <div className="mt-0.5 text-[11px] text-mint/65">
                  {isFa
                    ? "Pine Script و MetaTrader — مستند، شفاف، بدون وعده سود."
                    : "Pine Script & MetaTrader — documented, honest, no profit promises."}
                </div>
              </div>
            </div>
            <Arrow
              size={16}
              className="shrink-0 text-mint/80 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
