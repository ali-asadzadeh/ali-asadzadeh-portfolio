import { ArrowDown, ArrowUp, Eye, ImagePlus, Save } from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/app-context";
import { CraftIcon } from "@/components/CraftIcon";
import { Badge, Card, DemoBadge, Field, GhostBtn, Input, PageTitle, PrimaryBtn, Textarea, ToggleRow } from "@/components/dash/ui";
import { cn } from "@/utils/cn";

type EditablePage = {
  id: string;
  path: string;
  fa: { name: string; title: string; eyebrow: string; summary: string; cta: string };
  en: { name: string; title: string; eyebrow: string; summary: string; cta: string };
  image: string;
  altFa: string;
  altEn: string;
  sections: Array<{ id: string; fa: string; en: string; visible: boolean }>;
};

const INITIAL_PAGES: EditablePage[] = [
  {
    id: "home", path: "/",
    fa: { name: "صفحه اصلی", eyebrow: "پورتفولیوی شخصی", title: "طراحی و توسعه تجربه‌های دیجیتال با دقت و خلاقیت.", summary: "از طراحی رابط‌های کاربری تا توسعه زیرساخت‌های وب؛ ایده‌ها را به محصولات دیجیتال کاربردی و قابل توسعه تبدیل می‌کنم.", cta: "مشاهده پروژه‌ها" },
    en: { name: "Home", eyebrow: "Personal Portfolio", title: "Designing and engineering meaningful digital experiences.", summary: "From product interfaces to the infrastructure behind them — useful, beautiful, and built to last.", cta: "Browse the work" },
    image: "interface-composition", altFa: "ترکیب رابط‌های دیجیتال", altEn: "Digital interface composition",
    sections: [
      { id: "paths", fa: "مسیرهای فعالیت", en: "Business paths", visible: true },
      { id: "work", fa: "پروژه منتخب", en: "Selected work", visible: true },
      { id: "about", fa: "معرفی کوتاه", en: "About teaser", visible: true },
      { id: "trading", fa: "محصول معاملاتی", en: "Trading product", visible: true },
      { id: "articles", fa: "مقالات اخیر", en: "Latest articles", visible: true },
    ],
  },
  {
    id: "about", path: "/about",
    fa: { name: "درباره من", eyebrow: "مسیر حرفه‌ای", title: "نگاهی به مسیر من", summary: "رویکرد من به طراحی، مهندسی و حل مسئله.", cta: "شروع همکاری" },
    en: { name: "About", eyebrow: "The Journey", title: "A look at my journey", summary: "How I approach design, engineering and problem-solving.", cta: "Work with me" },
    image: "/images/portrait-placeholder.svg", altFa: "پرتره علی اسدزاده", altEn: "Portrait of Ali Asadzadeh",
    sections: [
      { id: "bio", fa: "معرفی", en: "Bio", visible: true },
      { id: "principles", fa: "اصول کاری", en: "Principles", visible: true },
      { id: "skills", fa: "مهارت‌ها", en: "Skills", visible: true },
    ],
  },
  {
    id: "services", path: "/services",
    fa: { name: "خدمات", eyebrow: "خدمات", title: "کاری که می‌توانم برای شما انجام دهم", summary: "خدمات فنی با شرح دقیق ارزش، فناوری و مخاطب مناسب.", cta: "سفارش خدمت" },
    en: { name: "Services", eyebrow: "What I Offer", title: "What I can do for you", summary: "Technical services with clear value, stack and fit.", cta: "Request service" },
    image: "", altFa: "", altEn: "",
    sections: [{ id: "list", fa: "فهرست خدمات", en: "Service list", visible: true }],
  },
  {
    id: "projects", path: "/projects",
    fa: { name: "پروژه‌ها", eyebrow: "نمونه‌کارها", title: "پروژه‌هایی که ایده را به محصول تبدیل کردند.", summary: "پروژه‌های واقعی با جزئیات چالش و راهکار.", cta: "مشاهده پروژه" },
    en: { name: "Projects", eyebrow: "Selected Work", title: "Projects that turned ideas into products.", summary: "Real work, with the challenge and the approach behind it.", cta: "View project" },
    image: "cafshan-interface", altFa: "رابط فروشگاه کافشان", altEn: "Cafshan storefront interface",
    sections: [{ id: "cafshan", fa: "مطالعه موردی کافشان", en: "Cafshan case study", visible: true }],
  },
  {
    id: "trading", path: "/trading",
    fa: { name: "محصولات معاملاتی", eyebrow: "فروشگاه استراتژی", title: "ابزارهایی برای تصمیم‌گیری ساختارمندتر در بازار.", summary: "استراتژی‌ها و ابزارهای معاملاتی با منطق و محدودیت شفاف.", cta: "مشاهده محصول" },
    en: { name: "Trading", eyebrow: "Strategy Store", title: "Tools for more structured market decisions.", summary: "Trading tools with explicit logic and honest limitations.", cta: "View product" },
    image: "trading-chart", altFa: "چارت استراتژی معاملاتی", altEn: "Trading strategy chart",
    sections: [{ id: "catalog", fa: "محصولات", en: "Products", visible: true }, { id: "disclaimer", fa: "سلب مسئولیت", en: "Disclaimer", visible: true }],
  },
];

