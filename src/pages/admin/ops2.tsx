import { Bell, CandlestickChart, CloudOff, History, Images, LineChart, ShieldAlert } from "lucide-react";
import { useApp } from "@/app-context";
import { Badge, Card, DataTable, DemoBadge, PageTitle, ToggleRow } from "@/components/dash/ui";
import { api, useApi } from "@/dash/api";
import { tradingProducts } from "@/data/products";

/** Shared "backend pending" surface — an honest state, never fake numbers. */
function BackendPending({ icon, titleFa, titleEn, descFa, descEn }: { icon: React.ReactNode; titleFa: string; titleEn: string; descFa: string; descEn: string }) {
  const { isFa } = useApp();
  return (
    <Card className="relative overflow-hidden p-10">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_30%,black,transparent)]" aria-hidden />
      <div className="relative mx-auto flex max-w-md flex-col items-center text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-line bg-card text-acc shadow-soft">{icon}</span>
        <h2 className="mt-5 text-lg font-black text-ink">{isFa ? titleFa : titleEn}</h2>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-mute">{isFa ? descFa : descEn}</p>
        <div className="mt-5 flex items-center gap-2">
          <Badge tone="warn"><CloudOff size={11} />{isFa ? "در انتظار اتصال بک‌اند" : "Awaiting backend"}</Badge>
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------ /admin/analytics --------------------------- */

export function AdminAnalytics() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "تحلیل‌ها" : "Analytics"} desc={isFa ? "ترافیک، فروش و رفتار کاربران — از سرور." : "Traffic, sales and user behavior — served from the backend."} />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BackendPending
            icon={<LineChart size={22} />}
            titleFa="نمودارهای تحلیلی"
            titleEn="Analytical charts"
            descFa="بدون داده واقعی، نمودار ساختگی نمایش نمی‌دهیم. با اتصال بک‌اند، بازدید، تبدیل و فروش اینجا تحلیل می‌شود."
            descEn="We won't render fake charts. Once the backend connects, visits, conversion and revenue are analyzed here."
          />
        </div>
        <BackendPending
          icon={<CloudOff size={22} />}
          titleFa="شاخص‌های کلیدی"
          titleEn="Key metrics"
          descFa="DAU، نرخ تبدیل و ARPU پس از اتصال."
          descEn="DAU, conversion and ARPU land here after connection."
        />
      </div>
    </>
  );
}

/* ------------------------------- /admin/activity --------------------------- */

export function AdminActivity() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listAudit);
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "رویدادهای مدیریتی" : "Activity logs"} desc={isFa ? "هر عملیات حساس روی سرور ثبت می‌شود؛ این نما از همان جریان تغذیه می‌شود." : "Every sensitive action is persisted server-side; this view reads that stream."} />
      <DataTable<{ id: string; at: string; actor: string; action: string }>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(a) => `${a.actor} ${a.action}`}
        searchPlaceholder={isFa ? "جست‌وجو در رویدادها…" : "Search events…"}
        emptyTitle={isFa ? "رویدادی ثبت نشده" : "No events yet"}
        cols={[
          { key: "at", label: isFa ? "زمان" : "Time", render: (a) => <span className="font-en whitespace-nowrap text-[11.5px]" dir="ltr">{a.at}</span> },
          { key: "actor", label: isFa ? "عامل" : "Actor", render: (a) => <Badge tone="acc"><span className="font-en" dir="ltr">{a.actor}</span></Badge> },
          { key: "action", label: isFa ? "رویداد" : "Event", render: (a) => <span className="font-bold text-ink">{a.action}</span> },
        ]}
      />
    </>
  );
}

/* ------------------------------ /admin/strategies -------------------------- */

