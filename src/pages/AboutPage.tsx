import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { breadcrumbLd, personLd, Seo } from "@/seo";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";
import { faDigits } from "@/utils/digits";
import { faTerm } from "@/utils/fa-terms";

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
    fa: "سی‌ام‌اس و سئو",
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
        index="01"
        kicker={isFa ? "درباره من" : "About"}
        kickerEn="THE JOURNEY"
        title={a.title}
        lede={isFa ? "معرفی کامل‌تر مسیر حرفه‌ای، رویکرد حل مسئله و ابزارهایی که با آن‌ها محصول می‌سازم." : "A fuller look at my professional journey, problem-solving approach and the tools I build products with."}
      />

      <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 sm:py-20" aria-label={isFa ? "معرفی" : "Bio"}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ---------------- portrait + facts ---------------- */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <figure className="group relative mx-auto max-w-[19rem] overflow-hidden rounded-[1.9rem] border border-line bg-card shadow-soft sm:max-w-sm lg:max-w-none">
                  <img
                    src="/images/portrait.png"
                    alt={isFa ? "تصویر شخصی علی اسدزاده" : "Portrait of Ali Asadzadeh"}
                    className="aspect-[4/5] w-full bg-paper object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
                    loading="lazy"
                  />
                  <figcaption className="glass-deep absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-4 py-3 text-[#F2F7F2]">
                    <span>
                      <span className="block text-[11px] font-black">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</span>
                      {!isFa && <span className="font-en mt-0.5 block text-[8px] uppercase tracking-[0.2em] text-mint/70">Developer & Trader</span>}
                    </span>
                    <CraftIcon name="account" size={19} className="text-fresh" />
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-3.5 grid grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="bento-card p-4">
                    <div className="tabular font-en text-2xl font-extrabold leading-none text-ink">{isFa ? "۱۰+" : "10+"}</div>
                    <div className="mt-1.5 text-[10.5px] leading-snug text-mute">{isFa ? "سال ساخت محصول" : "Years building"}</div>
                  </div>
                  <div className="bento-card bento-deep p-4">
                    <div className="tabular font-en text-2xl font-extrabold leading-none text-mint">{isFa ? "۶" : "6"}</div>
                    <div className="mt-1.5 text-[10.5px] leading-snug text-mint/65">{isFa ? "حوزه تخصص" : "Disciplines"}</div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="bento-card mt-3.5 flex items-center gap-2.5 p-4 sm:mt-4">
                  <span className="live-dot size-1.5 shrink-0 rounded-full bg-fresh" />
                  <span className="text-[12px] font-bold leading-snug text-ink">
                    {isFa ? "در دسترس برای پروژه‌های جدید" : "Available for new projects"}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ---------------- the essay ---------------- */}
          <div className="lg:col-span-8">
            <div className="max-w-[68ch]">
              <Reveal>
                <p className="text-[15.5px] leading-[2.1] text-ink2 first-letter:float-start first-letter:me-2.5 first-letter:mt-1 first-letter:text-[3.6rem] first-letter:font-black first-letter:leading-[0.78] first-letter:text-acc">
                  {a.p1}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-6 text-[15.5px] leading-[2.1] text-ink2">{a.p2}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <blockquote className="my-9 border-s-2 border-acc ps-5">
                  <p className="font-display text-[clamp(1.15rem,1.8vw,1.5rem)] font-normal leading-[1.7] text-ink">
                    {a.p3}
                  </p>
                </blockquote>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-[15.5px] leading-[2.1] text-ink2">
                  {isFa
                    ? "در کنار توسعه وب، بخشی از وقت من به طراحی ابزارهای معاملاتی می‌گذرد؛ جایی که منطقِ مهندسی مستقیماً با تصمیم‌های واقعی بازار روبه‌رو می‌شود. این دو حوزه برای من از هم جدا نیستند: هر دو بر پایه‌ی تعریف دقیق مسئله، ساختن سیستم و سنجیدن نتیجه پیش می‌روند."
                    : "Outside client work, part of my week goes to building trading tools — where engineering discipline meets decisions with real consequences. I don't treat these as separate worlds: define the problem precisely, build the system, measure honestly."}
                </p>
              </Reveal>
            </div>

            {/* principles */}
            <div className="mt-14">
              <Reveal>
                <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
                  <h2 className="text-[13px] font-black uppercase tracking-[0.14em] text-ink">{a.principlesTitle}</h2>
                  {!isFa && <span className="font-en text-[9.5px] uppercase tracking-[0.24em] text-mute">How I work</span>}
                </div>
              </Reveal>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {a.principles.map((p, i) => {
                  const icon = PRINCIPLE_ICONS[i];
                  return (
                    <Reveal key={p.title} delay={0.04 * i}>
                      <div className="bento-card group h-full p-5">
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc transition-transform duration-500 group-hover:-rotate-6">
                            <CraftIcon name={icon} size={16} />
                          </span>
                          <span className="font-en tabular text-[9.5px] font-semibold tracking-[0.2em] text-mute">{isFa ? `۰${faDigits(i + 1)}` : `0${i + 1}`}</span>
                        </div>
                        <h3 className="mt-4 text-[14px] font-black text-ink">{p.title}</h3>
                        <p className="mt-1.5 text-[12.5px] leading-[1.85] text-mute">{p.desc}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* skills */}
            <div className="mt-14">
              <Reveal>
                <div className="flex items-end justify-between gap-4 border-b border-line pb-3">
                  <h2 className="text-[13px] font-black uppercase tracking-[0.14em] text-ink">
                    {isFa ? "مهارت‌ها و فناوری‌ها" : "Skills & technologies"}
                  </h2>
                  {!isFa && <span className="font-en text-[9.5px] uppercase tracking-[0.24em] text-mute">Toolkit</span>}
                </div>
              </Reveal>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {SKILLS.map((g, i) => (
                  <Reveal key={g.en} delay={0.03 * i}>
                    <div className="bento-card h-full p-5 transition-colors duration-300 hover:border-acc/40">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[13.5px] font-black text-ink">{isFa ? g.fa : g.en}</h3>
                        {!isFa && <span className="font-en text-[9px] font-semibold uppercase tracking-[0.22em] text-mute" dir="ltr">{g.en}</span>}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5" dir={isFa ? "rtl" : "ltr"}>
                        {g.items.map((item) => (
                          <span key={item} className="font-en whitespace-nowrap rounded-full border border-linesoft bg-paper px-2.5 py-1 text-[10.5px] font-medium text-ink2">
                            {faTerm(item, isFa)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.12}>
              <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-8">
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
        </div>
      </section>
    </>
  );
}
