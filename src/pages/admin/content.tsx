import { ExternalLink, FileEdit, Newspaper, SearchCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { CraftIcon } from "@/components/CraftIcon";
import { Badge, Card, DemoBadge, Field, GhostBtn, Input, Modal, PageTitle, PrimaryBtn } from "@/components/dash/ui";
import { articles, readingTime } from "@/data/articles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

/* ------------------------------ /admin/articles ---------------------------- */

export function AdminArticles() {
  const { isFa, lang } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "مدیریت مقالات" : "Articles"}
        desc={isFa ? "فهرست محتوای واقعی سایت؛ مشاهده سریع در صفحه عمومی هر مقاله." : "The site's real content — quick view on each article's public page."}
        action={
          <GhostBtn onClick={() => alert(isFa ? "ویرایشگر محتوا پس از اتصال CMS‌/بک‌اند فعال می‌شود؛ فعلاً مقالات از src/data/articles.ts مدیریت می‌شوند." : "The content editor activates with the CMS/backend; articles currently live in src/data/articles.ts.")}>
            <FileEdit size={12} /> {isFa ? "مقاله جدید" : "New article"}
          </GhostBtn>
        }
      />
      <div className="grid gap-4">
        {articles.map((a) => (
          <Card key={a.slug} className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-mintfill text-acc">
              <Newspaper size={18} />
            </span>
            <div className="min-w-52 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[14px] font-black leading-relaxed text-ink">{a[lang].title}</h3>
              </div>
              <p className="font-en mt-1 text-[11px] text-mute" dir="ltr">
                /articles/{a.slug} · {a.dateISO} · {readingTime(a, lang)} min
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Badge tone="ok">{isFa ? "منتشرشده" : "Published"}</Badge>
              <Link to={`/articles/${a.slug}`} className="flex size-9 items-center justify-center rounded-full border border-line text-ink2 transition-colors hover:border-acc hover:text-acc" aria-label="view">
                <ExternalLink size={14} />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

/* ------------------------------ /admin/projects ---------------------------- */

export function AdminProjects() {
  const { isFa, lang } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "مدیریت پروژه‌ها" : "Projects"} desc={isFa ? "پروژه‌های بخش نمونه‌کارها؛ محتوا از src/data/projects.ts خوانده می‌شود." : "Portfolio entries — content is served from src/data/projects.ts."} />
      <div className="grid gap-4">
        {projects.map((p) => (
          <Card key={p.slug} className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-accdeep font-en text-[13px] font-black text-mint">C</span>
            <div className="min-w-52 flex-1">
              <h3 className="font-en text-[15px] font-black text-ink" dir="ltr">{p[lang].title}</h3>
              <p className="mt-1 text-[11.5px] text-mute">{p[lang].tag}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Badge tone="ok">{p.status === "live" ? (isFa ? "منتشرشده" : "Live") : "WIP"}</Badge>
              <Link to={`/projects/${p.slug}`} className="flex size-9 items-center justify-center rounded-full border border-line text-ink2 transition-colors hover:border-acc hover:text-acc" aria-label="view">
                <ExternalLink size={14} />
              </Link>
            </div>
          </Card>
        ))}
        <Card className="border-dashed p-6 text-center">
          <p className="text-[12.5px] text-mute">{isFa ? "پروژه‌های جدید پس از اتمام و با اجازه کارفرما اضافه می‌شوند." : "New projects are added once finished and client-approved."}</p>
        </Card>
      </div>
    </>
  );
}

/* ------------------------------ /admin/services ---------------------------- */

export function AdminServices() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "مدیریت خدمات" : "Services"} desc={isFa ? "هفت خدمت تعریف‌شده‌ی صفحه خدمات؛ محتوا در src/data/services.ts." : "The seven defined services — content lives in src/data/services.ts."} />
      <div className="grid gap-3 sm:grid-cols-2">
        {services.map((s, i) => (
          <Card key={s.id} className="flex items-center gap-4 p-5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-mintfill text-acc">
              <CraftIcon name={s.icon} size={18} />
            </span>
            <div className="flex-1">
              <h3 className="text-[13.5px] font-black text-ink">{isFa ? s.fa.title : s.en.title}</h3>
              <p className="font-en mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-mute" dir="ltr">{s.en.en}</p>
            </div>
            <span className="font-en text-[10px] font-bold text-mute">0{i + 1}</span>
          </Card>
        ))}
      </div>
    </>
  );
}

/* -------------------------------- /admin/seo ------------------------------- */

const SEO_ROUTES = ["/", "/about", "/services", "/projects", "/trading", "/articles", "/contact"];

export function AdminSEO() {
  const { isFa } = useApp();
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "مدیریت SEO" : "SEO management"}
        desc={isFa ? "Title و Description هر مسیر؛ در نسخه نهایی این مقادیر از سرور رندر می‌شوند و هم‌اکنون به‌صورت ایستا در HTML هر صفحه تولید می‌شوند." : "Per-route titles and descriptions — statically emitted into each page's HTML today; the CMS will own them later."}
      />
      <Card>
        <div className="divide-y divide-linesoft">
          {SEO_ROUTES.map((p) => (
            <div key={p} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-mintfill text-acc"><SearchCheck size={15} /></span>
                <span className="font-en text-[12.5px] font-bold text-ink" dir="ltr">{p}</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone="ok">static head ✓</Badge>
                <GhostBtn onClick={() => setEditing(p)}>{isFa ? "ویرایش متادیتا" : "Edit metadata"}</GhostBtn>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={isFa ? `متادیتای ${editing}` : `Metadata — ${editing}`} wide>
        <div className="space-y-4">
          <Field label={isFa ? "Title (فارسی)" : "Title (Persian)"}>
            <Input placeholder="…" />
          </Field>
          <Field label="Title (English)">
            <Input dir="ltr" placeholder="…" />
          </Field>
          <Field label={isFa ? "Meta Description" : "Meta description"} hint={isFa ? "حداکثر پیشنهادی ۱۶۰ کاراکتر" : "Suggested max 160 chars"}>
            <Input />
          </Field>
          <div className="flex justify-end gap-2.5">
            <GhostBtn onClick={() => setEditing(null)}>{isFa ? "انصراف" : "Cancel"}</GhostBtn>
            <PrimaryBtn onClick={() => setEditing(null)}>{isFa ? "ذخیره (دمو)" : "Save (demo)"}</PrimaryBtn>
          </div>
          <p className="text-[10.5px] leading-relaxed text-mute">
            {isFa
              ? "اکنون متادیتا از src/seo.tsx و اسکریپت gen-shells تولید می‌شود؛ پس از اتصال CMS، همین فرم به همان منبع متصل می‌شود."
              : "Metadata is currently authored in src/seo.tsx + the gen-shells script; this form will write to the same source once the CMS is connected."}
          </p>
        </div>
      </Modal>
    </>
  );
}
