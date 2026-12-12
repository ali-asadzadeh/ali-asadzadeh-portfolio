import { AlertTriangle, ArrowUpLeft, ArrowUpRight, FileText, Hourglass, Send, ShieldCheck, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { CandleCard } from "@/components/mockups";
import { Reveal } from "@/components/primitives";
import { tradingProducts, upcomingMetaTrader } from "@/data/products";
import { breadcrumbLd, Seo } from "@/seo";

export default function TradingPage() {
  const { isFa } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <Seo
        meta={{
          path: "/trading",
          titleFa: "استراتژی‌های معاملاتی — علی اسدزاده",
          titleEn: "Trading Tools & Strategies — Ali Asadzadeh",
          descFa: "ابزارها و استراتژی‌های معاملاتی توسعه‌یافته با Pine Script و MetaTrader؛ با مستندات شفاف، منطق مشخص و سلب مسئولیت کامل.",
          descEn: "Trading strategies and tools built with Pine Script and MetaTrader — documented logic, clear licensing, and honest risk disclosure.",
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "استراتژی‌های معاملاتی" : "Trading", path: "/trading" },
          ])],
        }}
      />
      {/* hero */}
      <div className="relative overflow-x-clip bg-forest pb-16 pt-28 text-[#ECF3EC] sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -top-32 start-1/4 size-[480px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, rgba(57,169,130,0.55), transparent 60%)" }} aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-mint" aria-hidden />
                <span className="text-sm font-bold text-mint">{isFa ? "فروشگاه استراتژی‌ها" : "Strategy store"}</span>
                <span className="font-en text-[10px] font-medium uppercase tracking-[0.22em] text-mint/70">TRADING PRODUCTS</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 text-balance text-4xl font-black leading-[1.4] tracking-tight text-[#F2F7F2] sm:text-5xl">
                {isFa ? "ابزارها و استراتژی‌هایی برای تصمیم‌گیری ساختارمندتر در بازار." : "Tools and strategies for more structured market decisions."}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#A9C0B3]">
                {isFa
                  ? "در این بخش، استراتژی‌ها و ابزارهای معاملاتی توسعه‌یافته را با جزئیات، منطق عملکرد و شرایط استفاده معرفی می‌کنم — بدون وعده‌ی سود یا درآمد تضمینی."
                  : "This is where I publish the trading tools I build: strategies and utilities with documented logic, stated conditions of use, and a strict no-profit-promises policy."}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-6">
                {[
                  { icon: FileText, fa: "مستندات کامل", en: "Full documentation" },
                  { icon: ShieldCheck, fa: "مجوز شفاف", en: "Clear licensing" },
                  { icon: Wallet, fa: "بدون وعده‌ی سود", en: "No profit promises" },
                ].map((f) => (
                  <span key={f.en} className="flex items-center gap-2 text-[12.5px] font-bold text-mint/85">
                    <f.icon size={15} className="text-fresh" />
                    {isFa ? f.fa : f.en}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <CandleCard className="rotate-[1.2deg]" />
          </Reveal>
        </div>
      </div>

      {/* products */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8" aria-label={isFa ? "محصولات" : "Products"}>
        <Reveal>
          <h2 className="flex items-center gap-4 text-2xl font-black tracking-tight text-ink">
            {isFa ? "محصولات" : "Products"}
            <span className="h-px flex-1 bg-line" aria-hidden />
            <span className="font-en text-[10px] font-semibold uppercase tracking-[0.24em] text-mute">CATALOG</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {tradingProducts.map((p, i) => {
            const c = isFa ? p.fa : p.en;
            return (
              <Reveal key={p.slug} delay={i * 0.08}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-500 hover:border-acc/35 hover:shadow-soft sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 rounded-full bg-mintfill px-3.5 py-1.5 text-[11px] font-bold text-acc">
                      <Hourglass size={12} />
                      {c.tagline}
                    </span>
                    <span className="font-en rounded-md border border-line px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-mute" dir="ltr">
                      {p.platform === "tradingview-pine" ? "TradingView · Pine Script" : "MetaTrader · EA"}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-black tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink2">{c.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[12.5px] text-ink2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fresh" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-center">
                    <div className="min-w-0 bg-paper px-2 py-3 sm:px-3">
                      <div className="text-[10px] text-mute">{isFa ? "بازارها" : "Markets"}</div>
                      <div className="font-en mt-0.5 break-words text-[11px] font-bold text-ink sm:text-[11.5px]" dir="ltr">{p.markets.join(" · ")}</div>
                    </div>
                    <div className="min-w-0 bg-paper px-2 py-3 sm:px-3">
                      <div className="text-[10px] text-mute">{isFa ? "تایم‌فریم‌ها" : "Timeframes"}</div>
                      <div className="mt-0.5 break-words text-[11px] font-bold text-ink sm:text-[11.5px]">
                        {p.timeframes.length ? p.timeframes.join(" · ") : isFa ? "هنگام انتشار" : "At release"}
                      </div>
                    </div>
                    <div className="min-w-0 bg-paper px-2 py-3 sm:px-3">
                      <div className="text-[10px] text-mute">{isFa ? "مجوز" : "License"}</div>
                      <div className="mt-0.5 break-words text-[11px] font-bold text-ink sm:text-[11.5px]">{c.license}</div>
                    </div>
                    <div className="min-w-0 bg-paper px-2 py-3 sm:px-3">
                      <div className="text-[10px] text-mute">{isFa ? "قیمت" : "Price"}</div>
                      <div className="mt-0.5 break-words text-[11px] font-bold text-ink sm:text-[11.5px]">
                        {p.priceIRT ? `${p.priceIRT.toLocaleString("fa-IR")} ${isFa ? "تومان" : "IRT"}` : isFa ? "هنگام انتشار" : "At release"}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/trading/${p.slug}`}
                      className="group/l inline-flex h-11 items-center gap-2 rounded-full bg-acc px-6 text-[13px] font-bold text-onacc transition-transform duration-300 hover:scale-[1.03]"
                    >
                      {isFa ? "مشاهده جزئیات" : "View details"}
                      <Arrow size={14} className="transition-transform duration-300 group-hover/l:-translate-y-0.5" />
                    </Link>
                    <span className="text-[11px] text-mute">
                      {isFa ? "امکان خرید پس از انتشار فعال می‌شود." : "Purchasing activates after release."}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* MetaTrader upcoming */}
          <Reveal delay={0.16}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-line bg-paper2 p-6 sm:p-8">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_70%_20%,black,transparent)]" aria-hidden />
              <div className="relative">
                <span className="flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[11px] font-bold text-mute">
                  <Hourglass size={12} />
                  {isFa ? upcomingMetaTrader.fa.tagline : upcomingMetaTrader.en.tagline}
                </span>
                <h3 className="mt-7 text-2xl font-black tracking-tight text-ink">
                  {isFa ? upcomingMetaTrader.fa.name : upcomingMetaTrader.en.name}
                </h3>
                <p className="mt-4 text-[13.5px] leading-relaxed text-ink2">
                  {isFa ? upcomingMetaTrader.fa.desc : upcomingMetaTrader.en.desc}
                </p>
                <div className="mt-6 border-t border-line pt-5 text-[12px] text-mute">
                  {isFa
                    ? "برای اطلاع از انتشار محصولات، از طریق تلگرام در تماس باشید."
                    : "Stay in touch via Telegram to hear about product releases."}
                </div>
                <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="group mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-acc">
                  <Send size={14} className="rtl:-scale-x-100" />
                  <span className="link-line">{isFa ? "اعلام علاقه در تلگرام" : "Express interest on Telegram"}</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        {/* how ordering works */}
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-line bg-card p-6 sm:mt-16 sm:p-10">
            <h2 className="text-xl font-black tracking-tight text-ink">
              {isFa ? "فرآیند ثبت درخواست و خرید" : "How ordering works"}
            </h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-3">
              {[
                { n: "۱/۱", fa: "ارسال درخواست از طریق تلگرام با نام محصول", en: "Send a Telegram message naming the product" },
                { n: "۲/۲", fa: "دریافت مستندات، شرایط مجوز و هماهنگی جزئیات", en: "Get the docs and license terms, settle the details" },
                { n: "۳/۳", fa: "پرداخت و تحویل فایل‌ها به‌همراه راهنمای نصب", en: "Payment, delivery and the setup guide" },
              ].map((s, i) => (
                <div key={s.en} className="relative">
                  <span className="font-en text-[10px] font-bold tracking-[0.2em] text-fresh">STEP {i + 1}</span>
                  <p className="mt-2.5 text-[13.5px] font-medium leading-relaxed text-ink">{isFa ? s.fa : s.en}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 border-t border-line pt-5 text-[11.5px] leading-relaxed text-mute">
              {isFa
                ? "توجه: تا راه‌اندازی درگاه پرداخت رسمی، سفارش‌ها از طریق گفت‌وگوی مستقیم ثبت می‌شوند و هیچ پرداخت خودکاری در این صفحه انجام نمی‌گیرد. قیمت نهایی، نوع مجوز و وضعیت سفارش پس از اتصال درگاه از سمت سرور مدیریت خواهد شد."
                : "Heads-up: until an official payment gateway goes live, orders are placed through direct conversation — nothing on this page processes a payment. Final prices, licenses and order status will be server-managed at that point."}
            </p>
          </div>
        </Reveal>

        {/* disclaimer */}
        <Reveal delay={0.12}>
          <div className="mt-8 rounded-3xl border border-gold/30 bg-gold/[0.06] p-6 sm:mt-10 sm:p-10" role="note" aria-label={isFa ? "سلب مسئولیت" : "Disclaimer"}>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <AlertTriangle size={18} />
              </span>
              <h2 className="text-lg font-black tracking-tight text-ink">
                {isFa ? "سلب مسئولیت معاملاتی" : "Trading disclaimer"}
              </h2>
            </div>
            <ul className="mt-6 grid gap-3 text-[13px] leading-relaxed text-ink2 sm:grid-cols-2">
              {(isFa
                ? [
                    "معامله در بازارهای مالی ریسک ذاتی دارد و امکان از دست رفتن بخشی یا تمام سرمایه وجود دارد.",
                    "عملکرد گذشته — از جمله نتایج بک‌تست — تضمین‌کننده‌ی نتایج آینده نیست.",
                    "نتایج بک‌تست الزاماً با نتایج معاملات واقعی برابر نیست؛ لغزش قیمت، کارمزد و شرایط نقدشوندگی متفاوت‌اند.",
                    "پیش از استفاده از هر ابزار، مستندات، محدودیت‌ها و شرایط استفاده را کامل مطالعه کنید.",
                    "هیچ سود، بازده یا نتیجه‌ی مشخصی تضمین نمی‌شود و مسئولیت تصمیم‌های معاملاتی با کاربر است.",
                    "محتوای این بخش آموزشی و معرفی محصول است و مشاوره‌ی سرمایه‌گذاری محسوب نمی‌شود.",
                  ]
                : [
                    "Trading financial markets carries inherent risk; you may lose part or all of your capital.",
                    "Past performance — including backtest results — does not guarantee future results.",
                    "Backtest outcomes don't necessarily equal live trading results; slippage, fees and liquidity differ.",
                    "Before using any tool, read its documentation, limitations and conditions of use in full.",
                    "No profit, return or specific outcome is guaranteed; trading decisions remain the user's responsibility.",
                    "This section is educational/product content and does not constitute investment advice.",
                  ]
              ).map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
