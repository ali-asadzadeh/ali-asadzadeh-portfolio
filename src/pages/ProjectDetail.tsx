import { ArrowUpLeft, ArrowUpRight, Check, ExternalLink, Layers, MoonStar, MonitorSmartphone, Type } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "@/app-context";
import { BrowserFrame, PhoneFrame, StorefrontUI } from "@/components/mockups";
import { Breadcrumbs } from "@/components/page-bits";
import { Kicker, Reveal } from "@/components/primitives";
import { projects } from "@/data/projects";
import { breadcrumbLd, Seo } from "@/seo";
import { faDigits } from "@/utils/digits";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { isFa, lang } = useApp();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  const c = project[lang];
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <Seo
        meta={{
          path: `/projects/${project.slug}`,
          titleFa: `کافشان؛ مطالعه موردی فروشگاه اینترنتی — علی اسدزاده`,
          titleEn: `Cafshan case study — Ali Asadzadeh`,
          descFa: c.summary,
          descEn: c.summary,
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "پروژه‌ها" : "Projects", path: "/projects" },
            { name: "Cafshan", path: `/projects/${project.slug}` },
          ])],
        }}
      />

      <header className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <Breadcrumbs
            items={[
              { label: isFa ? "خانه" : "Home", to: "/" },
              { label: isFa ? "پروژه‌ها" : "Projects", to: "/projects" },
              { label: c.title },
            ]}
          />
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <Kicker en={`CASE STUDY — ${project.year}`}>{isFa ? "مطالعه موردی" : "Case study"}</Kicker>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-en mt-4 text-5xl font-black tracking-tight text-ink sm:text-7xl" dir="ltr">
                {isFa ? "کافشان" : "Cafshan"}<span className="text-fresh">.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-3 text-[14px] font-bold text-acc">{c.tag}</p>
            </Reveal>
          </div>
          <Reveal delay={0.18} className="lg:col-span-5">
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line text-center">
              {[
                [isFa ? "نوع" : "Type", isFa ? "فروشگاهی" : "E-commerce"],
                [isFa ? "وضعیت" : "Status", isFa ? "منتشر شده" : "Live"],
                [isFa ? "سال" : "Year", isFa ? faDigits(project.year) : project.year],
              ].map(([k, v]) => (
                <div key={k as string} className="min-w-0 bg-card px-2 py-4 sm:px-3">
                  <dt className="text-[10px] text-mute">{k}</dt>
                  <dd className="mt-1 break-words text-[12px] font-black text-ink sm:text-[12.5px]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {/* hero visual — dual theme */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8" aria-label={isFa ? "پیش‌نمایش" : "Preview"}>
        <div className="relative">
          <div className="dotgrid pointer-events-none absolute -inset-2 opacity-50 [mask-image:radial-gradient(60%_60%_at_40%_40%,black,transparent)] sm:-inset-8" aria-hidden />
          <Reveal>
            <div className="relative">
              <span className="absolute -top-3 start-5 z-20 rounded-full border border-line bg-card px-3 py-1 text-[10px] font-bold text-acc shadow-soft">
                {isFa ? "تم روشن" : "Light theme"}
              </span>
              <div className="-rotate-[0.6deg]">
                <BrowserFrame url={isFa ? "فروشگاه کافشان · راست‌چین" : "cafshan — storefront · RTL"}>
                  <StorefrontUI />
                </BrowserFrame>
              </div>
            </div>
          </Reveal>
          <div className="relative z-10 -mt-8 flex flex-wrap items-end justify-between gap-6 sm:-mt-14">
            <Reveal delay={0.15} className="w-full max-w-[240px]">
              <PhoneFrame dark className="rotate-[2deg]">
                <StorefrontUI dark compact />
              </PhoneFrame>
            </Reveal>
            <Reveal delay={0.2} className="w-full max-w-[430px]">
              <span className="absolute -top-3 end-5 z-20 rounded-full border border-line bg-card px-3 py-1 text-[10px] font-bold text-acc shadow-soft">
                {isFa ? "تم تاریک" : "Dark theme"}
              </span>
              <div className="rotate-[1.4deg]">
                <BrowserFrame url={isFa ? "کافشان · تم تاریک" : "cafshan — dark theme"} dark>
                  <StorefrontUI dark compact />
                </BrowserFrame>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* content */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8" aria-label={isFa ? "جزئیات" : "Details"}>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="flex items-center gap-3 text-xl font-black tracking-tight text-ink">
                <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><Layers size={16} /></span>
                {isFa ? "چالش" : "The challenge"}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 text-[15px] leading-[2] text-ink2">{c.challenge}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-12 flex items-center gap-3 text-xl font-black tracking-tight text-ink">
                <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><MonitorSmartphone size={16} /></span>
                {isFa ? "رویکرد" : "The approach"}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[15px] leading-[2] text-ink2">{c.approach}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 flex items-center gap-3 text-xl font-black tracking-tight text-ink">
                <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><Check size={16} /></span>
                {isFa ? "حوزه‌های پروژه" : "Project scope"}
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.scopes.map((s, i) => (
                <Reveal key={s} delay={i * 0.04}>
                  <div className="flex h-full items-start gap-2.5 rounded-2xl border border-line bg-card p-4 text-[13px] leading-relaxed text-ink2">
                    <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-mintfill text-acc">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {s}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* side meta */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-line bg-card p-7">
                  <h3 className="font-en text-[10px] font-semibold uppercase tracking-[0.26em] text-mute">{isFa ? "فناوری‌ها" : "Stack & craft"}</h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.stack.map((s) => (
                      <span key={s} className="font-en rounded-full border border-linesoft bg-paper px-3 py-1 text-[11px] font-semibold text-ink2" dir="auto">{s}</span>
                    ))}
                  </div>
                  <div className="mt-6 space-y-3 border-t border-line pt-5">
                    {[
                      { icon: Type, fa: "رابط کاملاً فارسی و راست‌به‌چپ", en: "Fully Persian RTL interface" },
                      { icon: MonitorSmartphone, fa: "موبایل‌محور و واکنش‌گرا", en: "Mobile-first & responsive" },
                      { icon: MoonStar, fa: "دو تم روشن و تاریک هماهنگ", en: "Coherent light & dark themes" },
                    ].map((r) => (
                      <div key={r.en} className="flex items-center gap-3 text-[13px] font-medium text-ink2">
                        <r.icon size={15} className="text-acc" />
                        {isFa ? r.fa : r.en}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-acc text-sm font-bold text-onacc transition-transform duration-300 hover:scale-[1.02]"
                >
                  <ExternalLink size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                  {isFa ? "مشاهده نسخه آنلاین کافشان" : "View Cafshan live preview"}
                </a>
              </Reveal>
              <Reveal delay={0.18}>
                <Link to="/projects" className="group flex items-center gap-2 text-[13px] font-bold text-ink2 transition-colors hover:text-acc">
                  <Arrow size={15} className="rtl:rotate-180" />
                  <span className="link-line">{isFa ? "بازگشت به پروژه‌ها" : "Back to projects"}</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
