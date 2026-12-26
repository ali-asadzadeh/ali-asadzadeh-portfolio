import { Moon, Plus, Search, ShoppingBag, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { useApp } from "@/app-context";
import { dicts } from "@/i18n";
import { cn } from "@/utils/cn";

/* ------------------------------ fixed palettes ----------------------------- */
/* Mockups intentionally use FIXED colors (not CSS vars) so light and dark UI
   themes can be shown side-by-side regardless of the site's own theme.       */

const LIZ = {
  bg: "#FBF9F1",
  panel: "#F0EDE0",
  ink: "#0A1F19",
  ink2: "#46574D",
  mute: "#7A897E",
  line: "rgba(10,31,25,0.12)",
  acc: "#087455",
  deep: "#064B38",
  mint: "#B9E4D0",
  card: "#FFFFFF",
};
const DUZ = {
  bg: "#081B15",
  panel: "#0D2620",
  ink: "#EAF3ED",
  ink2: "#A9C0B3",
  mute: "#6E8A7C",
  line: "rgba(185,228,208,0.14)",
  acc: "#39A982",
  deep: "#0E2A20",
  mint: "#2C5847",
  card: "#103126",
};

/* --------------------------------- helpers --------------------------------- */

function Dots() {
  return (
    <div className="flex items-center gap-1.5">
      {["#E5645C", "#E0A94A", "#5FA57C"].map((c) => (
        <span key={c} className="size-[7px] rounded-full" style={{ background: c }} />
      ))}
    </div>
  );
}

export function BrowserFrame({
  children,
  url,
  dark = false,
  className,
}: {
  children: ReactNode;
  url: string;
  dark?: boolean;
  className?: string;
}) {
  const s = dark ? DUZ : LIZ;
  return (
    <div
      className={cn("overflow-hidden rounded-2xl border", className)}
      style={{
        background: s.bg,
        borderColor: s.line,
        boxShadow: "0 30px 60px -30px rgba(4,16,9,0.35)",
      }}
    >
      <div
        className="flex items-center gap-3 border-b px-4 py-2.5"
        style={{ borderColor: s.line, background: s.panel }}
      >
        <Dots />
        <div
          className="font-en mx-auto flex min-w-0 flex-1 items-center justify-center gap-1.5 truncate rounded-md px-3 py-1 text-[9px] font-medium tracking-wide"
          style={{ background: s.bg, color: s.mute, direction: "ltr" }}
          title={url}
          dir="ltr"
        >
          <span className="truncate">{url}</span>
        </div>
        <span className="w-9" />
      </div>
      {children}
    </div>
  );
}

/* ------------------------------ storefront UI ------------------------------ */

function ProductThumb({ kind }: { kind: number }) {
  const { isFa } = useApp();
  const art =
    kind === 0
      ? "radial-gradient(circle at 35% 30%, #F4A259 0%, #BC3B2A 42%, #6E1423 100%)"
      : kind === 1
        ? "radial-gradient(circle at 60% 35%, #F3867E 0%, #C13B51 45%, #6B0F2A 100%)"
        : "radial-gradient(circle at 40% 40%, #D9A05B 0%, #9C5B24 50%, #4A2410 100%)";
  return (
    <div className="relative h-full w-full" style={{ background: art }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.10) 0 2px, transparent 2px 7px)",
        }}
      />
      <span
        className="absolute bottom-1.5 start-1.5 rounded-full px-1.5 py-0.5 text-[7px] font-bold"
        style={{ background: "rgba(255,255,255,0.85)", color: "#5a1c12" }}
      >
        {kind === 0 ? (isFa ? "زعفران" : "Saffron") : kind === 1 ? (isFa ? "زرشک" : "Barberry") : isFa ? "عناب" : "Jujube"}
      </span>
    </div>
  );
}

