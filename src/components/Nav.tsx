import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, Menu, Moon, Send, Sun, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrandMark } from "./BrandMark";
import { CraftIcon, type CraftIconName } from "./CraftIcon";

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

  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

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
            "relative mx-auto flex max-w-[1380px] items-center justify-between gap-2 overflow-hidden rounded-[1.35rem] border px-3 transition-all duration-500 sm:gap-4 sm:px-5",
            "border-white/55 bg-paper/72 shadow-[0_14px_50px_-24px_rgba(7,23,19,0.35),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl backdrop-saturate-150",
            "dark:border-mint/15 dark:bg-[#071713]/72 dark:shadow-[0_18px_60px_-28px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(185,228,208,0.12)]",
            scrolled ? "py-2.5" : "py-3",
          )}
        >
          {/* Ambient tint + a thin specular reflection make the glass feel physical. */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_-40%,rgba(57,169,130,0.18),transparent_32%),linear-gradient(105deg,rgba(255,255,255,0.15),transparent_42%)] dark:bg-[radial-gradient(circle_at_12%_-40%,rgba(76,199,158,0.18),transparent_32%),linear-gradient(105deg,rgba(185,228,208,0.05),transparent_42%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25" aria-hidden />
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
              aria-label="Menu"
              className="flex size-9 items-center justify-center rounded-full border border-linesoft bg-card/45 text-ink transition-colors hover:border-acc xl:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: isFa ? "circle(0% at 8% 5%)" : "circle(0% at 92% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(145% at 50% 50%)" }}
            exit={{ opacity: 0, clipPath: isFa ? "circle(0% at 8% 5%)" : "circle(0% at 92% 5%)" }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-[linear-gradient(155deg,#04120e_0%,#071f18_58%,#0b3024_100%)]"
            role="dialog"
            aria-modal="true"
          >
            {/* A tiny live-looking chart makes the command deck feel technical. */}
            <svg viewBox="0 0 260 120" className="pointer-events-none absolute -bottom-5 -end-10 w-72 opacity-[0.13]" aria-hidden>
              <path d="M5 100C55 90 75 98 112 71s73-17 140-55" fill="none" stroke="#B9E4D0" strokeWidth="1" strokeDasharray="4 6" />
              {[28, 54, 80, 106, 132, 158, 184, 210, 236].map((x, i) => {
                const y = 88 - i * 7;
                return <g key={x}><line x1={x} x2={x} y1={y - 12} y2={y + 13} stroke="#39A982" /><rect x={x - 3} y={y - 6} width="6" height="12" rx="1" fill="#39A982" /></g>;
              })}
            </svg>

            <div className="relative flex items-center justify-between px-5 py-5 sm:px-8">
              <span className="flex items-center gap-2.5">
                <BrandMark className="!size-11 border-mint/25" />
                <span>
                  <span className="block text-[15px] font-black text-[#F2F7F2]">{isFa ? "علی اسدزاده" : "Ali Asadzadeh"}</span>
                  <span className="font-en mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.28em] text-mint/55">Navigation Deck</span>
                </span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex size-10 items-center justify-center rounded-xl border border-mint/20 bg-mint/[0.06] text-mint transition-colors hover:bg-mint/10"
              >
                <X size={17} />
              </button>
            </div>
            <div className="relative flex items-center gap-3 px-5 pb-3 pt-2 sm:px-8">
              <span className="font-en text-[9px] font-bold uppercase tracking-[0.3em] text-fresh">Index / 07</span>
              <span className="h-px flex-1 bg-mint/12" />
              <span className="text-[10px] font-bold text-mint/55">{isFa ? "انتخاب مسیر" : "Choose a route"}</span>
            </div>

            <nav className="relative flex flex-1 flex-col justify-center gap-1.5 overflow-y-auto px-5 py-2 sm:px-8" aria-label="Mobile">
              {[...NAV_ITEMS, { to: "/contact", fa: "تماس با من", en: "Contact", icon: "contact" as CraftIconName }].map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: isFa ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => cn(
                      "group flex items-center justify-between rounded-2xl border px-3 py-2.5 transition-all duration-300",
                      isActive ? "border-mint bg-mint text-forest shadow-[0_14px_34px_-18px_rgba(57,169,130,0.65)]" : "border-mint/10 bg-mint/[0.035] text-[#F2F7F2] hover:border-mint/25 hover:bg-mint/[0.07]",
                    )}
                  >
                    <span className="flex items-center gap-3 text-[17px] font-black transition-colors sm:text-xl">
                      <span className={cn("flex size-9 items-center justify-center rounded-xl border", location.pathname === item.to ? "border-forest/10 bg-forest/10" : "border-mint/10 bg-mint/[0.06] text-fresh")}>
                        <CraftIcon name={item.icon} size={20} />
                      </span>
                      {isFa ? item.fa : item.en}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className={cn("font-en text-[9px] font-bold tracking-[0.2em]", location.pathname === item.to ? "text-forest/55" : "text-mint/50")}>0{i + 1}</span>
                      <Arrow size={16} className={cn("transition-transform duration-300 group-hover:-translate-y-0.5", location.pathname === item.to ? "text-forest" : "text-mint/55")} />
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="relative flex items-center justify-between gap-2.5 border-t border-mint/10 px-5 pb-6 pt-4 sm:px-8">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex-1">
                <Link
                  to="/contact"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-fresh text-[13px] font-black text-forest"
                >
                  <Send size={15} className="rtl:-scale-x-100" />
                  {isFa ? "شروع همکاری" : "Start a project"}
                </Link>
              </motion.div>
              <Link to="/account" aria-label={isFa ? "حساب کاربری" : "Account"} className="flex size-11 items-center justify-center rounded-xl border border-mint/20 bg-mint/[0.05] text-mint">
                <UserRound size={16} />
              </Link>
              <LangToggle className="border-mint/25 [&_.bg-acc]:bg-mint [&_.text-onacc]:text-forest" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
