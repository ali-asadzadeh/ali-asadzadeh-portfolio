import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Command,
  FlaskConical,
  Home,
  LogOut,
  Menu,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { LangToggle, ThemeToggle } from "@/components/Nav";
import { DashAuthProvider, useDashAuth } from "@/dash/auth";
import { ROLE_LABELS } from "@/dash/roles";
import { cn } from "@/utils/cn";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";

export interface AdminMenuGroup {
  key: string;
  fa: string;
  en: string;
  items: Array<{ to: string; fa: string; en: string; icon: CraftIconName; end?: boolean; badge?: number }>;
}

function useFlatMenu(groups: AdminMenuGroup[]) {
  return useMemo(() => groups.flatMap((g) => g.items), [groups]);
}

function Sidebar({ groups, onNavigate }: { groups: AdminMenuGroup[]; onNavigate?: () => void }) {
  const { isFa } = useApp();
  const { session } = useDashAuth();
  const flat = useFlatMenu(groups);
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    if (!q.trim()) return null;
    const needle = q.trim().toLowerCase();
    return flat.filter((i) => i.fa.includes(needle) || i.en.toLowerCase().includes(needle)).slice(0, 6);
  }, [q, flat]);

  return (
    <div className="flex h-full flex-col bg-forest">
      {/* brand */}
      <div className="flex items-center gap-3 border-b border-mint/10 px-5 py-5">
        <Link to="/admin" onClick={onNavigate} className="flex items-center gap-2.5">
          <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#0E3A2A] to-[#071713] font-en text-[13px] font-black text-mint shadow-[inset_0_1px_0_rgba(185,228,208,0.15)]">
            AA
          </span>
          <span className="leading-tight">
            <span className="font-en block text-[12px] font-black tracking-wide text-[#F2F7F2]" dir="ltr">
              Control Center
            </span>
            <span className="font-en mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.3em] text-mint/65">
              Ali Asadzadeh
            </span>
          </span>
        </Link>
        <span className="ms-auto font-en rounded-md border border-mint/20 px-1.5 py-0.5 text-[8px] font-bold tracking-widest text-mint/70" dir="ltr">
          v4
        </span>
      </div>

      {/* in-menu page search */}
      <div className="px-4 pt-4">
        <label className="relative block">
          <Search size={13} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-mint/65" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={isFa ? "پرش به صفحه…" : "Jump to page…"}
            className="h-9 w-full rounded-lg border border-mint/15 bg-mint/[0.06] ps-9 pe-8 text-[12px] text-[#F2F7F2] outline-none transition-colors placeholder:text-mint/55 focus:border-fresh/70"
          />
          <kbd className="font-en pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 rounded border border-mint/20 px-1 text-[8px] text-mint/65" dir="ltr">⌘K</kbd>
        </label>
        {results && (
          <div className="mt-2 overflow-hidden rounded-lg border border-mint/12 bg-[#0A241B]">
            {results.length === 0 ? (
              <p className="px-3 py-2.5 text-[11.5px] text-mint/75">{isFa ? "صفحه‌ای یافت نشد" : "No matching page"}</p>
            ) : (
              results.map((r) => (
                <NavLink key={r.to} to={r.to} onClick={() => { setQ(""); onNavigate?.(); }} className="flex items-center gap-2.5 px-3 py-2.5 text-[12px] font-bold text-mint/80 transition-colors hover:bg-mint/10">
                    <CraftIcon name={r.icon} size={16} className="text-fresh" />
                  {isFa ? r.fa : r.en}
                </NavLink>
              ))
            )}
          </div>
        )}
      </div>

      {/* groups */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5" aria-label="Admin">
        {groups.map((g) => (
          <div key={g.key}>
            <p className="mb-1.5 px-3 text-[9px] font-bold uppercase tracking-[0.26em] text-mint/60">
              {isFa ? g.fa : g.en}
            </p>
            <ul className="space-y-0.5">
              {g.items.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} onClick={onNavigate}>
                    {({ isActive }) => (
                      <span
                        className={cn(
                          "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[12.5px] font-bold transition-all duration-200",
                          isActive ? "bg-mint/12 text-mint shadow-[inset_0_1px_0_rgba(185,228,208,0.08)]" : "text-[#8FA89B] hover:bg-mint/[0.05] hover:text-mint",
                        )}
                      >
                        {isActive && <span className="absolute inset-y-1.5 start-0 w-[3px] rounded-full bg-fresh" aria-hidden />}
                        <CraftIcon name={item.icon} size={18} className={cn(isActive ? "text-fresh" : "text-mint/55 group-hover:text-mint/80")} />
                        <span className="flex-1">{isFa ? item.fa : item.en}</span>
                        {item.badge ? (
                          <span className="font-en flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-fresh/20 px-1 text-[9px] font-black text-fresh">{item.badge}</span>
                        ) : null}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* session card */}
      <div className="border-t border-mint/10 p-4">
        <div className="rounded-xl border border-mint/10 bg-mint/[0.05] p-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-fresh to-acc font-en text-[11px] font-black text-forest">SA</span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[12px] font-bold text-[#F2F7F2]">{session?.user}</p>
              <p className="mt-0.5 text-[10px] text-mint/70">{session && (isFa ? ROLE_LABELS[session.role].fa : ROLE_LABELS[session.role].en)}</p>
            </div>
            <NavLink to="/admin/settings" onClick={onNavigate} className="flex size-7 items-center justify-center rounded-md text-mint/70 transition-colors hover:bg-mint/10 hover:text-mint" aria-label="settings">
              <Settings size={13} />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminInner({ groups }: { groups: AdminMenuGroup[] }) {
  const { isFa } = useApp();
  const { signOut } = useDashAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const flat = useFlatMenu(groups);
  const Sep = isFa ? ChevronLeft : ChevronRight;

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "robots");
      document.head.appendChild(el);
    }
    el.setAttribute("content", "noindex, nofollow");
    return () => {
      el?.remove();
    };
  }, []);

  const crumbs = useMemo(() => {
    const segs = location.pathname.split("/").filter(Boolean);
    const trail: Array<{ label: string; to?: string }> = [];
    let acc = "";
    segs.forEach((s) => {
      acc += `/${s}`;
      const item = flat.find((i) => (i.end ? i.to === acc : i.to === acc));
      trail.push({ label: item ? (isFa ? item.fa : item.en) : s === "admin" ? (isFa ? "مدیریت" : "Admin") : s, to: acc });
    });
    return trail;
  }, [location.pathname, flat, isFa]);

  return (
    <div className="min-h-svh bg-paper2/70">
      {/* fixed sidebar desktop / drawer mobile */}
      <aside className="fixed inset-y-0 start-0 z-[60] hidden w-[272px] shadow-[4px_0_24px_rgba(4,16,9,0.25)] lg:block">
        <Sidebar groups={groups} />
      </aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[75] bg-forest/55 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: isFa ? 304 : -304 }}
              animate={{ x: 0 }}
              exit={{ x: isFa ? 304 : -304 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 start-0 z-[80] w-[288px] lg:hidden"
            >
              <button onClick={() => setOpen(false)} aria-label="close" className="absolute end-3 top-3 z-10 flex size-8 items-center justify-center rounded-full border border-mint/25 text-mint">
                <X size={15} />
              </button>
              <Sidebar groups={groups} onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* content column */}
      <div className="lg:ps-[272px]">
        <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button onClick={() => setOpen(true)} aria-label="menu" className="flex size-8 items-center justify-center rounded-lg border border-line text-ink lg:hidden">
                <Menu size={15} />
              </button>
              {/* breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[11.5px]">
                <Link to="/" className="flex size-6 items-center justify-center rounded-md text-mute transition-colors hover:text-acc" title={isFa ? "سایت" : "Site"}>
                  <Home size={13} />
                </Link>
                {crumbs.map((c, i) => (
                  <span key={i} className="flex min-w-0 items-center gap-1.5">
                    <Sep size={10} className="shrink-0 text-mute/50" aria-hidden />
                    {i === crumbs.length - 1 ? (
                      <span className="truncate font-black text-ink">{c.label}</span>
                    ) : (
                      <Link to={c.to!} className="truncate text-mute transition-colors hover:text-acc">
                        {c.label}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 text-[9px] font-bold text-gold md:inline-flex">
                <FlaskConical size={9} />
                {isFa ? "داده آزمایشی" : "Demo data"}
              </span>
              <button className="flex size-8 items-center justify-center rounded-lg border border-line text-mute transition-colors hover:border-acc hover:text-acc" aria-label="command" title="⌘K">
                <Command size={13} />
              </button>
              <Link to="/admin/notifications" className="relative flex size-8 items-center justify-center rounded-lg border border-line text-ink2 transition-colors hover:border-acc hover:text-acc" aria-label="notifications">
                <Bell size={14} />
                <span className="absolute -end-0.5 -top-0.5 size-2 rounded-full bg-fresh" aria-hidden />
              </Link>
              <LangToggle className="!h-8 hidden sm:flex" />
              <ThemeToggle className="!size-8" />
              <button
                onClick={() => {
                  signOut();
                  navigate("/login");
                }}
                aria-label={isFa ? "خروج" : "Sign out"}
                title={isFa ? "خروج" : "Sign out"}
                className="flex size-8 items-center justify-center rounded-lg border border-line text-ink2 transition-colors hover:border-[#C25147] hover:text-[#C25147]"
              >
                <LogOut size={13} className="rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1180px] px-4 py-7 sm:px-6 lg:py-9">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ groups }: { groups: AdminMenuGroup[] }) {
  return (
    <DashAuthProvider>
      <AdminInner groups={groups} />
    </DashAuthProvider>
  );
}
