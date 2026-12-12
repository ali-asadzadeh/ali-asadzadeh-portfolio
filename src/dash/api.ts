/**
 * Data-access facade for the dashboards.
 *
 * BACKEND READINESS:
 * Every function here is async with request-like signatures, so swapping the
 * current DEMO implementation for real HTTP calls (fetch/axios + auth token)
 * touches only this file — components never read demo data directly.
 *
 * HONESTY RULE (per brief): while no real backend exists, all data below is
 * explicitly fictional demo content, labeled in the UI as such, and it never
 * claims to be a real customer record. Mutations are in-memory only and reset
 * on reload. Nothing sensitive is stored in localStorage.
 *
 * AUTHORIZATION: in production every call must be re-authorized server-side.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ContactRequest,
  DemoUser,
  DownloadFile,
  License,
  Order,
  Payment,
  RequestStatus,
  Role,
  Ticket,
  LicenseStatus,
  OrderStatus,
} from "./roles";

/* ------------------------------- demo dataset ------------------------------ */
/* Clearly fictional names — used ONLY in development UI. */

const DEMO_SUFFIX = " (دمو)";

let users: DemoUser[] = [
  { id: "u1", name: "کاربر مهمان" + DEMO_SUFFIX, email: "guest.demo@example.test", phone: "—", role: "customer", status: "active", joinedISO: "2025-10-05", ordersCount: 2 },
  { id: "u2", name: "مشتری نمونه یک" + DEMO_SUFFIX, email: "sample1@example.test", phone: "—", role: "customer", status: "active", joinedISO: "2025-09-12", ordersCount: 1 },
  { id: "u3", name: "مدیر محتوای نمونه" + DEMO_SUFFIX, email: "content.demo@example.test", phone: "—", role: "content_manager", status: "active", joinedISO: "2025-08-20", ordersCount: 0 },
  { id: "u4", name: "پشتیبان نمونه" + DEMO_SUFFIX, email: "support.demo@example.test", phone: "—", role: "support_agent", status: "active", joinedISO: "2025-08-20", ordersCount: 0 },
];

let orders: Order[] = [
  { id: "o1", code: "AA-1024", customer: "کاربر مهمان (دمو)", items: ["استراتژی نمونه — مجوز سالانه"], totalIRT: 0, status: "pending", dateISO: "2025-12-10" },
  { id: "o2", code: "AA-1019", customer: "مشتری نمونه یک (دمو)", items: ["طراحی لندینگ فروشگاه"], totalIRT: 0, status: "paid", dateISO: "2025-11-28" },
  { id: "o3", code: "AA-1008", customer: "کاربر مهمان (دمو)", items: ["ربات تلگرام فروش"], totalIRT: 0, status: "paid", dateISO: "2025-10-30" },
  { id: "o4", code: "AA-1001", customer: "مشتری نمونه یک (دمو)", items: ["اکسپرت نمونه MetaTrader"], totalIRT: 0, status: "failed", dateISO: "2025-10-02" },
];

let licenses: License[] = [
  { id: "L1", key: "AA-PINE-••••-7F3D", product: "استراتژی نمونه Pine", status: "active", issuedISO: "2025-11-28", expiresISO: "2026-11-28", owner: "کاربر مهمان (دمو)" },
  { id: "L2", key: "AA-EA-••••-9A11", product: "اکسپرت نمونه MetaTrader", status: "expired", issuedISO: "2024-10-01", expiresISO: "2025-10-01", owner: "کاربر مهمان (دمو)" },
  { id: "L3", key: "AA-PINE-••••-2C88", product: "استراتژی نمونه Pine", status: "revoked", issuedISO: "2025-06-15", expiresISO: null, owner: "مشتری نمونه یک (دمو)" },
];

const downloads: DownloadFile[] = [
  { id: "d1", name: "strategy-sample.pine", version: "1.2.0", size: "18 KB", licensed: true, licenseId: "L1" },
  { id: "d2", name: "ea-sample.ex5", version: "0.9.4", size: "96 KB", licensed: false, licenseId: "L2" },
  { id: "d3", name: "setup-guide.pdf", version: "1.0", size: "1.2 MB", licensed: true, licenseId: "L1" },
];

let tickets: Ticket[] = [
  { id: "t1", subject: "سؤال درباره نصب استراتژی روی TradingView", status: "answered", updatedISO: "2025-12-05", excerpt: "راهنمای نصب را دریافت کردم اما در مرحله فعال‌سازی هشدار مشکل دارم…" },
  { id: "t2", subject: "تمدید مجوز منقضی‌شده", status: "open", updatedISO: "2025-12-14", excerpt: "مجوز اکسپرت من منقضی شده؛ امکان تمدید با تخفیف وجود دارد؟" },
  { id: "t3", subject: "درخواست مستندات API ربات", status: "closed", updatedISO: "2025-10-22", excerpt: "برای اتصال ربات به سیستم داخلی‌مان به مستندات نیاز داریم." },
];

let payments: Payment[] = [
  { id: "p1", ref: "DEMO-8841", gateway: "درگاه آزمایشی", amountIRT: 0, status: "success", dateISO: "2025-11-28", orderCode: "AA-1019" },
  { id: "p2", ref: "DEMO-8702", gateway: "درگاه آزمایشی", amountIRT: 0, status: "success", dateISO: "2025-10-30", orderCode: "AA-1008" },
  { id: "p3", ref: "DEMO-8519", gateway: "درگاه آزمایشی", amountIRT: 0, status: "failed", dateISO: "2025-10-02", orderCode: "AA-1001" },
];

