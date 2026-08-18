import { useNow, pad2 } from "../lib/hooks";
import { BrandMark } from "./Icons";

const NAV = [
  { label: "NO AR", href: "#transmissao" },
  { label: "GRADE", href: "#grade" },
  { label: "DESTAQUES", href: "#destaques" },
  { label: "A SEGUIR", href: "#a-seguir" },
];

export default function Header() {
  const now = useNow(1000);
  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  })
    .format(now)
    .replace(".", "")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* marca */}
        <a href="#transmissao" className="group flex items-center gap-3">
          <BrandMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
          <span className="leading-none">
            <span className="block font-display text-[27px] tracking-[0.04em] text-fog">
              BDC<span className="text-amber">TV</span>
            </span>
            <span className="mt-0.5 block font-mono text-[9px] font-medium tracking-[0.28em] text-mist">
              CANAL 04.1 • WEBTV 24H
            </span>
          </span>
        </a>

        {/* navegação */}
        <nav className="ml-8 hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative py-1 font-mono text-[11px] font-semibold tracking-[0.22em] text-mist transition-colors hover:text-fog"
            >
              {n.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          {/* relógio */}
          <div className="hidden text-right sm:block">
            <p className="font-mono text-lg font-semibold leading-none tracking-wider text-fog tabular-nums">
              {pad2(now.getHours())}:{pad2(now.getMinutes())}
              <span className="text-amber">:{pad2(now.getSeconds())}</span>
            </p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.24em] text-mist">{dateLabel}</p>
          </div>

          {/* selo ON AIR */}
          <a
            href="#transmissao"
            className="flex items-center gap-2 rounded-sm border border-onair/60 bg-onair/10 px-3 py-1.5 transition-colors hover:bg-onair/20"
          >
            <span className="blink-dot h-2 w-2 rounded-full bg-onair" />
            <span className="font-display text-sm tracking-[0.18em] text-fog">ON AIR</span>
          </a>
        </div>
      </div>

      {/* filete SMPTE */}
      <div className="flex h-[3px]">
        {["#b4b4b4", "#b4b400", "#00b4b4", "#00b400", "#b400b4", "#b40000", "#0000b4"].map((c) => (
          <span key={c} className="flex-1" style={{ backgroundColor: c, opacity: 0.85 }} />
        ))}
      </div>
    </header>
  );
}
