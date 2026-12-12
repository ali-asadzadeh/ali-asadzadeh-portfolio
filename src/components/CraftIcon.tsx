import { cn } from "@/utils/cn";

export type CraftIconName =
  | "home" | "about" | "services" | "projects" | "trading" | "articles" | "contact" | "account"
  | "frontend" | "backend" | "commerce" | "seo" | "automation" | "bot"
  | "overview" | "orders" | "products" | "licenses" | "downloads" | "support" | "profile" | "security"
  | "analytics" | "activity" | "users" | "payments" | "media" | "requests" | "notifications" | "roles" | "settings"
  | "instagram" | "telegram" | "bale" | "phone";

interface Props {
  name: CraftIconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

/**
 * Bespoke icon language for the brand. Every glyph uses the same 24px grid,
 * rounded broken strokes and one digital node — a visual cousin of the AA mark.
 */
export function CraftIcon({ name, size = 20, className, strokeWidth = 1.65 }: Props) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const node = (x: number, y: number, key = "n") => <rect key={key} x={x - 1.25} y={y - 1.25} width="2.5" height="2.5" rx=".65" fill="currentColor" stroke="none" />;

  const glyphs: Record<CraftIconName, React.ReactNode> = {
    home: <><path {...common} d="m4 11 8-6.5 8 6.5M6.7 10v9.2h10.6V10M10 19v-5h4v5" />{node(19.5, 6.5)}</>,
    about: <><circle {...common} cx="12" cy="8" r="3.2" /><path {...common} d="M5.5 19c.8-3.5 3-5.3 6.5-5.3s5.7 1.8 6.5 5.3M4 5v4M4 5h4" />{node(19.5, 17.5)}</>,
    services: <><path {...common} d="M5 6h5v5H5zM14 13h5v5h-5zM10 8.5h4M16.5 8.5V13M7.5 11v4.5H14" />{node(18.5, 6.5)}</>,
    projects: <><rect {...common} x="4" y="6" width="13" height="11" rx="2" /><path {...common} d="M8 4h12v11M7 10h7M7 13h4" />{node(19.5, 18.5)}</>,
    trading: <><path {...common} d="M5 7v8M3.5 10h3M10 4v13M8.5 7h3M15 8v11M13.5 14h3M20 5v10M18.5 8h3" />{node(20, 19)}</>,
    articles: <><path {...common} d="M6 4.5h9l3 3V20H6zM15 4.5V8h3M9 11h6M9 14h6M9 17h3" />{node(19.5, 18.5)}</>,
    contact: <><path {...common} d="m3.5 11 17-7-5.8 16-3.3-6.8zM11.4 13.2 20.5 4M14.7 20l-3.3-6.8" />{node(5, 18)}</>,
    account: <><circle {...common} cx="12" cy="8" r="3" /><path {...common} d="M5.5 19c.8-3.6 3-5.4 6.5-5.4s5.7 1.8 6.5 5.4" />{node(19.5, 5)}</>,
    frontend: <><path {...common} d="m8 6-5 6 5 6M16 6l5 6-5 6M14 4l-4 16" />{node(19.5, 3.5)}</>,
    backend: <><ellipse {...common} cx="12" cy="6" rx="7" ry="3" /><path {...common} d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />{node(20, 9)}</>,
    commerce: <><path {...common} d="M6 8h12l-1 12H7zM9 8V6a3 3 0 0 1 6 0v2M9 13h6" />{node(19.5, 5)}</>,
    seo: <><circle {...common} cx="10.5" cy="10.5" r="6" /><path {...common} d="m15 15 5 5M7.5 11.5l2-2 2 1.5 3-3" />{node(19.5, 5)}</>,
    automation: <><path {...common} d="M6 8a7 7 0 0 1 12-1l2 2M18 16a7 7 0 0 1-12 1l-2-2M20 5v4h-4M4 19v-4h4" />{node(12, 12)}</>,
    bot: <><rect {...common} x="5" y="7" width="14" height="12" rx="3" /><path {...common} d="M12 7V4M9 13h.01M15 13h.01M9 16h6" />{node(12, 3.5)}</>,
    overview: <><path {...common} d="M4 4h6v6H4zM14 4h6v10h-6zM4 14h6v6H4zM14 18h6v2h-6z" />{node(12, 12)}</>,
    orders: <><path {...common} d="M6 4h12v16l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />{node(19.5, 5)}</>,
    products: <><path {...common} d="m12 3.5 8 4.3v8.5l-8 4.2-8-4.2V7.8zM4 7.8l8 4.4 8-4.4M12 12.2v8.3" />{node(20, 18.5)}</>,
    licenses: <><circle {...common} cx="8" cy="10" r="4" /><path {...common} d="m11 13 8 8M15 17l2-2M17 19l2-2" />{node(18.5, 5)}</>,
    downloads: <><path {...common} d="M12 3v12M8 11l4 4 4-4M5 20h14" />{node(19.5, 5)}</>,
    support: <><path {...common} d="M5 16.5A8 8 0 1 1 9 20l-5 1 1-4.5Z" /><path {...common} d="M9.5 10a2.5 2.5 0 0 1 4.8.9c0 1.8-2.3 2-2.3 3.1M12 17h.01" />{node(19, 18)}</>,
    profile: <><path {...common} d="M8 4h8v4H8zM5 8h14v12H5zM8 13h8M8 16h5" />{node(19.5, 5)}</>,
    security: <><path {...common} d="M12 3.5 19 6v5.5c0 4.2-2.4 7.2-7 9-4.6-1.8-7-4.8-7-9V6zM9 12l2 2 4-5" />{node(19.5, 18.5)}</>,
    analytics: <><path {...common} d="M4 19h16M6 16v-5M11 16V7M16 16V4M5 8l5-3 5 1 4-3" />{node(20, 3)}</>,
    activity: <><path {...common} d="M3 12h4l2.2-6 4.2 12 2.2-6H21" />{node(20, 7)}</>,
    users: <><circle {...common} cx="9" cy="8" r="3" /><circle {...common} cx="17" cy="9" r="2.3" /><path {...common} d="M3.5 19c.7-3.5 2.5-5.2 5.5-5.2s4.8 1.7 5.5 5.2M15 14c2.8 0 4.5 1.5 5 4.5" />{node(20, 5)}</>,
    payments: <><rect {...common} x="3.5" y="6" width="17" height="12" rx="2.5" /><path {...common} d="M4 10h16M7 15h4" />{node(18.5, 15)}</>,
    media: <><rect {...common} x="4" y="5" width="16" height="14" rx="2" /><circle {...common} cx="9" cy="10" r="2" /><path {...common} d="m6 17 4-4 3 2 2-3 3 5" />{node(20, 4)}</>,
    requests: <><path {...common} d="M4 5h16v12H9l-5 4zM8 9h8M8 13h5" />{node(19, 19)}</>,
    notifications: <><path {...common} d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5zM10 19h4" />{node(18.5, 6)}</>,
    roles: <><path {...common} d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM17 15v6M14 18h6" />{node(12, 12)}</>,
    settings: <><path {...common} d="M6 7h12M6 12h12M6 17h12" /><circle {...common} cx="10" cy="7" r="2" /><circle {...common} cx="15" cy="12" r="2" /><circle {...common} cx="9" cy="17" r="2" />{node(20, 4)}</>,
    instagram: <><rect {...common} x="4" y="4" width="16" height="16" rx="5" /><circle {...common} cx="12" cy="12" r="3.6" /><circle cx="17.2" cy="6.9" r="1.1" fill="currentColor" />{node(5, 19)}</>,
    telegram: <><path {...common} d="m3.5 11 17-7-5.8 16-3.3-6.8zM11.4 13.2 20.5 4" />{node(5, 18)}</>,
    bale: <><path {...common} d="M5 5h14v11H9l-4 4z" /><path {...common} d="M9 8v5h3.2a2.4 2.4 0 0 0 0-4.8H9" />{node(19, 19)}</>,
    phone: <><path {...common} d="M7 4 4.7 6.3c-.8.8-.5 3.7 3.2 7.4s6.5 4 7.4 3.2l2.3-2.3-3.2-3.2-2.1 1.5c-1.4-.7-2.5-1.8-3.2-3.2l1.2-2.5z" />{node(19, 6)}</>,
  };

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={cn("shrink-0", className)} aria-hidden>
      {glyphs[name]}
    </svg>
  );
}