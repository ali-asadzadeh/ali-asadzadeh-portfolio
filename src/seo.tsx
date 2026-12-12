import { useEffect } from "react";
import { useApp } from "./app-context";

/**
 * NOTE: replace with the real production domain before launch.
 * Used for canonical / Open Graph / sitemap generation.
 */
export const SITE_URL = "https://aliasadzadeh.com";
export const SITE_NAME_FA = "علی اسدزاده";
export const SITE_NAME_EN = "Ali Asadzadeh";

export interface SeoMeta {
  path: string; // e.g. "/about"
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const JSONLD_ID = "route-jsonld";

/** Applies per-route SEO head tags. Pure client-side SPA head management. */
export function Seo({ meta }: { meta: SeoMeta }) {
  const { isFa } = useApp();
  const title = isFa ? meta.titleFa : meta.titleEn;
  const desc = isFa ? meta.descFa : meta.descEn;

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", desc);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:type", meta.type ?? "website");
    upsertMeta("property", "og:url", `${SITE_URL}${meta.path}`);
    upsertMeta("property", "og:site_name", isFa ? SITE_NAME_FA : SITE_NAME_EN);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", desc);
    upsertLink("canonical", `${SITE_URL}${meta.path}`);
  }, [title, desc, meta.path, meta.type, isFa]);

  useEffect(() => {
    const old = document.getElementById(JSONLD_ID);
    old?.remove();
    if (meta.jsonLd?.length) {
      const script = document.createElement("script");
      script.id = JSONLD_ID;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd);
      document.head.appendChild(script);
    }
    return () => document.getElementById(JSONLD_ID)?.remove();
  }, [meta]);

  return null;
}

/* ------------------------------ JSON-LD helpers ----------------------------- */

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ali Asadzadeh",
  alternateName: "علی اسدزاده",
  url: SITE_URL,
  jobTitle: "Web Developer & Digital Product Designer",
  knowsAbout: [
    "Frontend Development",
    "Laravel",
    "E-commerce",
    "Technical SEO",
    "Pine Script",
    "Trading Automation",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME_EN,
  alternateName: SITE_NAME_FA,
  url: SITE_URL,
  inLanguage: ["fa", "en"],
};

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function articleLd(a: {
  slug: string;
  title: string;
  desc: string;
  dateISO: string;
  updatedISO: string;
  category: string;
  lang: "fa" | "en";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.desc,
    datePublished: a.dateISO,
    dateModified: a.updatedISO,
    inLanguage: a.lang,
    articleSection: a.category,
    mainEntityOfPage: `${SITE_URL}/articles/${a.slug}`,
    author: { "@type": "Person", name: "Ali Asadzadeh", url: SITE_URL },
    publisher: { "@type": "Person", name: "Ali Asadzadeh", url: SITE_URL },
  };
}
