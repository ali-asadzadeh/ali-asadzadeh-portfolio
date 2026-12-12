/**
 * Trading products data model.
 *
 * Field-ready architecture for real digital products:
 * every field maps 1:1 to what a future backend/admin panel or CMS would serve
 * (price, license type, availability, checkout state).
 *
 * Rule: nothing here is fabricated. Until a product is actually released,
 * `status` stays "upcoming" and price stays null — the UI renders honest
 * "in preparation" states instead of fake prices or fake buy buttons.
 */

export type ProductStatus = "available" | "upcoming" | "sold-out";
export type Platform = "tradingview-pine" | "metatrader-ea";

export interface TradingProduct {
  slug: string;
  status: ProductStatus;
  platform: Platform;
  /** null until the real price is decided — never display a fake price */
  priceIRT: number | null;
  markets: string[];
  timeframes: string[];
  fa: {
    name: string;
    tagline: string;
    desc: string;
    features: string[];
    limitations: string[];
    license: string;
  };
  en: {
    name: string;
    tagline: string;
    desc: string;
    features: string[];
    limitations: string[];
    license: string;
  };
}

export const tradingProducts: TradingProduct[] = [
  {
    slug: "first-release",
    status: "upcoming",
    platform: "tradingview-pine",
    priceIRT: null,
    markets: ["Crypto", "Forex"],
    timeframes: [],
    fa: {
      name: "اولین استراتژی منتشرشونده",
      tagline: "در حال آماده‌سازی برای انتشار",
      desc: "اولین محصول معاملاتی این فروشگاه در مرحله نهایی توسعه و مستندسازی است. جزئیات کامل — شامل منطق عملکرد، بازارها، تایم‌فریم‌ها، نوع مجوز و قیمت — هنگام انتشار در همین صفحه قرار می‌گیرد.",
      features: [
        "توسعه با Pine Script روی TradingView",
        "مستندات کامل نصب و استفاده",
        "مجوز استفاده شخصی و شفاف",
      ],
      limitations: [],
      license: "به‌زودی اعلام می‌شود",
    },
    en: {
      name: "First strategy release",
      tagline: "Currently in preparation",
      desc: "The store's first trading product is in final development and documentation. Everything that matters — logic, markets, timeframes, licensing, pricing — goes on this page the day it ships.",
      features: [
        "Built with Pine Script on TradingView",
        "Complete setup & usage documentation",
        "Clear personal-use license",
      ],
      limitations: [],
      license: "To be announced",
    },
  },
];

export const upcomingMetaTrader = {
  fa: {
    name: "اکسپرت MetaTrader",
    tagline: "در برنامه‌ی انتشار",
    desc: "نسخه‌ی اکسپرت خودکار (Expert Advisor) برای متاتریدر نیز در مسیر توسعه قرار دارد و پس از عبور از مرحله آزمایش و مستندسازی، اینجا معرفی می‌شود.",
  },
  en: {
    name: "MetaTrader Expert Advisor",
    tagline: "On the release roadmap",
    desc: "An automated MetaTrader Expert Advisor is in the pipeline as well; it appears here once testing and documentation clear the bar.",
  },
};