export default function AdminPageContent() {
  const { isFa } = useApp();
  const [pages, setPages] = useState(INITIAL_PAGES);
  const [selectedId, setSelectedId] = useState("home");
  const [contentLang, setContentLang] = useState<"fa" | "en">("fa");
  const [saved, setSaved] = useState<"draft" | "published" | null>(null);
  const selected = useMemo(() => pages.find((p) => p.id === selectedId)!, [pages, selectedId]);
  const content = selected[contentLang];

  const patchContent = (key: keyof typeof content, value: string) => {
    setPages((all) => all.map((page) => page.id === selected.id ? { ...page, [contentLang]: { ...page[contentLang], [key]: value } } : page));
    setSaved(null);
  };
  const patchPage = (patch: Partial<EditablePage>) => {
    setPages((all) => all.map((page) => page.id === selected.id ? { ...page, ...patch } : page));
    setSaved(null);
  };
  const moveSection = (index: number, delta: -1 | 1) => {
    const next = [...selected.sections];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    patchPage({ sections: next });
  };

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "مدیریت صفحات سایت" : "Website pages"}
        desc={isFa ? "عنوان‌ها، متن‌ها، تصویر اصلی، ترتیب سکشن‌ها و وضعیت انتشار." : "Titles, copy, hero media, section order and publishing state."}
        action={<Badge tone="warn">{isFa ? "اتصال CMS در انتظار بک‌اند" : "CMS backend pending"}</Badge>}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="h-fit p-3 lg:col-span-3">
          <p className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.22em] text-mute">{isFa ? "صفحات" : "Pages"}</p>
          <nav className="space-y-1">
            {pages.map((page) => (
              <button key={page.id} onClick={() => { setSelectedId(page.id); setSaved(null); }} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start transition-colors", selectedId === page.id ? "bg-mintfill text-acc" : "text-ink2 hover:bg-paper2")}>
                <CraftIcon name={page.id === "home" ? "home" : page.id === "about" ? "about" : page.id === "services" ? "services" : page.id === "projects" ? "projects" : "trading"} size={17} />
                <span className="flex-1 text-[12.5px] font-black">{isFa ? page.fa.name : page.en.name}</span>
                <span className="font-en text-[9px] text-mute" dir="ltr">{page.path}</span>
              </button>
            ))}
          </nav>
        </Card>

        <div className="space-y-5 lg:col-span-9">
          <Card className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div>
                <h2 className="text-lg font-black text-ink">{isFa ? selected.fa.name : selected.en.name}</h2>
                <p className="font-en mt-1 text-[10px] text-mute" dir="ltr">{selected.path}</p>
              </div>
              <div className="flex rounded-full border border-line bg-paper p-1">
                {(["fa", "en"] as const).map((l) => <button key={l} onClick={() => setContentLang(l)} className={cn("rounded-full px-4 py-1.5 text-[11px] font-black transition-colors", contentLang === l ? "bg-acc text-onacc" : "text-mute")}>{l === "fa" ? "فارسی" : "English"}</button>)}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label={isFa ? "عنوان کوتاه / Eyebrow" : "Eyebrow"}><Input value={content.eyebrow} onChange={(e) => patchContent("eyebrow", e.target.value)} /></Field>
              <Field label={isFa ? "متن دکمه اصلی" : "Primary CTA label"}><Input value={content.cta} onChange={(e) => patchContent("cta", e.target.value)} /></Field>
              <div className="sm:col-span-2"><Field label={isFa ? "عنوان اصلی" : "Main title"}><Textarea className="min-h-20" value={content.title} onChange={(e) => patchContent("title", e.target.value)} /></Field></div>
              <div className="sm:col-span-2"><Field label={isFa ? "توضیح کوتاه" : "Short description"}><Textarea value={content.summary} onChange={(e) => patchContent("summary", e.target.value)} /></Field></div>
            </div>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            <Card className="p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-[14px] font-black text-ink"><ImagePlus size={15} className="text-acc" />{isFa ? "رسانه اصلی" : "Hero media"}</h3>
              <div className="mt-4 space-y-4">
                <Field label={isFa ? "مسیر یا شناسه تصویر" : "Image path / ID"}><Input dir="ltr" value={selected.image} onChange={(e) => patchPage({ image: e.target.value })} placeholder="/images/..." /></Field>
                <Field label={isFa ? "متن جایگزین تصویر" : "Image alt text"}><Input value={contentLang === "fa" ? selected.altFa : selected.altEn} onChange={(e) => patchPage(contentLang === "fa" ? { altFa: e.target.value } : { altEn: e.target.value })} /></Field>
                <GhostBtn><ImagePlus size={12} />{isFa ? "انتخاب از کتابخانه رسانه" : "Choose from media library"}</GhostBtn>
              </div>
            </Card>

            <Card className="p-5 sm:p-6">
              <h3 className="text-[14px] font-black text-ink">{isFa ? "ترتیب و نمایش سکشن‌ها" : "Section order & visibility"}</h3>
              <div className="mt-4 space-y-2">
                {selected.sections.map((section, i) => (
                  <div key={section.id} className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2.5">
                    <div className="flex flex-col">
                      <button disabled={i === 0} onClick={() => moveSection(i, -1)} className="text-mute enabled:hover:text-acc disabled:opacity-25"><ArrowUp size={11} /></button>
                      <button disabled={i === selected.sections.length - 1} onClick={() => moveSection(i, 1)} className="text-mute enabled:hover:text-acc disabled:opacity-25"><ArrowDown size={11} /></button>
                    </div>
                    <span className="flex-1 text-[12px] font-bold text-ink2">{isFa ? section.fa : section.en}</span>
                    <input type="checkbox" checked={section.visible} onChange={(e) => patchPage({ sections: selected.sections.map((s) => s.id === section.id ? { ...s, visible: e.target.checked } : s) })} className="size-4 accent-[#087455]" />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-3">
              <ToggleRow label={isFa ? "نمایش صفحه در سایت" : "Page visible on site"} defaultOn />
              {saved && <Badge tone="ok">{saved === "draft" ? (isFa ? "پیش‌نویس ذخیره شد" : "Draft saved") : isFa ? "برای انتشار آماده شد" : "Ready to publish"}</Badge>}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <GhostBtn onClick={() => window.open(selected.path, "_blank")}><Eye size={12} />{isFa ? "پیش‌نمایش" : "Preview"}</GhostBtn>
              <GhostBtn onClick={() => setSaved("draft")}><Save size={12} />{isFa ? "ذخیره پیش‌نویس" : "Save draft"}</GhostBtn>
              <PrimaryBtn onClick={() => setSaved("published")}>{isFa ? "ارسال برای انتشار" : "Send to publish"}</PrimaryBtn>
            </div>
          </Card>
          <p className="text-[10.5px] leading-relaxed text-mute">
            {isFa ? "این ویرایشگر اکنون از داده نمایشی استفاده می‌کند. انتشار واقعی، تاریخچه نسخه‌ها، آپلود فایل و سطح دسترسی پس از اتصال Backend/CMS فعال می‌شوند." : "This editor currently uses demo state. Real publishing, version history, uploads and authorization activate with the Backend/CMS."}
          </p>
        </div>
      </div>
    </>
  );
}