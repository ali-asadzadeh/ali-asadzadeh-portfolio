import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { Badge, Card, DataTable, DemoBadge, Field, fmtDate, fmtIRT, GhostBtn, Input, Modal, PageTitle, PrimaryBtn, Stat, Textarea } from "@/components/dash/ui";
import { api, useApi } from "@/dash/api";
import type { DownloadFile, License, Order, OrderStatus, Ticket, TicketStatus } from "@/dash/roles";
import { CraftIcon } from "@/components/CraftIcon";

/* ------------------------------- status maps ------------------------------- */

export const ORDER_BADGE: Record<OrderStatus, { tone: "ok" | "warn" | "bad" | "mute"; fa: string; en: string }> = {
  paid: { tone: "ok", fa: "پرداخت‌شده", en: "Paid" },
  pending: { tone: "warn", fa: "در انتظار", en: "Pending" },
  failed: { tone: "bad", fa: "ناموفق", en: "Failed" },
  refunded: { tone: "mute", fa: "بازگشت", en: "Refunded" },
};
export const LICENSE_BADGE: Record<string, { tone: "ok" | "warn" | "bad"; fa: string; en: string }> = {
  active: { tone: "ok", fa: "فعال", en: "Active" },
  expired: { tone: "warn", fa: "منقضی", en: "Expired" },
  revoked: { tone: "bad", fa: "لغوشده", en: "Revoked" },
};
export const TICKET_BADGE: Record<TicketStatus, { tone: "ok" | "warn" | "mute"; fa: string; en: string }> = {
  open: { tone: "warn", fa: "باز", en: "Open" },
  answered: { tone: "ok", fa: "پاسخ داده‌شده", en: "Answered" },
  closed: { tone: "mute", fa: "بسته", en: "Closed" },
};

/* ------------------------------- /account ---------------------------------- */

