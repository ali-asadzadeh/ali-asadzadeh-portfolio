import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { breadcrumbLd, personLd, Seo } from "@/seo";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";

const PRINCIPLE_ICONS: CraftIconName[] = ["seo", "automation", "account", "backend"];

const SKILLS = [
  {
    fa: "فرانت‌اند",
    en: "Frontend",
    items: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "JavaScript", "React"],
  },
  {
    fa: "بک‌اند",
    en: "Backend",
    items: ["PHP", "Laravel", "MySQL", "Livewire"],
  },
  {
    fa: "CMS و سئو",
    en: "CMS & SEO",
    items: ["WordPress", "Technical SEO", "Content Management"],
  },
  {
    fa: "اتوماسیون و ترید",
    en: "Automation & Trading",
    items: ["TradingView", "Pine Script", "MetaTrader", "Expert Advisors"],
  },
  {
    fa: "توسعه ربات",
    en: "Bot Development",
    items: ["Telegram Bots", "Bale Bots", "Instagram Bots"],
  },
];

export default function AboutPage() {
  const { isFa, t } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const a = t.about;

  return (
    <>
      <Seo
        meta={{
          path: "/about",
          titleFa: "درباره من — علی اسدزاده",
          titleEn: "About — Ali Asadzadeh",
          descFa: "مسیر حرفه‌ای علی اسدزاده در طراحی و توسعه محصولات دیجیتال؛ رویکرد، اصول کاری و مهارت‌ها.",
          descEn: "Ali Asadzadeh's journey in digital product design & development — approach, principles and skills.",
          jsonLd: [personLd, breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "درباره من" : "About", path: "/about" },
          ])],
        }}
      />
      <PageHead
        kicker={isFa ? "درباره من" : "About"}
        kickerEn="THE JOURNEY"
        title={a.title}
        lede={isFa ? "معرفی کامل‌تر مسیر حرفه‌ای، رویکرد حل مسئله و ابزارهایی که با آن‌ها محصول می‌سازم." : "A fuller look at my professional journey, problem-solving approach and the tools I build products with."}
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12" aria-label={isFa ? "معرفی" : "Bio"}>
        {/* Replace this file later with the real portrait, keeping the same path. */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <figure className="group relative mx-auto max-w-[19rem] overflow-hidden rounded-[2rem] border border-line bg-card shadow-soft sm:max-w-sm lg:max-w-none">
                <img
                  src="/images/portrait.png"
                  alt={isFa ? "تصویر شخصی علی اسدزاده" : "Portrait of Ali Asadzadeh"}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015] bg-paper"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-forest/75 px-4 py-3 text-[#F2F7F2] backdrop-blur-xl">
                  <span>
                    <span className="block text-[11px] font-black">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</span>
                    <span className="font-en mt-0.5 block text-[8px] uppercase tracking-[0.2em] text-mint/65">Developer & Trader</span>
                  </span>
                  <CraftIcon name="account" size={19} className="text-fresh" />
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-5 rounded-3xl border border-line bg-card p-6">
                <div className="flex items-center gap-2.5">
                  <span className="live-dot size-1.5 rounded-full bg-fresh" />
                  <span className="text-[12.5px] font-bold text-ink">{isFa ? "در دسترس برای پروژه‌های جدید" : "Available for new projects"}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-mute">
                  {isFa ? "وب‌سایت، فروشگاه اینترنتی، ابزارهای ترید و ربات‌های پیام‌رسان." : "Websites, online stores, trading tools and messaging bots."}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* main column */}
        <div className="lg:col-span-8">
          <div className="max-w-2xl space-y-7">
            <Reveal>
              <p className="text-[15.5px] leading-[2.1] text-ink2 first-letter:float-start first-letter:me-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-acc">
                {a.p1}
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-[15.5px] leading-[2.1] text-ink2">{a.p2}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="border-s-2 border-acc ps-5 text-[15.5px] font-medium leading-[2] text-ink">{a.p3}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[15.5px] leading-[2.1] text-ink2">
                {isFa
                  ? "در کنار توسعه وب، بخشی از وقت من به طراحی ابزارهای معاملاتی می‌گذرد؛ جایی که منطقِ مهندسی مستقیماً با تصمیم‌های واقعی بازار روبه‌رو می‌شود. این دو حوزه برای من از هم جدا نیستند: هر دو بر پایه‌ی تعریف دقیق مسئله، ساختن سیستم و سنجیدن نتیجه پیش می‌روند."
                  : "Outside client work, part of my week goes to building trading tools — where engineering discipline meets decisions with real consequences. I don't treat these as separate worlds: define the problem precisely, build the system, measure honestly."}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <h2 className="mt-16 flex items-center gap-4 text-lg font-black tracking-tight text-ink">
              {a.principlesTitle}
              <span className="h-px flex-1 bg-line" aria-hidden />
            </h2>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {a.principles.map((p, i) => {
              const icon = PRINCIPLE_ICONS[i];
              return (
                <Reveal key={p.title} delay={0.04 * i}>
                  <div className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/40">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mintfill text-acc transition-transform duration-500 group-hover:rotate-6">
                      <CraftIcon name={icon} size={17} />
                    </span>
                    <div>
                      <h3 className="text-[14px] font-black text-ink">{p.title}</h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-mute">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <h2 className="mt-16 flex items-center gap-4 text-lg font-black tracking-tight text-ink">
              {isFa ? "مهارت‌ها و فناوری‌ها" : "Skills & technologies"}
              <span className="h-px flex-1 bg-line" aria-hidden />
            </h2>
          </Reveal>
          <div className="mt-7 space-y-5">
            {SKILLS.map((g, i) => (
              <Reveal key={g.en} delay={0.04 * i}>
                <div className="grid gap-3 rounded-2xl border border-line bg-card p-5 transition-colors duration-300 hover:border-acc/30 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-4">
                    <h3 className="text-[14px] font-black text-ink">{isFa ? g.fa : g.en}</h3>
                    <span className="font-en text-[9px] font-semibold uppercase tracking-[0.24em] text-mute" dir="ltr">{g.en}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:col-span-8">
                    {g.items.map((item) => (
                      <span key={item} className="font-en rounded-full border border-linesoft bg-paper px-3 py-1 text-[11px] font-medium text-ink2" dir="auto">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <Link to="/services" className="inline-flex h-11 items-center gap-2 rounded-full bg-acc px-6 text-[13px] font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]">
                {isFa ? "مشاهده خدمات" : "View services"}
                <Arrow size={15} />
              </Link>
              <span className="text-[12.5px] text-mute">
                {isFa ? "یا مستقیم" : "or directly"}{" "}
                <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="link-line font-bold text-acc">
                  {isFa ? "در تلگرام پیام بدهید" : "message on Telegram"}
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
