import { useApp } from "@/app-context";
import { CraftIcon } from "@/components/CraftIcon";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { breadcrumbLd, Seo } from "@/seo";

export default function ContactPage() {
  const { isFa } = useApp();

  return (
    <>
      <Seo
        meta={{
          path: "/contact",
          titleFa: "تماس با من — علی اسدزاده",
          titleEn: "Contact — Ali Asadzadeh",
          descFa: "ارتباط با علی اسدزاده برای سفارش پروژه‌های طراحی و توسعه وب یا درخواست محصولات معاملاتی — از طریق تلگرام.",
          descEn: "Contact Ali Asadzadeh for web design & development projects or trading product inquiries — via Telegram.",
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "تماس با من" : "Contact", path: "/contact" },
          ])],
        }}
      />
      <PageHead
        index="05"
        kicker={isFa ? "تماس با من" : "Contact"}
        kickerEn="GET IN TOUCH"
        title={isFa ? "پروژه بعدی شما می‌تواند از اینجا شروع شود." : "Your next project can start right here."}
        lede={isFa
          ? "سریع‌ترین و مستقیم‌ترین راه ارتباط، تلگرام است؛ معمولاً خیلی زود پاسخ می‌دهم. کافیست بنویسید درباره چه چیزی صحبت کنیم."
          : "Telegram is the fastest route — I usually answer quickly. One sentence about what you need is enough to start."}
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20" aria-label={isFa ? "مسیرهای ارتباط" : "Channels"}>
        <div className="grid gap-5 lg:grid-cols-2">
          {/* web projects */}
          <Reveal>
            <a
              href="https://t.me/asadzadeh_ali"
              target="_blank"
              rel="noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-acc/40 hover:shadow-lift sm:p-10"
            >
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_85%_15%,black,transparent)]" aria-hidden />
              <span className="relative flex size-12 items-center justify-center rounded-2xl bg-mintfill text-acc transition-transform duration-500 group-hover:rotate-6">
                <CraftIcon name="frontend" size={23} />
              </span>
              <h2 className="relative mt-6 text-2xl font-black tracking-tight text-ink sm:mt-8">
                {isFa ? "سفارش پروژه وب" : "Web project requests"}
              </h2>
              <p className="relative mt-3 text-[14px] leading-relaxed text-ink2">
                {isFa
                  ? "وب‌سایت، فروشگاه اینترنتی، رابط کاربری، بک‌اند لاراول، سئو یا اتوماسیون — ایده‌تان را بگویید تا مسیر، زمان و شرایطش را با هم روشن کنیم."
                  : "Websites, stores, interfaces, Laravel backends, SEO, automation — bring the idea and we'll shape scope, timeline and terms together."}
              </p>
              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {(isFa ? ["وب‌سایت", "فروشگاه", "رابط کاربری", "سئو", "ربات"] : ["Website", "E-commerce", "UI", "SEO", "Bots"]).map((x) => (
                  <span key={x} className="rounded-full border border-linesoft bg-paper px-3 py-1 text-[11px] font-medium text-ink2">{x}</span>
                ))}
              </div>
              <span className="relative mt-9 inline-flex items-center gap-2 text-sm font-bold text-acc">
                <span className="link-line">{isFa ? "شروع گفت‌وگو در تلگرام" : "Start on Telegram"}</span>
                <CraftIcon name="contact" size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>

          {/* trading products */}
          <Reveal delay={0.08}>
            <a
              href="https://t.me/asadzadeh_ali"
              target="_blank"
              rel="noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-acc/25 bg-accdeep p-6 text-mint transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-10"
            >
              <div className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full opacity-25" style={{ background: "radial-gradient(circle, var(--mint), transparent 62%)" }} aria-hidden />
              <span className="relative flex size-12 items-center justify-center rounded-2xl bg-mint/15 text-mint transition-transform duration-500 group-hover:rotate-6">
                <CraftIcon name="trading" size={23} />
              </span>
              <h2 className="relative mt-6 text-2xl font-black tracking-tight text-[#F2F7F2] sm:mt-8">
                {isFa ? "درخواست محصولات معاملاتی" : "Trading product inquiries"}
              </h2>
              <p className="relative mt-3 text-[14px] leading-relaxed text-mint/75">
                {isFa
                  ? "برای اطلاع از انتشار استراتژی‌ها، شرایط مجوز، ثبت درخواست پیش‌خرید یا سفارش ابزار اختصاصی معاملاتی، همین‌جا در تماس باشید."
                  : "Release news, licensing terms, pre-orders, or a custom trading-tool commission — this is the right thread."}
              </p>
              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {(isFa ? ["پاین‌اسکریپت", "تریدینگ‌ویو", "متاتریدر", "اکسپرت"] : ["Pine Script", "TradingView", "MetaTrader", "EA"]).map((x) => (
                  <span key={x} className="font-en rounded-full border border-mint/20 px-3 py-1 text-[11px] font-medium text-mint/85" dir="ltr">{x}</span>
                ))}
              </div>
              <span className="relative mt-9 inline-flex items-center gap-2 text-sm font-bold text-mint">
                <span className="link-line">{isFa ? "ثبت درخواست در تلگرام" : "Request on Telegram"}</span>
                <CraftIcon name="contact" size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>
        </div>

        {/* direct identity card */}
        <Reveal delay={0.12}>
          <div className="relative mt-6 overflow-hidden rounded-3xl bg-forest p-8 text-[#ECF3EC] sm:p-12">
            <div className="dotgrid pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(rgba(185,228,208,0.35) 1px, transparent 1.4px)" }} aria-hidden />
            <div className="relative flex flex-wrap items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-fresh" />
                  <span className="text-[12px] font-bold text-mint">{isFa ? "خط مستقیم تلگرام" : "Direct Telegram line"}</span>
                </div>
                <p className="font-en mt-3 text-2xl font-black tracking-tight text-[#F2F7F2] sm:text-3xl" dir="ltr">
                  t.me/asadzadeh_ali
                </p>
                <p className="mt-3 max-w-md text-[13px] leading-relaxed text-mint/70">
                  {isFa
                    ? "پیام مستقیم، بدون واسطه و بدون فرم. برای هماهنگی و ارسال مدارک هم از همین مسیر استفاده می‌شود."
                    : "One direct line — no forms, no middlemen. Coordination and file handoff happen here too."}
                </p>
              </div>
              <a
                href="https://t.me/asadzadeh_ali"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-13 items-center gap-3 rounded-full bg-mint px-8 py-3.5 text-sm font-bold text-forest transition-transform duration-300 hover:scale-[1.04]"
              >
                <CraftIcon name="contact" size={18} />
                {isFa ? "گفت‌وگو در تلگرام" : "Chat on Telegram"}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
