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
 * copy B sits precisely where copy A started, so the reset is invisible.
 *
 * The band is a closed loop, not a window with soft edges: it is inset from the
 * sides with rounded ends, so the moving type simply continues around an
 * endless belt. The previous version faded the type out at both edges, which
 * left the first and last words permanently blurred.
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
      className="group/marquee relative px-4 py-0 sm:px-6"
      aria-label={isFa ? "حوزه‌های تخصص" : "Areas of expertise"}
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-full border border-line bg-card/45 py-3.5 shadow-[inset_0_1px_0_var(--glass-edge)] sm:py-4">
        {/* No overlays at all: the pill's own `overflow-hidden` and its rounded
            ends do the cropping, so the type stays at full opacity right up to
            the curve. Any gradient laid over the ends would re-blur the first
            and last words, which is exactly what we are avoiding. */}
        <span
          className="pointer-events-none absolute inset-y-0 start-0 w-px bg-acc/25"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-y-0 end-0 w-px bg-acc/25"
          aria-hidden
        />

        <div
          className="expertise-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]"
          dir="ltr"
        >
          {/* Two identical halves: the track travels exactly -50%, so the second
              half lands where the first began and the loop has no visible seam. */}
          {group(0)}
          {group(1)}
        </div>
      </div>
    </section>
  );
}