export function StorefrontUI({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const { isFa } = useApp();
  // Cafshan is a real Persian shop: Persian mode shows its RTL UI, English mode shows the English copy, LTR.
  const m = isFa ? dicts.fa.mock : dicts.en.mock;
  const s = dark ? DUZ : LIZ;
  return (
    <div dir={isFa ? "rtl" : "ltr"} style={{ background: s.bg, color: s.ink }}>
      {/* navbar */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="flex size-6 items-center justify-center rounded-md text-[8px] font-black"
            style={{ background: s.deep, color: s.mint }}
          >
            C
          </span>
          <div className="leading-none">
            <div className="font-en text-[10px] font-bold tracking-wide">{m.storeName}</div>
            <div className="mt-0.5 text-[7px]" style={{ color: s.mute }}>
              {m.storeSlogan}
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-3 text-[8px] font-medium sm:flex" style={{ color: s.ink2 }}>
          {m.navItems.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="flex size-5 items-center justify-center rounded-full"
            style={{ background: s.panel, color: s.ink2 }}
          >
            {dark ? <Sun size={10} /> : <Moon size={10} />}
          </span>
          <span className="relative" style={{ color: s.ink2 }}>
            <ShoppingBag size={13} />
            <span
              className="absolute -end-1 -top-1 flex size-3 items-center justify-center rounded-full text-[6px] font-bold text-white"
              style={{ background: s.acc }}
            >
              ۲
            </span>
          </span>
        </div>
      </div>
      {/* hero strip */}
      <div
        className="relative mx-3 overflow-hidden rounded-xl px-4 py-4"
        style={{ background: `linear-gradient(120deg, ${dark ? "#0E3A2A" : "#064B38"}, ${dark ? "#081B15" : "#0A3D2E"})` }}
      >
        <div
          className="pointer-events-none absolute -end-8 -top-10 size-36 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(244,162,89,0.5), transparent 65%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 start-10 size-28 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(185,228,208,0.18), transparent 70%)" }}
        />
        <div className="text-[11px] font-black leading-relaxed text-[#F5F3EC]">{m.heroTitle}</div>
        <div className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[8px] font-bold text-[#071713]" style={{ background: "#B9E4D0" }}>
          {m.heroBtn}
        </div>
      </div>
      {/* products */}
      <div className={cn("grid grid-cols-3 gap-2 px-2.5 sm:gap-2.5 sm:px-3", compact ? "py-3" : "py-3.5")}>
        {m.products.map((p, i) => (
          <div
            key={p.name}
            className="overflow-hidden rounded-lg border"
            style={{ background: s.card, borderColor: s.line }}
          >
            <div className={cn("w-full", compact ? "h-12" : "h-16")}>
              <ProductThumb kind={i} />
            </div>
            <div className="p-2">
              <div className="truncate text-[8px] font-bold">{p.name}</div>
              <div className="mt-0.5 text-[7px]" style={{ color: s.mute }}>
                <span className="font-black" style={{ color: s.acc }}>{p.price}</span>{" "}
                <span className="text-[6px]">{p.unit}</span>
              </div>
              <button
                className="mt-1.5 flex w-full items-center justify-center gap-1 rounded-md py-1 text-[7px] font-bold"
                style={{ background: s.acc, color: dark ? "#071713" : "#F5F3EC" }}
                tabIndex={-1}
              >
                <Plus size={8} strokeWidth={3} />
                {m.add}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhoneFrame({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  const s = dark ? DUZ : LIZ;
  return (
    <div
      className={cn("overflow-hidden rounded-[1.6rem] border-[5px]", className)}
      style={{ borderColor: dark ? "#0E3A2A" : "#0A1F19", background: s.bg, boxShadow: "0 34px 70px -30px rgba(4,16,9,0.4)" }}
    >
      <div className="flex justify-center py-1.5" style={{ background: s.panel }}>
        <span className="h-1 w-10 rounded-full" style={{ background: s.line }} />
      </div>
      {children}
    </div>
  );
}

/* -------------------------------- code card -------------------------------- */

const CODE_COLORS: Record<string, string> = {
  kw: "#4CC79E",
  fn: "#B9E4D0",
  str: "#E2B369",
  tx: "#9DB9AB",
};

export function CodeCard({ className, label }: { className?: string; label: string }) {
  const { t } = useApp();
  return (
    <div
      className={cn("overflow-hidden rounded-2xl border", className)}
      style={{
        background: "#081C15",
        borderColor: "rgba(185,228,208,0.16)",
        boxShadow: "0 30px 60px -30px rgba(4,16,9,0.45)",
      }}
      dir="ltr"
    >
      <div
        className="flex items-center gap-3 border-b px-4 py-2.5"
        style={{ borderColor: "rgba(185,228,208,0.10)", background: "#0A241B" }}
      >
        <Dots />
        <span className="font-en text-[9px] font-medium tracking-wide" style={{ color: "#6E8A7C" }}>
          {label}
        </span>
      </div>
      <pre className="font-en overflow-hidden px-4 py-3.5 text-[10px] leading-[1.9]" style={{ color: "#9DB9AB" }}>
        {t.mock.code.map((seg, i) => (
          <span key={i} style={{ color: CODE_COLORS[seg.c] }}>
            {seg.t}
          </span>
        ))}
      </pre>
    </div>
  );
}

/* -------------------------------- chart card ------------------------------- */

export function ChartCard({ className }: { className?: string }) {
  const { t } = useApp();
  return (
    <div
      className={cn("rounded-2xl border bg-card p-4", className)}
      style={{ borderColor: "var(--line)", boxShadow: "var(--shadow-soft)" }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold text-ink">{t.hero.chartLabel}</span>
        <span className="rounded-full bg-mintfill px-2 py-0.5 text-[8px] font-bold text-acc">UI Sample</span>
      </div>
      <div className="mt-1 text-[9px] text-mute">{t.hero.chartValue}</div>
      <svg viewBox="0 0 220 74" className="mt-2 w-full" aria-hidden>
        <defs>
          <linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#39A982" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#39A982" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[18, 38, 58].map((y) => (
          <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="var(--line)" strokeWidth="0.6" strokeDasharray="3 4" />
        ))}
        <path
          d="M2 62 C 24 58, 34 40, 52 44 S 82 26, 100 30 S 134 12, 154 20 S 192 6, 218 10 L 218 74 L 2 74 Z"
          fill="url(#chartArea)"
        />
        <path
          d="M2 62 C 24 58, 34 40, 52 44 S 82 26, 100 30 S 134 12, 154 20 S 192 6, 218 10"
          fill="none"
          stroke="#39A982"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="218" cy="10" r="3" fill="#087455" stroke="#B9E4D0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/* ------------------------------- palette card ------------------------------ */

export function PaletteCard({ className }: { className?: string }) {
  const { t, isFa } = useApp();
  const swatches = [
    { c: "#064B38", n: "Deep Emerald" },
    { c: "#087455", n: "Emerald" },
    { c: "#39A982", n: "Fresh" },
    { c: "#B9E4D0", n: "Mint" },
    { c: "#F5F3EC", n: "Ivory" },
  ];
  return (
    <div className={cn("rounded-2xl border bg-card p-3.5", className)} style={{ borderColor: "var(--line)", boxShadow: "var(--shadow-soft)" }}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[9px] font-bold text-mute">{t.hero.paletteLabel}</span>
        <Search size={10} className="text-mute" />
      </div>
      <div className="flex gap-1.5" dir={isFa ? "rtl" : "ltr"}>
        {swatches.map((s) => (
          <div key={s.c} className="flex-1">
            <div className="h-8 rounded-lg border" style={{ background: s.c, borderColor: "var(--line)" }} />
            <div className="font-en mt-1 truncate text-[6.5px] font-semibold tracking-wide text-mute">{s.n}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- chat card -------------------------------- */

export function ChatCard({ className }: { className?: string }) {
  const { t } = useApp();
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card", className)} style={{ borderColor: "var(--line)", boxShadow: "var(--shadow-soft)" }}>
      <div className="flex items-center gap-2 border-b px-3.5 py-2.5" style={{ borderColor: "var(--line)" }}>
        <span className="flex size-5 items-center justify-center rounded-full bg-acc text-[7px] font-black text-onacc">A</span>
        <span className="text-[10px] font-bold text-ink">{t.mock.chatLabel}</span>
        <span className="live-dot ms-auto size-1.5 rounded-full bg-fresh" />
      </div>
      <div className="space-y-2 p-3.5">
        <div className="max-w-[85%] rounded-xl rounded-ss-sm px-3 py-2 text-[10px] leading-relaxed text-ink" style={{ background: "var(--mint-fill)" }}>
          {t.mock.chat[0]}
        </div>
        <div className="ms-auto max-w-[85%] rounded-xl rounded-se-sm px-3 py-2 text-[10px] leading-relaxed" style={{ background: "var(--acc)", color: "var(--on-acc)" }}>
          {t.mock.chat[1]}
        </div>
        <div className="flex gap-1.5 pt-1">
          {["/price", "/order", "/support"].map((b) => (
            <span key={b} className="font-en rounded-md border px-2 py-0.5 text-[8px] font-semibold text-acc" style={{ borderColor: "var(--line)" }}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- candle card ------------------------------- */

const CANDLES: Array<[number, number, number, number, boolean]> = [
  [46, 30, 50, 24, true], [44, 26, 48, 20, false], [38, 20, 44, 14, true],
  [36, 16, 40, 10, true], [40, 22, 46, 16, false], [34, 14, 38, 10, true],
  [30, 12, 34, 6, true], [34, 18, 38, 12, false], [28, 10, 32, 5, true],
  [24, 8, 28, 2, true], [28, 12, 32, 8, false], [22, 6, 26, 0, true],
  [18, 2, 22, -4, true], [22, 8, 26, 2, false], [14, 0, 18, -6, true],
  [10, -4, 14, -10, true], [8, -6, 12, -12, true], [4, -10, 8, -16, true],
];

export function CandleCard({ className }: { className?: string }) {
  const { t, isFa } = useApp();
  return (
    <div className={cn("overflow-hidden rounded-2xl border", className)} style={{ background: "#081C15", borderColor: "rgba(185,228,208,0.16)", boxShadow: "0 30px 60px -30px rgba(4,16,9,0.45)" }}>
      <div className="flex items-center justify-between border-b px-3.5 py-2.5" style={{ borderColor: "rgba(185,228,208,0.10)" }}>
        <span className="font-en text-[9px] font-semibold tracking-wide" style={{ color: "#9DB9AB" }}>{t.mock.candleLabel}</span>
        <span className="font-en rounded px-1.5 py-0.5 text-[7px] font-black tracking-wider" style={{ background: "rgba(76,199,158,0.16)", color: "#4CC79E" }}>{isFa ? "اکسپرت" : "EA"}</span>
      </div>
      <svg viewBox="0 0 230 90" className="w-full" aria-hidden>
        {[20, 42, 64].map((y) => (
          <line key={y} x1="8" x2="222" y1={y} y2={y} stroke="rgba(185,228,208,0.08)" strokeWidth="0.7" strokeDasharray="3 4" />
        ))}
        <path d="M12 70 C 40 62, 70 66, 100 50 S 160 30, 220 24" fill="none" stroke="#E2B369" strokeWidth="1.4" strokeDasharray="4 3" />
        {CANDLES.map(([o, c, h, l, up], i) => {
          const x = 14 + i * 11.4;
          const y = (v: number) => 74 - v;
          return (
            <g key={i}>
              <line x1={x} x2={x} y1={y(h)} y2={y(l)} stroke={up ? "#4CC79E" : "#E5766C"} strokeWidth="1.2" />
              <rect x={x - 3.4} y={y(Math.max(o, c))} width="6.8" height={Math.max(2, Math.abs(y(o) - y(c)))} rx="1" fill={up ? "#4CC79E" : "#E5766C"} />
            </g>
          );
        })}
        <circle cx="220" cy="24" r="2.6" fill="#E2B369" />
      </svg>
    </div>
  );
}

/* --------------------------------- serp card ------------------------------- */

function MiniGauge({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex size-9 items-center justify-center">
        <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--line)" strokeWidth="3" />
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="#39A982" strokeWidth="3" strokeLinecap="round" strokeDasharray="97.4" strokeDashoffset="6" />
        </svg>
        <span className="text-[9px] font-black text-acc">{value}</span>
      </div>
      <span className="font-en text-[6.5px] font-semibold uppercase tracking-wider text-mute">{label}</span>
    </div>
  );
}

export function SerpCard({ className }: { className?: string }) {
  const { t } = useApp();
  return (
    <div className={cn("rounded-2xl border bg-card p-4", className)} style={{ borderColor: "var(--line)", boxShadow: "var(--shadow-soft)" }}>
      <div className="flex items-start gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex size-4 items-center justify-center rounded-full font-en text-[7px] font-black" style={{ background: "var(--acc)", color: "var(--on-acc)" }}>C</span>
            <span className="font-en truncate text-[9px] text-mute" dir="ltr">{dicts.fa.mock.serpUrl}</span>
          </div>
          <span className="mt-1.5 block truncate text-[12px] font-bold text-acc" dir="rtl">
            {dicts.fa.mock.serpTitle}
          </span>
          <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-ink2" dir="rtl">{dicts.fa.mock.serpDesc}</p>
        </div>
        <div className="flex shrink-0 gap-3" dir="ltr">
          {t.mock.seoMetrics.map((m) => (
            <MiniGauge key={m.k} value={m.v} label={m.k} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- api card -------------------------------- */

export function ApiCard({ className }: { className?: string }) {
  const { t } = useApp();
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card", className)} style={{ borderColor: "var(--line)", boxShadow: "var(--shadow-soft)" }} dir="ltr">
      <div className="border-b px-3.5 py-2 font-en text-[9px] font-semibold uppercase tracking-[0.18em] text-mute" style={{ borderColor: "var(--line)" }}>
        api routes — laravel
      </div>
      <div className="divide-y" style={{ borderColor: "var(--line)" }}>
        {t.mock.api.map((r) => (
          <div key={r.p + r.m} className="flex items-center gap-2.5 px-3.5 py-2.5" style={{ borderColor: "var(--line-soft)" }}>
            <span
              className="font-en rounded px-1.5 py-0.5 text-[8px] font-black"
              style={{ background: r.m === "GET" ? "rgba(57,169,130,0.16)" : "rgba(226,179,105,0.18)", color: r.m === "GET" ? "var(--acc)" : "#A67C2E" }}
            >
              {r.m}
            </span>
            <span className="font-en flex-1 truncate text-[10px] font-semibold text-ink">{r.p}</span>
            <span className="font-en text-[8px] font-medium text-mute">{r.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
