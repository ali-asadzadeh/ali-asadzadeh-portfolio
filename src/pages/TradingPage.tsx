import { AlertTriangle, ArrowUpLeft, ArrowUpRight, FileText, Hourglass, Send, ShieldCheck, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { CandleCard } from "@/components/mockups";
import { Reveal } from "@/components/primitives";
import { Bento, BentoCell, CellLabel, EditorialHead } from "@/components/bento";
import { PageHead } from "@/components/page-bits";
import { tradingProducts, upcomingMetaTrader } from "@/data/products";
import { breadcrumbLd, Seo } from "@/seo";
import { faDigits } from "@/utils/digits";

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
          descFa: "ابزارها و استراتژی‌های معاملاتی توسعه‌یافته با پاین‌اسکریپت و متاتریدر؛ با مستندات شفاف، منطق مشخص و سلب مسئولیت کامل.",
          descEn: "Trading strategies and tools built with Pine Script and MetaTrader — documented logic, clear licensing, and honest risk disclosure.",
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "استراتژی‌های معاملاتی" : "Trading", path: "/trading" },
          ])],
        }}
      />
      {/* hero */}
      <div className="relative overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <PageHead
            index="06"
            kicker={isFa ? "فروشگاه استراتژی‌ها" : "Strategy store"}
            kickerEn="TRADING PRODUCTS"
            title={isFa ? "ابزارها و استراتژی‌هایی برای تصمیم‌گیری ساختارمندتر در بازار." : "Tools and strategies for more structured market decisions."}
            lede={isFa
              ? "در این بخش، استراتژی‌ها و ابزارهای معاملاتی توسعه‌یافته را با جزئیات، منطق عملکرد و شرایط استفاده معرفی می‌کنم — بدون وعده‌ی سود یا درآمد تضمینی."
              : "This is where I publish the trading tools I build: strategies and utilities with documented logic, stated conditions of use, and a strict no-profit-promises policy."}
          />

          <Bento className="mt-12 sm:mt-14">
            <BentoCell span={7} tone="deep" className="justify-between p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <CellLabel tone="mint">{isFa ? "بیت‌کوین/تتر · اکسپرت" : "BTC/USDT · EA"}</CellLabel>
                <span className="font-en rounded-full bg-white/10 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.18em] text-mint">{isFa ? "منطق زنده" : "LIVE LOGIC"}</span>
              </div>
              <div className="mt-6">
                <CandleCard className="!rotate-0" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4">
                {[
                  { k: isFa ? "قواعد ورود" : "Entry rules", v: "3" },
                  { k: isFa ? "مدیریت ریسک" : "Risk rules", v: "2" },
                  { k: isFa ? "بک‌تست" : "Backtests", v: isFa ? "۱٬۲۴۰" : "1,240" },
                ].map((m) => (
                  <span key={m.k} className="flex items-baseline gap-2">
                    <span className="tabular font-en text-[15px] font-bold text-mint">{m.v}</span>
                    <span className="text-[11px] text-mint/60">{m.k}</span>
                  </span>
                ))}
              </div>
            </BentoCell>
            <BentoCell span={5} className="justify-between p-5 sm:p-6">
              <div>
                <CellLabel>{isFa ? "اصول انتشار" : "Publishing principles"}</CellLabel>
                <p className="mt-3 text-[13.5px] leading-[1.9] text-ink2">
                  {isFa
                    ? "هر ابزار با مستندات کامل، شرایط استفاده و سلب مسئولیت منتشر می‌شود. اگر چیزی هنوز آماده نیست، همین‌جا صادقانه اعلام می‌شود."
                    : "Every tool ships with full documentation, terms of use and a risk disclaimer. If something isn't ready yet, it says so — right here."}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                  {[
                    { k: isFa ? "زبان" : "Language", v: isFa ? "پاین‌اسکریپت" : "Pine Script" },
                    { k: isFa ? "پلتفرم" : "Platform", v: isFa ? "تریدینگ‌ویو" : "TradingView" },
                  ].map((d) => (
                    <div key={d.k} className="bg-paper2 px-3 py-2.5">
                      <dt className="text-[10px] text-mute">{d.k}</dt>
                      <dd className="font-en mt-0.5 text-[11.5px] font-bold text-ink" dir="ltr">{d.v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-line pt-4 sm:grid-cols-3">
                {[
                  { icon: FileText, fa: "مستندات کامل", en: "Full documentation" },
                  { icon: ShieldCheck, fa: "مجوز شفاف", en: "Clear licensing" },
                  { icon: Wallet, fa: "بدون وعده‌ی سود", en: "No profit promises" },
                ].map((f) => (
                  <li key={f.en} className="flex items-center gap-2 text-[11.5px] font-bold leading-snug text-ink2">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-mintfill text-acc">
                      <f.icon size={12} />
                    </span>
                    {isFa ? f.fa : f.en}
                  </li>
                ))}
                </ul>
                <div className="mt-5 border-t border-line pt-4">
                  <CellLabel>{isFa ? "در مسیر انتشار" : "Release path"}</CellLabel>
                  <ol className="mt-3 space-y-2">
                    {[
                      { fa: "توسعه و بک‌تست", en: "Build & backtest" },
                      { fa: "مستندسازی و قیمت‌گذاری", en: "Document & price" },
                    ].map((st, si) => (
                      <li key={st.en} className="flex items-center gap-2.5 text-[11.5px] text-ink2">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-line bg-paper2 text-[9.5px] font-bold text-mute">{si + 1}</span>
                        {isFa ? st.fa : st.en}
                        <span className="ms-auto h-px flex-1 bg-line/60" aria-hidden />
                        <Hourglass size={10} className="shrink-0 text-mute" />
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-amber-500/[0.08] p-3 text-[11.5px] leading-relaxed text-ink2">
                <AlertTriangle size={13} className="mt-0.5 shrink-0 text-gold" />
                {isFa ? "معامله ریسک دارد؛ هیچ نتیجه‌ای تضمین‌شده نیست." : "Trading carries risk; no outcome is guaranteed."}
              </p>
            </BentoCell>
          </Bento>
        </div>
      </div>

      {/* products */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8" aria-label={isFa ? "محصولات" : "Products"}>
        <Reveal>
          <EditorialHead
            kicker={isFa ? "محصولات" : "Products"}
            kickerEn="CATALOG"
            title={isFa ? "استراتژی‌ها و ابزارهای آمادهٔ انتشار یا منتشرشده." : "Strategies and tools — released, or nearly there."}
            lede={isFa ? "هر محصول با مستندات و شرایط استفاده‌ی مشخص؛ بدون قفل پنهان." : "Each product with documented logic and clear terms — no hidden locks."}
          />
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {tradingProducts.map((p, i) => {
            const c = isFa ? p.fa : p.en;
            return (
              <Reveal key={p.slug} delay={i * 0.08}>
                <article className="bento-card group relative flex h-full flex-col overflow-hidden p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 rounded-full bg-mintfill px-3.5 py-1.5 text-[11px] font-bold text-acc">
                      <Hourglass size={12} />
                      {c.tagline}
                    </span>
                    <span className="font-en rounded-md border border-line px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-mute" dir="ltr">
                      {p.platform === "tradingview-pine" ? (isFa ? "تریدینگ‌ویو · پاین‌اسکریپت" : "TradingView · Pine Script") : (isFa ? "متاتریدر · اکسپرت" : "MetaTrader · EA")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-black tracking-tight text-ink sm:text-2xl">{c.name}</h3>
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
                  <span className="font-en text-[10px] font-bold tracking-[0.2em] text-fresh">{isFa ? `مرحله ${faDigits(i + 1)}` : `STEP ${i + 1}`}</span>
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
