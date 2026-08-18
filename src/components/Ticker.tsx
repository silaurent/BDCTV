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
    <div className="ticker-shell relative z-20 overflow-hidden border-y border-line2 bg-moss shadow-[0_14px_44px_rgba(0,0,0,0.45)]">
      <div className="flex items-center">
        <div className="relative z-10 -ml-px flex shrink-0 items-center gap-2 bg-pit px-4 py-2">
          <span className="blink-dot h-1.5 w-1.5 rounded-full bg-onair" />
          <span className="font-display text-sm tracking-[0.24em] text-moss">PLANTÃO BDCTV</span>
        </div>
        <div className="ticker-track pl-4">
          <div className="flex items-center">{row}</div>
          <div className="flex items-center" aria-hidden="true">{row}</div>
        </div>
      </div>
    </div>
  );
}