export function AccountOverview() {
  const { isFa } = useApp();
  const orders = useApi(api.listMyOrders);
  const licenses = useApi(api.listMyLicenses);
  const tickets = useApi(api.listMyTickets);

  const paid = orders.data?.filter((o) => o.status === "paid").length ?? 0;
  const activeLicenses = licenses.data?.filter((l) => l.status === "active").length ?? 0;
  const openTickets = tickets.data?.filter((t) => t.status === "open").length ?? 0;

  return (
    <>
      <DemoBadge />
      {/* welcome strip — the workspace greets you */}
      <Card className="relative mb-8 overflow-hidden p-7 sm:p-8">
        <div className="pointer-events-none absolute -end-20 -top-20 size-56 rounded-full opacity-[0.12]" style={{ background: "radial-gradient(circle, var(--fresh), transparent 65%)" }} aria-hidden />
        <div className="relative">
          <p className="font-en text-[9.5px] font-semibold uppercase tracking-[0.28em] text-acc">Workspace</p>
          <h1 className="mt-2.5 text-2xl font-black tracking-tight text-ink sm:text-3xl">
            {isFa ? "همه‌چیز حساب شما، یک‌جا." : "Everything about your account, in one place."}
          </h1>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-ink2">
            {isFa
              ? "سفارش‌ها، محصولات خریداری‌شده، لایسنس‌ها و فایل‌های مجاز شما اینجاست. تب‌های بالای صفحه شما را به هر بخش می‌برند."
              : "Your orders, purchased products, licenses and allowed downloads live here — the tabs above take you to each section."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              { to: "/account/downloads", fa: "دانلود فایل‌ها", en: "Get your files" },
              { to: "/account/licenses", fa: "بررسی لایسنس‌ها", en: "Check licenses" },
              { to: "/account/support", fa: "سؤال بپرسید", en: "Ask support" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="rounded-full border border-line px-4 py-2 text-[12px] font-bold text-ink2 transition-all hover:border-acc hover:bg-mintfill hover:text-acc">
                {isFa ? l.fa : l.en}
              </Link>
            ))}
          </div>
        </div>
      </Card>
      <PageTitle title={isFa ? "وضعیت کلی" : "At a glance"} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<CraftIcon name="orders" size={19} />} label={isFa ? "سفارش‌های تکمیل‌شده" : "Completed orders"} value={isFa ? String(paid).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(paid)} hint="ORDERS" />
        <Stat icon={<CraftIcon name="licenses" size={19} />} label={isFa ? "لایسنس‌های فعال" : "Active licenses"} value={isFa ? String(activeLicenses).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(activeLicenses)} hint="LICENSES" />
        <Stat icon={<CraftIcon name="support" size={19} />} label={isFa ? "تیکت‌های باز" : "Open tickets"} value={isFa ? String(openTickets).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(openTickets)} hint="SUPPORT" />
      </div>

      <div className="mt-8">
        <DataTable<Order>
          loading={orders.loading}
          error={!!orders.error}
          onRetry={orders.reload}
          rows={orders.data ?? []}
          emptyTitle={isFa ? "هنوز سفارشی ندارید" : "No orders yet"}
          emptyDesc={isFa ? "پس از انتشار محصولات، سفارش‌های شما اینجا نمایش داده می‌شود." : "Your orders will appear here after product releases."}
          cols={[
            { key: "code", label: isFa ? "کد" : "Code", render: (o) => <span className="font-en font-bold text-ink" dir="ltr">{o.code}</span> },
            { key: "items", label: isFa ? "اقلام" : "Items", render: (o) => o.items.join("، ") },
            { key: "total", label: isFa ? "مبلغ" : "Total", render: (o) => fmtIRT(o.totalIRT, isFa) },
            { key: "date", label: isFa ? "تاریخ" : "Date", render: (o) => <span className="font-en" dir="ltr">{fmtDate(o.dateISO, isFa)}</span> },
            { key: "status", label: isFa ? "وضعیت" : "Status", render: (o) => { const b = ORDER_BADGE[o.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          ]}
        />
      </div>
    </>
  );
}

/* ----------------------------- /account/orders ----------------------------- */

export function AccountOrders() {
  const { isFa } = useApp();
  const q = useApi(api.listMyOrders);
  const [status, setStatus] = useState("all");
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "سفارش‌های من" : "My orders"} desc={isFa ? "وضعیت واقعی سفارش‌ها از سمت سرور خوانده می‌شود؛ اینجا نسخه دمو است." : "Real order statuses are server-authored; what you're seeing is the demo view."} />
      <DataTable<Order>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(o) => `${o.code} ${o.items.join(" ")} ${o.customer}`}
        searchPlaceholder={isFa ? "جست‌وجوی کد یا محصول…" : "Search code or product…"}
        filter={{ label: isFa ? "وضعیت" : "Status", options: ["paid", "pending", "failed"], active: status, onChange: setStatus, match: (o, v) => o.status === v }}
        emptyTitle={isFa ? "سفارشی با این وضعیت نیست" : "No orders with this status"}
        cols={[
          { key: "code", label: isFa ? "کد سفارش" : "Order", render: (o) => <span className="font-en font-bold text-ink" dir="ltr">{o.code}</span> },
          { key: "items", label: isFa ? "اقلام" : "Items", render: (o) => o.items.join("، ") },
          { key: "total", label: isFa ? "مبلغ" : "Total", render: (o) => fmtIRT(o.totalIRT, isFa) },
          { key: "payment", label: isFa ? "پرداخت" : "Payment", render: (o) => { const b = ORDER_BADGE[o.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "date", label: isFa ? "تاریخ" : "Date", render: (o) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(o.dateISO, isFa)}</span> },
        ]}
      />
    </>
  );
}

/* ---------------------------- /account/products ---------------------------- */

