import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { BrowserFrame, StorefrontUI } from "@/components/mockups";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { projects, worksSeoMeta } from "@/data/projects";
import { breadcrumbLd, Seo } from "@/seo";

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
        kicker={isFa ? "نمونه‌کارها" : "Selected Works"}
        kickerEn="PORTFOLIO"
        title={isFa ? "پروژه‌هایی که ایده را به محصول تبدیل کردند." : "Projects that turned ideas into products."}
        lede={isFa
          ? "به‌جای فهرست طولانی و سطحی، ترجیح می‌دهم عمیق نشان بدهم؛ پروژه‌های واقعی با جزئیات، چالش‌ها و راه‌حل‌هایشان."
          : "Instead of a long, shallow list, I prefer going deep — real projects with their details, challenges and solutions."}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8" aria-label={isFa ? "پروژه شاخص" : "Featured project"}>
        {/* Featured case study — Cafshan */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="dotgrid pointer-events-none absolute -inset-2 opacity-50 [mask-image:radial-gradient(60%_60%_at_40%_40%,black,transparent)] sm:-inset-8" aria-hidden />
            <Reveal>
              <Link to={`/projects/${cafshan.slug}`} className="group relative block">
                <span className="absolute -top-3 start-5 z-20 rounded-full border border-line bg-card px-3 py-1 text-[10px] font-bold text-acc shadow-soft">
                  {isFa ? "تم روشن" : "Light theme"}
                </span>
                <div className="-rotate-[0.8deg] transition-transform duration-700 group-hover:rotate-0">
                  <BrowserFrame url="cafshan — saffron · barberry · jujube">
                    <StorefrontUI />
                  </BrowserFrame>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={0.18} className="relative z-10 -mt-10 ms-auto w-[74%] sm:-mt-16 sm:w-[58%]">
              <Link to={`/projects/${cafshan.slug}`} className="block">
                <span className="absolute -top-3 end-5 z-20 rounded-full border border-line bg-card px-3 py-1 text-[10px] font-bold text-acc shadow-soft">
                  {isFa ? "تم تاریک" : "Dark theme"}
                </span>
                <div className="rotate-[1.6deg]">
                  <BrowserFrame url="cafshan — dark theme" dark>
                    <StorefrontUI dark compact />
                  </BrowserFrame>
                </div>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <span className="font-en text-[10px] font-bold tracking-[0.28em] text-mute" dir="ltr">01 / CASE STUDY — {cafshan.year}</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-en mt-4 text-4xl font-black tracking-tight text-ink sm:text-6xl" dir="ltr">
                Cafshan<span className="text-fresh">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-[13px] font-bold text-acc">{c.tag}</p>
              <p className="mt-5 text-[14.5px] leading-relaxed text-ink2">{c.summary}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <ul className="mt-7 space-y-2.5 border-t border-line pt-6">
                {c.scopes.slice(0, 4).map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[13px] text-ink2">
                    <span className="mt-1 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-mintfill text-acc">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.18}>
              <Link to={`/projects/${cafshan.slug}`} className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-acc px-7 text-sm font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]">
                {isFa ? "مشاهده مطالعه موردی کامل" : "View the full case study"}
                <Arrow size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* honest upcoming slots */}
        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {[
            { fa: "ابزارهای ترید و اتوماسیون", en: "Trading & automation tools", d: { fa: "استراتژی‌های Pine Script و اکسپرت‌های MetaTrader؛ مستندات آن‌ها در بخش استراتژی‌های معاملاتی منتشر می‌شود.", en: "Pine Script strategies and MetaTrader EAs — documented in the trading section." }, to: "/trading" },
            { fa: "ربات‌های پیام‌رسان", en: "Messaging bots", d: { fa: "ربات‌های تلگرام، بله و اینستاگرام برای پاسخ‌گویی و فروش؛ مطالعات موردی پس از انتشار اینجا اضافه می‌شوند.", en: "Telegram, Bale and Instagram bots; case studies will be added here after release." }, to: "/services" },
            { fa: "پروژه‌های در دست ساخت", en: "Work in progress", d: { fa: "پروژه‌های فعلی پس از اتمام و با اجازه‌ی کارفرما با جزئیات کامل معرفی می‌شوند — نه قبل از آن.", en: "Current projects will be presented with full detail once finished — and with the client's permission, not before." }, to: "/contact" },
          ].map((slot, i) => (
            <Reveal key={slot.en} delay={i * 0.08}>
              <Link to={slot.to} className="group flex h-full flex-col rounded-3xl border border-dashed border-line bg-paper2 p-7 transition-all duration-500 hover:border-acc/50 hover:bg-card">
                <span className="font-en text-[10px] font-bold tracking-[0.26em] text-mute" dir="ltr">0{i + 2} / NEXT</span>
                <h3 className="mt-4 text-[17px] font-black tracking-tight text-ink">{isFa ? slot.fa : slot.en}</h3>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink2">{isFa ? slot.d.fa : slot.d.en}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold text-acc">
                  <span className="link-line">{isFa ? "بیشتر" : "More"}</span>
                  <Arrow size={13} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
