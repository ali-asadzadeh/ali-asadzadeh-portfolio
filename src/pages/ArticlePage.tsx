import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/app-context";
import { ArticleArt, Breadcrumbs } from "@/components/page-bits";
import { Reveal } from "@/components/primitives";
import { articles, getArticle, readingTime, type Block } from "@/data/articles";
import { articleLd, breadcrumbLd, personLd, Seo } from "@/seo";
import { cn } from "@/utils/cn";
import { CraftIcon } from "@/components/CraftIcon";
import { BrandMark } from "@/components/BrandMark";
import { faDigits } from "@/utils/digits";

function formatDate(iso: string, lang: "fa" | "en") {
  return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

function BlockRenderer({ b }: { b: Block }) {
  const { isFa } = useApp();
  switch (b.t) {
    case "lead":
      return (
        <p className="border-s-2 border-fresh ps-5 text-[16px] font-medium leading-[2.1] text-ink sm:text-[17px]">{b.x}</p>
      );
    case "h2":
      return (
        <h2 id={b.id} className="flex scroll-mt-28 items-baseline gap-3 pt-6 text-2xl font-black leading-[1.5] tracking-tight text-ink">
          <span className="h-2.5 w-2.5 shrink-0 translate-y-[-2px] rounded-[3px] bg-acc" aria-hidden />
          {b.x}
        </h2>
      );
    case "h3":
      return <h3 className="pt-3 text-lg font-black leading-[1.6] tracking-tight text-ink">{b.x}</h3>;
    case "p":
      return <p className="text-[15px] leading-[2.1] text-ink2">{b.x}</p>;
    case "list":
      return (
        <ul className="space-y-3">
          {b.items.map((it) => (
            <li key={it} className="flex items-start gap-3 text-[14.5px] leading-[1.95] text-ink2">
              <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-fresh" aria-hidden />
              {it}
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <div className="overflow-hidden rounded-2xl border border-mint/15 bg-[#081C15]" dir="ltr">
          <div className="flex items-center justify-between border-b border-mint/10 px-5 py-2.5">
            <span className="font-en text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6E8A7C]">{isFa ? "پاین ۵" : "Pine Script · v5"}</span>
            <span className="flex gap-1.5">
              <span className="size-2 rounded-full bg-[#E5645C]" />
              <span className="size-2 rounded-full bg-[#E0A94A]" />
              <span className="size-2 rounded-full bg-[#5FA57C]" />
            </span>
          </div>
          <pre className="font-en overflow-x-auto p-5 text-[12.5px] leading-[1.9] text-[#9DB9AB]">
            <code>{b.x}</code>
          </pre>
        </div>
      );
    case "note":
      return (
        <aside className="rounded-2xl border border-acc/25 bg-mintfill/60 p-6">
          <p className="text-[13px] font-black tracking-tight text-acc">{b.title}</p>
          <p className="mt-2 text-[14px] leading-[1.95] text-ink">{b.x}</p>
        </aside>
      );
    case "quote":
      return (
        <blockquote className="relative rounded-2xl border border-line bg-card p-7 text-center">
          <span className="absolute -top-4 start-6 bg-paper px-2 text-3xl font-black text-acc" aria-hidden>”</span>
          <p className="text-balance text-[15.5px] font-bold leading-[2] text-ink">{b.x}</p>
        </blockquote>
      );
  }
}

export default function ArticlePage() {
  const { slug } = useParams();
  const { isFa, lang } = useApp();
  const article = getArticle(slug ?? "");
  if (!article) return <Navigate to="/articles" replace />;

  const c = article[lang];
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const toc = c.blocks.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2");
  const mins = readingTime(article, lang);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);
  const articleRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(toc[0]?.id ?? "");

  useEffect(() => {
    const updateReadingState = () => {
      const body = articleRef.current;
      if (!body) return;
      const top = body.getBoundingClientRect().top + window.scrollY;
      const start = top - window.innerHeight * 0.22;
      const end = top + body.offsetHeight - window.innerHeight * 0.62;
      const value = Math.min(100, Math.max(0, ((window.scrollY - start) / Math.max(1, end - start)) * 100));
      setProgress(Math.round(value));

      const headings = [...body.querySelectorAll<HTMLElement>("h2[id]")];
      let current = headings[0]?.id ?? "";
      headings.forEach((heading) => {
        if (heading.getBoundingClientRect().top <= 190) current = heading.id;
      });
      setActiveSection(current);
    };

    updateReadingState();
    window.addEventListener("scroll", updateReadingState, { passive: true });
    window.addEventListener("resize", updateReadingState);
    return () => {
      window.removeEventListener("scroll", updateReadingState);
      window.removeEventListener("resize", updateReadingState);
    };
  }, [article.slug, lang]);

  const progressLabel = isFa ? `${progress.toLocaleString("fa-IR")}٪` : `${progress}%`;

  return (
    <>
      <Seo
        meta={{
          path: `/articles/${article.slug}`,
          titleFa: `${article.fa.title} — علی اسدزاده`,
          titleEn: `${article.en.title} — Ali Asadzadeh`,
          descFa: article.fa.excerpt,
          descEn: article.en.excerpt,
          type: "article",
          jsonLd: [
            personLd,
            articleLd({
              slug: article.slug,
              title: c.title,
              desc: c.excerpt,
              dateISO: article.dateISO,
              updatedISO: article.updatedISO,
              category: article.category[lang],
              lang,
            }),
            breadcrumbLd([
              { name: isFa ? "خانه" : "Home", path: "/" },
              { name: isFa ? "مقالات" : "Articles", path: "/articles" },
              { name: c.title, path: `/articles/${article.slug}` },
            ]),
          ],
        }}
      />

      {/* A persistent one-pixel reading rail above the floating navigation. */}
      <div className="fixed inset-x-0 top-0 z-[70] h-[3px] bg-line/50" role="progressbar" aria-label={isFa ? "پیشرفت مطالعه" : "Reading progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <div className="h-full bg-gradient-to-r from-acc via-fresh to-mint shadow-[0_0_10px_rgba(57,169,130,0.5)] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <header className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-40">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Breadcrumbs
              items={[
                { label: isFa ? "خانه" : "Home", to: "/" },
                { label: isFa ? "مقالات" : "Articles", to: "/articles" },
                { label: article.category[lang] },
              ]}
            />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[11.5px] text-mute">
              <span className="rounded-full bg-mintfill px-3 py-1 font-bold text-acc">{article.category[lang]}</span>
              <span>{isFa ? "نویسنده:" : "By"} <b className="text-ink2">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</b></span>
              <span aria-hidden>·</span>
              <time dateTime={article.dateISO}>
                {isFa ? "انتشار: " : "Published: "}{formatDate(article.dateISO, lang)}
              </time>
              {article.updatedISO !== article.dateISO && (
                <>
                  <span aria-hidden>·</span>
                  <time dateTime={article.updatedISO}>
                    {isFa ? "به‌روزرسانی: " : "Updated: "}{formatDate(article.updatedISO, lang)}
                  </time>
                </>
              )}
              <span className="font-en inline-flex items-center gap-1.5" dir="ltr">
                <CraftIcon name="articles" size={13} />
                {isFa ? `${faDigits(mins)} دقیقه مطالعه` : `${mins} min read`}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className={cn("mt-6 text-balance font-black leading-[1.55] tracking-tight text-ink", isFa ? "text-3xl sm:text-4xl" : "text-3xl sm:text-5xl sm:leading-[1.25]")}>
              {c.title}
            </h1>
          </Reveal>
        </div>
        <Reveal delay={0.18} className="mx-auto mt-12 max-w-4xl">
          <ArticleArt kind={article.cover} className="aspect-[21/9]" />
        </Reveal>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12">
        {/* TOC */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <nav className="rounded-2xl border border-line bg-card p-6" aria-label={isFa ? "فهرست مطالب" : "Table of contents"}>
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-[12px] font-black tracking-tight text-ink">
                    <CraftIcon name="articles" size={15} className="text-acc" />
                    {isFa ? "فهرست مطالب" : "Contents"}
                  </p>
                  <span className="font-en text-[11px] font-black text-acc" dir="ltr">{progressLabel}</span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-fresh transition-[width] duration-150" style={{ width: `${progress}%` }} />
                </div>
                <ul className="relative mt-5 space-y-2.5 ps-4">
                  <span className="absolute inset-y-0 start-0 w-px bg-line" aria-hidden />
                  <span className="absolute start-0 top-0 w-px bg-fresh transition-[height] duration-150" style={{ height: `${progress}%` }} aria-hidden />
                  {toc.map((h) => (
                    <li key={h.id} className="relative">
                      {activeSection === h.id && <span className="absolute -start-[18px] top-[0.7em] size-2 -translate-y-1/2 rounded-full border-2 border-card bg-fresh shadow-[0_0_0_2px_var(--mint-fill)]" aria-hidden />}
                      <a href={`#${h.id}`} className={cn("text-[12.5px] leading-relaxed transition-colors hover:text-acc", activeSection === h.id ? "font-black text-acc" : "text-mute")} aria-current={activeSection === h.id ? "location" : undefined}>
                        {h.x}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-5 rounded-2xl border border-acc/20 bg-mintfill/50 p-6">
                <p className="text-[12.5px] font-black text-ink">
                  {isFa ? "ابزارهای معاملاتی همین نویسنده" : "Trading tools by the author"}
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-ink2">
                  {isFa ? "استراتژی‌ها و ابزارهای توسعه‌یافته در فروشگاه استراتژی‌ها معرفی می‌شوند." : "Developed strategies and tools are presented in the strategy store."}
                </p>
                <Link to="/trading" className="group mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-acc">
                  <span className="link-line">{isFa ? "مشاهده" : "View"}</span>
                  <Arrow size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </aside>

        {/* body */}
        <article ref={articleRef} className="min-w-0 lg:col-span-7">
          <div className="space-y-7">
            {c.blocks.map((b, i) => (
              <BlockRenderer key={i} b={b} />
            ))}
          </div>

          {/* author line + related */}
          <div className="mt-14 flex items-center gap-4 border-t border-line pt-8">
            <BrandMark className="!size-11 rounded-full" />
            <div>
              <p className="text-[13.5px] font-black text-ink">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</p>
              <p className="text-[11.5px] text-mute">{isFa ? "توسعه‌دهنده وب و سازنده ابزارهای معاملاتی" : "Web developer & trading-tool builder"}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {related.map((a) => (
              <Link key={a.slug} to={`/articles/${a.slug}`} className="group rounded-2xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/40">
                <span className="text-[10px] font-bold text-mute">{isFa ? "مقاله مرتبط" : "Related"}</span>
                <p className="mt-2.5 text-[13.5px] font-black leading-[1.8] text-ink transition-colors group-hover:text-acc">{a[lang].title}</p>
              </Link>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
