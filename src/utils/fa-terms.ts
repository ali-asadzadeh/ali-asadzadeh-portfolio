/** Persian transliterations of product, platform and technology names.
 *  Persian mode never shows Latin product names: they are written the way Persian readers say them. */
const FA_TERMS: Record<string, string> = {
  HTML: "اچ‌تی‌ام‌ال",
  CSS: "سی‌اس‌اس",
  Bootstrap: "بوت‌استرپ",
  "Tailwind CSS": "تیلویند سی‌اس‌اس",
  JavaScript: "جاوااسکریپت",
  React: "ری‌اکت",
  PHP: "پی‌اچ‌پی",
  Laravel: "لاراول",
  MySQL: "مای‌اس‌کیوال",
  Livewire: "لایووایر",
  WordPress: "وردپرس",
  "Technical SEO": "سئوی فنی",
  "Content Management": "مدیریت محتوا",
  TradingView: "تریدینگ‌ویو",
  "Pine Script": "پاین‌اسکریپت",
  MetaTrader: "متاتریدر",
  "Expert Advisors": "اکسپرت‌ها",
  "Telegram Bots": "ربات‌های تلگرام",
  "Bale Bots": "ربات‌های بله",
  "Instagram Bots": "ربات‌های اینستاگرام",
  "Design System": "سیستم طراحی",
  "RTL Design": "طراحی راست‌چین",
  "Web development": "توسعه وب",
  APIs: "ای‌پی‌آی",
  Scripting: "اسکریپت‌نویسی",
};

/** Returns the Persian form in Persian mode, the original text otherwise. */
export function faTerm(name: string, isFa: boolean): string {
  return isFa ? (FA_TERMS[name] ?? name) : name;
}
