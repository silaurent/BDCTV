import { CAT_META, FEATURED } from "../lib/schedule";
import Reveal from "./Reveal";
import { IconArrow } from "./Icons";

export default function Highlights() {
  return (
    <section id="destaques" className="relative scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.3em] text-moss">
            <span className="h-px w-8 bg-moss" />
            NÃO PERCA
          </p>
          <h2 className="mt-2 font-display text-6xl leading-[0.9] tracking-[0.01em] text-fog sm:text-7xl">
            DESTAQUES <span className="text-moss">DA SEMANA</span>
          </h2>
        </Reveal>
        <Reveal delay={140} className="pb-2">
          <p className="font-mono text-[10px] tracking-[0.22em] text-dim">SELECIONADOS PELA REDAÇÃO BDCTV</p>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {FEATURED.map((f, i) => {
          const meta = CAT_META[f.cat];
          return (
            <Reveal
              key={f.title}
              delay={i * 90}
              className={`snap-start ${f.big ? "min-w-[320px] sm:min-w-[420px]" : "min-w-[270px] sm:min-w-[320px]"}`}
            >
              <article
                className="group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-panel transition-all duration-300 hover:-translate-y-2 hover:border-line2 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.9)]"
                style={{ borderTop: `3px solid ${meta.color}` }}
              >
                <div className="flex items-start justify-between p-5 pb-0">
                  <span
                    className="font-display text-7xl leading-none text-transparent transition-all duration-300"
                    style={{ WebkitTextStroke: `1.5px ${meta.color}66` }}
                  >
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="flex flex-col items-end gap-1.5">
                    <span
                      className="px-2 py-1 font-mono text-[9px] font-bold tracking-[0.18em]"
                      style={{ color: meta.color, backgroundColor: `${meta.color}14`, border: `1px solid ${meta.color}44` }}
                    >
                      {meta.label.toUpperCase()}
                    </span>
                    <span className="border border-line px-2 py-1 font-mono text-[9px] font-bold tracking-[0.18em] text-mist">
                      {f.day} • {f.time}
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 pt-3">
                  <h3
                    className={`font-display leading-[0.95] tracking-[0.02em] text-fog transition-colors duration-300 group-hover:text-moss ${
                      f.big ? "text-6xl" : "text-5xl"
                    }`}
                  >
                    {f.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{f.desc}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-dim transition-colors duration-300 group-hover:text-fog">
                      NA PROGRAMAÇÃO
                    </span>
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-x-1"
                      style={{ borderColor: `${meta.color}66`, color: meta.color }}
                    >
                      <IconArrow className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-fog/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
