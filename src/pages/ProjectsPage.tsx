import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { BrowserFrame, StorefrontUI } from "@/components/mockups";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { Bento, BentoCell, BentoLink, CellLabel } from "@/components/bento";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";
import { projects, worksSeoMeta } from "@/data/projects";
import { breadcrumbLd, Seo } from "@/seo";
import { faDigits } from "@/utils/digits";

export default function ProjectsPage() {
  const { isFa, lang } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const cafshan = projects[0];
  const c = cafshan[lang];

  return (
    <>
      <Seo
        meta={{
          ...worksSeoMeta,
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "پروژه‌ها" : "Projects", path: "/projects" },
          ])],
        }}
      />
      <PageHead
        index="03"
        kicker={isFa ? "نمونه‌کارها" : "Selected Works"}
        kickerEn="PORTFOLIO"
        title={isFa ? "پروژه‌هایی که ایده را به محصول تبدیل کردند." : "Projects that turned ideas into products."}
        lede={isFa
          ? "به‌جای فهرست طولانی و سطحی، ترجیح می‌دهم عمیق نشان بدهم؛ پروژه‌های واقعی با جزئیات، چالش‌ها و راه‌حل‌هایشان."
          : "Instead of a long, shallow list, I prefer going deep — real projects with their details, challenges and solutions."}
      />

      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 sm:py-16" aria-label={isFa ? "پروژه شاخص" : "Featured project"}>
        <Bento>
          {/* visual pair */}
          <BentoCell span={7} className="justify-between p-4 sm:p-5">
            <div className="dotgrid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)]" aria-hidden />
            <div className="relative flex items-center justify-between">
              <CellLabel tone="acc">{isFa ? `۰۱ / مطالعه موردی — ${faDigits(cafshan.year)}` : `01 / CASE STUDY — ${cafshan.year}`}</CellLabel>
              <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[9.5px] font-bold text-acc">{isFa ? "منتشر شده" : "Live"}</span>
            </div>
            <Link to={`/projects/${cafshan.slug}`} className="relative mt-5 block transition-transform duration-700 hover:-translate-y-1" aria-label="Cafshan storefront">
              <span className="mb-2 inline-block rounded-full border border-line bg-paper px-2.5 py-1 text-[9.5px] font-bold text-acc">
                {isFa ? "تم روشن و تاریک" : "Light & dark themes"}
              </span>
              <BrowserFrame url={isFa ? "کافشان · زعفران، زرشک، عناب" : "cafshan — saffron · barberry · jujube"}>
                <StorefrontUI />
              </BrowserFrame>
            </Link>
          </BentoCell>

          {/* story */}
          <BentoCell span={5} className="p-5 sm:p-7">
            <div>
              <CellLabel>{isFa ? "مطالعه موردی" : "Case study"}</CellLabel>
              <h2 className="font-display mt-3 text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-[0.92] tracking-[-0.025em] text-ink" dir="ltr">
                {isFa ? "کافشان" : "Cafshan"}<span className="text-fresh">.</span>
              </h2>
              <p className="mt-3 text-[12.5px] font-bold leading-relaxed text-acc">{c.tag}</p>
              <p className="mt-4 text-[13.5px] leading-[1.9] text-ink2">{c.summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
                {c.scopes.slice(0, 4).map((sc) => (
                  <li key={sc} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink2">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-mintfill text-acc">
                      <Check size={9} strokeWidth={3} />
                    </span>
                    {sc}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5" dir="ltr">
                {c.stack.slice(0, 4).map((t) => (
                  <span key={t} className="font-en whitespace-nowrap rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] font-semibold text-ink2">{t}</span>
                ))}
              </div>
            </div>
            <div className="mt-auto border-t border-line pt-5">
              <Link to={`/projects/${cafshan.slug}`} className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-acc px-6 text-[13px] font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]">
                {isFa ? "مشاهده مطالعه موردی کامل" : "View the full case study"}
                <Arrow size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </BentoCell>
        </Bento>

        {/* honest upcoming slots */}
        <div className="mt-14 sm:mt-16">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
              <h2 className="text-[13px] font-black uppercase tracking-[0.14em] text-ink">
                {isFa ? "در صف انتشار" : "Next in line"}
              </h2>
              <span className="font-en text-[9.5px] uppercase tracking-[0.24em] text-mute">{isFa ? "مسیر شفاف" : "Honest pipeline"}</span>
            </div>
          </Reveal>
          <Bento className="mt-4">
            {[
              { fa: "ابزارهای ترید و اتوماسیون", en: "Trading & automation tools", d: { fa: "استراتژی‌های پاین‌اسکریپت و اکسپرت‌های متاتریدر؛ مستندات آن‌ها در بخش استراتژی‌های معاملاتی منتشر می‌شود.", en: "Pine Script strategies and MetaTrader EAs — documented in the trading section." }, to: "/trading", icon: "trading" as CraftIconName },
              { fa: "ربات‌های پیام‌رسان", en: "Messaging bots", d: { fa: "ربات‌های تلگرام، بله و اینستاگرام برای پاسخ‌گویی و فروش؛ مطالعات موردی پس از انتشار اینجا اضافه می‌شوند.", en: "Telegram, Bale and Instagram bots; case studies will be added here after release." }, to: "/services", icon: "bot" as CraftIconName },
              { fa: "همکاری‌های تازه", en: "New engagements", d: { fa: "پروژه‌های فعلی پس از اتمام و با اجازه‌ی کارفرما با جزئیات کامل معرفی می‌شوند — نه قبل از آن.", en: "Current projects will be presented with full detail once finished — and with the client's permission, not before." }, to: "/contact", icon: "services" as CraftIconName },
            ].map((slot, i) => (
              <BentoLink key={slot.en} to={slot.to} span={4} tone="card" arrow={false} className="justify-between p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-paper text-acc">
                    <CraftIcon name={slot.icon} size={16} />
                  </span>
                  <span className="font-en text-[9.5px] font-semibold tracking-[0.2em] text-mute">{isFa ? `۰${faDigits(i + 2)} / بعدی` : `0${i + 2} / NEXT`}</span>
                </div>
                <div className="mt-6">
                  <h3 className="text-[15px] font-black leading-snug tracking-tight text-ink">{isFa ? slot.fa : slot.en}</h3>
                  <p className="mt-2 text-[12px] leading-[1.8] text-ink2">{isFa ? slot.d.fa : slot.d.en}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-bold text-acc">
                    <span className="link-line">{isFa ? "بیشتر" : "More"}</span>
                    <Arrow size={12} />
                  </span>
                </div>
              </BentoLink>
            ))}
          </Bento>
        </div>
      </section>
    </>
  );
}
