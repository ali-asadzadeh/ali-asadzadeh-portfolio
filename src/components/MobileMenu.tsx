import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, LayoutDashboard, Send, UserRound, X } from "lucide-react";
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "@/app-context";
import { cn } from "@/utils/cn";
import { BrandMark } from "./BrandMark";
import { CraftIcon, type CraftIconName } from "./CraftIcon";
import { LangToggle } from "./Nav";
import Signature from "./Signature";

interface MenuItem {
  to: string;
  fa: string;
  en: string;
  icon: CraftIconName;
  /** Editorial one-liner so each row carries information, not just a label. */
  faNote: string;
  enNote: string;
}

const MENU: MenuItem[] = [
  {
    to: "/",
    fa: "خانه",
    en: "Home",
    icon: "home",
    faNote: "نمای کلی و تازه‌ترین کارها",
    enNote: "Overview and latest work",
  },
  {
    to: "/about",
    fa: "درباره من",
    en: "About",
    icon: "about",
    faNote: "مسیر کاری و اصول طراحی",
    enNote: "The path and the principles",
  },
  {
    to: "/services",
    fa: "خدمات",
    en: "Services",
    icon: "services",
    faNote: "شش حوزه، با جزئیات کامل",
    enNote: "Six disciplines, in detail",
  },
  {
    to: "/projects",
    fa: "پروژه‌ها",
    en: "Projects",
    icon: "projects",
    faNote: "مطالعات موردی واقعی",
    enNote: "Real case studies",
  },
  {
    to: "/trading",
    fa: "استراتژی‌ها",
    en: "Trading",
    icon: "trading",
    faNote: "ابزارها و استراتژی‌های معاملاتی",
    enNote: "Tools and strategies",
  },
  {
    to: "/articles",
    fa: "مقالات",
    en: "Articles",
    icon: "articles",
    faNote: "یادداشت‌های فنی و تجربه‌ها",
    enNote: "Field notes and technical writing",
  },
  {
    to: "/contact",
    fa: "تماس با من",
    en: "Contact",
    icon: "contact",
    faNote: "شروع یک گفت‌وگوی مستقیم",
    enNote: "Start a direct conversation",
  },
];

/**
 * The phone menu: a full-screen editorial index over deep forest.
 *
 * Layout follows the writing direction — the folio and the big type sit on the
 * reading edge, the icon and arrow on the opposite one. Rows are plain text
 * rather than boxes; the only card on screen is the active route, which earns
 * its surface by being current. A footer strip carries the signature so the
 * menu closes on the identity.
 */
