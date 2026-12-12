import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import Hero from "@/components/Hero";
import Ribbon from "@/components/Ribbon";
import { BrowserFrame, StorefrontUI } from "@/components/mockups";
import { ArticleArt } from "@/components/page-bits";
import { Kicker, Reveal } from "@/components/primitives";
import { articles, readingTime } from "@/data/articles";
import { projects } from "@/data/projects";
import { personLd, Seo, websiteLd } from "@/seo";
import { cn } from "@/utils/cn";
import { CraftIcon } from "@/components/CraftIcon";

export default function Home() {
  const { isFa, lang } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const cafshan = projects[0];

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

      {/* ===================== Section 02 — مسیرهای فعالیت ===================== */}
      <section className="bg-paper2 py-20 sm:py-28" aria-label={isFa ? "مسیرهای فعالیت" : "Two paths"}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Kicker en="TWO PATHS, ONE STANDARD">{isFa ? "دو مسیر، یک استاندارد" : "Two paths, one standard"}</Kicker>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {/* development */}
            <Reveal>
              <Link
                to="/services"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-acc/40 hover:shadow-lift sm:p-10"
              >
                <div className="dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_80%_10%,black,transparent)]" aria-hidden />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-mintfill text-acc transition-transform duration-500 group-hover:rotate-6">
                      <CraftIcon name="frontend" size={23} />
                    </span>
                    <span className="font-en text-[10px] font-bold tracking-[0.3em] text-mute">01</span>
                  </div>
                  <h2 className="font-en mt-8 text-[11px] font-semibold uppercase tracking-[0.26em] text-acc" dir="ltr">
                    Digital Development
                  </h2>
                  <h3 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
                    {isFa ? "توسعه محصولات دیجیتال" : "Digital product development"}
                  </h3>
                  <p className="mt-4 max-w-md text-[14px] text-ink2">
                    {isFa
                      ? "طراحی و توسعه وب‌سایت، فروشگاه اینترنتی، نرم‌افزارهای تحت وب، سئو و اتوماسیون — از ایده تا محصولی که کار می‌کند."
                      : "Websites, online stores, web applications, SEO and automation — from first sketch to a product that earns its keep."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {(isFa ? ["وب‌سایت", "فروشگاه", "سئو", "اتوماسیون", "ربات"] : ["Websites", "E-commerce", "SEO", "Automation", "Bots"]).map((x) => (
                      <span key={x} className="rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-medium text-ink2">{x}</span>
                    ))}
                  </div>
                </div>
                <span className="relative mt-10 inline-flex items-center gap-2 text-sm font-bold text-acc">
                  <span className="link-line">{isFa ? "مشاهده خدمات" : "See the services"}</span>
                  <Arrow size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
            {/* trading */}
            <Reveal delay={0.1}>
              <Link
                to="/trading"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-acc/25 bg-accdeep p-6 text-mint transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-10"
              >
                <div className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full opacity-25" style={{ background: "radial-gradient(circle, var(--mint), transparent 62%)", borderColor: "transparent" }} aria-hidden />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-mint/15 text-mint transition-transform duration-500 group-hover:rotate-6">
                      <CraftIcon name="trading" size={23} />
                    </span>
                    <span className="font-en text-[10px] font-bold tracking-[0.3em] text-mint/70">02</span>
                  </div>
                  <h2 className="font-en mt-8 text-[11px] font-semibold uppercase tracking-[0.26em] text-fresh" dir="ltr">
                    Trading Products
                  </h2>
                  <h3 className="mt-2 text-2xl font-black tracking-tight text-[#F2F7F2] sm:text-3xl">
                    {isFa ? "محصولات معاملاتی" : "Trading products"}
                  </h3>
                  <p className="mt-4 max-w-md text-[14px] text-mint/75">
                    {isFa
                      ? "طراحی، توسعه و عرضه استراتژی‌ها و ابزارهای معاملاتی؛ با مستندات شفاف، منطق مشخص و بدون وعده‌های غیرواقعی."
                      : "I design, build and document trading strategies and tools — explicit logic, honest documentation, zero hype."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {["Pine Script", "TradingView", "MetaTrader", "Expert Advisors"].map((x) => (
                      <span key={x} className="font-en rounded-full border border-mint/20 px-3 py-1 text-[11px] font-medium text-mint/85" dir="ltr">{x}</span>
                    ))}
                  </div>
                </div>
                <span className="relative mt-10 inline-flex items-center gap-2 text-sm font-bold text-mint">
                  <span className="link-line">{isFa ? "فروشگاه استراتژی‌ها" : "Visit the store"}</span>
                  <Arrow size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== Section 03 — Selected Projects ===================== */}
      <section className="py-20 sm:py-28" aria-label={isFa ? "پروژه منتخب" : "Selected project"}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <Kicker en="SELECTED WORK">{isFa ? "پروژه منتخب" : "Selected work"}</Kicker>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                {isFa ? "تازه‌ترین محصولی که ساخته‌ام" : "The latest thing I shipped"}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <Link to="/projects" className="group inline-flex items-center gap-2 text-sm font-bold text-acc">
                <span className="link-line">{isFa ? "همه پروژه‌ها" : "All projects"}</span>
                <Arrow size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="relative lg:col-span-7">
              <Link to="/projects/cafshan" className="group block">
                <div className="dotgrid pointer-events-none absolute -inset-2 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)] sm:-inset-6" aria-hidden />
                <div className="relative -rotate-[0.8deg] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-[1.01]">
                  <BrowserFrame url="cafshan — saffron · barberry · jujube">
                    <StorefrontUI compact />
                  </BrowserFrame>
                </div>
              </Link>
            </Reveal>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <h3 className="font-en text-4xl font-black tracking-tight text-ink sm:text-5xl" dir="ltr">
                  Cafshan<span className="text-fresh">.</span>
                </h3>
                <p className="mt-2 text-[13px] font-bold text-acc">{cafshan[lang].tag}</p>
                <p className="mt-5 text-[14.5px] text-ink2">{cafshan[lang].summary}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {cafshan[lang].stack.map((s) => (
                    <span key={s} className="font-en rounded-full border border-line bg-card px-3 py-1 text-[10.5px] font-semibold text-ink2" dir="ltr">{s}</span>
                  ))}
                </div>
                <Link to="/projects/cafshan" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-ink">
                  <span className="link-line">{isFa ? "خواندن مطالعه موردی" : "Read the case study"}</span>
                  <span className="flex size-8 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-acc group-hover:bg-acc group-hover:text-onacc">
                    <Arrow size={14} />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== Section 04 — About teaser ===================== */}
      <section className="border-y border-line bg-paper2 py-20 sm:py-24" aria-label={isFa ? "درباره کوتاه" : "About"}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <Kicker en="ABOUT">{isFa ? "درباره من" : "About me"}</Kicker>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-2xl text-balance text-2xl font-black leading-[1.7] tracking-tight text-ink sm:text-3xl sm:leading-[1.75]">
                {isFa
                  ? "من علی اسدزاده‌ام؛ در مرزِ طراحی و مهندسی محصول می‌سازم — جایی که ظرافت رابط، استحکام زیرساخت و دقت در جزئیات به یک چیز تبدیل می‌شوند."
                  : "I work where design meets engineering — interface craft, dependable infrastructure, and details that hold up under real users."}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link to="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-acc">
                <span className="link-line">{isFa ? "بیشتر درباره مسیر من" : "More about how I work"}</span>
                <Arrow size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {[
                ["6", isFa ? "حوزه تخصص" : "Disciplines"],
                ["2", isFa ? "مسیر فعالیت" : "Product paths"],
                ["RTL", isFa ? "طراحی بومی" : "Native RTL"],
                ["3+", isFa ? "مقاله تخصصی" : "Technical articles"],
              ].map(([n, l]) => (
                <div key={l as string} className="bg-card p-5">
                  <div className="font-en text-2xl font-black text-acc" dir="ltr">{n}</div>
                  <div className="mt-1 text-[11.5px] text-mute">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== Section 05 — Trading teaser ===================== */}
      <section className="py-20 sm:py-28" aria-label={isFa ? "محصولات معاملاتی" : "Trading"}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-forest px-5 py-10 text-[#ECF3EC] sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -top-24 end-1/4 size-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, rgba(57,169,130,0.6), transparent 60%)" }} aria-hidden />
            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-mint" aria-hidden />
                    <span className="text-sm font-bold text-mint">{isFa ? "استراتژی‌های معاملاتی" : "Trading strategies"}</span>
                    <span className="font-en text-[10px] font-medium uppercase tracking-[0.22em] text-mint/70">FEATURED</span>
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="mt-5 max-w-xl text-balance text-3xl font-black leading-[1.4] tracking-tight text-[#F2F7F2] sm:text-4xl">
                    {isFa ? "ابزارهایی برای تصمیم‌گیری ساختارمندتر در بازار" : "Tools for clearer, more disciplined market decisions"}
                  </h2>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-[#A9C0B3]">
                    {isFa
                      ? "اولین استراتژی Pine Script و اکسپرت MetaTrader در مرحله نهایی توسعه و مستندسازی هستند. برای اطلاع از انتشار و شرایط مجوز، از اینجا شروع کنید."
                      : "The first Pine Script strategy and a MetaTrader EA are in final testing and documentation. This is the place to hear about the release and licensing first."}
                  </p>
                </Reveal>
                <Reveal delay={0.24}>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link to="/trading" className="inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-[13px] font-bold text-forest transition-transform duration-300 hover:scale-[1.03]">
                      <CraftIcon name="trading" size={16} />
                      {isFa ? "مشاهده فروشگاه استراتژی‌ها" : "Visit the store"}
                    </Link>
                    <span className="font-en text-[10px] font-semibold uppercase tracking-[0.24em] text-mint/70">
                      {isFa ? "بدون وعده سود تضمینی" : "No profit promises, ever"}
                    </span>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.18} className="lg:col-span-5">
                <svg viewBox="0 0 320 150" className="w-full" aria-hidden>
                  {[35, 70, 105].map((y) => (
                    <line key={y} x1="10" x2="310" y1={y} y2={y} stroke="rgba(185,228,208,0.09)" strokeWidth="0.8" strokeDasharray="3 4" />
                  ))}
                  {Array.from({ length: 14 }).map((_, i) => {
                    const up = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0][i];
                    const x = 22 + i * 20;
                    const base = 120 - i * 4.5 - (up ? 6 : -2);
                    return (
                      <g key={i}>
                        <line x1={x} x2={x} y1={base - 14} y2={base + 14} stroke={up ? "#4CC79E" : "#E5766C"} strokeWidth="1.4" />
                        <rect x={x - 5} y={base - 8} width="10" height="16" rx="1.5" fill={up ? "#4CC79E" : "#E5766C"} />
                      </g>
                    );
                  })}
                  <path d="M22 118 C 80 108, 150 88, 302 52" fill="none" stroke="#E2B369" strokeWidth="1.6" strokeDasharray="5 4" />
                </svg>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== Section 06 — Latest Articles ===================== */}
      <section className="bg-paper2 py-20 sm:py-28" aria-label={isFa ? "آخرین مقالات" : "Latest articles"}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <Kicker en="JOURNAL">{isFa ? "مقالات تخصصی" : "Technical journal"}</Kicker>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                {isFa ? "یادداشت‌هایی از تجربه عملی" : "Field notes from actual builds"}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <Link to="/articles" className="group inline-flex items-center gap-2 text-sm font-bold text-acc">
                <span className="link-line">{isFa ? "آرشیو مقالات" : "Articles archive"}</span>
                <Arrow size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link to={`/articles/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-all duration-500 hover:-translate-y-1 hover:border-acc/40 hover:shadow-soft">
                  <ArticleArt kind={a.cover} className="rounded-none border-0 border-b border-line" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-[10.5px] text-mute">
                      <span className="rounded-full bg-mintfill px-2.5 py-0.5 font-bold text-acc">{a.category[lang]}</span>
                      <span className="font-en inline-flex items-center gap-1" dir="ltr">
                        <CraftIcon name="articles" size={12} />
                        {readingTime(a, lang)} {isFa ? "min" : "min"}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[16px] font-black leading-[1.7] tracking-tight text-ink transition-colors group-hover:text-acc">
                      {a[lang].title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-ink2">{a[lang].excerpt}</p>
                    <span className={cn("mt-5 flex items-center gap-2 pt-1 text-[12px] font-bold text-acc")}>
                      <span className="link-line">{isFa ? "خواندن مقاله" : "Read article"}</span>
                      <Arrow size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== Section 07 — Contact CTA ===================== */}
      <section className="py-20 sm:py-28" aria-label={isFa ? "ارتباط" : "Contact"}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-acc/20 bg-card p-6 text-center sm:p-16">
            <div className="pointer-events-none absolute -bottom-32 start-1/3 size-96 rounded-full opacity-[0.14]" style={{ background: "radial-gradient(circle, var(--fresh), transparent 62%)" }} aria-hidden />
            <Reveal>
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-black leading-[1.4] tracking-tight text-ink sm:text-4xl">
                  {isFa ? "پروژه بعدی شما می‌تواند از اینجا شروع شود." : "Your next project starts right here."}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-4 max-w-md text-[14px] text-ink2">
                {isFa
                  ? "برای سفارش پروژه‌های وب یا اطلاع از محصولات معاملاتی، فقط یک پیام فاصله دارید."
                  : "Web builds or trading tools — either way, you're one message from a straight answer."}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <Link to="/contact" className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-acc px-8 text-sm font-bold text-onacc transition-transform duration-300 hover:scale-[1.04]">
                {isFa ? "شروع همکاری" : "Start a collaboration"}
                <Arrow size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
