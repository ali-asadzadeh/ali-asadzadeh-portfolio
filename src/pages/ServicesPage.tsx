import { useApp } from "@/app-context";
import { CraftIcon } from "@/components/CraftIcon";
import { PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { services } from "@/data/services";
import { breadcrumbLd, Seo } from "@/seo";

export default function ServicesPage() {
  const { isFa } = useApp();

  return (
    <>
      <Seo
        meta={{
          path: "/services",
          titleFa: "خدمات — علی اسدزاده",
          titleEn: "Services — Ali Asadzadeh",
          descFa: "خدمات طراحی و توسعه وب: سایت و فروشگاه اینترنتی، رابط کاربری، بک‌اند لاراول، سئوی فنی، اتوماسیون و ربات‌های پیام‌رسان.",
          descEn: "Web design & development services: websites, e-commerce, UI engineering, Laravel backend, technical SEO, automation and messaging bots.",
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "خدمات" : "Services", path: "/services" },
          ])],
        }}
      />
      <PageHead
        kicker={isFa ? "خدمات" : "Services"}
        kickerEn="WHAT I OFFER"
        title={isFa ? "کاری که می‌توانم برای شما انجام دهم" : "What I can do for you"}
        lede={isFa
          ? "هر خدمت با جزئیات کامل معرفی شده: ارزش، فناوری‌ها و مخاطب مناسب. بدون قیمت‌گذاری ساختگی و وعده‌ی غیرواقعی — برای شناخت دقیق، مستقیم گفت‌وگو می‌کنیم."
          : "Every service is presented with its value, technologies and ideal audience. No fake pricing or unrealistic promises — for specifics, we talk directly."}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20" aria-label={isFa ? "فهرست خدمات" : "Service list"}>
        <div className="space-y-5">
          {services.map((s, i) => {
            const c = isFa ? s.fa : s.en;
            return (
              <Reveal key={s.id} delay={Math.min(i * 0.04, 0.2)}>
                <article className="group grid gap-6 rounded-3xl border border-line bg-card p-7 transition-all duration-500 hover:border-acc/35 hover:shadow-soft sm:p-9 lg:grid-cols-12">
                  <div className="flex items-start gap-5 lg:col-span-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mintfill text-acc transition-transform duration-500 group-hover:rotate-6">
                      <CraftIcon name={s.icon} size={22} />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-en text-[10px] font-bold tracking-[0.2em] text-mute">0{i + 1}</span>
                        <span className="font-en text-[8.5px] font-semibold uppercase tracking-[0.22em] text-acc" dir="ltr">{c.en}</span>
                      </div>
                      <h2 className="mt-2 text-xl font-black leading-[1.5] tracking-tight text-ink">{c.title}</h2>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-[13.5px] leading-relaxed text-ink2">{c.desc}</p>
                    <p className="mt-3 border-s-2 border-fresh ps-4 text-[13px] leading-relaxed text-ink">
                      <span className="font-black">{isFa ? "ارزش خدمت: " : "Value: "}</span>
                      {c.value}
                    </p>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-mute">
                      <span className="font-bold text-ink2">{isFa ? "مناسب برای: " : "Best for: "}</span>
                      {c.audience}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between border-t border-line pt-5 lg:col-span-3 lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      {c.tech.map((t) => (
                        <span key={t} className="font-en rounded-full border border-linesoft bg-paper px-2.5 py-1 text-[10px] font-semibold text-ink2" dir="auto">{t}</span>
                      ))}
                    </div>
                    <a
                      href="https://t.me/asadzadeh_ali"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex h-10 items-center gap-2 self-start rounded-full border border-acc/30 px-5 text-[12px] font-bold text-acc transition-all duration-300 hover:bg-acc hover:text-onacc"
                    >
                      <CraftIcon name="contact" size={13} />
                      {isFa ? "سفارش این خدمت" : "Order this service"}
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-dashed border-line bg-paper2 p-7 text-center sm:p-9">
            <p className="mx-auto max-w-lg text-[13.5px] leading-relaxed text-ink2">
              {isFa
                ? "ترکیب خاصی در ذهن دارید که در این فهرست نیست؟ بخش زیادی از کارهای من دقیقاً از همین گفت‌وگوهای باز شروع شده‌اند."
                : "Have a specific combination in mind that isn't on this list? Much of my work has started from exactly this kind of open conversation."}
            </p>
            <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="link-line mt-4 inline-block text-[13px] font-bold text-acc">
              {isFa ? "گفت‌وگو در تلگرام" : "Talk on Telegram"}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
