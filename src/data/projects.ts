export interface ProjectContent {
  title: string;
  tag: string;
  summary: string;
  challenge: string;
  approach: string;
  scopes: string[];
  stack: string[];
}

export interface Project {
  slug: string;
  year: string;
  status: "live" | "wip";
  liveUrl: string;
  fa: ProjectContent;
  en: ProjectContent;
}

export const projects: Project[] = [
  {
    slug: "cafshan",
    year: "1404",
    status: "live",
    liveUrl: "https://01a1b713-1cb2-7fe7-b326-017ccdd0376a.arena.site/",
    fa: {
      title: "کافشان",
      tag: "فروشگاه اینترنتی — زعفران، زرشک و عناب خراسان جنوبی",
      summary:
        "فروشگاه آنلاین محصولات اصیل خراسان جنوبی؛ یک تجربه خرید فارسی و راست‌به‌چپ که اصالت محصول و سادگی مسیر خرید را هم‌زمان حفظ می‌کند.",
      challenge:
        "چالش اصلی، انتقال حس «اصالت و محلی بودن» به یک رابط دیجیتال بود؛ بدون اینکه مسیر خرید شلوغ شود یا کاربر میان موج تزئینات گم شود. محصولاتی مثل زعفران نیاز به اعتمادسازی بصری دارند و هم‌زمان فروشگاه باید روی موبایل — جایی که بیشتر خریدها اتفاق می‌افتد — بی‌نقص کار کند.",
      approach:
        "رابط به‌صورت کاملاً فارسی و راست‌چین طراحی شد؛ با سیستم کارت محصول یکدست، دسته‌بندی شفاف، تمرکز بر تصویر و نام محصول، و تم روشن و تاریک با هویت بصری یکپارچه. جزئیات بصری — از گوشه‌های گرد تا رنگ‌های گرم محصولی — برای انتقال حس کیفیت و اصالت انتخاب شدند.",
      scopes: [
        "طراحی تجربه و رابط فروشگاهی فارسی، کاملاً راست‌چین",
        "طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ",
        "ساختار دسته‌بندی و سیستم کارت محصول",
        "طراحی تم روشن و تاریک با هویت یکپارچه",
        "معماری اجزای رابط کاربری قابل استفاده مجدد",
        "جزئیات بصری اختصاصی و میکرواینتریکشن‌ها",
      ],
      stack: ["ری‌اکت", "تیلویند سی‌اس‌اس", "طراحی راست‌چین", "سیستم طراحی"],
    },
    en: {
      title: "Cafshan",
      tag: "Online store — saffron, barberry & jujube of South Khorasan",
      summary:
        "An e-commerce storefront for South Khorasan's signature goods — saffron, barberry and jujube — built as a fully Persian, RTL-first shopping experience.",
      challenge:
        "The tension in the brief: bring the warmth and provenance of local sourcing into a digital interface without cluttering the path to purchase. Premium goods like saffron sell on trust — and on mobile, where most buying happens, trust is earned in milliseconds.",
      approach:
        "The store was designed RTL from day one: a consistent product-card system, an obvious category structure, photography-forward presentation, and matching light & dark themes. Every detail — corner radii, the warm product palette — exists to make quality feel tangible.",
      scopes: [
        "Fully RTL Persian storefront UX & UI design",
        "Responsive design across mobile, tablet and desktop",
        "Category structure and product card system",
        "Coherent light & dark theme design",
        "Reusable UI component architecture",
        "Bespoke visual details and micro-interactions",
      ],
      stack: ["React", "Tailwind CSS", "RTL Design", "Design System"],
    },
  },
];

export const worksSeoMeta = {
  path: "/projects",
  titleFa: "نمونه‌کارها — علی اسدزاده",
  titleEn: "Projects — Ali Asadzadeh",
  descFa: "پروژه‌های منتخب علی اسدزاده؛ از فروشگاه اینترنتی کافشان تا محصولات دیجیتال در حال ساخت.",
  descEn: "Selected work by Ali Asadzadeh — including the Cafshan storefront and products currently in development.",
};
