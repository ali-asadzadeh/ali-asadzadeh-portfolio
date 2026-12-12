import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowUpDown, Columns3, FileDown, FlaskConical, Inbox, Loader2, Search, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";

/* -------------------------------- Demo badge ------------------------------- */

export function DemoBadge() {
  const { isFa } = useApp();
  return (
    <div className="mb-6 flex items-center gap-3 rounded-2xl border border-gold/35 bg-gold/[0.07] px-4 py-3" role="note">
      <FlaskConical size={16} className="shrink-0 text-gold" />
      <p className="text-[11.5px] leading-relaxed text-ink2">
        <b className="text-ink">{isFa ? "محیط توسعه — داده‌های نمایشی: " : "Development environment — demo data: "}</b>
        {isFa
          ? "اطلاعات این پنل نمونه و آزمایشی است و تا اتصال بک‌اند واقعی، هیچ رکورد واقعی نمایش/تغییری در سرور ثبت نمی‌شود."
          : "Everything here is sample data. Until the real backend is connected, no real records are read or written."}
      </p>
    </div>
  );
}

/* -------------------------------- Primitives ------------------------------- */

export function PageTitle({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-ink">{title}</h1>
        {desc && <p className="mt-1.5 text-[12.5px] text-mute">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-line bg-card", className)}>{children}</div>;
}

export function Stat({ icon, label, value, hint }: { icon: ReactNode; label: string; value: string; hint?: string }) {
  return (
    <Card className="group p-5 transition-colors duration-300 hover:border-acc/35">
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-xl bg-mintfill text-acc transition-transform duration-500 group-hover:rotate-6">{icon}</span>
        {hint && <span className="font-en text-[9px] font-semibold uppercase tracking-[0.2em] text-mute" dir="ltr">{hint}</span>}
      </div>
      <div className="mt-4 text-2xl font-black tracking-tight text-ink">{value}</div>
      <div className="mt-1 text-[12px] text-mute">{label}</div>
    </Card>
  );
}

/* --------------------------------- Badges ---------------------------------- */

const BADGE_TONES: Record<string, string> = {
  ok: "bg-mintfill text-acc",
  warn: "bg-gold/15 text-gold",
  bad: "bg-[#E5766C]/15 text-[#C25147] dark:text-[#E5766C]",
  mute: "bg-paper2 text-mute",
  acc: "bg-acc/10 text-acc",
};

export function Badge({ tone = "mute", children }: { tone?: keyof typeof BADGE_TONES; children: ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold", BADGE_TONES[tone])}>{children}</span>;
}

/* ---------------------------------- States --------------------------------- */

export function SkeletonRows({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2.5" aria-busy="true" aria-label="loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-xl bg-paper2" style={{ animationDelay: `${i * 90}ms`, opacity: 1 - i * 0.12 }} />
      ))}
    </div>
  );
}

