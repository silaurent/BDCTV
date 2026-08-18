interface TickerProps {
  items: string[];
}

export default function Ticker({ items }: TickerProps) {
  const row = items.map((t, i) => (
    <span key={i} className="flex items-center whitespace-nowrap font-mono text-[11px] font-semibold tracking-[0.18em]">
      <span className="text-ink/90">{t}</span>
      <span className="mx-5 text-ink/40">///</span>
    </span>
  ));

  return (
    <div className="ticker-shell relative z-20 -rotate-[0.4deg] scale-x-[1.01] overflow-hidden border-y-2 border-ink bg-amber py-2 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
      <div className="flex items-center">
        <div className="relative z-10 -ml-1 flex shrink-0 items-center gap-2 bg-ink px-4 py-1">
          <span className="blink-dot h-1.5 w-1.5 rounded-full bg-onair" />
          <span className="font-display text-sm tracking-[0.22em] text-amber">PLANTÃO BDCTV</span>
        </div>
        <div className="ticker-track pl-4" aria-hidden="false">
          <div className="flex items-center">{row}</div>
          <div className="flex items-center" aria-hidden="true">{row}</div>
        </div>
      </div>
    </div>
  );
}
