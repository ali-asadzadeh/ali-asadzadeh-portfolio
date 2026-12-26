import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import type { CoverArt as CoverKind } from "@/data/articles";
import { Reveal } from "./primitives";
import { cn } from "@/utils/cn";
import { faDigits } from "@/utils/digits";

/* ------------------------------- Page header ------------------------------- */

export function PageHead({
  kicker,
  kickerEn,
  title,
  lede,
  index,
  children,
}: {
  kicker: string;
  kickerEn: string;
  title: string;
  lede?: string;
  /** Editorial folio number, e.g. "02". */
  index?: string;
  children?: React.ReactNode;
}) {
  const { isFa } = useApp();
  return (
    <header className="relative overflow-x-clip">
      <div className="dotgrid pointer-events-none absolute inset-x-0 top-0 h-72 opacity-40 [mask-image:radial-gradient(55%_80%_at_75%_0%,black,transparent)]" aria-hidden />
      <div className="relative mx-auto max-w-[1380px] px-5 pt-28 sm:px-8 sm:pt-40">
        <div className="grid gap-y-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-x-16">
          <div className="max-w-3xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {index && (
                  <span className="tabular font-en text-[11px] font-semibold tracking-[0.18em] text-mute">{isFa ? faDigits(index) : index}</span>
                )}
                <span className="h-px w-7 bg-acc/55" aria-hidden />
                <span className="text-[12px] font-bold tracking-tight text-acc">{kicker}</span>
                {!isFa && <span className="font-en text-[10px] font-medium uppercase tracking-[0.26em] text-mute">{kickerEn}</span>}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 text-balance text-[clamp(2rem,5vw,3.9rem)] font-black leading-[1.24] tracking-[-0.025em] text-ink">
                {title}
              </h1>
            </Reveal>
            {lede ? (
              <Reveal delay={0.16}>
                <p className="mt-5 max-w-xl text-[14.5px] leading-[1.9] text-ink2">{lede}</p>
              </Reveal>
            ) : null}
            {children}
          </div>
          {/* Editorial marginalia — folio + hairline, desktop only. */}
          <Reveal delay={0.2} className="hidden lg:block">
            <div className="border-t border-line pt-4">
              <div className="font-display text-[clamp(2.6rem,3.4vw,3.4rem)] font-normal leading-none text-ink/15" dir="ltr">
                {index ? (isFa ? faDigits(index) : index) : "·"}
              </div>
              <p className="mt-3 text-[10.5px] leading-relaxed text-mute">
                {isFa ? "علی اسدزاده — ساخت دیجیتال" : "Ali Asadzadeh — Digital Craft"}
                {!isFa && (
                  <>
                    <br />
                    <span className="font-en uppercase tracking-[0.2em]">{kickerEn}</span>
                  </>
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------- Breadcrumb -------------------------------- */

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  const { isFa } = useApp();
  const Sep = isFa ? ChevronLeft : ChevronRight;
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-mute">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <Sep size={11} className="text-mute/60" aria-hidden />}
          {it.to ? (
            <Link to={it.to} className="transition-colors hover:text-acc">
              {it.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-bold text-ink2">
              {it.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* ------------------------------ Article cover ------------------------------ */

export function ArticleArt({ kind, className }: { kind: CoverKind; className?: string }) {
  const { isFa } = useApp();
  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl border border-mint/15 bg-forest", className)}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: "radial-gradient(rgba(185,228,208,0.14) 1px, transparent 1.4px)", backgroundSize: "18px 18px" }}
      />
      <svg viewBox="0 0 400 220" className="relative w-full" preserveAspectRatio="xMidYMid slice" style={{ direction: "ltr" }}>
        <defs>
          <linearGradient id={`ag-${kind}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#39A982" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#39A982" stopOpacity="0" />
          </linearGradient>
        </defs>
        {kind === "backtest" && (
          <g>
            {[44, 84, 124, 164].map((y) => (
              <line key={y} x1="24" x2="376" y1={y} y2={y} stroke="rgba(185,228,208,0.10)" strokeWidth="1" />
            ))}
            <path d="M24 170 C 70 150, 100 120, 140 128 S 210 70, 250 84 S 330 34, 376 44 L 376 220 L 24 220 Z" fill={`url(#ag-${kind})`} />
            <path d="M24 170 C 70 150, 100 120, 140 128 S 210 70, 250 84 S 330 34, 376 44" fill="none" stroke="#4CC79E" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M24 186 C 80 176, 120 150, 160 158 S 230 104, 268 112 S 336 70, 376 76" fill="none" stroke="#E2B369" strokeWidth="1.6" strokeDasharray="5 4" />
            <circle cx="376" cy="44" r="4" fill="#B9E4D0" />
            <text x="30" y="36" fill="#B9E4D0" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="3">{isFa ? "بک‌تست ← زنده" : "BACKTEST → LIVE"}</text>
          </g>
        )}
        {kind === "risk" && (
          <g>
            <circle cx="200" cy="120" r="72" fill="none" stroke="rgba(185,228,208,0.14)" strokeWidth="10" />
            <path d="M 147 167 A 72 72 0 1 1 262 172" fill="none" stroke="#4CC79E" strokeWidth="10" strokeLinecap="round" />
            <line x1="200" y1="120" x2="238" y2="86" stroke="#E2B369" strokeWidth="3" strokeLinecap="round" />
            <circle cx="200" cy="120" r="6" fill="#B9E4D0" />
            <text x="200" y="56" textAnchor="middle" fill="#B9E4D0" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="4">{isFa ? "ریسک ۱٪" : "RISK 1%"}</text>
            <text x="200" y="212" textAnchor="middle" fill="rgba(185,228,208,0.5)" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="2">{isFa ? "کنترل افت سرمایه" : "MAX DRAWDOWN CONTROL"}</text>
            {[48, 96, 304, 352].map((x) => (
              <circle key={x} cx={x} cy={x < 200 ? 60 : 180} r="1.6" fill="rgba(185,228,208,0.35)" />
            ))}
          </g>
        )}
        {kind === "pine" && (
          <g>
            <rect x="36" y="40" width="328" height="140" rx="12" fill="rgba(185,228,208,0.05)" stroke="rgba(185,228,208,0.16)" />
            <circle cx="52" cy="54" r="2.6" fill="#E5766C" />
            <circle cx="62" cy="54" r="2.6" fill="#E2B369" />
            <circle cx="72" cy="54" r="2.6" fill="#4CC79E" />
            {[
              [52, 78, 90, 15, "#B9E4D0"],
              [68, 100, 130, 14, "#4CC79E"],
              [68, 122, 170, 13, "#9DB9AB"],
              [52, 144, 110, 14, "#E2B369"],
              [52, 166, 60, 13, "#4CC79E"],
            ].map(([x, y, w, h, c], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill={c as string} opacity="0.55" />
            ))}
            <text x="300" y="116" textAnchor="middle" fill="#B9E4D0" fontSize="30" fontFamily="Inter, sans-serif" fontWeight="900">{"{ }"}</text>
            <text x="300" y="140" textAnchor="middle" fill="rgba(185,228,208,0.5)" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="2">{isFa ? "پاین ۵" : "PINE v5"}</text>
          </g>
        )}
      </svg>
    </div>
  );
}
