import { ArrowUpLeft, ArrowUpRight, BookOpenText } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { ArticleArt, PageHead } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { articles, readingTime } from "@/data/articles";
import { breadcrumbLd, Seo } from "@/seo";

function formatDate(iso: string, lang: "fa" | "en") {
  return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export default function ArticlesPage() {
  const { isFa, lang } = useApp();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const [featured, ...rest] = articles;

  return (
    <>
      <Seo
        meta={{
          path: "/articles",
          titleFa: "مقالات — علی اسدزاده",
          titleEn: "Articles — Ali Asadzadeh",
          descFa: "مقالات تخصصی درباره استراتژی‌های معاملاتی، مدیریت ریسک و Pine Script؛ نوشته علی اسدزاده.",
          descEn: "Technical articles on trading strategies, risk management and Pine Script — by Ali Asadzadeh.",
          jsonLd: [breadcrumbLd([
            { name: isFa ? "خانه" : "Home", path: "/" },
            { name: isFa ? "مقالات" : "Articles", path: "/articles" },
          ])],
        }}
      />
      <PageHead
        kicker={isFa ? "مقالات" : "Articles"}
        kickerEn="JOURNAL"
        title={isFa ? "یادداشت‌های تخصصی با محتوای واقعی." : "Technical notes with real substance."}
        lede={isFa
          ? "محور فعلاً ابزارسازی معاملاتی است: از ارزیابی استراتژی و مدیریت ریسک تا Pine Script. هر مقاله کامل، مستقل و بدون تکرار کلیدواژه نوشته شده."
          : "The current focus is trading tooling — from strategy evaluation and risk management to Pine Script. Each piece is complete, independent and free of keyword stuffing."}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8" aria-label={isFa ? "فهرست مقالات" : "Article list"}>
        {/* featured */}
        <Reveal>
          <Link
            to={`/articles/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-line bg-card transition-all duration-500 hover:border-acc/35 hover:shadow-lift lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <ArticleArt kind={featured.cover} className="h-full min-h-56 rounded-none border-0 lg:border-e lg:border-line" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-mute">
                <span className="rounded-full bg-acc px-3 py-1 font-bold text-onacc">{isFa ? "مقاله شاخص" : "Featured"}</span>
                <span className="rounded-full bg-mintfill px-3 py-1 font-bold text-acc">{featured.category[lang]}</span>
                <time dateTime={featured.dateISO}>{formatDate(featured.dateISO, lang)}</time>
                <span className="font-en inline-flex items-center gap-1" dir="ltr">
                  <BookOpenText size={11} />
                  {readingTime(featured, lang)} min
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-black leading-[1.6] tracking-tight text-ink transition-colors group-hover:text-acc sm:text-3xl sm:leading-[1.6]">
                {featured[lang].title}
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-ink2">{featured[lang].excerpt}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-acc">
                <span className="link-line">{isFa ? "خواندن مقاله" : "Read the article"}</span>
                <Arrow size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* list */}
        <div className="mt-6 space-y-5">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={0.08 + i * 0.06}>
              <Link
                to={`/articles/${a.slug}`}
                className="group grid gap-6 rounded-3xl border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-acc/35 hover:shadow-soft sm:grid-cols-12 sm:items-center sm:p-7"
              >
                <div className="sm:col-span-3">
                  <ArticleArt kind={a.cover} className="aspect-[16/9]" />
                </div>
                <div className="sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-mute">
                    <span className="rounded-full bg-mintfill px-2.5 py-0.5 font-bold text-acc">{a.category[lang]}</span>
                    <time dateTime={a.dateISO}>{formatDate(a.dateISO, lang)}</time>
                    <span className="font-en" dir="ltr">{readingTime(a, lang)} min read</span>
                  </div>
                  <h2 className="mt-3 text-[17px] font-black leading-[1.7] tracking-tight text-ink transition-colors group-hover:text-acc sm:text-lg">
                    {a[lang].title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink2">{a[lang].excerpt}</p>
                </div>
                <div className="hidden justify-end sm:col-span-2 sm:flex">
                  <span className="flex size-11 items-center justify-center rounded-full border border-line text-mute transition-all duration-300 group-hover:border-acc group-hover:bg-acc group-hover:text-onacc">
                    <Arrow size={17} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 border-t border-line pt-6 text-[12px] leading-relaxed text-mute">
            {isFa
              ? "مقالات به مرور و با تمرکز بر کیفیت بیشتر می‌شوند؛ موضوعات بعدی: اتوماسیون معاملات، طراحی ابزارهای تحلیلی و تجربه‌های توسعه وب فارسی."
              : "The journal grows over time with a quality-first focus; upcoming topics: trade automation, analytical tool design and Persian web development experience."}
          </p>
        </Reveal>
      </section>
    </>
  );
}
