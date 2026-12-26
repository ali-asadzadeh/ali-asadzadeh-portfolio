import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LayoutDashboard, Moon, Send, Sun, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrandMark } from "./BrandMark";
import { CraftIcon, type CraftIconName } from "./CraftIcon";
import MobileMenu from "./MobileMenu";

interface NavItem {
  to: string;
  fa: string;
  en: string;
  icon: CraftIconName;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", fa: "خانه", en: "Home", icon: "home" },
  { to: "/about", fa: "درباره من", en: "About", icon: "about" },
  { to: "/services", fa: "خدمات", en: "Services", icon: "services" },
  { to: "/projects", fa: "پروژه‌ها", en: "Projects", icon: "projects" },
  { to: "/trading", fa: "استراتژی‌ها", en: "Trading", icon: "trading" },
  { to: "/articles", fa: "مقالات", en: "Articles", icon: "articles" },
];

export function Wordmark({ compact = false }: { compact?: boolean }) {
  const { isFa } = useApp();
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Ali Asadzadeh">
      <BrandMark compact className="transition-transform duration-500 group-hover:rotate-6" />
      {!compact && (
        <span className="leading-none">
          <span className="block whitespace-nowrap text-[15px] font-black tracking-tight text-ink">
            {isFa ? "علی اسدزاده" : "Ali Asadzadeh"}
          </span>
          <span className="font-en mt-1 hidden whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.3em] text-mute 2xl:block">
            Software &amp; Trading Tools
          </span>
        </span>
      )}
    </Link>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
      className={cn(
        "relative flex size-9 items-center justify-center rounded-full border border-line text-ink2 transition-colors duration-300 hover:border-acc hover:text-acc",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.3 }}
          className="flex"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, toggleLang } = useApp();
  return (
    <button
      onClick={toggleLang}
      aria-label={lang === "fa" ? "تغییر زبان" : "Switch language"}
      className={cn(
        "flex h-9 items-center gap-1 rounded-full border border-line px-1.5 text-[11px] font-bold transition-colors duration-300 hover:border-acc",
        className,
      )}
    >
      <span className={cn("rounded-full px-2.5 py-1 transition-colors duration-300", lang === "fa" ? "bg-acc text-onacc" : "text-mute")}>{lang === "fa" ? "فا" : "FA"}</span>
      <span className={cn("font-en rounded-full px-2.5 py-1 transition-colors duration-300", lang === "en" ? "bg-acc text-onacc" : "text-mute")}>EN</span>
    </button>
  );
}

export default function Nav() {
  const { isFa } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoverTo, setHoverTo] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-4"
      >
        <div
          className={cn(
            "glass glass-tint relative mx-auto flex max-w-[1380px] items-center justify-between gap-2 rounded-[1.4rem] px-3 transition-all duration-500 sm:gap-4 sm:px-5",
            scrolled
              ? "py-2.5 shadow-[0_22px_60px_-30px_rgba(7,23,19,0.5),inset_0_1px_0_var(--glass-edge)]"
              : "py-3",
          )}
        >
          {/* Specular hairline along the top edge — the physical tell of glass. */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25" aria-hidden />
          <div className="relative">
            <Wordmark />
          </div>

          <nav className="relative hidden items-center gap-1 xl:flex" aria-label="Main" onPointerLeave={() => setHoverTo(null)}>
            {NAV_ITEMS.map((item) => {
              const hovered = hoverTo === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onPointerEnter={() => setHoverTo(item.to)}
                  onFocus={() => setHoverTo(item.to)}
                  onBlur={() => setHoverTo(null)}
                  className="group relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-2.5 text-[14.5px] font-bold"
                >
                  {({ isActive }) => (
                    <>
                      {/* Active: a filled pill that glides to the current page (no underline). */}
                      {isActive && (
                        <motion.span
                          layoutId="public-nav-active"
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-full border border-acc/25 bg-acc/10 shadow-[inset_0_1px_0_var(--glass-edge)]"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                      {/* Hover: one glass pill that glides between items. */}
                      <AnimatePresence>
                        {hovered && (
                          <motion.span
                            layoutId="public-nav-hover"
                            aria-hidden
                            className="pointer-events-none absolute inset-0 rounded-full border border-linesoft bg-mintfill/60 shadow-[inset_0_1px_0_var(--glass-edge)]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                          />
                        )}
                      </AnimatePresence>
                      <span className={cn("relative inline-flex items-center transition-[gap,color] duration-300", isActive ? "gap-1 text-acc" : "gap-0.5 text-ink2 group-hover:text-ink")}>
                        <span className={cn("hidden size-4 items-center justify-center transition-colors duration-300 xl:flex", isActive ? "text-acc" : "text-mute group-hover:text-acc")}>
                          <CraftIcon name={item.icon} size={15} className="shrink-0" />
                        </span>
                        <span className="relative pb-1">
                          {isFa ? item.fa : item.en}
                        </span>
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="relative flex items-center gap-2">
            <LangToggle className="hidden border-linesoft bg-card/45 sm:flex" />
            <ThemeToggle className="border-linesoft bg-card/45" />
            {/* Admin entry: a dashboard glyph beside the account icon. Unauthenticated visitors are sent to sign-in. */}
            <Link
              to="/admin"
              aria-label={isFa ? "ورود به پنل مدیریت" : "Admin panel"}
              title={isFa ? "ورود به پنل مدیریت" : "Admin panel"}
              className="hidden size-9 items-center justify-center rounded-full border border-linesoft bg-card/45 text-ink2 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc hover:text-acc xl:flex"
            >
              <LayoutDashboard size={16} />
            </Link>
            <Link
              to="/account"
              aria-label={isFa ? "حساب کاربری" : "My account"}
              title={isFa ? "حساب کاربری" : "My account"}
              className="flex size-9 items-center justify-center rounded-full border border-linesoft bg-card/45 text-ink2 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc hover:text-acc"
            >
              <UserRound size={16} />
            </Link>
            <Link
              to="/contact"
              className={cn(
                "hidden h-9 items-center gap-2 whitespace-nowrap rounded-full ps-1.5 pe-4 text-[12.5px] font-bold transition-all duration-300 md:flex",
                location.pathname === "/contact"
                  ? "bg-acc text-onacc"
                  : "bg-accdeep text-mint hover:scale-[1.03]",
              )}
            >
              <span className={cn("flex size-6 items-center justify-center rounded-full", location.pathname === "/contact" ? "bg-onacc/15" : "bg-mint/20")}>
                <Send size={11} className="rtl:-scale-x-100" />
              </span>
              {isFa ? "تماس با من" : "Contact me"}
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label={isFa ? "باز کردن منو" : "Open menu"}
              aria-expanded={open}
              className="group/menu relative flex h-9 w-10 items-center justify-center gap-[3px] rounded-full border border-linesoft bg-card/45 text-ink transition-colors duration-300 hover:border-acc hover:text-acc xl:hidden"
            >
              {/* Two bars, uneven lengths — a mark rather than a generic burger. */}
              <span className="flex flex-col items-end gap-[5px]" aria-hidden>
                <span className="block h-[1.6px] w-[15px] rounded-full bg-current transition-all duration-300 group-hover/menu:w-[11px]" />
                <span className="block h-[1.6px] w-[10px] rounded-full bg-current transition-all duration-300 group-hover/menu:w-[15px]" />
              </span>
              <span className="absolute end-1.5 top-1.5 size-1 rounded-full bg-fresh opacity-70" aria-hidden />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
