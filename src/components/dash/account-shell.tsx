import { ArrowUpLeft, ArrowUpRight, FlaskConical, LogOut } from "lucide-react";
import { useEffect } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useApp } from "@/app-context";
import { LangToggle, ThemeToggle } from "@/components/Nav";
import { DashAuthProvider, useDashAuth } from "@/dash/auth";
import type { AdminMenuGroup } from "@/components/dash/admin-shell";
import { cn } from "@/utils/cn";
import { CraftIcon, type CraftIconName } from "@/components/CraftIcon";

type TabItem = { to: string; fa: string; en: string; icon: CraftIconName; end?: boolean };

function AccountInner({ tabs }: { tabs: AdminMenuGroup[] }) {
  const { isFa } = useApp();
  const { session, signOut } = useDashAuth();
  const navigate = useNavigate();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const items: TabItem[] = tabs.flatMap((g) => g.items);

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

  const firstName = session?.user?.split(" ")[0] ?? "";

  return (
    <div className="min-h-svh bg-paper">
      {/* header */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex size-9 items-center justify-center rounded-xl bg-accdeep font-en text-[12px] font-black text-mint transition-transform hover:rotate-6">
              AA
            </Link>
            <div className="leading-tight">
              <p className="text-[13.5px] font-black text-ink">
                {isFa ? `سلام، ${firstName}` : `Hi, ${firstName}`}
              </p>
              <p className="font-en text-[8.5px] font-semibold uppercase tracking-[0.26em] text-mute" dir="ltr">
                My Workspace
              </p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 text-[9px] font-bold text-gold sm:inline-flex">
              <FlaskConical size={9} />
              {isFa ? "داده آزمایشی" : "Demo"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <LangToggle className="!h-9 hidden sm:flex" />
            <ThemeToggle />
            <Link to="/" className="flex size-9 items-center justify-center rounded-full border border-line text-ink2 transition-colors hover:border-acc hover:text-acc" aria-label={isFa ? "بازگشت به سایت" : "Back to site"} title={isFa ? "بازگشت به سایت" : "Back to site"}>
              <Arrow size={15} />
            </Link>
            <button
              onClick={() => {
                signOut();
                navigate("/login");
              }}
              aria-label={isFa ? "خروج" : "Sign out"}
              title={isFa ? "خروج" : "Sign out"}
              className="flex size-9 items-center justify-center rounded-full border border-line text-ink2 transition-colors hover:border-[#C25147] hover:text-[#C25147]"
            >
              <LogOut size={15} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </header>

      {/* tab navigation */}
      <nav className="sticky top-[68px] z-30 border-b border-line bg-paper/90 backdrop-blur-xl" aria-label="Account">
        <div className="mx-auto max-w-5xl overflow-x-auto px-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center gap-1 py-2.5">
            {items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {({ isActive }) => (
                  <span
                    className={cn(
                      "flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-bold transition-all duration-200",
                      isActive ? "bg-accdeep text-mint shadow-soft" : "text-mute hover:bg-mintfill hover:text-acc",
                    )}
                  >
                    <CraftIcon name={item.icon} size={17} />
                    {isFa ? item.fa : item.en}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-5 py-8 sm:py-10">
        <Outlet />
      </main>

      {/* gentle helper footer */}
      <footer className="mx-auto max-w-5xl px-5 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card px-6 py-5">
          <p className="text-[12px] text-mute">
            {isFa ? "سؤالی دارید؟ سریع‌ترین پاسخ در تلگرام است." : "Questions? Telegram gets you the fastest reply."}
          </p>
          <a href="https://t.me/asadzadeh_ali" target="_blank" rel="noreferrer" className="link-line text-[12px] font-bold text-acc" dir="ltr">
            t.me/asadzadeh_ali
          </a>
        </div>
      </footer>
    </div>
  );
}

export function AccountShell({ tabs }: { tabs: AdminMenuGroup[] }) {
  return (
    <DashAuthProvider>
      <AccountInner tabs={tabs} />
    </DashAuthProvider>
  );
}