export function EmptyState({ title = "خالی است", desc, action }: { title?: string; desc?: string; action?: ReactNode }) {
  const { isFa } = useApp();
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-line bg-paper2/60 px-6 py-14 text-center">
      <span className="flex size-11 items-center justify-center rounded-2xl bg-card text-mute">
        <Inbox size={19} />
      </span>
      <p className="mt-4 text-[14px] font-black text-ink">{isFa ? title : "Nothing here yet"}</p>
      {desc && <p className="mt-1.5 max-w-sm text-[12px] leading-relaxed text-mute">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  const { isFa } = useApp();
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#E5766C]/30 bg-[#E5766C]/[0.06] px-6 py-12 text-center" role="alert">
      <AlertTriangle size={20} className="text-[#C25147] dark:text-[#E5766C]" />
      <p className="mt-3 text-[13.5px] font-bold text-ink">{isFa ? "بارگذاری ناموفق بود" : "Loading failed"}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-4 rounded-full border border-line px-5 py-2 text-[12px] font-bold text-ink transition-colors hover:border-acc hover:text-acc">
          {isFa ? "تلاش مجدد" : "Retry"}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------- Table ---------------------------------- */

export interface Col<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
  className?: string;
  /** enable column sorting */
  sort?: (a: T, b: T) => number;
  /** text used for CSV export */
  csv?: (row: T) => string;
}

export function DataTable<T extends { id: string }>({
  cols,
  rows,
  loading,
  error,
  onRetry,
  searchText,
  searchPlaceholder,
  filter,
  emptyTitle,
  emptyDesc,
  pageSize = 8,
  selectable = false,
  bulkActions,
  csvName,
  columnToggle = false,
}: {
  cols: Col<T>[];
  rows: T[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  filter?: { label: string; options: string[]; active: string; onChange: (v: string) => void; match: (row: T, v: string) => boolean };
  emptyTitle?: string;
  emptyDesc?: string;
  pageSize?: number;
  selectable?: boolean;
  bulkActions?: (selected: T[], clear: () => void) => ReactNode;
  csvName?: string;
  columnToggle?: boolean;
}) {
  const { isFa } = useApp();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<1 | -1>(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [colsOpen, setColsOpen] = useState(false);

  const visibleCols = useMemo(() => cols.filter((c) => !hidden.has(c.key)), [cols, hidden]);

  const filtered = useMemo(() => {
    let list = [...rows];
    if (filter && filter.active !== "all") list = list.filter((r) => filter.match(r, filter.active));
    if (q.trim() && searchText) {
      const needle = q.trim().toLowerCase();
      list = list.filter((r) => searchText(r).toLowerCase().includes(needle));
    }
    if (sortKey) {
      const col = cols.find((c) => c.key === sortKey);
      if (col?.sort) list.sort((a, b) => col.sort!(a, b) * sortDir);
    }
    return list;
  }, [rows, q, filter, searchText, sortKey, sortDir, cols]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const view = filtered.slice(page * pageSize, page * pageSize + pageSize);

  useEffect(() => setPage(0), [q, filter?.active, sortKey, sortDir]);

  const toggleSort = (c: Col<T>) => {
    if (!c.sort) return;
    if (sortKey === c.key) setSortDir((d) => (d === 1 ? -1 : 1));
    else {
      setSortKey(c.key);
      setSortDir(1);
    }
  };

  const allViewSelected = view.length > 0 && view.every((r) => selected.has(r.id));
  const toggleAll = () => {
    const next = new Set(selected);
    if (allViewSelected) view.forEach((r) => next.delete(r.id));
    else view.forEach((r) => next.add(r.id));
    setSelected(next);
  };

  const exportCsv = () => {
    const activeCols = cols.filter((c) => !hidden.has(c.key));
    const escape = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const lines = [
      activeCols.map((c) => escape(c.label)).join(","),
      ...filtered.map((r) =>
        activeCols
          .map((c) => escape(c.csv ? c.csv(r) : String((((c.render(r) as unknown as { props?: { children?: unknown } })?.props?.children ?? "") || ""))))
          .join(","),
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${csvName ?? "export"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedRows = rows.filter((r) => selected.has(r.id));

  return (
    <Card>
      {/* toolbar */}
      {(searchText || filter || csvName || columnToggle) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
          {searchText && (
            <label className="relative min-w-52 flex-1">
              <Search size={14} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-mute" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={searchPlaceholder ?? (isFa ? "جست‌وجو…" : "Search…")}
                className="h-10 w-full rounded-xl border border-line bg-paper ps-10 pe-4 text-[13px] text-ink outline-none transition-colors placeholder:text-mute/70 focus:border-acc"
              />
            </label>
          )}
          {filter && (
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {["all", ...filter.options].map((opt) => (
                <button
                  key={opt}
                  onClick={() => filter.onChange(opt)}
                  className={cn(
                    "h-9 shrink-0 rounded-full border px-3.5 text-[11.5px] font-bold transition-colors",
                    filter.active === opt ? "border-acc bg-acc text-onacc" : "border-line text-mute hover:border-acc/50 hover:text-ink",
                  )}
                >
                  {opt === "all" ? (isFa ? "همه" : "All") : opt}
                </button>
              ))}
            </div>
          )}
          <div className="ms-auto flex items-center gap-1.5">
            {columnToggle && (
              <div className="relative">
                <button
                  onClick={() => setColsOpen(!colsOpen)}
                  className={cn("flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-bold transition-colors", colsOpen ? "border-acc text-acc" : "border-line text-mute hover:text-ink")}
                >
                  <Columns3 size={13} />
                  {isFa ? "ستون‌ها" : "Columns"}
                </button>
                {colsOpen && (
                  <div className="absolute end-0 top-11 z-30 w-48 rounded-xl border border-line bg-card p-2 shadow-lift">
                    {cols.map((c) => (
                      <label key={c.key} className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-[11.5px] font-bold text-ink2 transition-colors hover:bg-mintfill/50">
                        {c.label}
                        <input
                          type="checkbox"
                          checked={!hidden.has(c.key)}
                          onChange={() => {
                            const next = new Set(hidden);
                            if (next.has(c.key)) next.delete(c.key);
                            else next.add(c.key);
                            setHidden(next);
                          }}
                          className="size-3.5 cursor-pointer accent-[#087455]"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
            {csvName && (
              <button onClick={exportCsv} className="flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-[11px] font-bold text-mute transition-colors hover:border-acc hover:text-acc">
                <FileDown size={13} />
                CSV
              </button>
            )}
          </div>
        </div>
      )}

      {/* bulk selection bar */}
      {selectable && selectedRows.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-3 border-b border-line bg-mintfill/50 px-4 py-3">
          <span className="text-[12px] font-black text-acc">
            {isFa ? `${selectedRows.length.toLocaleString("fa-IR")} مورد انتخاب شد` : `${selectedRows.length} selected`}
          </span>
          {bulkActions?.(selectedRows, () => setSelected(new Set()))}
          <button onClick={() => setSelected(new Set())} className="ms-auto flex items-center gap-1 text-[11px] font-bold text-mute transition-colors hover:text-ink">
            <X size={12} />
            {isFa ? "پاک‌کردن" : "Clear"}
          </button>
        </motion.div>
      )}

      <div className="p-4">
        {loading ? (
          <SkeletonRows />
        ) : error ? (
          <ErrorState onRetry={onRetry} />
        ) : view.length === 0 ? (
          <EmptyState title={emptyTitle ?? (isFa ? "موردی یافت نشد" : "No results")} desc={emptyDesc} />
        ) : (
          <>
            {/* desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-start">
                <thead>
                  <tr className="border-b border-line">
                    {selectable && (
                      <th className="w-10 pb-3 pe-2 ps-3">
                        <input type="checkbox" checked={allViewSelected} onChange={toggleAll} aria-label={isFa ? "انتخاب همه" : "Select all"} className="size-4 cursor-pointer accent-[#087455]" />
                      </th>
                    )}
                    {visibleCols.map((c) => (
                      <th key={c.key} className={cn("pb-3 pe-4 ps-1 text-start text-[10.5px] font-bold uppercase tracking-wider text-mute first:ps-3", selectable && "first:ps-1", c.className)}>
                        {c.sort ? (
                          <button onClick={() => toggleSort(c)} className={cn("inline-flex items-center gap-1 uppercase tracking-wider transition-colors hover:text-ink", sortKey === c.key && "text-acc")}>
                            {c.label}
                            {sortKey === c.key ? (sortDir === 1 ? <ArrowUpDown size={10} className="rotate-0" /> : <ArrowUpDown size={10} className="rotate-180" />) : <ArrowUpDown size={10} className="opacity-35" />}
                          </button>
                        ) : (
                          c.label
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {view.map((row) => (
                    <tr key={row.id} className={cn("border-b border-linesoft transition-colors last:border-0 hover:bg-mintfill/40", selected.has(row.id) && "bg-mintfill/60")}>
                      {selectable && (
                        <td className="w-10 py-3.5 pe-2 ps-3">
                          <input
                            type="checkbox"
                            checked={selected.has(row.id)}
                            onChange={() => {
                              const next = new Set(selected);
                              if (next.has(row.id)) next.delete(row.id);
                              else next.add(row.id);
                              setSelected(next);
                            }}
                            aria-label={isFa ? "انتخاب ردیف" : "Select row"}
                            className="size-4 cursor-pointer accent-[#087455]"
                          />
                        </td>
                      )}
                      {visibleCols.map((c) => (
                        <td key={c.key} className={cn("py-3.5 pe-4 ps-1 align-middle text-[12.5px] text-ink2", !selectable && "first:ps-3", c.className)}>
                          {c.render(row)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* mobile cards */}
            <div className="space-y-3 md:hidden">
              {view.map((row) => (
                <div key={row.id} className={cn("rounded-xl border bg-paper p-4 transition-colors", selected.has(row.id) ? "border-acc/50" : "border-line")}>
                  <div className="grid gap-2.5">
                    {visibleCols.map((c) => (
                      <div key={c.key} className="flex items-center justify-between gap-3 text-[12px]">
                        <span className="shrink-0 text-[10.5px] font-bold text-mute">{c.label}</span>
                        <span className="text-end text-ink2">{c.render(row)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {pages > 1 && (
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-[11.5px] text-mute">
                <span>{isFa ? `صفحه ${page + 1} از ${pages}` : `Page ${page + 1} of ${pages}`}</span>
                <div className="flex gap-2">
                  <button disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-line px-3 py-1.5 font-bold transition-colors enabled:hover:border-acc enabled:hover:text-acc disabled:opacity-40">
                    {isFa ? "قبلی" : "Prev"}
                  </button>
                  <button disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-line px-3 py-1.5 font-bold transition-colors enabled:hover:border-acc enabled:hover:text-acc disabled:opacity-40">
                    {isFa ? "بعدی" : "Next"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  );
}

/* ---------------------------------- Modal ---------------------------------- */

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const { isFa } = useApp();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-forest/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ y: 34, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 22, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={cn("flex max-h-[88vh] w-full flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-lift", wide ? "max-w-2xl" : "max-w-lg")}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-[15px] font-black text-ink">{title}</h2>
              <button onClick={onClose} aria-label={isFa ? "بستن" : "Close"} className="flex size-8 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-acc hover:text-acc">
                <X size={15} />
              </button>
            </div>
            <div className="overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  desc,
  confirmLabel,
  danger = false,
  busy = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  desc: string;
  confirmLabel: string;
  danger?: boolean;
  busy?: boolean;
}) {
  const { isFa } = useApp();
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-[13px] leading-relaxed text-ink2">{desc}</p>
      <div className="mt-6 flex justify-end gap-2.5">
        <button onClick={onClose} className="rounded-full border border-line px-5 py-2.5 text-[12.5px] font-bold text-ink2 transition-colors hover:border-acc">
          {isFa ? "انصراف" : "Cancel"}
        </button>
        <button
          onClick={onConfirm}
          disabled={busy}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-bold text-white transition-transform hover:scale-[1.03] disabled:opacity-60",
            danger ? "bg-[#C25147]" : "bg-acc",
          )}
        >
          {busy && <Loader2 size={13} className="animate-spin" />}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

/* ---------------------------------- Forms ---------------------------------- */

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11.5px] font-bold text-ink2">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[10.5px] text-mute">{hint}</span>}
    </label>
  );
}

const inputCls =
  "h-11 w-full rounded-xl border border-line bg-paper px-4 text-[13.5px] text-ink outline-none transition-colors placeholder:text-mute/70 focus:border-acc";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputCls, props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(inputCls, "h-auto min-h-28 py-3 leading-relaxed", props.className)} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(inputCls, "cursor-pointer", props.className)} />;
}

export function PrimaryBtn({
  children,
  busy = false,
  danger = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean; danger?: boolean }) {
  return (
    <button
      {...rest}
      disabled={busy || rest.disabled}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13px] font-bold text-onacc transition-transform hover:scale-[1.02] disabled:opacity-60",
        danger ? "bg-[#C25147] text-white" : "bg-acc",
        rest.className,
      )}
    >
      {busy && <Loader2 size={14} className="animate-spin" />}
      {children}
    </button>
  );
}

export function GhostBtn(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn("rounded-full border border-line px-4 py-2 text-[11.5px] font-bold text-ink2 transition-colors hover:border-acc hover:text-acc", props.className)}
    />
  );
}

export function ToggleRow({ label, defaultOn = false, onChange }: { label: string; defaultOn?: boolean; onChange?: (v: boolean) => void }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      type="button"
      onClick={() => {
        setOn(!on);
        onChange?.(!on);
      }}
      role="switch"
      aria-checked={on}
      className="flex w-full items-center justify-between rounded-xl px-2 py-3 text-start transition-colors hover:bg-mintfill/40"
    >
      <span className="text-[13px] font-bold text-ink2">{label}</span>
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300", on ? "bg-acc" : "bg-line")}>
        <span className={cn("absolute top-1 size-4 rounded-full bg-onacc shadow transition-all duration-300", on ? "start-6" : "start-1")} />
      </span>
    </button>
  );
}

/* ------------------------------- date helper ------------------------------- */

export function fmtDate(iso: string | null | undefined, fa: boolean, fallback = "—") {
  if (!iso) return fallback;
  return new Intl.DateTimeFormat(fa ? "fa-IR" : "en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date(iso));
}

export function fmtIRT(n: number, fa: boolean) {
  if (!n) return fa ? "در فاکتور/توافق" : "Per invoice";
  return `${n.toLocaleString(fa ? "fa-IR" : "en-US")} ${fa ? "تومان" : "IRT"}`;
}
