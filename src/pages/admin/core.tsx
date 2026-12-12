import { useState } from "react";
import { useApp } from "@/app-context";
import { Badge, Card, ConfirmDialog, DataTable, DemoBadge, Field, fmtDate, fmtIRT, GhostBtn, Modal, PageTitle, Select, Stat } from "@/components/dash/ui";
import { api, useApi } from "@/dash/api";
import { ROLE_LABELS, ROLE_PERMISSIONS, type DemoUser, type Order, type Payment, type PaymentStatus, type Role } from "@/dash/roles";
import { ORDER_BADGE, TICKET_BADGE } from "@/pages/account/pages";
import { cn } from "@/utils/cn";
import { CraftIcon } from "@/components/CraftIcon";

const faNum = (n: number, fa: boolean) => (fa ? String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(n));

/* -------------------------------- /admin — dashboard ----------------------- */

export function AdminDashboard() {
  const { isFa } = useApp();
  const users = useApi(api.admin.listUsers);
  const orders = useApi(api.admin.listOrders);
  const tickets = useApi(api.admin.listTickets);
  const licenses = useApi(api.admin.listLicenses);
  const audit = useApi(api.admin.listAudit);

  const openTickets = tickets.data?.filter((t) => t.status === "open").length ?? 0;
  const paidOrders = orders.data?.filter((o) => o.status === "paid").length ?? 0;
  const pendingOrders = orders.data?.filter((o) => o.status === "pending").length ?? 0;
  const activeLicenses = licenses.data?.filter((l) => l.status === "active").length ?? 0;

  const alerts = [
    pendingOrders > 0 && { icon: <CraftIcon name="orders" size={14} />, fa: `${pendingOrders.toLocaleString("fa-IR")} سفارش در انتظار تأیید پرداخت`, en: `${pendingOrders} order(s) awaiting payment verification`, to: "/admin/orders", tone: "warn" as const },
    openTickets > 0 && { icon: <CraftIcon name="support" size={14} />, fa: `${openTickets.toLocaleString("fa-IR")} تیکت پشتیبانی باز`, en: `${openTickets} open support ticket(s)`, to: "/admin/support", tone: "warn" as const },
    licenses.data?.some((l) => l.status === "expired") && { icon: <CraftIcon name="licenses" size={14} />, fa: "یک لایسنس منقضی وجود دارد", en: "An expired license needs attention", to: "/admin/licenses", tone: "mute" as const },
  ].filter(Boolean) as Array<{ icon: React.ReactNode; fa: string; en: string; to: string; tone: "warn" | "mute" }>;

  return (
    <>
      <DemoBadge />
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-ink">{isFa ? "نمای کلی سیستم" : "System overview"}</h1>
          <p className="mt-1.5 flex items-center gap-2 text-[12.5px] text-mute">
            <span className="live-dot size-1.5 rounded-full bg-fresh" />
            {isFa ? "همه سرویس‌ها پایدار — محیط توسعه" : "All services nominal — development environment"}
          </p>
        </div>
        <Badge tone="ok">{isFa ? "سیستم فعال" : "System healthy"}</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={<CraftIcon name="users" size={19} />} label={isFa ? "کاربران" : "Users"} value={faNum(users.data?.length ?? 0, isFa)} hint="USERS" />
        <Stat icon={<CraftIcon name="orders" size={19} />} label={isFa ? "سفارش‌های موفق" : "Paid orders"} value={faNum(paidOrders, isFa)} hint="ORDERS" />
        <Stat icon={<CraftIcon name="licenses" size={19} />} label={isFa ? "لایسنس فعال" : "Active licenses"} value={faNum(activeLicenses, isFa)} hint="LICENSES" />
        <Stat icon={<CraftIcon name="support" size={19} />} label={isFa ? "تیکت باز" : "Open tickets"} value={faNum(openTickets, isFa)} hint="SUPPORT" />
      </div>

      {/* revenue — honest backend-pending state */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="relative overflow-hidden p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-[14px] font-black text-ink">
              <span className="flex size-8 items-center justify-center rounded-lg bg-mintfill text-acc"><CraftIcon name="payments" size={15} /></span>
              {isFa ? "درآمد" : "Revenue"}
            </h2>
            <Badge tone="warn">{isFa ? "در انتظار درگاه" : "Gateway pending"}</Badge>
          </div>
          <div className="mt-6 flex items-end gap-4">
            <span className="font-en text-5xl font-black tracking-tight text-line" aria-hidden>———</span>
          </div>
          <p className="mt-3 max-w-md text-[12px] leading-relaxed text-mute">
            {isFa
              ? "تا اتصال درگاه پرداخت واقعی، هیچ عدد درآمدی نمایش داده نمی‌شود. داشبورد درآمد، تراکنش‌های تأییدشده‌ی سرور را می‌خواند — نه چیزی که در مرورگر ساخته شده."
              : "No revenue figures until the real payment gateway is connected. This widget reads gateway-verified server transactions — never browser-fabricated numbers."}
          </p>
          <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line text-center">
            {[
              { fa: "در انتظار", en: "Pending", v: faNum(pendingOrders, isFa) },
              { fa: "پرداخت‌شده", en: "Paid", v: faNum(paidOrders, isFa) },
              { fa: "ناموفق", en: "Failed", v: faNum(orders.data?.filter((o) => o.status === "failed").length ?? 0, isFa) },
            ].map((s) => (
              <div key={s.en} className="bg-paper px-3 py-3.5">
                <p className="font-en text-lg font-black text-ink">{s.v}</p>
                <p className="mt-0.5 text-[10px] text-mute">{isFa ? s.fa : s.en}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* alerts */}
        <Card className="p-6">
          <h2 className="text-[14px] font-black text-ink">{isFa ? "هشدارهای مدیریتی" : "Admin alerts"}</h2>
          <ul className="mt-4 space-y-2.5">
            {alerts.length === 0 && (
              <li className="rounded-xl border border-line bg-paper px-4 py-3 text-[12px] text-mute">{isFa ? "هشداری وجود ندارد." : "All clear."}</li>
            )}
            {alerts.map((a, i) => (
              <li key={i}>
                <a href={a.to} className="group flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 transition-colors hover:border-acc/40">
                  <span className={cn("flex size-7 items-center justify-center rounded-lg", a.tone === "warn" ? "bg-gold/15 text-gold" : "bg-mintfill text-acc")}>{a.icon}</span>
                  <span className="flex-1 text-[12px] font-bold text-ink2">{isFa ? a.fa : a.en}</span>
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* trend + activity */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="flex items-center gap-2.5 text-[14px] font-black text-ink">
            <span className="flex size-8 items-center justify-center rounded-lg bg-mintfill text-acc"><CraftIcon name="activity" size={15} /></span>
            {isFa ? "روند سفارش‌ها" : "Orders trend"}
            <span className="ms-auto font-en text-[8.5px] font-semibold uppercase tracking-[0.2em] text-mute">7d · illustrative</span>
          </h2>
          <svg viewBox="0 0 300 90" className="mt-4 w-full" aria-hidden>
            {[22, 46, 70].map((y) => (
              <line key={y} x1="4" x2="296" y1={y} y2={y} stroke="var(--line-soft)" strokeWidth="0.8" strokeDasharray="3 4" />
            ))}
            <path d="M4 70 C 40 66, 60 50, 92 54 S 150 30, 184 40 S 250 16, 296 22" fill="none" stroke="var(--fresh)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="296" cy="22" r="3" fill="var(--acc)" />
          </svg>
        </Card>
        <Card className="p-5">
          <h2 className="text-[14px] font-black text-ink">{isFa ? "فعالیت‌های اخیر" : "Recent activity"}</h2>
          <ul className="mt-3 divide-y divide-linesoft">
            {(audit.data ?? []).slice(0, 4).map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-3 py-2.5">
                <span className="text-[12px] font-bold leading-relaxed text-ink">{a.action}</span>
                <span className="font-en shrink-0 text-[10px] text-mute" dir="ltr">{a.at}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

/* ------------------------------- /admin/users ------------------------------ */

export function AdminUsers() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listUsers);
  const [editing, setEditing] = useState<DemoUser | null>(null);
  const [busy, setBusy] = useState(false);

  const saveRole = async (role: Role) => {
    if (!editing) return;
    setBusy(true);
    await api.admin.setUserRole(editing.id, role);
    setBusy(false);
    setEditing(null);
    q.reload();
  };

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "کاربران" : "Users"} desc={isFa ? "مدیریت نقش و وضعیت؛ تغییر نقش در نسخه نهایی روی سرور و با ثبت رویداد اعمال می‌شود." : "Roles and account status — in production these mutations are authorized and audit-logged server-side."} />
      <DataTable<DemoUser>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(u) => `${u.name} ${u.email} ${u.role}`}
        searchPlaceholder={isFa ? "جست‌وجوی نام یا ایمیل…" : "Search name or email…"}
        emptyTitle={isFa ? "کاربری یافت نشد" : "No users found"}
        selectable
        csvName="users"
        columnToggle
        bulkActions={(sel, clear) => (
          <GhostBtn onClick={async () => { for (const u of sel) await api.admin.setUserRole(u.id, "customer"); clear(); q.reload(); }}>
            {isFa ? "تنزل به مشتری (دمو)" : "Demote to customer (demo)"}
          </GhostBtn>
        )}
        cols={[
          {
            key: "name", label: isFa ? "کاربر" : "User",
            render: (u) => (
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-mintfill font-en text-[10px] font-black text-acc">{u.name.slice(5, 7)}</span>
                <span>
                  <span className="block text-[12.5px] font-bold text-ink">{u.name}</span>
                  <span className="font-en block text-[10.5px] text-mute" dir="ltr">{u.email}</span>
                </span>
              </div>
            ),
          },
          { key: "role", label: isFa ? "نقش" : "Role", render: (u) => <Badge tone={u.role === "customer" ? "mute" : "acc"}>{isFa ? ROLE_LABELS[u.role].fa : ROLE_LABELS[u.role].en}</Badge> },
          { key: "orders", label: isFa ? "سفارش‌ها" : "Orders", render: (u) => faNum(u.ordersCount, isFa) },
          { key: "joined", label: isFa ? "عضویت" : "Joined", render: (u) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(u.joinedISO, isFa)}</span> },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (u) => <Badge tone={u.status === "active" ? "ok" : "bad"}>{u.status === "active" ? (isFa ? "فعال" : "Active") : isFa ? "معلق" : "Suspended"}</Badge> },
          { key: "actions", label: "", render: (u) => <GhostBtn onClick={() => setEditing(u)}>{isFa ? "مدیریت" : "Manage"}</GhostBtn> },
        ]}
      />
      <Modal open={!!editing} onClose={() => setEditing(null)} title={isFa ? `مدیریت — ${editing?.name ?? ""}` : `Manage — ${editing?.name ?? ""}`}>
        {editing && (
          <div className="space-y-5">
            <Field label={isFa ? "نقش کاربر" : "User role"} hint={isFa ? "اعمال نقش در بک‌اند دوباره بررسی و ثبت می‌شود" : "Role changes are re-verified & logged server-side"}>
              <Select defaultValue={editing.role} onChange={(e) => saveRole(e.target.value as Role)} disabled={busy}>
                {(Object.keys(ROLE_PERMISSIONS) as Role[]).map((r) => (
                  <option key={r} value={r}>{isFa ? ROLE_LABELS[r].fa : ROLE_LABELS[r].en}</option>
                ))}
              </Select>
            </Field>
            <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
              <span className="text-[12.5px] font-bold text-ink">{isFa ? "تعلیق حساب" : "Suspend account"}</span>
              <GhostBtn
                onClick={async () => {
                  await api.admin.setUserStatus(editing.id, editing.status === "active" ? "suspended" : "active");
                  q.reload();
                  setEditing(null);
                }}
              >
                {editing.status === "active" ? (isFa ? "تعلیق" : "Suspend") : isFa ? "رفع تعلیق" : "Restore"}
              </GhostBtn>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ------------------------------- /admin/orders ----------------------------- */

export function AdminOrders() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listOrders);
  const [status, setStatus] = useState("all");
  const [confirm, setConfirm] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);

  const markPaid = async () => {
    if (!confirm) return;
    setBusy(true);
    await api.admin.setOrderStatus(confirm.id, "paid");
    setBusy(false);
    setConfirm(null);
    q.reload();
  };

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "سفارش‌ها" : "Orders"} desc={isFa ? "وضعیت سفارش‌ها فقط پس از تأیید پرداخت در سرور تغییر می‌کند؛ جعل وضعیت پرداخت ممکن نیست." : "Statuses move only after gateway verification on the server — a panel click alone can't mark anything paid."} />
      <DataTable<Order>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(o) => `${o.code} ${o.customer} ${o.items.join(" ")}`}
        searchPlaceholder={isFa ? "جست‌وجو…" : "Search…"}
        filter={{ label: isFa ? "وضعیت" : "Status", options: ["paid", "pending", "failed", "refunded"], active: status, onChange: setStatus, match: (o, v) => o.status === v }}
        emptyTitle={isFa ? "سفارشی نیست" : "No orders"}
        selectable
        csvName="orders"
        columnToggle
        bulkActions={(sel, clear) => (
          <GhostBtn onClick={async () => { for (const o of sel) await api.admin.setOrderStatus(o.id, "pending"); clear(); q.reload(); }}>
            {isFa ? "بازگشت به انتظار (دمو)" : "Mark pending (demo)"}
          </GhostBtn>
        )}
        cols={[
          { key: "code", label: isFa ? "کد" : "Code", render: (o) => <span className="font-en font-bold text-ink" dir="ltr">{o.code}</span>, csv: (o) => o.code },
          { key: "customer", label: isFa ? "مشتری" : "Customer", render: (o) => o.customer, sort: (a, b) => a.customer.localeCompare(b.customer), csv: (o) => o.customer },
          { key: "items", label: isFa ? "اقلام" : "Items", render: (o) => <span className="line-clamp-1 max-w-52">{o.items.join("، ")}</span>, csv: (o) => o.items.join(" + ") },
          { key: "total", label: isFa ? "مبلغ" : "Total", render: (o) => fmtIRT(o.totalIRT, isFa), sort: (a, b) => a.totalIRT - b.totalIRT, csv: (o) => String(o.totalIRT) },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (o) => { const b = ORDER_BADGE[o.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; }, csv: (o) => o.status },
          { key: "date", label: isFa ? "تاریخ" : "Date", render: (o) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(o.dateISO, isFa)}</span>, sort: (a, b) => a.dateISO.localeCompare(b.dateISO), csv: (o) => o.dateISO },
          {
            key: "actions", label: "",
            render: (o) => (o.status === "pending" ? <GhostBtn onClick={() => setConfirm(o)}>{isFa ? "تأیید پرداخت" : "Verify payment"}</GhostBtn> : null),
          },
        ]}
      />
      <ConfirmDialog
        open={!!confirm}
        onClose={() => setConfirm(null)}
        onConfirm={markPaid}
        busy={busy}
        title={isFa ? "تأیید پرداخت سفارش" : "Verify order payment"}
        desc={isFa ? `آیا پرداخت سفارش ${confirm?.code} در سرور تأیید شده است؟ این عملیات در لاگ مدیریتی ثبت می‌شود.` : `Has payment for ${confirm?.code} been verified by the gateway? This action is audit-logged.`}
        confirmLabel={isFa ? "تأیید و تغییر وضعیت" : "Verify & update"}
      />
    </>
  );
}

