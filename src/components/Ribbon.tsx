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

export default function Ribbon() {
  const { t, isFa } = useApp();
  const items = t.ribbon.map((label, i) => ({ label, ...META[i] }));

  const group = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy !== 0 ? true : undefined}>
      {items.map((item) => (
        <div key={`${copy}-${item.label}`} className="flex items-center gap-8 px-4 sm:gap-12 sm:px-6">
          <Link
            to={item.to}
            dir={isFa ? "rtl" : "ltr"}
            className="group flex items-center transition-colors hover:text-acc"
          >
            <span className="whitespace-nowrap text-[22px] font-black tracking-tight text-ink/75 transition-colors group-hover:text-acc sm:text-[28px]">
              {item.label}
            </span>
          </Link>
          <CraftIcon name={item.icon} size={28} className="text-acc/30" />
        </div>
      ))}
    </div>
  );

  return (
    <section className="group/marquee relative flex overflow-hidden border-y border-line bg-card/40 py-5 sm:py-7" aria-label={isFa ? "حوزه‌های تخصص" : "Areas of expertise"}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent sm:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent sm:w-48" />
      <div className="expertise-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]" dir="ltr">
        {group(0)}
        {group(1)}
        {group(2)}
        {group(3)}
      </div>
    </section>
  );
}