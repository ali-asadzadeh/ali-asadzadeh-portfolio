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
 * The expertise marquee.
 *
 * The strip holds exactly two identical copies of the list and travels a full
 * `-50%`. That is the only ratio that loops seamlessly: at the end of the cycle
 * copy B sits precisely where copy A started, so the reset is invisible. The
 * previous version carried four copies but still moved 50%, which sat halfway
 * through the second copy and snapped the eyes back mid-word every cycle.
 *
 * Type is set one step down from the headline scale so the strip reads as a
 * supporting band rather than a second hero.
 */
export default function Ribbon() {
  const { t, isFa } = useApp();
  const items = t.ribbon.map((label, i) => ({ label, ...META[i] }));

  const group = (copy: number) => (
    <div
      key={copy}
      className="flex shrink-0 items-center"
      aria-hidden={copy === 0 ? undefined : true}
      data-marquee-copy={copy}
    >
      {items.map((item) => (
        <div key={`${copy}-${item.label}`} className="flex items-center gap-5 px-3 sm:gap-7 sm:px-5">
          <Link
            to={item.to}
            tabIndex={copy === 0 ? undefined : -1}
            dir={isFa ? "rtl" : "ltr"}
            className="group flex items-center transition-colors hover:text-acc"
          >
            <span className="whitespace-nowrap text-[13.5px] font-bold tracking-tight text-ink/70 transition-colors group-hover:text-acc sm:text-[15px] lg:text-[16px]">
              {item.label}
            </span>
          </Link>
          <CraftIcon name={item.icon} size={15} className="shrink-0 text-acc/25" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      className="group/marquee relative flex overflow-hidden border-y border-line bg-card/40 py-3.5 sm:py-4"
      aria-label={isFa ? "حوزه‌های تخصص" : "Areas of expertise"}
    >
      {/* The fades are painted *over* the strip in the page colour, so the ends
          dissolve into the background instead of showing a hard cut. */}
      <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-20 bg-[linear-gradient(90deg,var(--paper)_0%,var(--paper)_18%,color-mix(in_srgb,var(--paper)_72%,transparent)_55%,transparent_100%)] sm:w-36" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-20 bg-[linear-gradient(270deg,var(--paper)_0%,var(--paper)_18%,color-mix(in_srgb,var(--paper)_72%,transparent)_55%,transparent_100%)] sm:w-36" />
      <div
        className="expertise-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]"
        dir="ltr"
      >
        {/* Two identical halves: the track travels exactly -50%, so the second
            half lands where the first began and the loop has no visible seam. */}
        {group(0)}
        {group(1)}
      </div>
    </section>
  );
}