export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { isFa } = useApp();
  const reduce = useReducedMotion();
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
            clipPath: isFa ? "circle(0% at 8% 5%)" : "circle(0% at 92% 5%)",
          }}
          animate={{ opacity: 1, clipPath: "circle(145% at 50% 50%)" }}
          exit={{
            opacity: 0,
            clipPath: isFa ? "circle(0% at 8% 5%)" : "circle(0% at 92% 5%)",
          }}
          transition={{ duration: reduce ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="menu-forest fixed inset-0 z-[80] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={isFa ? "منوی اصلی" : "Main menu"}
        >
          {/* Ambient depth: a soft emerald bloom plus a faint dot field. */}
          <div
            className="pointer-events-none absolute -top-28 end-[-8%] size-[26rem] rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(57,169,130,0.42), transparent 62%)",
            }}
            aria-hidden
          />
          <div
            className="dotgrid pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(70%_60%_at_70%_0%,black,transparent)]"
            aria-hidden
          />
          <svg
            viewBox="0 0 260 120"
            className="pointer-events-none absolute -bottom-6 -end-12 w-72 opacity-[0.09]"
            aria-hidden
          >
            <path
              d="M5 100C55 90 75 98 112 71s73-17 140-55"
              fill="none"
              stroke="#B9E4D0"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          {/* ── masthead ─────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-between px-5 pt-5 sm:px-8"
          >
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-3"
              aria-label="Ali Asadzadeh"
            >
              <BrandMark className="!size-10 border-mint/25" />
              <span>
                <span className="block text-[14px] font-black leading-tight text-[#F2F7F2]">
                  {isFa ? "علی اسدزاده" : "Ali Asadzadeh"}
                </span>
                <span className="font-en mt-0.5 block text-[7.5px] font-semibold uppercase tracking-[0.28em] text-mint/50">
                  Index
                </span>
              </span>
            </Link>

            <button
              onClick={onClose}
              aria-label={isFa ? "بستن" : "Close"}
              className="flex size-10 items-center justify-center rounded-full border border-mint/20 bg-mint/[0.06] text-mint transition-colors hover:bg-mint/15"
            >
              <X size={17} />
            </button>
          </motion.div>

          {/* ── rule + compass ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="relative mt-5 flex items-center gap-3 px-5 sm:px-8"
          >
            <span className="font-en text-[9px] font-bold uppercase tracking-[0.3em] text-fresh">
              07
            </span>
            <span className="h-px flex-1 bg-mint/15" />
            <span className="text-[10px] font-bold text-mint/50">
              {isFa ? "مسیر را انتخاب کنید" : "Choose a route"}
            </span>
          </motion.div>

          {/* ── the index ────────────────────────────────────────────────── */}
          <nav
            className="menu-scroll relative flex-1 overflow-y-auto px-5 pt-2 pb-4 sm:px-8"
            aria-label={isFa ? "منوی موبایل" : "Mobile navigation"}
          >
            <ul>
              {MENU.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.18 + i * 0.045,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        "group relative flex items-center gap-3 border-b border-mint/[0.09] py-3.5 transition-colors duration-300",
                        isActive && "border-transparent",
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="mobile-menu-active"
                            className="absolute inset-x-[-0.6rem] inset-y-1 rounded-2xl bg-mint"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            aria-hidden
                          />
                        )}

                        {/* folio numeral — sits on the reading edge */}
                        <span
                          className={cn(
                            "font-en tabular relative w-6 shrink-0 text-[10px] font-bold tracking-[0.14em] transition-colors",
                            isActive ? "text-forest/55" : "text-mint/35",
                          )}
                        >
                          0{i + 1}
                        </span>

                        <span className="relative min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-[19px] font-black leading-tight tracking-tight transition-colors duration-300 sm:text-[21px]",
                              isActive
                                ? "text-forest"
                                : "text-[#F2F7F2] group-hover:text-mint",
                            )}
                          >
                            {isFa ? item.fa : item.en}
                          </span>
                          <span
                            className={cn(
                              "mt-1 block truncate text-[11px] leading-snug transition-colors duration-300",
                              isActive ? "text-forest/60" : "text-mint/45",
                            )}
                          >
                            {isFa ? item.faNote : item.enNote}
                          </span>
                        </span>

                        <span
                          className={cn(
                            "relative flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300",
                            isActive
                              ? "border-forest/15 bg-forest/10 text-forest"
                              : "border-mint/12 bg-mint/[0.05] text-fresh group-hover:border-mint/30 group-hover:bg-mint/10",
                          )}
                        >
                          <CraftIcon name={item.icon} size={17} />
                        </span>

                        <Arrow
                          size={15}
                          className={cn(
                            "relative shrink-0 transition-all duration-300",
                            isActive
                              ? "text-forest"
                              : "text-mint/40 group-hover:-translate-y-0.5 group-hover:text-mint",
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            {/* The closing note scrolls with the index, so short screens never
                lose a row underneath it. */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.36,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 rounded-2xl border border-mint/12 bg-mint/[0.04] p-4"
            >
              <span className="font-en text-[8.5px] font-bold uppercase tracking-[0.28em] text-fresh">
                {isFa ? "در دسترس برای کار" : "Open for work"}
              </span>
              <p className="mt-2 text-[11.5px] leading-[1.85] text-mint/55">
                {isFa
                  ? "پروژه‌های وب و فروشگاهی، ابزارهای معاملاتی و همکاری‌های بلندمدت."
                  : "Web and commerce builds, trading tools and long-term collaborations."}
              </p>
              <span className="mt-3 flex items-center gap-2 text-[10.5px] font-bold text-mint/70">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-fresh opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-fresh" />
                </span>
                Birjand · UTC+3:30
              </span>
            </motion.div>
          </nav>

          {/* ── footer strip: identity, not chrome ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.44,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative border-t border-mint/10 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-8"
          >
            <div className="flex items-center gap-2">
              <Link
                to="/contact"
                onClick={onClose}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-fresh text-[13px] font-black text-forest transition-transform duration-300 active:scale-[0.98]"
              >
                <Send size={15} className="rtl:-scale-x-100" />
                {isFa ? "شروع همکاری" : "Start a project"}
              </Link>
              <Link
                to="/account"
                onClick={onClose}
                aria-label={isFa ? "حساب کاربری" : "Account"}
                className="flex size-11 items-center justify-center rounded-full border border-mint/20 bg-mint/[0.05] text-mint transition-colors hover:bg-mint/10"
              >
                <UserRound size={16} />
              </Link>
              <Link
                to="/admin"
                onClick={onClose}
                aria-label={isFa ? "ورود به پنل مدیریت" : "Admin panel"}
                className="flex size-11 items-center justify-center rounded-full border border-mint/20 bg-mint/[0.05] text-mint transition-colors hover:bg-mint/10"
              >
                <LayoutDashboard size={16} />
              </Link>
              <LangToggle className="border-mint/25 [&_.bg-acc]:bg-mint [&_.text-onacc]:text-forest" />
            </div>

            {/* An `invert` signature keeps its own light-on-forest palette. */}
            <Signature align="center" invert className="mt-4" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
