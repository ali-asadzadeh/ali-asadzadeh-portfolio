import { Check, ClipboardList, History, Languages, Mail } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/app-context";
import { Badge, Card, DataTable, DemoBadge, Field, fmtDate, GhostBtn, Modal, PageTitle, PrimaryBtn, Select, Textarea } from "@/components/dash/ui";
import { ToggleRow } from "@/components/dash/ui";
import { api, useApi } from "@/dash/api";
import { ROLE_LABELS, ROLE_PERMISSIONS, type ContactRequest, type Permission, type Role, type Ticket } from "@/dash/roles";
import { TICKET_BADGE } from "@/pages/account/pages";

const REQUEST_BADGE: Record<string, { tone: "warn" | "acc" | "ok"; fa: string; en: string }> = {
  new: { tone: "warn", fa: "جدید", en: "New" },
  in_progress: { tone: "acc", fa: "در حال بررسی", en: "In review" },
  done: { tone: "ok", fa: "انجام‌شده", en: "Done" },
};

/* ------------------------------ /admin/requests ---------------------------- */

export function AdminRequests() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listRequests);
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<ContactRequest | null>(null);

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "درخواست‌های تماس" : "Contact requests"} desc={isFa ? "درخواست‌های رسیده از صفحه تماس؛ در نسخه نهایی از فرم سمت سرور ثبت می‌شوند." : "Inbound contact requests — stored server-side in production, triaged here."} />
      <DataTable<ContactRequest>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(r) => `${r.name} ${r.excerpt}`}
        filter={{ label: isFa ? "وضعیت" : "Status", options: ["new", "in_progress", "done"], active: status, onChange: setStatus, match: (r, v) => r.status === v }}
        emptyTitle={isFa ? "درخواستی نیست" : "No requests"}
        cols={[
          { key: "name", label: isFa ? "فرستنده" : "From", render: (r) => <span className="font-bold text-ink">{r.name}</span> },
          { key: "topic", label: isFa ? "موضوع" : "Topic", render: (r) => <Badge tone={r.topic === "trading" ? "acc" : "mute"}>{r.topic === "trading" ? (isFa ? "محصول معاملاتی" : "Trading product") : isFa ? "پروژه وب" : "Web project"}</Badge> },
          { key: "excerpt", label: isFa ? "خلاصه" : "Excerpt", render: (r) => <span className="line-clamp-1 max-w-64 text-mute">{r.excerpt}</span> },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (r) => { const b = REQUEST_BADGE[r.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "date", label: isFa ? "تاریخ" : "Date", render: (r) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(r.dateISO, isFa)}</span> },
          { key: "actions", label: "", render: (r) => <GhostBtn onClick={() => setSelected(r)}>{isFa ? "بررسی" : "Review"}</GhostBtn> },
        ]}
      />
      <Modal open={!!selected} onClose={() => setSelected(null)} title={isFa ? "بررسی درخواست" : "Review request"}>
        {selected && (
          <div className="space-y-4">
            <p className="rounded-xl border border-line bg-paper p-4 text-[13px] leading-relaxed text-ink2">{selected.excerpt}</p>
            <Field label={isFa ? "تغییر وضعیت" : "Set status"}>
              <Select
                defaultValue={selected.status}
                onChange={async (e) => {
                  await api.admin.setRequestStatus(selected.id, e.target.value as ContactRequest["status"]);
                  q.reload();
                  setSelected(null);
                }}
              >
                <option value="new">{isFa ? "جدید" : "New"}</option>
                <option value="in_progress">{isFa ? "در حال بررسی" : "In review"}</option>
                <option value="done">{isFa ? "انجام‌شده" : "Done"}</option>
              </Select>
            </Field>
            <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[12.5px] font-bold text-acc">
              <Mail size={13} />
              <span className="link-line">{isFa ? "پاسخ از طریق تلگرام" : "Reply via Telegram"}</span>
            </a>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ------------------------------- /admin/support ---------------------------- */

export function AdminSupport() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listTickets);
  const [selected, setSelected] = useState<Ticket | null>(null);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);

  const sendReply = async () => {
    if (!selected) return;
    setBusy(true);
    await api.admin.setTicketStatus(selected.id, "answered");
    setBusy(false);
    setReply("");
    setSelected(null);
    q.reload();
  };

  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "تیکت‌های پشتیبانی" : "Support tickets"} />
      <DataTable<Ticket>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(t) => `${t.subject} ${t.excerpt}`}
        emptyTitle={isFa ? "تیکتی نیست" : "No tickets"}
        cols={[
          { key: "subject", label: isFa ? "موضوع" : "Subject", render: (t) => <span className="font-bold text-ink">{t.subject}</span> },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (t) => { const b = TICKET_BADGE[t.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "updated", label: isFa ? "به‌روزرسانی" : "Updated", render: (t) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(t.updatedISO, isFa)}</span> },
          { key: "actions", label: "", render: (t) => <GhostBtn onClick={() => setSelected(t)}>{isFa ? "پاسخ" : "Reply"}</GhostBtn> },
        ]}
      />
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.subject ?? ""}>
        {selected && (
          <div className="space-y-4">
            <p className="rounded-xl border border-line bg-paper p-4 text-[13px] leading-relaxed text-ink2">{selected.excerpt}</p>
            <Field label={isFa ? "پاسخ شما" : "Your reply"}>
              <Textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder={isFa ? "پاسخ را بنویسید…" : "Write the reply…"} />
            </Field>
            <div className="flex items-center justify-between">
              <GhostBtn
                onClick={async () => {
                  await api.admin.setTicketStatus(selected.id, "closed");
                  q.reload();
                  setSelected(null);
                }}
              >
                {isFa ? "بستن تیکت" : "Close ticket"}
              </GhostBtn>
              <PrimaryBtn busy={busy} disabled={!reply.trim()} onClick={sendReply}>
                {isFa ? "ارسال پاسخ" : "Send reply"}
              </PrimaryBtn>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ------------------------------ /admin/settings ---------------------------- */

export function AdminSettings() {
  const { isFa } = useApp();
  const audit = useApi(api.admin.listAudit);
  return (
    <>
      <DemoBadge />
      <PageTitle title={isFa ? "تنظیمات سایت" : "Site settings"} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><Languages size={16} /></span>
            {isFa ? "عمومی" : "General"}
          </h2>
          <div className="mt-6 space-y-1">
            <ToggleRow label={isFa ? "زبان پیش‌فرض: فارسی" : "Default language: Persian"} defaultOn />
            <ToggleRow label={isFa ? "پیروی اولیه تم از سیستم کاربر" : "Theme follows system on first visit"} defaultOn />
            <ToggleRow label={isFa ? "نمایش بخش استراتژی‌ها" : "Show trading section"} defaultOn />
            <ToggleRow label={isFa ? "حالت نگهداری (Maintenance)" : "Maintenance mode"} />
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="flex items-center gap-2.5 text-[15px] font-black text-ink">
            <span className="flex size-9 items-center justify-center rounded-xl bg-mintfill text-acc"><History size={16} /></span>
            {isFa ? "رویدادهای مدیریتی اخیر" : "Recent admin events"}
          </h2>
          <ul className="mt-5 space-y-2.5">
            {(audit.data ?? []).map((a) => (
              <li key={a.id} className="flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3">
                <ClipboardList size={14} className="mt-0.5 shrink-0 text-acc" />
                <div>
                  <p className="text-[12px] font-bold leading-relaxed text-ink">{a.action}</p>
                  <p className="font-en mt-0.5 text-[10px] text-mute" dir="ltr">{a.at} — {a.actor}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[10.5px] leading-relaxed text-mute">
            {isFa ? "در نسخه نهایی تمام رویدادهای حساس مدیریتی (تغییر نقش، ابطال لایسنس، تأیید پرداخت) در سرور ثبت می‌شوند." : "In production all sensitive admin events (role changes, license revokes, payment verifications) are logged server-side."}
          </p>
        </Card>
      </div>
    </>
  );
}

/* -------------------------------- /admin/roles ----------------------------- */

export function AdminRoles() {
  const { isFa } = useApp();
  const allPerms: Permission[] = [
    "dashboard.admin.view", "users.manage", "orders.manage", "products.manage", "licenses.manage",
    "articles.manage", "projects.manage", "services.manage", "requests.manage", "support.manage",
    "payments.view", "seo.manage", "settings.manage", "roles.manage",
  ];
  const roles: Role[] = ["super_admin", "admin", "content_manager", "support_agent", "customer"];
  const granted = (role: Role, p: Permission) => {
    const list = ROLE_PERMISSIONS[role];
    return list === "all" || (list as Permission[]).includes(p);
  };

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "نقش‌ها و دسترسی‌ها" : "Roles & permissions"}
        desc={isFa ? "ماتریس مجوزها؛ اجرای واقعی سیاست‌ها در سمت سرور است — این جدول فقط سند طراحی است." : "The permission matrix. This table documents policy; enforcement happens on the server."}
      />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr className="border-b border-line bg-paper2/70">
                <th className="p-4 text-start text-[11px] font-bold text-mute">{isFa ? "مجوز" : "Permission"}</th>
                {roles.map((r) => (
                  <th key={r} className="p-4 text-center text-[11px] font-bold text-ink">{isFa ? ROLE_LABELS[r].fa : ROLE_LABELS[r].en}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allPerms.map((p) => (
                <tr key={p} className="border-b border-linesoft last:border-0">
                  <td className="p-4"><span className="font-en text-[11.5px] font-semibold text-ink2" dir="ltr">{p}</span></td>
                  {roles.map((r) => (
                    <td key={r} className="p-4 text-center">
                      {granted(r, p) ? (
                        <span className="mx-auto flex size-6 items-center justify-center rounded-full bg-mintfill text-acc"><Check size={12} strokeWidth={3} /></span>
                      ) : (
                        <span className="mx-auto block size-1.5 rounded-full bg-line" aria-hidden />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
