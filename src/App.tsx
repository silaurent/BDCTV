import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Player from "./components/Player";
import SidePanel from "./components/SidePanel";
import Ticker from "./components/Ticker";
import Highlights from "./components/Highlights";
import ScheduleGrid from "./components/ScheduleGrid";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import { useNow } from "./lib/hooks";
import { CAT_META, DAY_SHORT, findCurrent, upcomingAfter } from "./lib/schedule";
import { INITIAL_STREAM } from "./lib/stream";
import type { StreamMeta } from "./lib/stream";

function useViewers() {
  const [viewers, setViewers] = useState(1347);
  useEffect(() => {
    const t = setInterval(() => {
      setViewers((v) => {
        const next = v + Math.round((Math.random() - 0.42) * 46);
        return Math.max(880, Math.min(2400, next));
      });
    }, 4000);
    return () => clearInterval(t);
  }, []);
  return viewers;
}

export default function App() {
  const now = useNow(1000);
  const viewers = useViewers();
  const [streamMeta, setStreamMeta] = useState<StreamMeta>(INITIAL_STREAM);

  const jsDay = now.getDay();
  const minuteOfDay = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const current = useMemo(() => findCurrent(jsDay, minuteOfDay), [jsDay, Math.floor(minuteOfDay)]);
  const upcoming = useMemo(() => upcomingAfter(jsDay, current.index, 4), [jsDay, current.index]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tickerItems = useMemo(() => {
    const items: string[] = [];
    items.push(
      `AGORA ${current.program.start} • ${current.program.title.toUpperCase()} (${CAT_META[current.program.cat].label.toUpperCase()})`
    );
    upcomingAfter(jsDay, current.index, 7).forEach(({ program, day }) => {
      const dayTag = day !== jsDay ? ` ${DAY_SHORT[day]}` : "";
      items.push(`A SEGUIR ${program.start}${dayTag} • ${program.title.toUpperCase()}`);
    });
    return items;
  }, [jsDay, current.index, current.program]);

  const live = streamMeta.status === "live";

  return (
    <div className="stage-bg noise min-h-screen font-body text-fog antialiased">
      <Header />

      <main>
        {/* transmissão */}
        <section id="transmissao" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-8 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <Player
                program={current.program}
                now={now}
                viewers={viewers}
                streamMeta={streamMeta}
                onMeta={setStreamMeta}
              />

              {/* telemetria do sinal */}
              <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-[8px] border border-line bg-panel sm:grid-cols-4">
                {[
                  ["STATUS", live ? "AO VIVO" : streamMeta.status === "connecting" ? "CONECTANDO" : "OFFLINE", live],
                  ["QUALIDADE", streamMeta.quality, live],
                  ["BITRATE", streamMeta.bitrateKbps > 0 ? `${(streamMeta.bitrateKbps / 1000).toFixed(1)} MBPS` : "—", live],
                  ["BUFFER", streamMeta.buffer > 0 ? `${streamMeta.buffer.toFixed(1)} S` : "—", live],
                ].map(([k, v, ok], i) => (
                  <div
                    key={k as string}
                    className={`px-4 py-3 ${i > 0 ? "sm:border-l sm:border-line" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i === 1 ? "border-l border-line sm:border-l" : ""}`}
                  >
                    <p className="font-mono text-[9px] tracking-[0.22em] text-dim">{k}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-bold tracking-[0.1em] text-fog">
                      {v as string}
                      {k === "STATUS" && (
                        <span className={`inline-block h-1.5 w-1.5 rounded-full ${ok ? "bg-ok" : "bg-onair"}`} />
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-4">
              <SidePanel
                current={current}
                upcoming={upcoming}
                viewers={viewers}
                todayJsDay={jsDay}
                streamMeta={streamMeta}
              />
            </Reveal>
          </div>
        </section>

        {/* plantão */}
        <div className="mt-12">
          <Ticker items={tickerItems} />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mt-20">
            <Highlights />
          </div>
          <div className="mt-24">
            <ScheduleGrid nowJsDay={jsDay} minuteOfDay={minuteOfDay} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