let requests: ContactRequest[] = [
  { id: "r1", name: "بازدیدکننده نمونه (دمو)", topic: "web", excerpt: "برای فروشگاه محصولات غذایی نیاز به بازطراحی داریم…", status: "in_progress", dateISO: "2025-12-12" },
  { id: "r2", name: "بازدیدکننده نمونه (دمو)", topic: "trading", excerpt: "درخواست اطلاع از زمان انتشار استراتژی Pine…", status: "done", dateISO: "2025-12-01" },
  { id: "r3", name: "بازدیدکننده نمونه (دمو)", topic: "trading", excerpt: "امکان ساخت اکسپرت سفارشی برای رمز ارزها؟", status: "new", dateISO: "2025-12-15" },
];

const auditSeed = [
  { id: "a1", at: "2025-12-14 10:24", actor: "super_admin", action: "وضعیت سفارش AA-1019 → پرداخت‌شده" },
  { id: "a2", at: "2025-12-12 18:02", actor: "support_agent", action: "پاسخ به تیکت t1" },
  { id: "a3", at: "2025-12-01 09:41", actor: "content_manager", action: "انتشار مقاله «مدیریت ریسک»" },
];

const sessions = [
  { id: "s1", device: "Chrome — Windows", at: "اکنون (این نشست)", current: true },
  { id: "s2", device: "Mobile Browser — Android", at: "۳ روز پیش (دمو)", current: false },
];

/* -------------------------------- transport -------------------------------- */

const wait = <T,>(value: T, ms = 320): Promise<T> =>
  new Promise((res) => setTimeout(() => res(value), ms));

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

/* --------------------------------- account --------------------------------- */

export const api = {
  // user account
  listMyOrders: () => wait(clone(orders.filter((o) => o.customer.includes("کاربر مهمان")))),
  listMyLicenses: () => wait(clone(licenses.filter((l) => l.owner.includes("کاربر مهمان")))),
  listMyDownloads: () => wait(clone(downloads)),
  listMyTickets: () => wait(clone(tickets)),
  createTicket: (subject: string, body: string) => {
    const t: Ticket = { id: `t${Date.now()}`, subject: subject || body.slice(0, 40), status: "open", updatedISO: new Date().toISOString().slice(0, 10), excerpt: body };
    tickets = [t, ...tickets];
    return wait(clone(t), 420);
  },
  listSessions: () => wait(clone(sessions)),
  updateProfile: (patch: Partial<Pick<DemoUser, "name" | "email" | "phone">>) => {
    users = users.map((u) => (u.id === "u1" ? { ...u, ...patch } : u));
    return wait(clone(users[0]), 420);
  },
  changePassword: () => wait({ ok: true }, 480),

  // admin
  admin: {
    listUsers: () => wait(clone(users)),
    setUserRole: (id: string, role: Role) => {
      users = users.map((u) => (u.id === id ? { ...u, role } : u));
      return wait({ ok: true }, 420);
    },
    setUserStatus: (id: string, status: DemoUser["status"]) => {
      users = users.map((u) => (u.id === id ? { ...u, status } : u));
      return wait({ ok: true }, 420);
    },
    listOrders: () => wait(clone(orders)),
    setOrderStatus: (id: string, status: OrderStatus) => {
      orders = orders.map((o) => (o.id === id ? { ...o, status } : o));
      return wait({ ok: true }, 420);
    },
    listLicenses: () => wait(clone(licenses)),
    setLicenseStatus: (id: string, status: LicenseStatus) => {
      licenses = licenses.map((l) => (l.id === id ? { ...l, status } : l));
      return wait({ ok: true }, 420);
    },
    issueLicense: (product: string, owner: string) => {
      const l: License = {
        id: `L${Date.now()}`,
        key: `AA-DEMO-••••-${Math.random().toString(16).slice(2, 6).toUpperCase()}`,
        product,
        status: "active",
        issuedISO: new Date().toISOString().slice(0, 10),
        expiresISO: null,
        owner,
      };
      licenses = [l, ...licenses];
      return wait(clone(l), 480);
    },
    listPayments: () => wait(clone(payments)),
    listTickets: () => wait(clone(tickets)),
    setTicketStatus: (id: string, status: Ticket["status"]) => {
      tickets = tickets.map((t) => (t.id === id ? { ...t, status, updatedISO: new Date().toISOString().slice(0, 10) } : t));
      return wait({ ok: true }, 420);
    },
    listRequests: () => wait(clone(requests)),
    setRequestStatus: (id: string, status: RequestStatus) => {
      requests = requests.map((r) => (r.id === id ? { ...r, status } : r));
      return wait({ ok: true }, 420);
    },
    listAudit: () => wait(clone(auditSeed)),
  },
};

/* ------------------------------ react data hook ----------------------------- */

export function useApi<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    fnRef
      .current()
      .then((d) => setData(d))
      .catch(() => setError("load-failed"))
      .finally(() => setLoading(false));
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(reload, deps);

  return { data, loading, error, reload };
}
