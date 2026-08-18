import { useMemo, useState } from "react";
import type { Cat } from "../lib/schedule";
import {
  CAT_META,
  DAY_FULL,
  DAY_SHORT,
  TAB_ORDER,
  findCurrent,
  fmtDuration,
  getSchedule,
  weekDates,
} from "../lib/schedule";
import Reveal from "./Reveal";
import { CatChip } from "./SidePanel";
import { IconCalendar, IconClock } from "./Icons";

interface ScheduleGridProps {
  nowJsDay: number;
  minuteOfDay: number;
}

const ALL_CATS = Object.keys(CAT_META) as Cat[];

export default function ScheduleGrid({ nowJsDay, minuteOfDay }: ScheduleGridProps) {
  const [selected, setSelected] = useState(nowJsDay);
  const [filter, setFilter] = useState<Cat | "all">("all");

  const dates = useMemo(() => weekDates(new Date()), []);
  const sched = getSchedule(selected);
  const rows = filter === "all" ? sched : sched.filter((p) => p.cat === filter);
  const isToday = selected === nowJsDay;
  const nowInfo = isToday ? findCurrent(nowJsDay, minuteOfDay) : null;
  const availableCats = useMemo(() => {
    const cats = new Set(sched.map((p) => p.cat));
    return ALL_CATS.filter((c) => cats.has(c));
  }, [sched]);

  return (
    <section id="grade" className="relative scroll-mt-24">
      {/* cabeçalho da seção */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.3em] text-amber">
            <IconCalendar className="h-4 w-4" />
            GRADE DE PROGRAMAÇÃO
          </p>
          <h2 className="mt-2 font-display text-6xl leading-[0.9] tracking-[0.01em] text-fog sm:text-7xl">
            A SEMANA <span className="text-onair">NA BDC</span>
          </h2>
        </Reveal>
        <Reveal delay={150} className="pb-2 text-right">
          <p className="flex items-center justify-end gap-2 font-mono text-xs tracking-[0.18em] text-mist">
            <IconClock className="h-4 w-4 text-amber" />
            FUSO DE BRASÍLIA • ATUALIZADA EM TEMPO REAL
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-dim">24 HORAS • 7 DIAS • SEM INTERVALO</p>
        </Reveal>
      </div>

      {/* abas de dias */}
      <Reveal delay={100} className="no-scrollbar mt-8 flex gap-1.5 overflow-x-auto border border-line bg-panel p-1.5 rounded-[6px]">
        {TAB_ORDER.map((jsDay) => {
          const date = dates[jsDay === 0 ? 6 : jsDay - 1];
          const active = selected === jsDay;
          const today = jsDay === nowJsDay;
          return (
            <button
              key={jsDay}
              onClick={() => { setSelected(jsDay); setFilter("all"); }}
              className={`relative flex min-w-[86px] flex-1 flex-col items-center gap-0.5 px-3 py-2.5 transition-all duration-300 rounded-[4px] ${
                active ? "bg-amber text-ink shadow-lg" : "text-mist hover:bg-panel2 hover:text-fog"
              }`}
            >
              <span className={`font-display text-xl leading-none tracking-[0.1em] ${active ? "text-ink" : ""}`}>
                {DAY_SHORT[jsDay]}
              </span>
              <span className={`font-mono text-[10px] font-bold tabular-nums ${active ? "text-ink/70" : "text-dim"}`}>
                {date.getDate().toString().padStart(2, "0")}/{(date.getMonth() + 1).toString().padStart(2, "0")}
              </span>
              {today && (
                <span
                  className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${active ? "bg-ink" : "bg-onair blink-dot"}`}
                  title="Hoje"
                />
              )}
            </button>
          );
        })}
      </Reveal>

      {/* filtro de categorias */}
      <Reveal delay={160} className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setFilter("all")}
          className={`shrink-0 border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] transition-all duration-200 ${
            filter === "all"
              ? "border-fog bg-fog text-ink"
              : "border-line text-mist hover:border-mist hover:text-fog"
          }`}
        >
          TUDO
        </button>
        {availableCats.map((c) => {
          const active = filter === c;
          const meta = CAT_META[c];
          return (
            <button
              key={c}
              onClick={() => setFilter(active ? "all" : c)}
              className="shrink-0 border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] transition-all duration-200"
              style={
                active
                  ? { backgroundColor: meta.color, borderColor: meta.color, color: "#0b0e15" }
                  : { color: meta.color, borderColor: `${meta.color}44` }
              }
            >
              {meta.label.toUpperCase()}
            </button>
          );
        })}
      </Reveal>

      {/* cabeçalho do dia selecionado */}
      <div className="mt-6 flex items-center justify-between border-b border-line2 pb-2">
        <p className="font-mono text-[11px] font-bold tracking-[0.24em] text-fog">
          {DAY_FULL[selected].toUpperCase()}
          {isToday && <span className="ml-2 text-onair">— HOJE</span>}
        </p>
        <p className="font-mono text-[10px] tracking-[0.2em] text-dim">{rows.length} PROGRAMA{rows.length !== 1 ? "S" : ""}</p>
      </div>

      {/* linhas */}
      <ul className="mt-2">
        {rows.map((p, i) => {
          const isNow = nowInfo?.program.id === p.id;
          const meta = CAT_META[p.cat];
          return (
            <Reveal as="li" key={p.id} delay={Math.min(i * 45, 400)}>
              <div
                className={`group relative grid grid-cols-[64px_1fr] items-center gap-x-4 border-b border-line/70 px-3 py-3.5 transition-all duration-300 sm:grid-cols-[84px_1fr_auto] sm:px-4 ${
                  isNow
                    ? "bg-onair/[0.07] hover:bg-onair/[0.1]"
                    : "hover:bg-panel2 hover:pl-6"
                }`}
              >
                {/* filete lateral */}
                <span
                  className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${isNow ? "bg-onair" : "scale-y-0 bg-amber group-hover:scale-y-100"}`}
                />

                <div>
                  <p className={`font-mono text-sm font-bold tabular-nums ${isNow ? "text-onair" : "text-fog"}`}>{p.start}</p>
                  <p className="font-mono text-[9px] tracking-[0.14em] text-dim">{fmtDuration(p.start, p.end)}</p>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3
                      className={`font-display text-2xl leading-none tracking-[0.03em] transition-colors duration-300 ${
                        isNow ? "text-fog" : "text-fog/90 group-hover:text-amber"
                      }`}
                    >
                      {p.title}
                    </h3>
                    {isNow && (
                      <span className="flex items-center gap-1.5 bg-onair px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-fog">
                        <span className="eq" aria-hidden="true"><span /><span /><span /><span /></span>
                        NO AR
                      </span>
                    )}
                    {p.live && !isNow && (
                      <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-onair/80">● AO VIVO</span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <CatChip cat={p.cat} small />
                    <p className="hidden truncate text-xs text-mist md:block">{p.desc}</p>
                  </div>
                  {isNow && nowInfo && (
                    <div className="mt-2.5 flex items-center gap-3">
                      <div className="h-1 max-w-xs flex-1 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-onair transition-[width] duration-1000 ease-linear"
                          style={{ width: `${Math.max(2, Math.round(nowInfo.progress * 100))}%`, boxShadow: "0 0 8px rgba(255,59,59,0.8)" }}
                        />
                      </div>
                      <span className="font-mono text-[9px] font-bold tracking-[0.14em] text-mist">
                        {Math.round(nowInfo.progress * 100)}% • ATÉ {p.end === "24:00" ? "00:00" : p.end}
                      </span>
                    </div>
                  )}
                </div>

                <div className="hidden sm:block">
                  <span
                    className="inline-block px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] transition-transform duration-300 group-hover:-translate-x-1"
                    style={{ color: meta.color, backgroundColor: `${meta.color}12`, border: `1px solid ${meta.color}40` }}
                  >
                    {p.start}–{p.end === "24:00" ? "00:00" : p.end}
                  </span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>

      {rows.length === 0 && (
        <div className="mt-6 border border-dashed border-line2 bg-panel/50 p-10 text-center">
          <p className="font-display text-3xl tracking-wide text-mist">SEM PROGRAMAS NESTE DIA</p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-dim">
            NENHUMA ATRAÇÃO DE {filter !== "all" ? CAT_META[filter as Cat].label.toUpperCase() : ""} NA {DAY_FULL[selected].toUpperCase()}
          </p>
        </div>
      )}

      {/* legenda */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.16em] text-dim">
        <span className="flex items-center gap-2"><span className="h-2 w-2 bg-onair" /> EM EXIBIÇÃO AGORA</span>
        <span className="flex items-center gap-2"><span className="h-2 w-2 bg-amber" /> HOJE • FUSO DE BRASÍLIA</span>
        <span className="flex items-center gap-2 text-onair/80">● PROGRAMA TRANSMITIDO AO VIVO</span>
      </div>
    </section>
  );
}
