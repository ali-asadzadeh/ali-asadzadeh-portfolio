import { Link } from "react-router-dom";
import { useApp } from "@/app-context";
import { CraftIcon, type CraftIconName } from "./CraftIcon";

const META: Array<{ icon: CraftIconName; to: string }> = [
  { icon: "frontend", to: "/services" },
  { icon: "backend", to: "/services" },
  { icon: "commerce", to: "/services" },
  { icon: "seo", to: "/services" },
  { icon: "trading", to: "/trading" },
  { icon: "bot", to: "/services" },
];

/**
 * The expertise band under the hero: an endless belt.
 *
 * Full-bleed, with hairline rules top and bottom. The track is two identical
 * halves and travels exactly -50%, so when the animation restarts the frame is
 * pixel-identical to the frame before: the end of the loop is the beginning.
 * Each half repeats the list twice, so a half is always wider than the screen
 * and no gap can open. There are no edge fades: items run in and out of the
 * viewport like a belt. Every item is icon then label, with the icon sized to
 * the label so the pair reads as one unit. Hovering pauses the motion.
 * Reduced motion stops it (see index.css).
 */
export default function Ribbon() {
  const { t, isFa } = useApp();
  const items = t.ribbon.map((label, i) => ({ label, ...META[i] }));

  const half = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy === 0 ? undefined : true}>
      {[0, 1].map((rep) =>
        items.map((item) => (
          <div
            key={`${copy}-${rep}-${item.label}`}
            dir={isFa ? "rtl" : "ltr"}
            className="flex items-center gap-3 px-4 sm:gap-3.5 sm:px-5 lg:px-6"
          >
            {/* The icon is sized in em, so it always scales with the label beside it. */}
            <span className="flex size-[1.3em] shrink-0 items-center justify-center text-[14px] text-acc/80 sm:text-[15px] lg:text-[16px] [&_svg]:size-full">
              <CraftIcon name={item.icon} size={24} strokeWidth={2} />
            </span>
            <Link
              to={item.to}
              tabIndex={copy === 0 && rep === 0 ? undefined : -1}
              className="group flex items-center"
            >
              <span className="whitespace-nowrap text-[14px] font-black leading-none tracking-tight text-ink/80 transition-colors duration-300 group-hover:text-acc sm:text-[15px] lg:text-[16px]">
                {item.label}
              </span>
            </Link>
          </div>
        )),
      )}
    </div>
  );

  return (
    <section
      dir="ltr"
      className="expertise-band relative overflow-hidden border-y border-line bg-paper2/60 py-5 sm:py-6"
      aria-label={isFa ? "حوزه‌های تخصص" : "Areas of expertise"}
    >
      <div className="group/marquee">
        <div
          className="expertise-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]"
          dir="ltr"
        >
          {half(0)}
          {half(1)}
        </div>
      </div>
    </section>
  );
}
