import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { CraftIcon, type CraftIconName } from "./CraftIcon";

interface TabItem {
  to: string;
  fa: string;
  en: string;
  icon: CraftIconName;
  end?: boolean;
}

/** The five routes that matter most on a phone. About & Services stay in the
 *  header deck (hamburger) so the bar never gets crowded in Persian. */
const TABS: TabItem[] = [
  { to: "/", fa: "خانه", en: "Home", icon: "home", end: true },
  { to: "/projects", fa: "پروژه‌ها", en: "Projects", icon: "projects" },
  { to: "/trading", fa: "استراتژی‌ها", en: "Trading", icon: "trading" },
  { to: "/articles", fa: "مقالات", en: "Articles", icon: "articles" },
  { to: "/contact", fa: "تماس", en: "Contact", icon: "contact" },
];

/**
 * Floating glass bottom tab bar for phones & tablets.
 * - Same glass language as the floating header (paper/72, blur, specular line).
 * - Slides away on scroll-down, returns on scroll-up (disabled for reduced motion).
 * - Sits under the full-screen mobile menu (z-80) so the deck always wins.
 * - Respects the iPhone home-indicator via env(safe-area-inset-bottom).
 */
export default function MobileTabBar() {
  const { isFa } = useApp();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const dy = y - lastY;
        if (y > 160 && dy > 4) setHidden(true);
        else if (dy < -4 || y <= 160) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduce]);

  return (
    <motion.nav
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: hidden ? "calc(100% + 1.5rem)" : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 z-50 lg:hidden"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-label={isFa ? "ناوبری پایین" : "Bottom navigation"}
    >
      <div
        className={cn(
          "relative mx-auto max-w-md overflow-hidden rounded-[1.35rem] border px-2 py-1.5",
          "border-white/55 bg-paper/72 shadow-[0_14px_50px_-24px_rgba(7,23,19,0.35),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl backdrop-saturate-150",
          "dark:border-mint/15 dark:bg-[#071713]/72 dark:shadow-[0_18px_60px_-28px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(185,228,208,0.12)]",
        )}
      >
        {/* Ambient tint + specular reflection — mirrors the header glass. */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_-40%,rgba(57,169,130,0.18),transparent_32%),linear-gradient(105deg,rgba(255,255,255,0.15),transparent_42%)] dark:bg-[radial-gradient(circle_at_12%_-40%,rgba(76,199,158,0.18),transparent_32%),linear-gradient(105deg,rgba(185,228,208,0.05),transparent_42%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25"
          aria-hidden
        />

        <div className="relative flex items-stretch justify-between gap-0.5 xs:gap-1">
          {TABS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="flex flex-1 min-w-0">
              {({ isActive }) => (
                <span
                  className={cn(
                    "relative flex w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-2 transition-all duration-300 active:scale-95 xs:px-1",
                    isActive ? "text-onacc" : "text-mute hover:text-ink2",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-tab-pill"
                      className="absolute inset-0 rounded-xl bg-acc shadow-[0_10px_24px_-10px_rgba(8,116,85,0.65)] dark:shadow-[0_10px_24px_-10px_rgba(57,169,130,0.55)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <span className="relative flex items-center justify-center">
                    <span className="xs:hidden">
                      <CraftIcon name={item.icon} size={18} />
                    </span>
                    <span className="hidden xs:block">
                      <CraftIcon name={item.icon} size={20} />
                    </span>
                  </span>
                  <span className="relative max-w-full truncate text-[9.5px] font-bold leading-none xs:text-[10px]">
                    {isFa ? item.fa : item.en}
                  </span>
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