export function AccountProducts() {
  const { isFa } = useApp();
  const q = useApi(api.listMyLicenses);
  const active = (q.data ?? []).filter((l) => l.status === "active");
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "محصولات خریداری‌شده" : "Purchased products"} />
      {q.loading ? (
        <Card className="p-4"><div className="h-40 animate-pulse rounded-xl bg-paper2" /></Card>
      ) : active.length === 0 ? (
        <Card className="p-8">
          <div className="flex flex-col items-center py-6 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-mintfill text-acc"><CraftIcon name="products" size={21} /></span>
            <p className="mt-4 text-[15px] font-black text-ink">{isFa ? "محصول فعالی ندارید" : "No active products"}</p>
            <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-mute">
              {isFa ? "محصولات خریداری‌شده به‌همراه لایسنس فعال اینجا نمایش داده می‌شوند." : "Purchased products with active licenses land here."}
            </p>
            <Link to="/trading" className="mt-5 inline-flex h-10 items-center rounded-full bg-acc px-6 text-[12.5px] font-bold text-onacc transition-transform hover:scale-[1.03]">
              {isFa ? "مشاهده فروشگاه استراتژی‌ها" : "Browse the strategy store"}
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {active.map((l) => (
            <Card key={l.id} className="p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-mintfill text-acc"><CraftIcon name="products" size={18} /></span>
                <Badge tone="ok">{isFa ? "فعال" : "Active"}</Badge>
              </div>
              <h3 className="mt-4 text-[15px] font-black text-ink">{l.product}</h3>
              <p className="font-en mt-1 text-[11px] text-mute" dir="ltr">{l.key}</p>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------------------------- /account/licenses ---------------------------- */

export function AccountLicenses() {
  const { isFa } = useApp();
  const q = useApi(api.listMyLicenses);
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "لایسنس‌های من" : "My licenses"} desc={isFa ? "وضعیت و تاریخ اعتبار مجوزها؛ کلید کامل فقط برای لایسنس فعال و پس از احراز سرور نمایش داده می‌شود." : "Status and validity of your licenses. Full keys are only revealed after server-side authorization."} />
      <DataTable<License>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(l) => `${l.key} ${l.product}`}
        searchPlaceholder={isFa ? "جست‌وجو در لایسنس‌ها…" : "Search licenses…"}
        emptyTitle={isFa ? "لایسنسی ندارید" : "No licenses"}
        cols={[
          { key: "product", label: isFa ? "محصول" : "Product", render: (l) => <span className="font-bold text-ink">{l.product}</span> },
          { key: "key", label: isFa ? "کلید" : "Key", render: (l) => <span className="font-en text-[11px]" dir="ltr">{l.key}</span> },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (l) => { const b = LICENSE_BADGE[l.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "issued", label: isFa ? "صدور" : "Issued", render: (l) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(l.issuedISO, isFa)}</span> },
          { key: "expires", label: isFa ? "اعتبار تا" : "Valid until", render: (l) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(l.expiresISO, isFa, isFa ? "دائمی" : "Lifetime")}</span> },
        ]}
      />
    </>
  );
}

/* ---------------------------- /account/downloads --------------------------- */

export function AccountDownloads() {
  const { isFa } = useApp();
  const q = useApi(api.listMyDownloads);
  const licenses = useApi(api.listMyLicenses);
  const activeIds = new Set((licenses.data ?? []).filter((l) => l.status === "active").map((l) => l.id));

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "دانلودها" : "Downloads"} desc={isFa ? "فایل‌های قابل دریافت بر اساس لایسنس فعال شما؛ دسترسی مستقیم به فایل‌های محافظت‌شده در سرور کنترل می‌شود." : "Files unlocked by your active licenses. Protected downloads are signed URLs from the server — never hotlinks."} />
      <DataTable<DownloadFile>
        loading={q.loading || licenses.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        emptyTitle={isFa ? "فایلی موجود نیست" : "No files available"}
        cols={[
          { key: "name", label: isFa ? "فایل" : "File", render: (d) => <span className="font-en font-bold text-ink" dir="ltr">{d.name}</span> },
          { key: "version", label: isFa ? "نسخه" : "Version", render: (d) => <span className="font-en" dir="ltr">v{d.version}</span> },
          { key: "size", label: isFa ? "حجم" : "Size", render: (d) => <span className="font-en" dir="ltr">{d.size}</span> },
          {
            key: "dl", label: isFa ? "دانلود" : "Download",
            render: (d) => {
              const allowed = d.licenseId && activeIds.has(d.licenseId);
              return allowed ? (
                <GhostBtn onClick={() => alert(isFa ? "در نسخه نهایی، لینک دانلود امضاشده از سرور صادر می‌شود." : "In production a signed download URL is issued by the server.")}>
                  <span className="inline-flex items-center gap-1.5"><CraftIcon name="downloads" size={13} />{isFa ? "دریافت" : "Get"}</span>
                </GhostBtn>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-mute"><CraftIcon name="security" size={12} />{isFa ? "نیازمند لایسنس فعال" : "Needs active license"}</span>
              );
            },
          },
        ]}
      />
    </>
  );
}

