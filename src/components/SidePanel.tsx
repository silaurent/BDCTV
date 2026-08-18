import type { NowInfo, Program } from "../lib/schedule";
import { CAT_META, DAY_SHORT } from "../lib/schedule";
import { pad2 } from "../lib/hooks";
import { IconUsers, IconSignal } from "./Icons";
import Reveal from "./Reveal";

interface SidePanelProps {
  current: NowInfo;
  upcoming: { program: Program; day: number }[];
  viewers: number;
  todayJsDay: number;
}

function CatChip({ cat, small }: { cat: Program["cat"]; small?: boolean }) {
  const meta = CAT_META[cat];
  return (
    <span
      className={`inline-flex items-center gap-1.5 border font-mono font-bold tracking-[0.16em] ${small ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-1 text-[10px]"}`}
      style={{ color: meta.color, borderColor: `${meta.color}55`, backgroundColor: `${meta.color}14` }}
    >
      <span className="h-1.5 w-1.5" style={{ backgroundColor: meta.color }} />
      {meta.label.toUpperCase()}
    </span>
  );
}

export default function SidePanel({ current, upcoming, viewers, todayJsDay }: SidePanelProps) {
  const { program, progress } = current;
  const pct = Math.round(progress * 100);
  const endLabel = program.end === "24:00" ? "00:00" : program.end;

  return (
    <div className="flex h-full flex-col gap-4">
      {/* NO AR */}
      <Reveal className="relative overflow-hidden rounded-[6px] border border-line bg-panel">
        <span className="absolute inset-y-0 left-0 w-1 bg-onair" />
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.28em] text-onair">
              <span className="eq" aria-hidden="true"><span /><span /><span /><span /></span>
              NO AR AGORA
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-dim">{pct}%</span>
          </div>

          <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-[0.02em] text-fog sm:text-5xl">
            {program.title}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CatChip cat={program.cat} />
            {program.live && (
              <span className="border border-onair/50 bg-onair/10 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-onair">
                ● TRANSMISSÃO AO VIVO
              </span>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-mist">{program.desc}</p>

          {/* progresso do programa */}
          <div className="mt-5">
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-gradient-to-r from-onair to-amber transition-[width] duration-1000 ease-linear"
                style={{ width: `${Math.max(2, pct)}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-mist">
              <span>{program.start}</span>
              <span className="text-fog">TERMINA ÀS {endLabel}</span>
              <span>{endLabel}</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* A SEGUIR */}
      <Reveal delay={120} className="flex-1 rounded-[6px] border border-line bg-panel">
        <div id="a-seguir" className="scroll-mt-28 p-5">
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.28em] text-amber">
            <span className="h-px w-6 bg-amber" />
            A SEGUIR NA BDCTV
          </p>
          <ul className="mt-4 space-y-1.5">
            {upcoming.map(({ program: p, day }, i) => (
              <li key={p.id} className="group flex items-center gap-3 rounded-sm border border-transparent px-2 py-2 transition-all duration-300 hover:translate-x-1 hover:border-line hover:bg-panel2">
                <span className="w-12 shrink-0 font-mono text-xs font-bold text-fog tabular-nums">{p.start}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-fog transition-colors group-hover:text-amber">
                    {p.title}
                  </span>
                  <span className="mt-0.5 flex items-center gap-2">
                    <CatChip cat={p.cat} small />
                    {day !== todayJsDay && (
                      <span className="font-mono text-[9px] tracking-[0.2em] text-dim">{DAY_SHORT[day]}</span>
                    )}
                  </span>
                </span>
                {i === 0 && (
                  <span className="shrink-0 bg-amber px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-ink">
                    PRÓXIMO
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* telemetria */}
      <Reveal delay={200} className="grid grid-cols-2 gap-4">
        <div className="rounded-[6px] border border-line bg-panel p-4">
          <IconUsers className="h-5 w-5 text-amber" />
          <p className="mt-2 font-mono text-xl font-bold text-fog tabular-nums">{viewers.toLocaleString("pt-BR")}</p>
          <p className="font-mono text-[9px] tracking-[0.2em] text-mist">ASSISTINDO AGORA</p>
        </div>
        <div className="rounded-[6px] border border-line bg-panel p-4">
          <IconSignal className="h-5 w-5 text-ok" />
          <div className="mt-2 flex items-end gap-1" aria-hidden="true">
            {[4, 7, 10, 13].map((h, i) => (
              <span key={i} className="w-1.5 rounded-sm bg-ok" style={{ height: h, opacity: 0.45 + i * 0.18 }} />
            ))}
          </div>
          <p className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-mist">SINAL DIGITAL OK</p>
        </div>
      </Reveal>
    </div>
  );
}

export { CatChip };
