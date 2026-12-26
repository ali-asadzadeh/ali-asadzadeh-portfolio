import { AlertTriangle, ArrowUpLeft, ArrowUpRight, Check, Hourglass, Send } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "@/app-context";
import { CandleCard } from "@/components/mockups";
import { Breadcrumbs } from "@/components/page-bits";
import { Kicker, Reveal } from "@/components/primitives";
import { tradingProducts } from "@/data/products";
import { breadcrumbLd, Seo } from "@/seo";

/**
 * Product detail template — structured for the brief's required sections
 * (philosophy, rules, markets/timeframes, platform, features, limits,
 * screenshots, docs, price/license, FAQ, purchase CTA). Fields that are not
 * yet real render explicit "available at release" placeholders — never fakes.
 */
export default function TradingDetail() {
  const { slug } = useParams();
  const { isFa, lang } = useApp();
  const product = tradingProducts.find((p) => p.slug === slug);
  if (!product) return <Navigate to="/trading" replace />;

  const c = product[lang];
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  const sections = [
    { title: isFa ? "فلسفه و منطق طراحی" : "Design philosophy & logic", body: isFa ? "منطق کامل استراتژی — شرایط ورود و خروج، فیلترها و مدیریت موقعیت — هنگام انتشار به‌صورت شفاف در همین بخش مستند می‌شود." : "The strategy's full logic — entry/exit conditions, filters and position management — will be transparently documented here at release." },
    { title: isFa ? "شرایط و قواعد کلی عملکرد" : "General operating rules", body: isFa ? "قواعد اجرا، شرایط بازار مناسب و مواردی که استراتژی عمداً معامله نمی‌کند، با انتشار محصول مشخص می‌شوند." : "Execution rules, suitable market conditions and cases where the strategy deliberately stays out will be defined at release." },
    { title: isFa ? "مستندات و راهنمای استفاده" : "Documentation & setup guide", body: isFa ? "راهنمای نصب، تنظیمات پیش‌فرض و پاسخ به خطاهای رایج همراه محصول ارائه می‌شود." : "An installation guide, default settings and common-error answers ship with the product." },
    { title: isFa ? "سؤالات متداول" : "FAQ", body: isFa ? "پاسخ به سؤالات رایج درباره نصب، مجوز و پشتیبانی پس از انتشار تکمیل می‌شود." : "Answers about installation, licensing and support will be completed after release." },
  ];

  return (
    <>
      <Seo
        meta={{
          path: `/trading/${product.slug}`,
          titleFa: `${c.name} — استراتژی‌های معاملاتی علی اسدزاده`,
          titleEn: `${c.name} — Ali Asadzadeh Trading`,
          descFa: c.desc,
          descEn: c.desc,
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "استراتژی‌ها" : "Trading", path: "/trading" },
            { name: c.name, path: `/trading/${product.slug}` },
          ])],
        }}
      />

      <header className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <Breadcrumbs
            items={[
              { label: isFa ? "خانه" : "Home", to: "/" },
              { label: isFa ? "استراتژی‌های معاملاتی" : "Trading", to: "/trading" },
              { label: c.name },
            ]}
          />
        </Reveal>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-3">
                <Kicker en={product.platform === "tradingview-pine" ? "TRADINGVIEW · PINE SCRIPT" : "METATRADER · EA"}>
                  {isFa ? "محصول معاملاتی" : "Trading product"}
                </Kicker>
                <span className="flex items-center gap-1.5 rounded-full bg-mintfill px-3 py-1 text-[11px] font-bold text-acc">
                  <Hourglass size={11} />
                  {c.tagline}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-balance text-4xl font-black leading-[1.4] tracking-tight text-ink sm:text-5xl">{c.name}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink2">{c.desc}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <CandleCard className="-rotate-[1deg]" />
            <p className="font-en mt-2.5 text-center text-[9px] font-medium uppercase tracking-[0.24em] text-mute" dir="ltr">
              {isFa ? "تصاویر واقعی محیط اجرا هنگام انتشار" : "Real execution screenshots at release"}
            </p>
          </Reveal>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-12 sm:px-8 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div>
                <h2 className="flex items-center gap-3 text-lg font-black tracking-tight text-ink">
                  <span className="font-en text-[10px] font-bold tracking-[0.2em] text-fresh" dir="ltr">S.{i + 1}</span>
                  {s.title}
                </h2>
                <p className="mt-3.5 text-[14px] leading-[1.95] text-ink2">{s.body}</p>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div>
              <h2 className="text-lg font-black tracking-tight text-ink">{isFa ? "امکانات برنامه‌ریزی‌شده" : "Planned features"}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {c.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 rounded-2xl border border-line bg-card p-4 text-[13px] text-ink2">
                    <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-mintfill text-acc">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-gold/30 bg-gold/[0.06] p-6" role="note">
              <div className="flex items-center gap-2.5">
                <AlertTriangle size={15} className="text-gold" />
                <h3 className="text-[14px] font-black text-ink">{isFa ? "محلودیت‌ها و شرایط استفاده" : "Limitations & conditions"}</h3>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink2">
                {isFa
                  ? "معامله ریسک دارد؛ عملکرد گذشته تضمین آینده نیست و نتایج بک‌تست با اجرای واقعی متفاوت است. فهرست کامل محدودیت‌های فنی محصول در مستندات انتشار درج می‌شود."
                  : "Trading carries risk. Past performance doesn't guarantee future results, and backtests are not live execution. The product's complete technical limitations ship with its release notes."}
              </p>
            </div>
          </Reveal>
        </div>

        {/* order / spec card */}
        <div className="lg:col-span-5">
          <div className="space-y-5 lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-line bg-card">
                <div className="border-b border-line bg-paper2 px-5 py-4 sm:px-7">
                  <h3 className="text-[14px] font-black text-ink">{isFa ? "مشخصات و ثبت درخواست" : "Specs & order request"}</h3>
                </div>
                <dl className="divide-y divide-linesoft px-5 sm:px-7">
                  {[
                    [isFa ? "پلتفرم" : "Platform", (product.platform === "tradingview-pine" ? (isFa ? "تریدینگ‌ویو — پاین‌اسکریپت" : "TradingView — Pine Script") : (isFa ? "متاتریدر — اکسپرت" : "MetaTrader — EA")), true],
                    [isFa ? "بازارها" : "Markets", product.markets.join(" · "), true],
                    [isFa ? "تایم‌فریم‌ها" : "Timeframes", product.timeframes.length ? product.timeframes.join(" · ") : isFa ? "هنگام انتشار" : "At release", false],
                    [isFa ? "نوع مجوز" : "License", c.license, false],
                    [isFa ? "قیمت" : "Price", product.priceIRT ? `${product.priceIRT.toLocaleString("fa-IR")} ${isFa ? "تومان" : "IRT"}` : isFa ? "هنگام انتشار اعلام می‌شود" : "Announced at release", false],
                    [isFa ? "وضعیت" : "Status", c.tagline, false],
                  ].map(([k, v, ltr]) => (
                    <div key={k as string} className="flex items-center justify-between gap-4 py-3.5">
                      <dt className="shrink-0 text-[11.5px] text-mute">{k}</dt>
                      <dd className="min-w-0 break-words text-end text-[12px] font-bold text-ink sm:text-[12.5px]" dir={ltr ? "ltr" : undefined}>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                  <a
                    href="https://t.me/asadzadeh_ali"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-acc text-[13px] font-bold text-onacc transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <Send size={14} className="rtl:-scale-x-100" />
                    {isFa ? "ثبت درخواست از طریق تلگرام" : "Request via Telegram"}
                  </a>
                  <p className="mt-3.5 text-center text-[10.5px] leading-relaxed text-mute">
                    {isFa
                      ? "امکان پرداخت خودکار پس از اتصال درگاه رسمی فعال می‌شود؛ سفارش‌ها فعلاً با گفت‌وگوی مستقیم ثبت می‌شوند."
                      : "Automated checkout activates once the official gateway is connected; orders are currently placed via direct conversation."}
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <Link to="/trading" className="group flex items-center gap-2 text-[13px] font-bold text-ink2 transition-colors hover:text-acc">
                <Arrow size={15} className="rtl:rotate-180" />
                <span className="link-line">{isFa ? "بازگشت به محصولات" : "Back to products"}</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
