import { AnimatePresence, motion } from "framer-motion";
import { Moon, Send, Sun, UserRound } from "lucide-react";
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
          <span className="block text-[15px] font-black tracking-tight text-ink">
            {isFa ? "علی اسدزاده" : "Ali Asadzadeh"}
          </span>
          <span className="font-en mt-1 block text-[8px] font-semibold uppercase tracking-[0.3em] text-mute">
            {isFa ? "Ali Asadzadeh" : "Digital Craft"}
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
      aria-label="Switch language / تغییر زبان"
      className={cn(
        "flex h-9 items-center gap-1 rounded-full border border-line px-1.5 text-[11px] font-bold transition-colors duration-300 hover:border-acc",
        className,
      )}
    >
      <span className={cn("rounded-full px-2.5 py-1 transition-colors duration-300", lang === "fa" ? "bg-acc text-onacc" : "text-mute")}>فا</span>
      <span className={cn("font-en rounded-full px-2.5 py-1 transition-colors duration-300", lang === "en" ? "bg-acc text-onacc" : "text-mute")}>EN</span>
    </button>
  );
}

export default function Nav() {
  const { isFa } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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

          <nav className="relative hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className="relative px-3.5 py-2 text-[13px] font-bold"
              >
                {({ isActive }) => (
                  <span className={cn("inline-flex items-center transition-[gap,color] duration-300", isActive ? "gap-1.5 text-acc" : "gap-1 text-ink2 hover:text-ink")}>
                    <span className={cn("flex size-4.5 items-center justify-center transition-colors duration-300", isActive ? "text-acc" : "text-mute")}>
                      <CraftIcon name={item.icon} size={14} className="shrink-0" />
                    </span>
                    <span className="relative pb-1">
                      {isFa ? item.fa : item.en}
                      {isActive && (
                        <motion.svg
                          layoutId="public-nav-ink-line"
                          viewBox="0 0 100 10"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute -bottom-1 inset-x-0 h-[9px] w-full overflow-visible text-acc"
                          aria-hidden
                        >
                          <motion.path
                            d="M3 6.7C18 7.8 30 4.2 46 5.7S71 7.9 97 4.8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.55"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.95 }}
                            transition={{ pathLength: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 } }}
                          />
                        </motion.svg>
                      )}
                    </span>
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="relative flex items-center gap-2">
            <LangToggle className="hidden border-linesoft bg-card/45 sm:flex" />
            <ThemeToggle className="border-linesoft bg-card/45" />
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
                "hidden h-9 items-center gap-2 rounded-full ps-1.5 pe-4 text-[12.5px] font-bold transition-all duration-300 md:flex",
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
