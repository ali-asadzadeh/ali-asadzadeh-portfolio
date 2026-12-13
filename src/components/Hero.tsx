import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The session printed by the screen: real commands a developer would type
/**
 * What the terminal types: real code, character for character, against a small
 * order whose totals actually add up. When the script finishes, the output pane
 * prints the result — so the reader sees cause and effect rather than a
 * decorative animation.
 */
type SessionLine = { code: string; out: string; fa: string; en: string };

const SESSION: SessionLine[] = [
  { code: "const PRODUCTS = [", out: "", fa: "داده", en: "Data" },
  { code: "  { id: 'saffron', price: 285_000 },", out: "", fa: "داده", en: "Data" },
  { code: "  { id: 'barberry', price:  98_000 },", out: "", fa: "داده", en: "Data" },
  { code: "];", out: "", fa: "داده", en: "Data" },
  { code: "const total = PRODUCTS.reduce(", out: "", fa: "محاسبه", en: "Compute" },
  { code: "  (sum, p) => sum + p.price, 0", out: "▸ accumulator grows…", fa: "محاسبه", en: "Compute" },
  { code: ");", out: "✓ total = 383,000 · 2 items", fa: "نتیجه", en: "Result" },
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

/* ------------------------------ live session ------------------------------- */

/**
 * A terminal that runs itself.
 *
 * Every line is typed a character at a time, the output lands underneath with a
 * check, and once the last command finishes the screen holds for a beat and
 * starts again. `prefers-reduced-motion` gets the finished state immediately —
 * no typing, no console, just the result.
 */
function LiveSession({ isFa, reduce }: { isFa: boolean; reduce: boolean }) {
  /** Index of the line being typed; equals SESSION.length when the run is over. */
  const [line, setLine] = useState(reduce ? SESSION.length : 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((r) => window.setTimeout(r, ms));

    const run = async () => {
      while (!cancelled) {
        setLine(0);
        setTyped(0);
        await wait(600);
        for (let i = 0; i < SESSION.length && !cancelled; i++) {
          setLine(i);
          const source = SESSION[i].code;
          for (let n = 1; n <= Array.from(source).length && !cancelled; n++) {
            setTyped(n);
            await wait(20);
          }
          await wait(220);
        }
        // The run is complete: park on the finished frame long enough to read
        // the verdict before starting over.
        if (!cancelled) {
          setLine(SESSION.length);
          await wait(4200);
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [reduce]);

  const finishedLines = Math.min(line, SESSION.length);
  const isTyping = !reduce && line < SESSION.length;
  const typingLine = SESSION[Math.min(line, SESSION.length - 1)];
  const typedNow = Array.from(typingLine.code)
    .slice(0, typed)
    .join("");
  const output = SESSION.slice(0, finishedLines)
    .map((r) => r.out)
    .filter(Boolean);
  const done = finishedLines >= SESSION.length;
  const reported = output.length;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="bento-card bento-rim bento-forest h-[21.5rem] overflow-hidden text-start shadow-[0_40px_90px_-50px_rgba(0,0,0,0.75)]">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-[#e5766c]/75" />
            <span className="size-2 rounded-full bg-[#e2b369]/75" />
            <span className="size-2 rounded-full bg-fresh/75" />
          </span>
          <span
            className="font-en ms-2 text-[10px] font-medium tracking-[0.05em] text-mint/55"
            dir="ltr"
          >
            ali@asadzadeh — zsh
          </span>
          <span className="ms-auto flex items-center gap-1.5">
            <span className="live-dot size-1.5 rounded-full bg-fresh" aria-hidden />
            <span className="font-en text-[8px] font-semibold uppercase tracking-[0.22em] text-mint/45">
              live
            </span>
          </span>
        </div>

        <div
          className="grid h-[calc(21.5rem-2.83rem)] grid-cols-1 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
          dir="ltr"
        >
          {/* the editor */}
          <div className="flex min-h-0 flex-col border-white/10 sm:border-e">
            <div className="flex items-center gap-2 px-4 pt-2.5">
              <span className="font-en rounded bg-white/[0.08] px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.08em] text-mint/70">
                checkout.ts
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden />
            </div>

            <div className="min-h-0 flex-1 overflow-hidden px-4 py-2.5">
              <pre className="font-mono text-[10px] leading-[1.7] text-[#DCE9DF] sm:text-[11px]">
                <code>
                  {SESSION.slice(0, finishedLines).map((row, i) => (
                    <span key={i} className="block">
                      <span className="me-2.5 inline-block w-2.5 select-none text-end text-mint/20">
                        {i + 1}
                      </span>
                      {row.code}
                    </span>
                  ))}
                  {isTyping && (
                    <span className="block">
                      <span className="me-2.5 inline-block w-2.5 select-none text-end text-mint/20">
                        {line + 1}
                      </span>
                      {typedNow}
                      <motion.span
                        className="ms-px inline-block h-[0.9em] w-[0.42em] translate-y-[0.1em] bg-fresh"
                        animate={{ opacity: [1, 1, 0, 0] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    </span>
                  )}
                </code>
              </pre>
            </div>
          </div>

          {/* the output pane — where the run reports back to the reader */}
          <div className="flex min-h-0 flex-col bg-[#061b14]">
            <div className="flex items-center gap-2 px-4 pt-2.5">
              <span
                className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-fresh/80"
                dir={isFa ? "rtl" : "ltr"}
              >
                {isFa ? "خروجی" : "OUTPUT"}
              </span>
              <span className="h-px flex-1 bg-white/10" aria-hidden />
              <span className="font-en tabular text-[8.5px] text-mint/30" dir="ltr">
                {reported}/{SESSION.filter((r) => r.out).length}
              </span>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden px-4 py-2.5">
              <ul
                className="space-y-1.5 font-mono text-[9.5px] leading-[1.65] sm:text-[10.5px]"
                dir="ltr"
              >
                {output.map((o, i) => (
                  <motion.li
                    key={`${o}-${i}`}
                    initial={reduce ? false : { opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className={o.startsWith("✓") ? "text-fresh/90" : "text-mint/55"}
                  >
                    {o}
                  </motion.li>
                ))}
                {reported === 0 && (
                  <li className="text-mint/25" dir={isFa ? "rtl" : "ltr"}>
                    {isFa ? "در انتظار اجرا…" : "waiting to run…"}
                  </li>
                )}
              </ul>
            </div>

            <div className="border-t border-white/10 px-4 py-1.5">
              <span className="text-[8.5px] tracking-[0.04em]" dir={isFa ? "rtl" : "ltr"}>
                {done ? (
                  <span className="text-fresh/85 font-bold">
                    {isFa ? "✓ اجرا با موفقیت تمام شد" : "✓ run finished cleanly"}
                  </span>
                ) : (
                  <span className="text-mint/40">{isFa ? "▸ در حال اجرا…" : "▸ running…"}</span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        <span className="h-px flex-1 bg-line" aria-hidden />
        <span className="text-[10px] text-mute">
          {isFa
            ? "همان چیزی که می‌بینی، همان چیزی است که ساخته می‌شود"
            : "what you see is what gets built"}
        </span>
        <span className="h-px flex-1 bg-line" aria-hidden />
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

        {/* The intro is set as a statement rather than a paragraph: a hairline
            on each side frames it like a pull quote, and the key phrases carry
            the accents so the sentence can be read in one glance. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.7 }}
          className="mt-9 flex w-full max-w-2xl items-center gap-4 sm:gap-6"
        >
          <span
            className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-acc/45 sm:block"
            aria-hidden
          />
          <p className="text-[15.5px] leading-[1.75] text-balance text-ink2 sm:text-[17px] sm:leading-[1.7]">
            {isFa ? (
              <>
                از <b className="font-black text-ink">طراحی رابط</b> تا{" "}
                <b className="font-black text-ink">توسعه زیرساخت</b> — ایده‌ها
                را به محصولاتی{" "}
                <b className="font-black text-acc">
                  کاربردی، زیبا و قابل توسعه
                </b>{" "}
                تبدیل می‌کنم.
              </>
            ) : (
              <>
                From <b className="font-black text-ink">interface design</b> to{" "}
                <b className="font-black text-ink">web infrastructure</b> —
                ideas become products that are{" "}
                <b className="font-black text-acc">
                  useful, beautiful and built to last
                </b>
                .
              </>
            )}
          </p>
          <span
            className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-acc/45 sm:block"
            aria-hidden
          />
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
            <Arrow
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-[1380px] px-5 pb-14 sm:px-8 sm:pb-16">
        {/* ---------------- the live session ----------------
            Not a screenshot of a terminal: a script that actually runs. Each
            command types itself, its output lands beneath, and the whole thing
            loops — so the hero is doing something the moment someone arrives. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...ease, delay: reduce ? 0 : 0.8 }}
          className="mt-12 sm:mt-14"
        >
          <LiveSession isFa={isFa} reduce={!!reduce} />
        </motion.div>
      </div>
    </section>
  );
}