/* ----------------------------- /account/support ---------------------------- */

export function AccountSupport() {
  const { isFa } = useApp();
  const q = useApi(api.listMyTickets);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const submit = async () => {
    setBusy(true);
    await api.createTicket(subject, body);
    setBusy(false);
    setOpen(false);
    setSubject("");
    setBody("");
    q.reload();
  };

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "تیکت‌های پشتیبانی" : "Support tickets"}
        action={<PrimaryBtn onClick={() => setOpen(true)}><CraftIcon name="support" size={15} />{isFa ? "تیکت جدید" : "New ticket"}</PrimaryBtn>}
      />
      <DataTable<Ticket>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(t) => `${t.subject} ${t.excerpt}`}
        emptyTitle={isFa ? "تیکتی ثبت نشده" : "No tickets yet"}
        emptyDesc={isFa ? "در صورت سؤال درباره محصولات یا سفارش‌ها، تیکت جدید ثبت کنید." : "Questions about an order or a product? Open a ticket and it lands in the queue."}
        cols={[
          { key: "subject", label: isFa ? "موضوع" : "Subject", render: (t) => <span className="font-bold text-ink">{t.subject}</span> },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (t) => { const b = TICKET_BADGE[t.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "updated", label: isFa ? "آخرین به‌روزرسانی" : "Updated", render: (t) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(t.updatedISO, isFa)}</span> },
          { key: "excerpt", label: isFa ? "خلاصه" : "Excerpt", render: (t) => <span className="line-clamp-1 max-w-64 text-mute">{t.excerpt}</span> },
        ]}
      />
      <Modal open={open} onClose={() => setOpen(false)} title={isFa ? "ثبت تیکت جدید" : "New ticket"}>
        <div className="space-y-4">
          <Field label={isFa ? "موضوع" : "Subject"}>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={isFa ? "مثلاً: سؤال درباره نصب" : "e.g. Installation question"} />
          </Field>
          <Field label={isFa ? "شرح" : "Message"}>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder={isFa ? "جزئیات را بنویسید…" : "Describe the issue…"} />
          </Field>
          <div className="flex justify-end gap-2.5">
            <GhostBtn onClick={() => setOpen(false)}>{isFa ? "انصراف" : "Cancel"}</GhostBtn>
            <PrimaryBtn busy={busy} disabled={!subject.trim() || !body.trim()} onClick={submit}>
              {isFa ? "ثبت تیکت" : "Submit"}
            </PrimaryBtn>
          </div>
          <p className="text-[10.5px] leading-relaxed text-mute">
            {isFa ? "در نسخه نهایی تیکت در سرور ثبت و به آن شناسه پیگیری اختصاص داده می‌شود." : "In production the ticket is stored server-side with a tracking ID."}
          </p>
        </div>
      </Modal>
    </>
  );
}

/* ----------------------------- /account/profile ---------------------------- */

