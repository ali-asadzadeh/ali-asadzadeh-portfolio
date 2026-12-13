import { motion } from "framer-motion";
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
 * - Same glass language as the floating header (paper/78, blur, specular line).
 * - Pinned: it stays put through the whole scroll so navigation is always one
 *   tap away. Only the entrance is animated.
 * - Sits under the full-screen mobile menu (z-80) so the deck always wins.
 * - Respects the iPhone home-indicator via env(safe-area-inset-bottom).
 */
export default function MobileTabBar() {
  const { isFa } = useApp();

  return (
    <motion.nav
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-3 z-50 lg:hidden"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-label={isFa ? "ناوبری پایین" : "Bottom navigation"}
    >
      <div
        className={cn(
          "glass glass-tint relative mx-auto max-w-md overflow-hidden rounded-[1.45rem] px-2 py-2",
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-mint/25"
          aria-hidden
        />

        <div className="relative flex items-stretch justify-between gap-0.5 xs:gap-1">
          {TABS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="group/tab flex flex-1 min-w-0">
              {({ isActive }) => (
                <span
                  className={cn(
                    // The compact bar shows icons only; the label is an overlay
                    // that appears on hover/focus, so the bar stays short while
                    // the name is still one gesture away.
                    "relative flex w-full min-w-0 flex-col items-center justify-center rounded-xl px-0.5 py-2.5 transition-all duration-300 active:scale-95 xs:px-1",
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
                  {/* Label tooltip: appears above the icon on hover/focus. It must
                      live inside the bar (which is `overflow-hidden`), so it floats
                      over the icon rather than dropping below the bar. */}
                  <span
                    className={cn(
                      "pointer-events-none absolute bottom-[calc(100%-2px)] start-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap",
                      "rounded-md px-2 py-[3px] text-[9px] font-bold leading-[1.5]",
                      "bg-accdeep text-mint shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)]",
                      "opacity-0 transition-[opacity,transform] duration-200",
                      "group-hover/tab:translate-y-0 group-hover/tab:opacity-100",
                      "group-focus-visible/tab:translate-y-0 group-focus-visible/tab:opacity-100",
                    )}
                  >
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
