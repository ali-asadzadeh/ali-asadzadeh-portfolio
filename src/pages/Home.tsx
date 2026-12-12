import { ArrowUpLeft, ArrowUpRight, Check, Hourglass } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import Hero from "@/components/Hero";
import Ribbon from "@/components/Ribbon";
import { ArticleArt } from "@/components/page-bits";
import { BigStat, Bento, BentoCell, BentoLink, CellLabel, EditorialHead } from "@/components/bento";
import { Reveal } from "@/components/primitives";
import { BrowserFrame, StorefrontUI } from "@/components/mockups";
import { articles, readingTime } from "@/data/articles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { personLd, Seo, websiteLd } from "@/seo";
import { cn } from "@/utils/cn";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";

/* The six practice areas that lead the services bento. */
const PRACTICE: Array<{ id: string; icon: CraftIconName }> = [
  { id: "web", icon: "frontend" },
  { id: "shop", icon: "commerce" },
  { id: "backend", icon: "backend" },
  { id: "seo", icon: "seo" },
  { id: "automation", icon: "bot" },
  { id: "ui", icon: "frontend" },
];

export default function Home() {
  const { isFa, lang } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const cafshan = projects[0];

  const practice = PRACTICE.map((p) => {
    const s = services.find((x) => x.id === p.id);
    return s ? { ...p, content: s[lang] } : null;
  }).filter(Boolean) as Array<{ id: string; icon: CraftIconName; content: (typeof services)[number]["fa"] }>;

  return (
    <>
      <Seo
        meta={{
          path: "/",
          titleFa: "علی اسدزاده — طراحی و توسعه تجربه‌های دیجیتال",
          titleEn: "Ali Asadzadeh — Digital Experience Design & Development",
          descFa: "پورتفولیوی علی اسدزاده: طراحی و توسعه وب‌سایت و فروشگاه اینترنتی، ابزارهای معاملاتی و مقالات تخصصی.",
          descEn: "Ali Asadzadeh — web & e-commerce development, trading tools, and a technical journal.",
          jsonLd: [personLd, websiteLd],
        }}
      />
      <Hero />
      <Ribbon />

      {/* ═══════════════════ 02 — Practice bento ═══════════════════ */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-24" aria-label={isFa ? "حوزه‌های تخصص" : "Practice"}>
        <EditorialHead
          index="02"
          kicker={isFa ? "حوزه‌های تخصص" : "Practice"}
          kickerEn="WHAT I ACTUALLY DO"
          title={
            isFa ? (
              <>شش حوزه، یک <span className="font-display-italic text-acc">استاندارد</span>.</>
            ) : (
              <>Six disciplines, one <span className="font-display-italic text-acc">standard</span>.</>
            )
          }
          lede={
            isFa
              ? "هر خدمت با ارزشش، فناوری‌هایش و مخاطب واقعی‌اش معرفی می‌شود — بدون قیمت‌گذاری ساختگی."
              : "Every service is presented with its value, its stack and its real audience — no invented pricing."
          }
          action={
            <Link to="/services" className="group inline-flex items-center gap-2 text-[13px] font-bold text-acc">
              <span className="link-line">{isFa ? "جزئیات کامل خدمات" : "Full service detail"}</span>
              <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <Bento className="mt-10">
          {practice.map((p, i) => {
            return (
              <BentoLink
                key={p.id}
                to="/services"
                span={4}
                tone={i === 0 ? "deep" : "card"}
                className={cn("p-5 sm:p-6", "min-h-[13.5rem]")}
                label={p.content.title}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl transition-transform duration-500 group-hover:-rotate-6",
                    i === 0 ? "bg-mint/15 text-mint" : "bg-mintfill text-acc",
                  )}
                >
                  <CraftIcon name={p.icon} size={18} />
                </span>
                <div className="mt-auto pt-6">
                  <CellLabel tone={i === 0 ? "mint" : "mute"}>{p.content.en}</CellLabel>
                  <h3 className={cn("mt-2 text-[16px] font-black leading-snug tracking-tight", i === 0 ? "text-[#F4F8F3]" : "text-ink")}>
                    {p.content.title}
                  </h3>
                  <p className={cn("mt-2 line-clamp-2 text-[12.5px] leading-relaxed", i === 0 ? "text-mint/70" : "text-ink2")}>
                    {p.content.desc}
                  </p>
                </div>
              </BentoLink>
            );
          })}
        </Bento>
      </section>

      {/* ═══════════════════ 03 — Selected work ═══════════════════ */}
      <section className="relative overflow-hidden bg-paper2 py-20 sm:py-24" aria-label={isFa ? "پروژه منتخب" : "Selected work"}>
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <EditorialHead
            index="03"
            kicker={isFa ? "پروژه منتخب" : "Selected work"}
            kickerEn="CASE STUDY"
            title={isFa ? "تازه‌ترین محصولی که ساخته‌ام." : "The latest thing I shipped."}
            action={
              <Link to="/projects" className="group inline-flex items-center gap-2 text-[13px] font-bold text-acc">
                <span className="link-line">{isFa ? "همه پروژه‌ها" : "All projects"}</span>
                <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            }
          />

          <Bento className="mt-10">
            {/* visual */}
            <BentoCell span={7} className="justify-between p-4 sm:p-5">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)]" aria-hidden />
              <div className="relative flex items-center justify-between">
                <CellLabel tone="acc">01 — {cafshan.year}</CellLabel>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[9.5px] font-bold text-acc">
                  {isFa ? "تم روشن" : "Light"}
                </span>
              </div>
              <Link to="/projects/cafshan" className="relative mt-4 block transition-transform duration-700 hover:-translate-y-1" aria-label="Cafshan">
                <BrowserFrame url="cafshan — saffron · barberry · jujube">
                  <StorefrontUI compact />
                </BrowserFrame>
              </Link>
            </BentoCell>

            {/* story */}
            <BentoCell span={5} className="justify-between p-5 sm:p-7">
              <div>
                <CellLabel>{isFa ? "مطالعه موردی" : "Case study"}</CellLabel>
                <h3 className="font-display mt-3 text-[2.1rem] font-semibold leading-[0.95] tracking-[-0.02em] text-ink" dir="ltr">
                  Cafshan<span className="text-fresh">.</span>
                </h3>
                <p className="mt-3 text-[12.5px] font-bold leading-relaxed text-acc">{cafshan[lang].tag}</p>
                <p className="mt-4 text-[13.5px] leading-[1.85] text-ink2">{cafshan[lang].summary}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {cafshan[lang].scopes.slice(0, 3).map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-[12.5px] text-ink2">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-mintfill text-acc">
                        <Check size={9} strokeWidth={3} />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {cafshan[lang].stack.slice(0, 4).map((s) => (
                  <span key={s} className="font-en rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] font-semibold text-ink2" dir="ltr">{s}</span>
                ))}
              </div>
            </BentoCell>
          </Bento>

          {/* honest next slots */}
          <Bento className="mt-3.5 sm:mt-4">
            {[
              {
                icon: "trading" as CraftIconName,
                fa: "ابزارهای ترید و اتوماسیون",
                en: "Trading & automation",
                d: { fa: "استراتژی‌های Pine Script و اکسپرت‌های MetaTrader — در دست توسعه و مستندسازی.", en: "Pine Script strategies and MetaTrader EAs — in development and documentation." },
                to: "/trading",
              },
              {
                icon: "frontend" as CraftIconName,
                fa: "ربات‌های پیام‌رسان",
                en: "Messaging bots",
                d: { fa: "ربات‌های تلگرام، بله و اینستاگرام؛ مطالعات موردی پس از انتشار اضافه می‌شوند.", en: "Telegram, Bale and Instagram bots; case studies land here after release." },
                to: "/services",
              },
              {
                icon: "services" as CraftIconName,
                fa: "همکاری‌های تازه",
                en: "New engagements",
                d: { fa: "پروژه‌های فعلی پس از اتمام و با اجازه کارفرما معرفی می‌شوند — نه قبل از آن.", en: "Current work is published only when finished, and only with the client's permission." },
                to: "/contact",
              },
            ].map((slot, i) => (
              <BentoLink key={slot.en} to={slot.to} span={4} tone="card" className="p-5 sm:p-6" arrow={false}>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl border border-line bg-paper text-acc">
                    <CraftIcon name={slot.icon} size={16} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-2 py-0.5">
                    <Hourglass size={10} className="text-mute/70" aria-hidden />
                    <span className="text-[9px] font-bold text-mute">{isFa ? "در دست ساخت" : "Upcoming"}</span>
                  </span>
                </div>
                <div className="mt-5">
                  <CellLabel>0{i + 2} / NEXT</CellLabel>
                  <h3 className="mt-2 text-[15px] font-black leading-snug tracking-tight text-ink">{isFa ? slot.fa : slot.en}</h3>
                  <p className="mt-2 flex-1 text-[12px] leading-relaxed text-ink2">{isFa ? slot.d.fa : slot.d.en}</p>
                </div>
              </BentoLink>
            ))}
          </Bento>
        </div>
      </section>

      {/* ═══════════════════ 04 — Editorial about ═══════════════════ */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-24" aria-label={isFa ? "درباره من" : "About"}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-center">
          <div>
            <EditorialHead
              index="04"
              kicker={isFa ? "درباره من" : "About"}
              kickerEn="THE PERSON BEHIND IT"
              title={
                isFa ? (
                  <>در مرزِ <span className="font-display-italic text-acc">طراحی</span> و مهندسی.</>
                ) : (
                  <>Where design meets <span className="font-display-italic text-acc">engineering</span>.</>
                )
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-[14px] leading-[1.95] text-ink2">
                {isFa
                  ? "من علی اسدزاده‌ام؛ محصول می‌سازم — جایی که ظرافت رابط، استحکام زیرساخت و دقت در جزئیات به یک چیز تبدیل می‌شوند. کارم را با یک پرسش شروع می‌کنم و با محصولی که واقعاً کار می‌کند تمام می‌کنم."
                  : "I'm Ali Asadzadeh. I build products where interface craft, dependable infrastructure and obsessive detail become one thing. Work starts with a question and ends with something that actually runs."}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link to="/about" className="group mt-7 inline-flex items-center gap-2 text-[13px] font-bold text-acc">
                <span className="link-line">{isFa ? "مسیر کامل من" : "The full journey"}</span>
                <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <Bento className="gap-3.5 sm:mt-10 sm:gap-4">
            <BentoCell tone="deep" span={6} className="min-h-[6.5rem] justify-center p-5 sm:min-h-[8.5rem]">
              <BigStat tone="mint" value={isFa ? "۶" : "6"} label={isFa ? "حوزه تخصص" : "Disciplines"} />
            </BentoCell>
            <BentoCell span={6} className="min-h-[6.5rem] justify-center p-5 sm:min-h-[8.5rem]">
              <BigStat value={isFa ? "۲" : "2"} label={isFa ? "مسیر محصول" : "Product paths"} />
            </BentoCell>
            <BentoCell span={6} className="min-h-[6.5rem] justify-center p-5 sm:min-h-[8.5rem]">
              <BigStat value="RTL" label={isFa ? "طراحی بومی راست‌چین" : "Native RTL design"} />
            </BentoCell>
            <BentoCell span={6} tone="forest" className="min-h-[6.5rem] justify-center p-5 sm:min-h-[8.5rem]">
              <BigStat tone="mint" value={isFa ? "۳+" : "3+"} label={isFa ? "مقاله تخصصی" : "Technical essays"} />
            </BentoCell>
          </Bento>
        </div>
      </section>

      {/* ═══════════════════ 05 — Trading ═══════════════════ */}
      <section className="mx-auto max-w-[1380px] px-5 pb-20 sm:px-8 sm:pb-24" aria-label={isFa ? "محصولات معاملاتی" : "Trading"}>
        <Bento>
          <BentoCell span={7} tone="forest" className="justify-between p-6 sm:p-8">
            <div className="pointer-events-none absolute -top-28 end-0 size-80 rounded-full opacity-30" style={{ background: "radial-gradient(circle, rgba(76,199,158,0.5), transparent 62%)" }} aria-hidden />
            <div className="relative">
              <CellLabel tone="mint">{isFa ? "استراتژی‌های معاملاتی" : "Trading products"}</CellLabel>
              <h2 className="mt-3 max-w-md text-balance text-[clamp(1.5rem,2.6vw,2.1rem)] font-black leading-[1.35] tracking-tight text-[#F4F8F3]">
                {isFa ? "ابزارهایی برای تصمیم‌گیری ساختارمندتر در بازار." : "Tools for more disciplined market decisions."}
              </h2>
              <p className="mt-3 max-w-sm text-[13px] leading-[1.85] text-[#A9C0B3]">
                {isFa
                  ? "اولین استراتژی Pine Script و اکسپرت MetaTrader در مرحله نهایی توسعه و مستندسازی هستند — بدون هیچ وعده‌ی سود."
                  : "The first Pine Script strategy and MetaTrader EA are in final testing — with zero profit promises."}
              </p>
            </div>
            <div className="relative mt-7 flex flex-wrap items-center gap-3">
              <Link to="/trading" className="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-5 text-[12.5px] font-bold text-forest transition-transform duration-300 hover:scale-[1.03]">
                <CraftIcon name="trading" size={14} />
                {isFa ? "فروشگاه استراتژی‌ها" : "Visit the store"}
              </Link>
              <span className="font-en text-[9.5px] font-semibold uppercase tracking-[0.22em] text-mint/60">
                {isFa ? "بدون وعده سود" : "No profit promises"}
              </span>
            </div>
          </BentoCell>

          <BentoCell span={5} tone="card" className="justify-between p-6 sm:p-7">
            <CellLabel>{isFa ? "نمودار نمونه" : "Sample chart"}</CellLabel>
            <div className="mt-4 flex-1">
              <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden style={{ direction: "ltr" }}>
                {[35, 70, 105].map((y) => (
                  <line key={y} x1="10" x2="310" y1={y} y2={y} stroke="var(--line)" strokeWidth="0.8" strokeDasharray="3 4" />
                ))}
                {Array.from({ length: 14 }).map((_, i) => {
                  const up = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0][i];
                  const x = 22 + i * 20;
                  const base = 120 - i * 4.5 - (up ? 6 : -2);
                  return (
                    <g key={i}>
                      <line x1={x} x2={x} y1={base - 14} y2={base + 14} stroke={up ? "var(--fresh)" : "#e5766c"} strokeWidth="1.4" />
                      <rect x={x - 5} y={base - 8} width="10" height="16" rx="1.5" fill={up ? "var(--fresh)" : "#e5766c"} />
                    </g>
                  );
                })}
                <path d="M22 118 C 80 108, 150 88, 302 52" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeDasharray="5 4" />
              </svg>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <span className="font-en text-[9.5px] uppercase tracking-[0.2em] text-mute">BTC / USDT</span>
              <span className="font-en tabular text-[11px] font-bold text-acc">+18.4%</span>
            </div>
          </BentoCell>
        </Bento>
      </section>

      {/* ═══════════════════ 06 — Journal ═══════════════════ */}
      <section className="border-y border-line bg-paper2 py-20 sm:py-24" aria-label={isFa ? "مقالات" : "Journal"}>
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <EditorialHead
            index="06"
            kicker={isFa ? "مقالات تخصصی" : "Journal"}
            kickerEn="FIELD NOTES"
            title={isFa ? "یادداشت‌هایی از تجربه عملی." : "Field notes from actual builds."}
            action={
              <Link to="/articles" className="group inline-flex items-center gap-2 text-[13px] font-bold text-acc">
                <span className="link-line">{isFa ? "آرشیو مقالات" : "All articles"}</span>
                <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            }
          />

          <Bento className="mt-10">
            {articles.map((a, i) => (
              <BentoLink key={a.slug} to={`/articles/${a.slug}`} span={4} arrow={false} className="p-0">
                <div className="relative">
                  <ArticleArt kind={a.cover} className="rounded-none border-0 border-b border-line" />
                  <span className="absolute start-4 top-4 rounded-full bg-forest/80 px-2.5 py-1 text-[9.5px] font-bold text-mint backdrop-blur-sm">
                    {a.category[lang]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[10px] text-mute">
                    <span className="font-en tabular">0{i + 1}</span>
                    <span className="h-px w-4 bg-line" aria-hidden />
                    <span>{readingTime(a, lang)} {isFa ? "دقیقه" : "min read"}</span>
                  </div>
                  <h3 className="mt-3 text-[15px] font-black leading-[1.65] tracking-tight text-ink transition-colors group-hover:text-acc">
                    {a[lang].title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-ink2">{a[lang].excerpt}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[11.5px] font-bold text-acc">
                    <span className="link-line">{isFa ? "خواندن" : "Read"}</span>
                    <Arrow size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </BentoLink>
            ))}
          </Bento>
        </div>
      </section>

      {/* ═══════════════════ 07 — Contact ═══════════════════ */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-24" aria-label={isFa ? "ارتباط" : "Contact"}>
        <BentoCell tone="deep" span={12} className="relative items-center px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_80%_at_50%_0%,black,transparent)]">
            <div className="dotgrid h-full w-full" aria-hidden />
          </div>
          <Reveal>
            <CellLabel tone="mint">07 — {isFa ? "شروع همکاری" : "START A PROJECT"}</CellLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance text-[clamp(1.7rem,3.6vw,2.7rem)] font-black leading-[1.35] tracking-tight text-[#F4F8F3]">
              {isFa ? (
                <>پروژه بعدی شما می‌تواند از <span className="font-display-italic text-mint">همین‌جا</span> شروع شود.</>
              ) : (
                <>Your next project starts <span className="font-display-italic text-mint">right here</span>.</>
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-mint/70">
              {isFa
                ? "برای سفارش پروژه‌های وب یا اطلاع از محصولات معاملاتی، فقط یک پیام فاصله دارید."
                : "Web builds or trading tools — either way, you're one message from a straight answer."}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link to="/contact" className="mt-7 inline-flex h-11 items-center gap-2.5 rounded-full bg-mint px-6 text-[13px] font-bold text-forest transition-transform duration-300 hover:scale-[1.04]">
              {isFa ? "شروع گفت‌وگو" : "Start the conversation"}
              <Arrow size={15} />
            </Link>
          </Reveal>
        </BentoCell>
      </section>
    </>
  );
}
