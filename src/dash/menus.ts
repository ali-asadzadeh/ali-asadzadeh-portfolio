import type { AdminMenuGroup } from "@/components/dash/admin-shell";

/* --------------------------------- account --------------------------------- */

export const accountMenu: AdminMenuGroup[] = [
  {
    key: "main",
    fa: "حساب",
    en: "Account",
    items: [
      { to: "/account", fa: "نمای کلی", en: "Overview", icon: "overview", end: true },
      { to: "/account/orders", fa: "سفارش‌های من", en: "My Orders", icon: "orders" },
      { to: "/account/products", fa: "محصولات من", en: "My Products", icon: "products" },
      { to: "/account/licenses", fa: "لایسنس‌ها", en: "Licenses", icon: "licenses" },
      { to: "/account/downloads", fa: "دانلودها", en: "Downloads", icon: "downloads" },
      { to: "/account/support", fa: "پشتیبانی", en: "Support", icon: "support" },
      { to: "/account/profile", fa: "پروفایل", en: "Profile", icon: "profile" },
      { to: "/account/security", fa: "امنیت", en: "Security", icon: "security" },
    ],
  },
];

/* ---------------------------------- admin ---------------------------------- */

export const adminMenu: AdminMenuGroup[] = [
  {
    key: "workspace",
    fa: "میز کار",
    en: "Workspace",
    items: [
      { to: "/admin", fa: "نمای کلی", en: "Overview", icon: "overview", end: true },
      { to: "/admin/analytics", fa: "تحلیل‌ها", en: "Analytics", icon: "analytics" },
      { to: "/admin/activity", fa: "رویدادها", en: "Activity Logs", icon: "activity" },
    ],
  },
  {
    key: "business",
    fa: "تجارت",
    en: "Business",
    items: [
      { to: "/admin/users", fa: "کاربران", en: "Users", icon: "users" },
      { to: "/admin/orders", fa: "سفارش‌ها", en: "Orders", icon: "orders", badge: 1 },
      { to: "/admin/products", fa: "محصولات", en: "Products", icon: "products" },
      { to: "/admin/strategies", fa: "استراتژی‌ها", en: "Trading Strategies", icon: "trading" },
      { to: "/admin/licenses", fa: "لایسنس‌ها", en: "Licenses", icon: "licenses" },
      { to: "/admin/payments", fa: "پرداخت‌ها", en: "Payments", icon: "payments" },
    ],
  },
  {
    key: "content",
    fa: "محتوا",
    en: "Content",
    items: [
      { to: "/admin/pages", fa: "صفحات سایت", en: "Website Pages", icon: "frontend" },
      { to: "/admin/articles", fa: "مقالات", en: "Articles", icon: "articles" },
      { to: "/admin/projects", fa: "پروژه‌ها", en: "Projects", icon: "projects" },
      { to: "/admin/services", fa: "خدمات", en: "Services", icon: "services" },
      { to: "/admin/media", fa: "کتابخانه رسانه", en: "Media Library", icon: "media" },
    ],
  },
  {
    key: "inbound",
    fa: "ارتباطات",
    en: "Communication",
    items: [
      { to: "/admin/requests", fa: "درخواست‌ها", en: "Contact Requests", icon: "requests" },
      { to: "/admin/support", fa: "تیکت‌ها", en: "Support Tickets", icon: "support", badge: 1 },
      { to: "/admin/notifications", fa: "اعلان‌ها", en: "Notifications", icon: "notifications" },
    ],
  },
  {
    key: "system",
    fa: "سیستم",
    en: "System",
    items: [
      { to: "/admin/roles", fa: "نقش‌ها و مجوزها", en: "Roles & Permissions", icon: "roles" },
      { to: "/admin/security", fa: "امنیت", en: "Security", icon: "security" },
      { to: "/admin/seo", fa: "تنظیمات SEO", en: "SEO Settings", icon: "seo" },
      { to: "/admin/settings", fa: "تنظیمات عمومی", en: "General Settings", icon: "settings" },
    ],
  },
];
