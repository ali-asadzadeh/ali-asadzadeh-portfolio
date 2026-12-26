import { CreditCard, MapPin, Send, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrandMark } from "./BrandMark";
import { CraftIcon, type CraftIconName } from "./CraftIcon";
import { NAV_ITEMS } from "./Nav";
import Signature from "./Signature";

/**
 * Reserved places for the trust marks. Set `src` (and an optional `href`) once
 * the real assets exist. For Enamad, the official code from enamad.ir must be
 * used unchanged, and it must be placed on the exact domain it was issued for.
 * Until then each frame shows a neutral placeholder. Nothing is faked here.
 */
export const TRUST_MARKS: Record<"enamad" | "gateway", { src: string | null; href: string | null }> = {
  enamad: { src: null, href: null },
  gateway: { src: null, href: null },
};

/** Official Enamad logo files start at 150 x 150 px, so the frame matches that size. */
function TrustFrame({ kind }: { kind: "enamad" | "gateway" }) {
  const { isFa } = useApp();
  const mark = TRUST_MARKS[kind];
  const Icon = kind === "enamad" ? ShieldCheck : CreditCard;
  const title = kind === "enamad" ? (isFa ? "اینماد" : "Enamad") : isFa ? "درگاه پرداخت" : "Payment gateway";
  const pending =
    kind === "enamad" ? (isFa ? "کد رسمی در انتظار" : "Official code pending") : isFa ? "لوگو در انتظار" : "Logo pending";
  const frame = "flex size-[120px] shrink-0 items-center justify-center rounded-2xl sm:size-[150px]";

  if (mark.src) {
    const img = <img src={mark.src} alt={title} className="size-full object-contain" loading="lazy" />;
    return mark.href ? (
      <a
        href={mark.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={title}
        className={cn(frame, "bg-card/60 p-2 ring-1 ring-linesoft transition-transform duration-300 hover:-translate-y-0.5")}
      >
        {img}
      </a>
    ) : (
      <span className={cn(frame, "bg-card/60 p-2 ring-1 ring-linesoft")} title={title}>
        {img}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={`${title}: ${pending}`}
      className={cn(frame, "flex-col gap-2 border border-dashed border-line px-3 text-center text-mute")}
    >
      <Icon size={22} aria-hidden />
      <span className="text-[12px] font-bold text-ink2">{title}</span>
      <span className="text-[10px] text-mute">{pending}</span>
    </span>
  );
}

/** Social networks. Only Telegram has a real link so far. The others stay visible
 *  but disabled until their real link or number is provided. */
const SOCIALS: Array<{
  id: CraftIconName;
  label: { fa: string; en: string };
  href: string | null;
  pending: { fa: string; en: string };
}> = [
  { id: "telegram", label: { fa: "تلگرام", en: "Telegram" }, href: "https://t.me/asadzadeh_ali", pending: { fa: "", en: "" } },
  { id: "instagram", label: { fa: "اینستاگرام", en: "Instagram" }, href: null, pending: { fa: "لینک هنوز ثبت نشده", en: "Link not provided yet" } },
  { id: "bale", label: { fa: "بله", en: "Bale" }, href: null, pending: { fa: "لینک هنوز ثبت نشده", en: "Link not provided yet" } },
  { id: "phone", label: { fa: "تماس تلفنی", en: "Phone" }, href: null, pending: { fa: "شماره تماس هنوز ثبت نشده", en: "Phone number not provided yet" } },
];

/** Footer: a glass panel in the same material as the header. Top: identity and
 *  trust marks. Middle: routes and connect. Bottom: legal line and signature. Colours follow the light and dark themes. */
export default function Footer() {
  const { isFa, lang } = useApp();
  const year = 2027;
  const yearLocal = lang === "fa" ? String(year).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : String(year);

  const heading = "font-en text-[10px] font-bold uppercase tracking-[0.26em] text-acc";
  const link =
    "group inline-flex w-fit items-center gap-2.5 text-[14px] font-bold text-ink2 transition-colors duration-300 hover:text-acc";
  const routes: Array<{ to: string; fa: string; en: string; icon: CraftIconName }> = [
    ...NAV_ITEMS.map((item) => ({ to: item.to, fa: item.fa, en: item.en, icon: item.icon })),
    { to: "/contact", fa: "تماس", en: "Contact", icon: "contact" },
  ];

  return (
    <footer className="relative z-10 bg-paper px-3 pb-3 pt-4 text-ink sm:px-5 sm:pb-5" aria-label="Footer">
      <div className="glass glass-tint mx-auto max-w-[1380px] overflow-hidden rounded-[2rem] sm:rounded-[2.4rem]">
        {/* Specular hairline along the top edge, as in the header. */}
        <div
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25"
          aria-hidden
        />

        {/* ── top: identity and trust marks ── */}
        <div className="relative flex flex-col gap-6 border-b border-line px-5 py-6 sm:px-10 sm:py-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <BrandMark className="!size-12 rounded-2xl" />
            <div className="min-w-0">
              <p className="text-[18px] font-black tracking-tight text-ink">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</p>
              <p className="mt-1.5 hidden max-w-sm text-[13px] leading-relaxed text-ink2 sm:block">
                {isFa
                  ? "ساخت وب‌سایت، فروشگاه و ابزارهای معاملاتی، با تمرکز بر دقت و قابلیت اعتماد."
                  : "Websites, online shops and trading tools, built with care and reliability."}
              </p>
              {/* Terms text is not written yet. Until it is, this stays a non-clickable placeholder. */}
              <span
                role="img"
                aria-label={isFa ? "قوانین و مقررات: متن هنوز منتشر نشده" : "Terms and conditions: text not published yet"}
                title={isFa ? "متن هنوز منتشر نشده" : "Text not published yet"}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-dashed border-line px-3 py-1 text-[12px] font-bold text-mute"
              >
                {isFa ? "قوانین و مقررات" : "Terms & conditions"}
                <span className="text-[10px] font-normal opacity-80">{isFa ? "(در انتظار)" : "(pending)"}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-5" role="group" aria-label={isFa ? "نمادهای اعتماد" : "Trust marks"}>
            <TrustFrame kind="enamad" />
            <TrustFrame kind="gateway" />
          </div>
        </div>

        {/* ── middle: routes and connect ── */}
        <div className="relative grid grid-cols-2 gap-x-6 gap-y-8 px-5 py-7 sm:gap-x-10 sm:px-10 sm:py-9 lg:gap-16">
          <nav aria-label={isFa ? "مسیرهای فوتر" : "Footer navigation"}>
            <p className={heading}>{isFa ? "مسیرها" : "Explore"}</p>
            <ul className="mt-3 grid gap-2 sm:gap-2.5">
              {routes.map((route) => (
                <li key={route.to}>
                  <Link to={route.to} className={link}>
                    {/* Sized in em so the icon always matches the 14px label beside it. */}
                    <span className="flex size-[1.4em] shrink-0 items-center justify-center text-acc/75 transition-colors duration-300 group-hover:text-acc [&_svg]:size-full">
                      <CraftIcon name={route.icon} size={24} strokeWidth={1.9} />
                    </span>
                    {isFa ? route.fa : route.en}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={heading}>{isFa ? "ارتباط" : "Connect"}</p>
            <ul className="mt-3 flex flex-nowrap items-center gap-1.5 sm:gap-2.5" aria-label={isFa ? "شبکه‌های اجتماعی" : "Social links"}>
              {SOCIALS.map((s) => {
                const name = isFa ? s.label.fa : s.label.en;
                const base = "flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:size-10";
                if (s.href) {
                  return (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={name}
                        title={name}
                        className={cn(base, "border-accdeep bg-accdeep text-mint hover:-translate-y-0.5")}
                      >
                        <CraftIcon name={s.id} size={16} strokeWidth={1.8} />
                      </a>
                    </li>
                  );
                }
                const pending = isFa ? s.pending.fa : s.pending.en;
                return (
                  <li key={s.id}>
                    <span
                      role="img"
                      aria-label={`${name}: ${pending}`}
                      title={`${name} — ${pending}`}
                      aria-disabled="true"
                      className={cn(base, "border-line text-mute opacity-60")}
                    >
                      <CraftIcon name={s.id} size={16} strokeWidth={1.8} />
                    </span>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-5 grid gap-2.5">
              <li className="flex items-center gap-2.5 text-[13px] font-bold text-ink2">
                <MapPin size={15} className="shrink-0 text-acc/75" aria-hidden />
                {isFa ? "بیرجند، ایران" : "Birjand, Iran"}
              </li>
              <li>
                <a
                  href="https://t.me/asadzadeh_ali"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-[13px] font-bold text-ink2 transition-colors duration-300 hover:text-acc"
                  dir="ltr"
                >
                  <Send size={15} className="shrink-0 text-acc/75 transition-colors duration-300 group-hover:text-acc" aria-hidden />
                  t.me/asadzadeh_ali
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── bottom: legal line and signature, centred ── */}
        <div className="relative flex flex-col items-center justify-center gap-3 border-t border-line px-5 py-5 text-center sm:flex-row sm:gap-5 sm:px-10 sm:py-6">
          <span className="text-[12px] text-mute">
            © {yearLocal} — {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}
          </span>
          <Signature align="center" />
        </div>
      </div>
    </footer>
  );
}
