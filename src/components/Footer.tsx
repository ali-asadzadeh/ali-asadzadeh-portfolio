import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { BrandMark } from "./BrandMark";
import { CraftIcon, type CraftIconName } from "./CraftIcon";
import { NAV_ITEMS } from "./Nav";
import { Reveal } from "./primitives";

/** A concise product footer: identity, useful routes, one real contact. */
export default function Footer() {
  const { isFa, lang } = useApp();
  const year = new Date().getFullYear();
  const yearLocal = lang === "fa" ? String(year).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : String(year);
  const routes = [
    ...NAV_ITEMS.map((item) => ({ to: item.to, label: isFa ? item.fa : item.en, icon: item.icon })),
    { to: "/contact", label: isFa ? "تماس" : "Contact", icon: "contact" as CraftIconName },
  ];

  return (
    <footer className="relative z-10 bg-paper px-3 py-3 text-ink sm:px-5 sm:py-4" aria-label="Footer">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-white/60 bg-paper/76 shadow-[0_28px_70px_-42px_rgba(7,23,19,0.42),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-2xl backdrop-saturate-150 dark:border-mint/15 dark:bg-[#071713]/76 dark:shadow-[0_30px_80px_-44px_rgba(0,0,0,0.76),inset_0_1px_0_rgba(185,228,208,0.12)] sm:rounded-[2.35rem]">
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-8 py-8 sm:gap-9 sm:py-9 lg:grid-cols-12 lg:items-center lg:py-11">
            <Reveal className="lg:col-span-7">
              <div className="flex items-start gap-4 sm:gap-5">
                <BrandMark className="mt-1 !size-12 rounded-2xl sm:!size-14" />
                <div>
                  <span className="font-en text-[9px] font-semibold uppercase tracking-[0.3em] text-acc">Independent Digital Craft</span>
                  <h2 className="mt-2.5 max-w-xl text-balance text-xl font-black leading-[1.65] tracking-tight text-ink sm:text-[23px]">
                    {isFa
                      ? "طراحی رابط، مهندسی نرم‌افزار و ساخت ابزارهای دیجیتال؛ در یک مسیر منسجم."
                      : "Interface design, software engineering and digital tools — built as one coherent system."}
                  </h2>
                  <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-ink2">
                    {isFa
                      ? "برنامه‌نویس و تریدر ساکن بیرجند، خراسان جنوبی؛ با تمرکز بر محصولاتی سریع، قابل توسعه و قابل اتکا."
                      : "Developer and trader based in Birjand, South Khorasan — focused on fast, extensible and dependable products."}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-5 border-t border-line pt-6 sm:gap-7 sm:pt-7 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-9 lg:pt-0">
              <Reveal delay={0.08}>
                <h3 className="font-en text-[9px] font-bold uppercase tracking-[0.26em] text-acc">{isFa ? "مسیرها" : "Explore"}</h3>
                <nav className="mt-3 grid gap-1.5" aria-label={isFa ? "مسیرهای فوتر" : "Footer navigation"}>
                  {routes.map((route) => (
                    <Link key={route.to} to={route.to} className="group flex w-fit items-center gap-2 text-[12px] font-medium text-ink2 transition-colors hover:text-acc">
                      <CraftIcon name={route.icon} size={15} className="text-acc/75 transition-transform group-hover:-translate-y-0.5" />
                      {route.label}
                    </Link>
                  ))}
                </nav>
              </Reveal>
              <Reveal delay={0.13}>
                <h3 className="font-en text-[9px] font-bold uppercase tracking-[0.26em] text-acc">{isFa ? "ارتباط" : "Connect"}</h3>
                <p className="mt-3 text-[11.5px] leading-relaxed text-mute">
                  {isFa ? "برای پروژه، محصول معاملاتی یا سؤال فنی." : "Projects, trading products or a technical question."}
                </p>
                <div className="mt-3 grid gap-2">
                  <Link to="/login?preview=customer" className="flex items-center gap-2 rounded-xl border border-line bg-card/45 px-3 py-2 text-[11.5px] font-black text-ink2 transition-all hover:border-acc hover:text-acc">
                    <CraftIcon name="account" size={16} className="text-acc" />
                    {isFa ? "مشاهده پنل کاربری" : "View customer panel"}
                  </Link>
                  <Link to="/login?preview=admin" className="flex items-center gap-2 rounded-xl border border-acc/30 bg-mintfill/55 px-3 py-2 text-[11.5px] font-black text-acc transition-all hover:bg-mintfill">
                    <CraftIcon name="overview" size={16} />
                    {isFa ? "مشاهده پنل مدیریت" : "View admin panel"}
                  </Link>
                </div>
                <div className="mt-3 flex items-center gap-2" aria-label={isFa ? "شبکه‌های اجتماعی" : "Social links"}>
                  <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" title="Telegram" className="flex size-8 items-center justify-center rounded-full bg-acc text-onacc transition-transform hover:-translate-y-0.5">
                    <CraftIcon name="telegram" size={16} />
                  </a>
                  <span title={isFa ? "لینک اینستاگرام هنوز ثبت نشده" : "Instagram link not provided yet"} aria-disabled="true" className="flex size-8 items-center justify-center rounded-full border border-line text-mute opacity-60">
                    <CraftIcon name="instagram" size={16} />
                  </span>
                  <span title={isFa ? "لینک بله هنوز ثبت نشده" : "Bale link not provided yet"} aria-disabled="true" className="flex size-8 items-center justify-center rounded-full border border-line text-mute opacity-60">
                    <CraftIcon name="bale" size={16} />
                  </span>
                  <span title={isFa ? "شماره تماس هنوز ثبت نشده" : "Phone number not provided yet"} aria-disabled="true" className="flex size-8 items-center justify-center rounded-full border border-line text-mute opacity-60">
                    <CraftIcon name="phone" size={16} />
                  </span>
                </div>
                <p className="mt-2 text-[9.5px] leading-relaxed text-mute">
                  {isFa ? "شماره تماس و لینک اینستاگرام و بله پس از دریافت اطلاعات واقعی فعال می‌شوند." : "Phone, Instagram and Bale activate once the real contact details are provided."}
                </p>
              </Reveal>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-line py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-5 sm:justify-end">
              <span className="text-[10px] text-mute">© {yearLocal} — {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}</span>
              <a href="#top" aria-label={isFa ? "بازگشت به بالا" : "Back to top"} className="flex size-8 items-center justify-center rounded-full border border-line bg-card/45 text-acc transition-all hover:-translate-y-0.5 hover:border-acc">
                <ArrowUp size={13} />
              </a>
            </div>
            <div className="group/signature flex w-fit items-center gap-1.5" dir="ltr" aria-label="Design and Development Team, Ali Asadzadeh">
              <CraftIcon name="frontend" size={14} className="text-acc transition-transform duration-300 group-hover/signature:-rotate-6" />
              <p className="font-en text-[10px] leading-none sm:text-[11px]">
                <span className="font-medium tracking-[0.01em] text-mute">Design &amp; Development Team . </span>
                <span className="relative inline-block font-[800] tracking-tight text-ink">
                  Ali Asadzadeh
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#D0A75C]/90" aria-hidden />
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}