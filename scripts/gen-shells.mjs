/**
 * Static SEO shells generator.
 *
 * The site is a client-rendered SPA, but search engines deserve more than a
 * single shared <head>. This script takes the built dist/index.html (which
 * already contains the entire app, inlined) and clones it once per route into
 * public/<route>/index.html with route-specific, REAL static metadata:
 * title, description, canonical, Open Graph, Twitter cards and JSON-LD.
 *
 * Vite copies public/ into dist/ on every build, so each build ships
 * crawlable per-route documents. Run after `vite build`:
 *
 *     node scripts/gen-shells.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE_URL = "https://aliasadzadeh.com"; // TODO: replace with the real production domain
const DIST = "dist/index.html";
const base = readFileSync(DIST, "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Every public route with its own Persian-first metadata. */
const routes = [
  {
    path: "/about",
    title: "درباره من — علی اسدزاده",
    desc: "مسیر حرفه‌ای علی اسدزاده در طراحی و توسعه محصولات دیجیتال؛ رویکرد، اصول کاری و مهارت‌ها.",
  },
  {
    path: "/services",
    title: "خدمات — علی اسدزاده",
    desc: "خدمات طراحی و توسعه وب: سایت و فروشگاه اینترنتی، رابط کاربری، بک‌اند لاراول، سئوی فنی، اتوماسیون و ربات‌های پیام‌رسان.",
  },
  {
    path: "/projects",
    title: "نمونه‌کارها — علی اسدزاده",
    desc: "پروژه‌های منتخب علی اسدزاده؛ از فروشگاه اینترنتی کافشان تا محصولات دیجیتال در حال ساخت.",
  },
  {
    path: "/projects/cafshan",
    title: "کافشان؛ مطالعه موردی فروشگاه اینترنتی — علی اسدزاده",
    desc: "مطالعه موردی فروشگاه کافشان: طراحی رابط فارسی RTL، واکنش‌گرا، سیستم کارت محصول و تم روشن و تاریک.",
  },
  {
    path: "/trading",
    title: "استراتژی‌های معاملاتی — علی اسدزاده",
    desc: "ابزارها و استراتژی‌های معاملاتی توسعه‌یافته با Pine Script و MetaTrader؛ با مستندات شفاف و سلب مسئولیت کامل.",
  },
  {
    path: "/trading/first-release",
    title: "اولین استراتژی منتشرشونده — علی اسدزاده",
    desc: "جزئیات اولین محصول معاملاتی: منطق عملکرد، بازارها، مجوز و شرایط استفاده — هنگام انتشار تکمیل می‌شود.",
  },
  {
    path: "/articles",
    title: "مقالات — علی اسدزاده",
    desc: "مقالات تخصصی درباره استراتژی‌های معاملاتی، مدیریت ریسک و Pine Script؛ نوشته علی اسدزاده.",
  },
  {
    path: "/articles/evaluating-trading-strategies",
    title: "چگونه یک استراتژی معاملاتی را ارزیابی کنیم؟ از بک‌تست تا اجرای واقعی — علی اسدزاده",
    desc: "ارزیابی شفاف استراتژی معاملاتی: تعریف قواعد، کیفیت داده، معیارهای درست، اورفیتینگ و فورواردتست.",
    type: "article",
    jsonld: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "چگونه یک استراتژی معاملاتی را ارزیابی کنیم؟ از بک‌تست تا اجرای واقعی",
      datePublished: "2025-11-18",
      dateModified: "2025-11-18",
      inLanguage: "fa",
      author: { "@type": "Person", name: "Ali Asadzadeh" },
    },
  },
  {
    path: "/articles/risk-management-in-trading",
    title: "مدیریت ریسک در معاملات؛ چرا کنترل ریسک از پیدا کردن نقطه ورود مهم‌تر است؟ — علی اسدزاده",
    desc: "ریسک هر معامله، نسبت ریسک به بازده، ریاضیات افت سرمایه، مدیریت حجم و خطاهای رایج مدیریت سرمایه.",
    type: "article",
    jsonld: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "مدیریت ریسک در معاملات؛ چرا کنترل ریسک از پیدا کردن نقطه ورود مهم‌تر است؟",
      datePublished: "2025-12-02",
      dateModified: "2025-12-02",
      inLanguage: "fa",
      author: { "@type": "Person", name: "Ali Asadzadeh" },
    },
  },
  {
    path: "/articles/pine-script-tradingview-guide",
    title: "آشنایی با Pine Script؛ چگونه ابزارها و استراتژی‌های معاملاتی بسازیم؟ — علی اسدزاده",
    desc: "آموزش Pine Script: ساختار اسکریپت، اندیکاتور در برابر استراتژی، داده‌های بازار، بک‌تست، هشدارها و محدودیت‌ها.",
    type: "article",
    jsonld: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "آشنایی با Pine Script؛ چگونه ابزارها و استراتژی‌های معاملاتی بسازیم؟",
      datePublished: "2025-12-16",
      dateModified: "2025-12-16",
      inLanguage: "fa",
      author: { "@type": "Person", name: "Ali Asadzadeh" },
    },
  },
  {
    path: "/contact",
    title: "تماس با من — علی اسدزاده",
    desc: "ارتباط با علی اسدزاده برای سفارش پروژه‌های طراحی و توسعه وب یا درخواست محصولات معاملاتی — از طریق تلگرام.",
  },
];

let count = 0;
for (const r of routes) {
  const url = `${SITE_URL}${r.path}`;
  let html = base
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${esc(r.desc)}" />`,
    )
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(r.desc)}" />`);

  const extra = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${r.type ?? "website"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.desc)}" />`,
  ];
  if (r.jsonld) {
    extra.push(`<script type="application/ld+json" id="route-jsonld">${JSON.stringify(r.jsonld)}</script>`);
  }
  html = html.replace("</head>", `${extra.join("\n    ")}\n  </head>`);

  const out = join("public", r.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}

console.log(`✓ generated ${count} SEO shells into public/`);

/* ------------------------------- sitemap.xml ------------------------------ */
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["/", ...routes.map((r) => r.path)]
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p}</loc>
    <changefreq>${p.startsWith("/articles/") ? "monthly" : "weekly"}</changefreq>
    <priority>${p === "/" ? "1.0" : p.split("/").length === 2 ? "0.8" : "0.6"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync("public/sitemap.xml", sitemap);

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
writeFileSync("public/robots.txt", robots);

console.log("✓ wrote public/sitemap.xml & public/robots.txt");
console.log("→ run `vite build` again so dist/ picks up the shells.");