export function AdminStrategies() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "استراتژی‌های معاملاتی" : "Trading strategies"} desc={isFa ? "مشخصات فنی استراتژی‌ها: پلتفرم، بازارها و تایم‌فریم‌ها — از مدل داده واقعی." : "Strategy specs: platform, markets, timeframes — read from the real data model."} />
      <div className="grid gap-4">
        {tradingProducts.map((p) => (
          <Card key={p.slug} className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-mintfill text-acc"><CandlestickChart size={19} /></span>
                <div>
                  <h3 className="text-[14.5px] font-black text-ink">{isFa ? p.fa.name : p.en.name}</h3>
                  <p className="font-en mt-0.5 text-[10px] text-mute" dir="ltr">{p.platform === "tradingview-pine" ? "TradingView · Pine Script v5" : "MetaTrader · EA"}</p>
                </div>
              </div>
              <Badge tone={p.status === "upcoming" ? "warn" : "ok"}>{p.status === "upcoming" ? (isFa ? "در حال آماده‌سازی" : "Upcoming") : "Live"}</Badge>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              <div className="bg-paper px-4 py-3"><p className="text-[10px] text-mute">{isFa ? "بازارها" : "Markets"}</p><p className="font-en mt-1 text-[11.5px] font-bold text-ink" dir="ltr">{p.markets.join(" · ")}</p></div>
              <div className="bg-paper px-4 py-3"><p className="text-[10px] text-mute">{isFa ? "تایم‌فریم" : "Timeframes"}</p><p className="mt-1 text-[11.5px] font-bold text-ink">{p.timeframes.length ? p.timeframes.join(" · ") : isFa ? "هنگام انتشار" : "At release"}</p></div>
              <div className="bg-paper px-4 py-3"><p className="text-[10px] text-mute">{isFa ? "مجوز" : "License"}</p><p className="mt-1 text-[11.5px] font-bold text-ink">{isFa ? p.fa.license : p.en.license}</p></div>
              <div className="bg-paper px-4 py-3"><p className="text-[10px] text-mute">{isFa ? "قیمت" : "Price"}</p><p className="mt-1 text-[11.5px] font-bold text-ink">{p.priceIRT ? p.priceIRT.toLocaleString("fa-IR") : isFa ? "تعیین نشده" : "Unset"}</p></div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

/* -------------------------------- /admin/media ----------------------------- */

export function AdminMedia() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "کتابخانه رسانه" : "Media library"} />
      <BackendPending
        icon={<Images size={22} />}
        titleFa="مدیریت تصاویر و فایل‌ها"
        titleEn="Image & file management"
        descFa="آپلود، سئوی تصاویر (Alt) و مدیریت فایل‌های محصول پس از اتصال ذخیره‌سازی سرور فعال می‌شود. تصاویر فعلی مقالات به‌صورت SVG اختصاصی تولید می‌شوند."
        descEn="Uploads, image SEO (alt text) and product assets activate once server storage is connected. Current article covers are bespoke SVGs."
      />
    </>
  );
}

/* ---------------------------- /admin/notifications -------------------------- */

export function AdminNotifications() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "اعلان‌ها" : "Notifications"} />
      <BackendPending
        icon={<Bell size={22} />}
        titleFa="مرکز اعلان مدیر"
        titleEn="Admin notification center"
        descFa="سفارش جدید، تیکت جدید و رویدادهای امنیتی اینجا اطلاع‌رسانی می‌شوند — پس از اتصال وب‌سوکت/کران سرور."
        descEn="New orders, new tickets and security events surface here — once server websockets/cron are connected."
      />
    </>
  );
}

/* ------------------------------ /admin/security ---------------------------- */

export function AdminSecurityPage() {
  const { isFa } = useApp();
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "امنیت سیستم" : "System security"} desc={isFa ? "سیاست‌های امنیتی حساب مدیران و نحوه اعمال مجوزها." : "Security policies for admin accounts and permission enforcement."} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><ShieldAlert size={16} /></span>
            {isFa ? "سیاست‌های ورود" : "Sign-in policies"}
          </h2>
          <div className="mt-5 space-y-1">
            <ToggleRow label={isFa ? "احراز هویت دومرحله‌ای برای مدیران (اجباری)" : "Mandatory 2FA for admins"} defaultOn />
            <ToggleRow label={isFa ? "قفل حساب پس از ۵ تلاش ناموفق" : "Lock account after 5 failed attempts"} defaultOn />
            <ToggleRow label={isFa ? "نشست‌های هم‌زمان محدود به ۲ دستگاه" : "Limit to 2 concurrent sessions"} />
            <ToggleRow label={isFa ? "اعلان ورود از IP جدید" : "Alert on sign-in from new IP"} defaultOn />
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><History size={16} /></span>
            {isFa ? "گزارش امنیتی" : "Security report"}
          </h2>
          <ul className="mt-5 space-y-3 text-[12.5px] leading-relaxed text-ink2">
            <li className="flex items-start gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fresh" />{isFa ? "Authorization تمام عملیات حساس روی سرور بررسی می‌شود." : "All sensitive operations are authorized server-side."}</li>
            <li className="flex items-start gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fresh" />{isFa ? "رمزها فقط به‌صورت هش‌شده ذخیره می‌شوند (بک‌اند)." : "Passwords are stored hashed only (backend)."}</li>
            <li className="flex items-start gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fresh" />{isFa ? "لایسنس‌ها در سرور صادر و اعتبارسنجی می‌شوند." : "Licenses are issued and validated on the server."}</li>
            <li className="flex items-start gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />{isFa ? "اتصال گزارش زنده «تلاش‌های ورود ناموفق» پس از بک‌اند." : "Live 'failed sign-in attempts' feed arrives with the backend."}</li>
          </ul>
        </Card>
      </div>
    </>
  );
}
