import { useEffect, useState } from "react";
import { useNow } from "../lib/hooks";
import { CHANNEL_NAME, CHANNEL_TAG } from "../lib/schedule";

function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="8" fill="#101a12" stroke="#2f4234" strokeWidth="1.5" />
      <rect x="7" y="7" width="34" height="34" rx="5" fill="none" stroke="#b4cf8b" strokeWidth="3" />
      <path d="M20 15v18l15-9z" fill="#b4cf8b" />
      <circle cx="38" cy="10" r="4" fill="#ff4d4d">
        <animate attributeName="opacity" values="1;0.35;1" dur="1.6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

const NAV = [
  { href: "#transmissao", label: "Transmissão" },
  { href: "#destaques", label: "Destaques" },
  { href: "#grade", label: "Grade" },
];

export default function Header() {
  const now = useNow(1000);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const time = now.toLocaleTimeString("pt-BR", { hour12: false });
  const date = now
    .toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" })
    .replace(/\./g, "")
    .toUpperCase();

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-pit/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "border-line2 shadow-[0_12px_40px_rgba(0,0,0,0.5)]" : "border-line"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* marca */}
        <a href="#transmissao" className="group flex items-center gap-3">
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-3xl tracking-[0.06em] text-fog transition-colors duration-300 group-hover:text-moss">
              {CHANNEL_NAME}
            </span>
            <span className="mt-1 font-mono text-[9px] font-semibold tracking-[0.34em] text-dim">{CHANNEL_TAG}</span>
          </span>
        </a>

        {/* navegação */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="nav-link font-mono text-[11px] font-bold tracking-[0.26em] text-mist transition-colors duration-200 hover:text-fog"
            >
              {n.label.toUpperCase()}
            </a>
          ))}
        </nav>

        {/* relógio + status */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden text-right sm:block">
            <p className="font-mono text-lg font-bold leading-none tracking-[0.12em] text-fog tabular-nums">{time}</p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.26em] text-dim">{date} • BRT</p>
          </div>
          <span className="flex items-center gap-2 rounded-sm bg-onair px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.24em] text-fog shadow-[0_0_24px_rgba(255,77,77,0.35)]">
            <span className="blink-dot h-1.5 w-1.5 rounded-full bg-fog" />
            ON AIR
          </span>
        </div>
      </div>

      {/* filete de assinatura da emissora */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="flex-1 bg-fern" />
        <span className="flex-1 bg-olive" />
        <span className="flex-[2] bg-moss" />
        <span className="flex-1 bg-sage" />
        <span className="w-16 bg-onair" />
      </div>
    </header>
  );
}
