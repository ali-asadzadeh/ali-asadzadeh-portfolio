import { Hourglass, Plus } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/app-context";
import { Badge, Card, ConfirmDialog, DataTable, DemoBadge, Field, fmtDate, GhostBtn, Input, Modal, PageTitle, PrimaryBtn, Select } from "@/components/dash/ui";
import { api, useApi } from "@/dash/api";
import { tradingProducts } from "@/data/products";
import type { License } from "@/dash/roles";
import { LICENSE_BADGE } from "@/pages/account/pages";

/* ------------------------------ /admin/products ---------------------------- */

export function AdminProducts() {
  const { isFa } = useApp();
  const [editing, setEditing] = useState<(typeof tradingProducts)[number] | null>(null);

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "محصولات معاملاتی" : "Trading products"}
        desc={isFa ? "مدیریت نام، نسخه، قیمت و مجوز؛ قیمت‌ها در نسخه نهایی از سرور خوانده می‌شوند." : "Name, version, pricing and licensing — all server-authored in production."}
        action={
          <PrimaryBtn onClick={() => setEditing(tradingProducts[0])}>
            <Plus size={14} />
            {isFa ? "محصول جدید" : "New product"}
          </PrimaryBtn>
        }
      />
      <div className="grid gap-4">
        {tradingProducts.map((p) => (
          <Card key={p.slug} className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-mintfill text-acc">
              <Hourglass size={18} />
            </span>
            <div className="min-w-48 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[15px] font-black text-ink">{isFa ? p.fa.name : p.en.name}</h3>
                <Badge tone={p.status === "upcoming" ? "warn" : "ok"}>{p.status === "upcoming" ? (isFa ? "در حال آماده‌سازی" : "Upcoming") : isFa ? "منتشرشده" : "Live"}</Badge>
              </div>
              <p className="font-en mt-1 text-[11px] text-mute" dir="ltr">
                {p.platform === "tradingview-pine" ? "TradingView · Pine Script" : "MetaTrader · EA"} — /trading/{p.slug}
              </p>
            </div>
            <div className="flex items-center gap-6 text-[12px]">
              <div className="text-center">
                <p className="text-[10px] text-mute">{isFa ? "قیمت" : "Price"}</p>
                <p className="mt-0.5 font-bold text-ink">{p.priceIRT ? p.priceIRT.toLocaleString(isFa ? "fa-IR" : "en-US") : isFa ? "تعیین نشده" : "Unset"}</p>
              </div>
              <GhostBtn onClick={() => setEditing(p)}>{isFa ? "ویرایش" : "Edit"}</GhostBtn>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isFa ? "ویرایش محصول" : "Edit product"} wide>
        {editing && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={isFa ? "نام محصول" : "Product name"}>
              <Input defaultValue={editing.fa.name} />
            </Field>
            <Field label="Slug" hint={isFa ? "مسیر URL محصول" : "Product URL path"}>
              <Input dir="ltr" defaultValue={editing.slug} />
            </Field>
            <Field label={isFa ? "قیمت (تومان)" : "Price (IRT)"} hint={isFa ? "خالی = نامشخص؛ نمایش «هنگام انتشار»" : "Empty = shown as 'at release'"}>
              <Input dir="ltr" type="number" placeholder="—" defaultValue={editing.priceIRT ?? ""} />
            </Field>
            <Field label={isFa ? "نوع مجوز" : "License type"}>
              <Select defaultValue="personal">
                <option value="personal">{isFa ? "شخصی" : "Personal"}</option>
                <option value="lifetime">{isFa ? "دائمی" : "Lifetime"}</option>
              </Select>
            </Field>
            <Field label={isFa ? "وضعیت" : "Status"}>
              <Select defaultValue={editing.status}>
                <option value="upcoming">{isFa ? "در حال آماده‌سازی" : "Upcoming"}</option>
                <option value="available">{isFa ? "موجود" : "Available"}</option>
                <option value="sold-out">{isFa ? "ناموجود" : "Sold out"}</option>
              </Select>
            </Field>
            <div className="flex items-end justify-end gap-2.5 sm:col-span-2">
              <GhostBtn onClick={() => setEditing(null)}>{isFa ? "انصراف" : "Cancel"}</GhostBtn>
              <PrimaryBtn onClick={() => setEditing(null)}>{isFa ? "ذخیره (دمو)" : "Save (demo)"}</PrimaryBtn>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

/* ------------------------------ /admin/licenses ---------------------------- */

export function AdminLicenses() {
  const { isFa } = useApp();
  const q = useApi(api.admin.listLicenses);
  const [status, setStatus] = useState("all");
  const [issueOpen, setIssueOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<License | null>(null);
  const [busy, setBusy] = useState(false);
  const [issueOwner, setIssueOwner] = useState("");

  const revoke = async () => {
    if (!revokeTarget) return;
    setBusy(true);
    await api.admin.setLicenseStatus(revokeTarget.id, "revoked");
    setBusy(false);
    setRevokeTarget(null);
    q.reload();
  };

  const issue = async () => {
    setBusy(true);
    await api.admin.issueLicense("استراتژی نمونه Pine", issueOwner || "کاربر مهمان (دمو)");
    setBusy(false);
    setIssueOpen(false);
    q.reload();
  };

  return (
    <>
      <DemoBadge />
      <PageTitle
        title={isFa ? "لایسنس‌ها" : "Licenses"}
        desc={isFa ? "صدور، تمدید و ابطال مجوز؛ کلیدها فقط از سرور صادر و هرگز در مرورگر ساخته نمی‌شوند." : "Issue, renew, revoke. Keys are generated and stored where they belong: on the server."}
        action={<PrimaryBtn onClick={() => setIssueOpen(true)}><Plus size={14} />{isFa ? "صدور لایسنس" : "Issue license"}</PrimaryBtn>}
      />
      <DataTable<License>
        loading={q.loading}
        error={!!q.error}
        onRetry={q.reload}
        rows={q.data ?? []}
        searchText={(l) => `${l.key} ${l.product} ${l.owner}`}
        filter={{ label: isFa ? "وضعیت" : "Status", options: ["active", "expired", "revoked"], active: status, onChange: setStatus, match: (l, v) => l.status === v }}
        emptyTitle={isFa ? "لایسنسی نیست" : "No licenses"}
        cols={[
          { key: "key", label: isFa ? "کلید" : "Key", render: (l) => <span className="font-en text-[11px] font-bold text-ink" dir="ltr">{l.key}</span> },
          { key: "product", label: isFa ? "محصول" : "Product", render: (l) => l.product },
          { key: "owner", label: isFa ? "مالک" : "Owner", render: (l) => l.owner },
          { key: "status", label: isFa ? "وضعیت" : "Status", render: (l) => { const b = LICENSE_BADGE[l.status]; return <Badge tone={b.tone}>{isFa ? b.fa : b.en}</Badge>; } },
          { key: "expires", label: isFa ? "اعتبار تا" : "Valid until", render: (l) => <span className="font-en whitespace-nowrap" dir="ltr">{fmtDate(l.expiresISO, isFa, isFa ? "دائمی" : "Lifetime")}</span> },
          {
            key: "actions", label: "",
            render: (l) => (l.status === "active" ? <GhostBtn onClick={() => setRevokeTarget(l)}>{isFa ? "ابطال" : "Revoke"}</GhostBtn> : null),
          },
        ]}
      />

      <Modal open={issueOpen} onClose={() => setIssueOpen(false)} title={isFa ? "صدور لایسنس جدید" : "Issue new license"}>
        <div className="space-y-4">
          <Field label={isFa ? "مالک (ایمیل/نام کاربر)" : "Owner (user email/name)"}>
            <Input value={issueOwner} onChange={(e) => setIssueOwner(e.target.value)} placeholder={isFa ? "مشتری را مشخص کنید…" : "Identify the customer…"} />
          </Field>
          <Field label={isFa ? "محصول" : "Product"}>
            <Select>
              <option>{isFa ? "استراتژی نمونه Pine" : "Sample Pine strategy"}</option>
            </Select>
          </Field>
          <div className="flex justify-end gap-2.5">
            <GhostBtn onClick={() => setIssueOpen(false)}>{isFa ? "انصراف" : "Cancel"}</GhostBtn>
            <PrimaryBtn busy={busy} onClick={issue}>{isFa ? "صدور" : "Issue"}</PrimaryBtn>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!revokeTarget}
        onClose={() => setRevokeTarget(null)}
        onConfirm={revoke}
        busy={busy}
        danger
        title={isFa ? "ابطال لایسنس" : "Revoke license"}
        desc={isFa ? `لایسنس ${revokeTarget?.key} ابطال شود؟ دسترسی دانلود مرتبط بلافاصله قطع می‌شود و رویداد ثبت می‌گردد.` : `Revoke ${revokeTarget?.key}? Related download access ends immediately and the event is logged.`}
        confirmLabel={isFa ? "ابطال" : "Revoke"}
      />
    </>
  );
}
