import { BrandMark } from "./Icons";
import { SMPTE_BARS } from "../lib/schedule";

const NAV = [
  { label: "Transmissão ao vivo", href: "#transmissao" },
  { label: "Grade de programação", href: "#grade" },
  { label: "Destaques da semana", href: "#destaques" },
  { label: "A seguir", href: "#a-seguir" },
];

const SPECS = [
  ["CANAL DIGITAL", "04.1"],
  ["GERADORA UHF", "33"],
  ["RESOLUÇÃO", "1080i • 60 FPS"],
  ["STREAMING", "24H • SEM CORTES"],
  ["FUSO", "BRASÍLIA (GMT-3)"],
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line bg-pit">
      <div className="flex h-[3px]">
        {SMPTE_BARS.map((c) => (
          <span key={c} className="flex-1" style={{ backgroundColor: c, opacity: 0.5 }} />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#transmissao" className="flex items-center gap-3">
            <BrandMark className="h-11 w-11" />
            <span className="font-display text-4xl tracking-[0.04em] text-fog">
              BDC<span className="text-amber">TV</span>
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            A webtv que não sai do ar. Jornalismo ao vivo, cinema, esporte e música — 24 horas por dia,
            7 dias por semana, direto do nosso estúdio para a sua tela.
          </p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.24em] text-dim">
            ESTÚDIOS BDC • TORRE DE TRANSMISSÃO 04
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-amber">NAVEGAÇÃO</p>
          <ul className="mt-4 space-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="group flex items-center gap-2 text-sm text-mist transition-colors hover:text-fog"
                >
                  <span className="h-px w-3 bg-line2 transition-all duration-300 group-hover:w-5 group-hover:bg-amber" />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-amber">SINAL</p>
          <dl className="mt-4 space-y-2.5">
            {SPECS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2">
                <dt className="font-mono text-[10px] tracking-[0.2em] text-dim">{k}</dt>
                <dd className="font-mono text-xs font-bold tracking-[0.12em] text-fog">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
          <p className="font-mono text-[10px] tracking-[0.18em] text-dim">
            © 2026 BDCTV — TODOS OS DIREITOS DE TRANSMISSÃO RESERVADOS
          </p>
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.22em] text-mist">
            <span className="blink-dot h-1.5 w-1.5 rounded-full bg-onair" />
            NO AR 24/7 DESDE 2019
          </p>
        </div>
      </div>
    </footer>
  );
}