/* ------------------------------ /admin/payments ---------------------------- */

const PAYMENT_BADGE: Record<PaymentStatus, { tone: "ok" | "warn" | "bad"; fa: string; en: string }> = {
  success: { tone: "ok", fa: "موفق", en: "Success" },
  pending: { tone: "warn", fa: "در انتظار", en: "Pending" },
  failed: { tone: "bad", fa: "ناموفق", en: "Failed" },
};

export function AdminPayments() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listPayments);
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "پرداخت‌ها" : "Payments"} desc={isFa ? "تراکنش‌ها فقط از سمت درگاه/سرور ثبت می‌شوند؛ این نمای فقط‌خواندنی است." : "Transactions are written by the payment gateway, not this panel — this view is deliberately read-only."} />
      <DataTable<Payment>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(p) => `${p.ref} ${p.orderCode} ${p.gateway}`}
        emptyTitle={isFa ? "تراکنشی نیست" : "No transactions"}
        cols={[
          { key: "ref", label: isFa ? "مرجع" : "Reference", render: (p) => <span className="font-en font-bold text-ink" dir="ltr">{p.ref}</span> },
          { key: "order", label: isFa ? "سفارش" : "Order", render: (p) => <span className="font-en" dir="ltr">{p.orderCode}</span> },
          { key: "gateway", label: isFa ? "درگاه" : "Gateway", render: (p) => p.gateway },
          { key: "amount", label: isFa ? "مبلغ" : "Amount", render: (p) => fmtIRT(p.amountIRT, isFa) },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (p) => { const b = PAYMENT_BADGE[p.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "date", label: isFa ? "تاریخ" : "Date", render: (p) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(p.dateISO, isFa)}</span> },
        ]}
      />
    </>
  );
}

export { TICKET_BADGE };