export function AccountProfile() {
  const { isFa } = useApp();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "کاربر مهمان (دمو)", email: "guest.demo@example.test", phone: "" });

  const save = async () => {
    setBusy(true);
    await api.updateProfile(form);
    setBusy(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "پروفایل" : "Profile"} desc={isFa ? "اطلاعات حساب شما؛ اعتبارسنجی و ذخیره نهایی در سرور انجام می‌شود." : "Your account details. Validation and persistence happen server-side, not here."} />
      <Card className="max-w-2xl p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-mintfill text-acc"><CraftIcon name="account" size={25} /></span>
          <div>
            <p className="text-[15px] font-black text-ink">{form.name}</p>
            <p className="mt-0.5 text-[11.5px] text-mute">{isFa ? "مشتری — از آبان ۱۴۰۴" : "Customer — since Oct 2025"}</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={isFa ? "نام و نام خانوادگی" : "Full name"}>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label={isFa ? "ایمیل" : "Email"}>
            <Input dir="ltr" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label={isFa ? "شماره تماس" : "Phone"} hint={isFa ? "برای پیگیری سفارش‌ها استفاده می‌شود" : "Used for order follow-ups"}>
            <Input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+98" />
          </Field>
        </div>
        <div className="mt-7 flex items-center gap-3">
          <PrimaryBtn busy={busy} onClick={save}>{isFa ? "ذخیره تغییرات" : "Save changes"}</PrimaryBtn>
          {saved && <Badge tone="ok">{isFa ? "ذخیره شد (دمو)" : "Saved (demo)"}</Badge>}
        </div>
      </Card>
    </>
  );
}

/* ---------------------------- /account/security ---------------------------- */

export function AccountSecurity() {
  const { isFa } = useApp();
  const sessions = useApi(api.listSessions);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const change = async () => {
    setBusy(true);
    await api.changePassword();
    setBusy(false);
    setDone(true);
    setTimeout(() => setDone(false), 2600);
  };

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "امنیت حساب" : "Account security"} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><CraftIcon name="security" size={17} /></span>
            {isFa ? "تغییر رمز عبور" : "Change password"}
          </h2>
          <div className="mt-6 space-y-4">
            <Field label={isFa ? "رمز فعلی" : "Current password"}>
              <Input type="password" autoComplete="current-password" dir="ltr" />
            </Field>
            <Field label={isFa ? "رمز جدید" : "New password"} hint={isFa ? "حداقل ۱۰ کاراکتر با ترکیب حرف و عدد" : "Min 10 chars, letters + digits"}>
              <Input type="password" autoComplete="new-password" dir="ltr" />
            </Field>
            <div className="flex items-center gap-3 pt-1">
              <PrimaryBtn busy={busy} onClick={change}>{isFa ? "تغییر رمز" : "Update password"}</PrimaryBtn>
              {done && <Badge tone="ok">{isFa ? "انجام شد (دمو)" : "Done (demo)"}</Badge>}
            </div>
          </div>
        </Card>
        <Card className="p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><CraftIcon name="account" size={17} /></span>
            {isFa ? "نشست‌های فعال" : "Active sessions"}
          </h2>
          <ul className="mt-6 space-y-3">
            {(sessions.data ?? []).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3">
                <div>
                  <p className="font-en text-[12.5px] font-bold text-ink" dir="ltr">{s.device}</p>
                  <p className="mt-0.5 text-[11px] text-mute">{s.at}</p>
                </div>
                {s.current ? <Badge tone="ok">{isFa ? "فعلی" : "Current"}</Badge> : <GhostBtn>{isFa ? "پایان نشست (دمو)" : "Revoke (demo)"}</GhostBtn>}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[10.5px] leading-relaxed text-mute">
            {isFa ? "مدیریت واقعی نشست‌ها پس از اتصال بک‌اند فعال می‌شود." : "Real session management activates with the backend."}
          </p>
        </Card>
      </div>
    </>
  );
}
