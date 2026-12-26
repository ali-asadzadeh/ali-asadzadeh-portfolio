import type { CraftIconName } from "@/components/CraftIcon";

export interface Service {
  id: string;
  icon: CraftIconName;
  fa: {
    title: string;
    en: string;
    desc: string;
    value: string;
    audience: string;
    tech: string[];
  };
  en: {
    title: string;
    en: string;
    desc: string;
    value: string;
    audience: string;
    tech: string[];
  };
}

export const services: Service[] = [
  {
    id: "web",
    icon: "frontend",
    fa: {
      title: "طراحی و توسعه وب‌سایت",
      en: "WEB DESIGN & DEVELOPMENT",
      desc: "طراحی و توسعه کامل وب‌سایت‌های مدرن؛ از سایت‌های معرفی برند تا پلتفرم‌های تحت وب با معماری قابل توسعه.",
      value: "یک وب‌سایت خوب فقط ظاهر نیست؛ سرعت، ساختار درست و تجربه‌ای است که بازدیدکننده را به کاربر وفادار تبدیل می‌کند.",
      audience: "کسب‌وکارها، برندهای شخصی و تیم‌هایی که حضور آنلاین حرفه‌ای می‌خواهند.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Laravel"],
    },
    en: {
      title: "Website design & development",
      en: "WEB DESIGN & DEVELOPMENT",
      desc: "Full-cycle website design and development — from brand sites to business platforms, built to stay fast and maintainable.",
      value: "A website earns trust through speed, structure and restraint. I build all three in from day one.",
      audience: "Businesses and personal brands that need a site that carries its own weight.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Laravel"],
    },
  },
  {
    id: "shop",
    icon: "commerce",
    fa: {
      title: "توسعه فروشگاه اینترنتی",
      en: "E-COMMERCE DEVELOPMENT",
      desc: "طراحی و توسعه فروشگاه‌های اینترنتی با تمرکز بر سادگی مسیر خرید، اعتمادسازی و نمایش درست محصولات.",
      value: "هر اصطکاک در مسیر خرید یعنی مشتری از دست رفته؛ فروشگاه باید فروختن را ساده کند.",
      audience: "فروشندگان محصولات فیزیکی یا دیجیتال و برندهایی که می‌خواهند مستقیم بفروشند.",
      tech: ["Laravel", "Livewire", "WordPress", "MySQL"],
    },
    en: {
      title: "E-commerce development",
      en: "E-COMMERCE DEVELOPMENT",
      desc: "E-commerce builds focused on a short, trustworthy path from product to purchase.",
      value: "Every bit of friction at checkout is money left on the table — the store's job is to remove it.",
      audience: "Product sellers and brands that want to own their channel instead of renting a marketplace.",
      tech: ["Laravel", "Livewire", "WordPress", "MySQL"],
    },
  },
  {
    id: "ui",
    icon: "services",
    fa: {
      title: "طراحی و توسعه رابط کاربری",
      en: "UI / UX ENGINEERING",
      desc: "طراحی و پیاده‌سازی رابط‌های کاربری دقیق، واکنش‌گرا و لذت‌بخش؛ با توجه ویژه به راست‌به‌چپ و زبان فارسی.",
      value: "رابط کاربری، نقطه تماس محصول شما با کاربر است؛ کیفیت آن مستقیماً به اعتبار برند شما گره خورده.",
      audience: "تیم‌های محصول، استارتاپ‌ها و پروژه‌هایی که رابط فعلی‌شان نیاز به بازطراحی دارد.",
      tech: ["React", "Tailwind CSS", "Bootstrap", "CSS"],
    },
    en: {
      title: "UI design & development",
      en: "UI / UX ENGINEERING",
      desc: "Interface design and engineering with unusual depth in RTL layouts and Persian typography.",
      value: "The interface is the only part of your product users actually meet — its quality becomes your reputation.",
      audience: "Teams and products whose UI has outgrown its first version.",
      tech: ["React", "Tailwind CSS", "Bootstrap", "CSS"],
    },
  },
  {
    id: "backend",
    icon: "backend",
    fa: {
      title: "توسعه بک‌اند با لاراول",
      en: "LARAVEL BACKEND",
      desc: "طراحی منطق سمت سرور، پایگاه‌داده و ای‌پی‌آی با لاراول؛ تمیز، مستند و آماده برای رشد.",
      value: "پشت هر رابط خوب، زیرساختی است که باید سال‌ها قابل اتکا و قابل توسعه بماند.",
      audience: "پروژه‌هایی که به سیستم مدیریت داده، پنل اختصاصی یا ای‌پی‌آی نیاز دارند.",
      tech: ["PHP", "Laravel", "MySQL", "Livewire"],
    },
    en: {
      title: "Laravel backend development",
      en: "LARAVEL BACKEND",
      desc: "Laravel backends: domain logic, MySQL schemas and clean APIs, documented well enough to survive handoffs.",
      value: "Good infrastructure is boring — it quietly works for years while the product changes on top of it.",
      audience: "Products that outgrew shared-hosting habits and need a real system behind them.",
      tech: ["PHP", "Laravel", "MySQL", "Livewire"],
    },
  },
  {
    id: "seo",
    icon: "seo",
    fa: {
      title: "سئو و بهینه‌سازی فنی",
      en: "TECHNICAL SEO",
      desc: "سئوی فنی، بهینه‌سازی سرعت، ساختاردهی محتوا و مدیریت محتوای وردپرس برای دیده‌شدن پایدار در جست‌وجو.",
      value: "دیده‌شدن در گوگل از کد تمیز و ساختار درست شروع می‌شود، نه از ترفندهای مقطعی.",
      audience: "سایت‌هایی که ترافیک ارگانیک می‌خواهند و به سرعت و ساختار اهمیت می‌دهند.",
      tech: ["WordPress", "Technical SEO", "Content Management"],
    },
    en: {
      title: "SEO & technical optimization",
      en: "TECHNICAL SEO",
      desc: "Technical SEO and performance work: crawlable structure, fast pages, and clean content operations on WordPress.",
      value: "Rankings follow structure and speed. I fix foundations instead of chasing algorithm rumors.",
      audience: "Sites with organic ambitions and a codebase worth auditing properly.",
      tech: ["WordPress", "Technical SEO", "Content Management"],
    },
  },
  {
    id: "automation",
    icon: "automation",
    fa: {
      title: "توسعه ابزارهای اتوماسیون",
      en: "AUTOMATION TOOLS",
      desc: "طراحی ابزارهایی که کارهای تکراری را حذف می‌کنند؛ از اسکریپت‌های سفارشی تا اتصال سرویس‌ها به هم.",
      value: "هر فرآیندی که انسان روزی ده بار تکرار می‌کند، نامزد خودکار شدن است.",
      audience: "تیم‌ها و کسب‌وکارهایی که می‌خواهند زمان عملیاتی‌شان را آزاد کنند.",
      tech: ["JavaScript", "PHP", "APIs", "Scripting"],
    },
    en: {
      title: "Automation tools",
      en: "AUTOMATION TOOLS",
      desc: "Custom scripts and integrations that quietly erase repetitive work from the week.",
      value: "If someone repeats it ten times a day, it has already paid for its own automation.",
      audience: "Operations-heavy teams that want their hours back.",
      tech: ["JavaScript", "PHP", "APIs", "Scripting"],
    },
  },
  {
    id: "bots",
    icon: "bot",
    fa: {
      title: "ساخت ربات‌های کاربردی",
      en: "MESSAGING BOTS",
      desc: "ربات‌های تلگرام، بله و اینستاگرام برای پاسخ‌گویی خودکار، فروش، اطلاع‌رسانی و مدیریت فرآیندها.",
      value: "پیام‌رسان جایی است که مشتری شما هست؛ ربات یعنی حضور ۲۴ساعته بدون هزینه نیروی انسانی.",
      audience: "کسب‌وکارهایی که ارتباط مستمر و خودکار با مشتری می‌خواهند.",
      tech: ["Telegram Bots", "Bale Bots", "Instagram Bots", "PHP"],
    },
    en: {
      title: "Messaging bots",
      en: "MESSAGING BOTS",
      desc: "Telegram, Bale and Instagram bots for support, sales and ops — built as products, not toys.",
      value: "Your customers already live in messengers; a well-built bot is 24/7 presence without a night shift.",
      audience: "Businesses that need always-on customer contact without growing headcount.",
      tech: ["Telegram Bots", "Bale Bots", "Instagram Bots", "PHP"],
    },
  },
];
