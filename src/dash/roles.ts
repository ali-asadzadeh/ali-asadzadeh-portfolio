/**
 * Roles & permission matrix for the dashboard(s).
 *
 * IMPORTANT (per brief): hiding menu items is NOT access control.
 * `can()` below mirrors the policy the real backend must enforce
 * server-side; the UI uses it for display + route guards, while every
 * sensitive action goes through the API layer where a real backend will
 * re-check authorization.
 */

export type Role = "super_admin" | "admin" | "content_manager" | "support_agent" | "customer";

export type Permission =
  | "dashboard.admin.view"
  | "users.manage"
  | "orders.manage"
  | "products.manage"
  | "licenses.manage"
  | "articles.manage"
  | "projects.manage"
  | "services.manage"
  | "requests.manage"
  | "support.manage"
  | "payments.view"
  | "seo.manage"
  | "settings.manage"
  | "roles.manage"
  | "account.self";

export const ROLE_PERMISSIONS: Record<Role, Permission[] | "all"> = {
  super_admin: "all",
  admin: "all",
  content_manager: ["articles.manage", "projects.manage", "services.manage", "seo.manage", "dashboard.admin.view", "account.self"],
  support_agent: ["support.manage", "requests.manage", "dashboard.admin.view", "account.self"],
  customer: ["account.self"],
};

export const ROLE_LABELS: Record<Role, { fa: string; en: string }> = {
  super_admin: { fa: "مدیر ارشد", en: "Super Admin" },
  admin: { fa: "مدیر", en: "Admin" },
  content_manager: { fa: "مدیر محتوا", en: "Content Manager" },
  support_agent: { fa: "پشتیبان", en: "Support Agent" },
  customer: { fa: "مشتری", en: "Customer" },
};

export function can(role: Role, perm: Permission): boolean {
  const list = ROLE_PERMISSIONS[role];
  return list === "all" || list.includes(perm);
}

/* ------------------------------- Domain types ------------------------------ */

export type OrderStatus = "paid" | "pending" | "failed" | "refunded";
export type LicenseStatus = "active" | "expired" | "revoked";
export type TicketStatus = "open" | "answered" | "closed";
export type PaymentStatus = "success" | "pending" | "failed";
export type RequestStatus = "new" | "in_progress" | "done";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: "active" | "suspended";
  joinedISO: string;
  ordersCount: number;
}

export interface Order {
  id: string;
  code: string;
  customer: string;
  items: string[];
  totalIRT: number;
  status: OrderStatus;
  dateISO: string;
}

export interface License {
  id: string;
  key: string;
  product: string;
  status: LicenseStatus;
  issuedISO: string;
  expiresISO: string | null;
  owner: string;
}

export interface Ticket {
  id: string;
  subject: string;
  status: TicketStatus;
  updatedISO: string;
  excerpt: string;
}

export interface Payment {
  id: string;
  ref: string;
  gateway: string;
  amountIRT: number;
  status: PaymentStatus;
  dateISO: string;
  orderCode: string;
}

export interface ContactRequest {
  id: string;
  name: string;
  topic: "web" | "trading";
  excerpt: string;
  status: RequestStatus;
  dateISO: string;
}

export interface DownloadFile {
  id: string;
  name: string;
  version: string;
  size: string;
  licensed: boolean;
  licenseId: string | null;
}
