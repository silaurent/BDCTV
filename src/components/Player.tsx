import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type Hls from "hls.js";
import type { Program } from "../lib/schedule";
import { SMPTE_BARS, STREAM_URL } from "../lib/schedule";
import type { StreamMeta } from "../lib/stream";
import { timecode } from "../lib/hooks";
import {
  IconPlay,
  IconPause,
  IconVolume,
  IconMute,
  IconExpand,
  IconCompress,
  IconRefresh,
  IconUsers,
} from "./Icons";

interface PlayerProps {
  program: Program;
  now: Date;
  viewers: number;
  streamMeta: StreamMeta;
  onMeta: (m: StreamMeta) => void;
}

export default function Player({ program, now, viewers, streamMeta, onMeta }: PlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const hideTimer = useRef<number | null>(null);
  const metaRef = useRef(onMeta);
  metaRef.current = onMeta;

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [failed, setFailed] = useState(false);
  const [buffering, setBuffering] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [fs, setFs] = useState(false);
  const [showUI, setShowUI] = useState(true);

  /* -------- conexão HLS -------- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    setBuffering(true);
    metaRef.current({ status: "connecting", quality: "—", bitrateKbps: 0, buffer: 0 });

    let disposed = false;
    let hls: Hls | null = null;
    const qualityRef = { current: "AUTO" };
    const bitrateRef = { current: 0 };
    const bufferRef = { current: 0 };

    const connect = async () => {
      /* hls.js carregado sob demanda (code-splitting); Safari usa HLS nativo */
      const { default: HlsLib } = await import("hls.js");
      if (disposed) return;

      if (HlsLib.isSupported()) {
        hls = new HlsLib({
          liveSyncDurationCount: 3,
          liveMaxLatencyDurationCount: 6,
          enableWorker: true,
        });
        hlsRef.current = hls;

        hls.on(HlsLib.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => undefined);
        });

        hls.on(HlsLib.Events.LEVEL_SWITCHED, (_e, data) => {
          const lvl = hls?.levels[data.level];
          if (!lvl || disposed) return;
          qualityRef.current = lvl.height ? `${lvl.height}p` : "AUTO";
          bitrateRef.current = Math.round(lvl.bitrate / 1000);
          metaRef.current({
            status: "live",
            quality: qualityRef.current,
            bitrateKbps: bitrateRef.current,
            buffer: bufferRef.current,
          });
        });

        hls.on(HlsLib.Events.ERROR, (_e, data) => {
          if (!data.fatal || disposed || !hls) return;
          if (data.type === HlsLib.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad();
          } else if (data.type === HlsLib.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          } else {
            hls.destroy();
            hlsRef.current = null;
            setFailed(true);
            setBuffering(false);
            metaRef.current({ status: "error", quality: "—", bitrateKbps: 0, buffer: 0 });
          }
        });

        hls.loadSource(STREAM_URL);
        hls.attachMedia(video);
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = STREAM_URL;
        video.play().catch(() => undefined);
        metaRef.current({ status: "live", quality: "AUTO", bitrateKbps: 0, buffer: 0 });
      } else {
        setFailed(true);
        setBuffering(false);
        metaRef.current({ status: "error", quality: "—", bitrateKbps: 0, buffer: 0 });
      }
    };
    connect();

    /* telemetria de buffer */
    const poll = window.setInterval(() => {
      if (disposed || !video) return;
      try {
        const buf = video.buffered;
        if (buf.length > 0) {
          bufferRef.current = Math.max(0, buf.end(buf.length - 1) - video.currentTime);
        }
      } catch {
        /* buffer ainda indisponível */
      }
      if (hlsRef.current && !failed) {
        metaRef.current({
          status: "live",
          quality: qualityRef.current,
          bitrateKbps: bitrateRef.current,
          buffer: bufferRef.current,
        });
      }
    }, 1500);

    return () => {
      disposed = true;
      window.clearInterval(poll);
      if (hls) {
        hls.destroy();
        hlsRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  useEffect(() => {
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const pokeUI = useCallback(() => {
    setShowUI(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setShowUI(false), 3200);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.paused) v.play().catch(() => undefined);
    setMuted(v.muted);
  };

  const onVolume = (val: number) => {
    const v = videoRef.current;
    setVolume(val);
    if (v) {
      v.volume = val;
      v.muted = val === 0;
      if (val > 0 && v.paused) v.play().catch(() => undefined);
      setMuted(v.muted);
    }
  };

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    else containerRef.current?.requestFullscreen().catch(() => undefined);
  };

  const retry = () => setReloadKey((k) => k + 1);

  const uiVisible = showUI || !playing || failed || buffering;

  return (
    <div
      ref={containerRef}
      onMouseMove={pokeUI}
      onTouchStart={pokeUI}
      className="scanlines vignette group relative aspect-video w-full overflow-hidden rounded-[8px] border border-line2 bg-pit shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]"
    >
      {!failed && (
        <video
          key={reloadKey}
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          playsInline
          preload="auto"
          onClick={togglePlay}
          onPlay={() => { setPlaying(true); setBuffering(false); }}
          onPause={() => { setPlaying(false); setBuffering(false); }}
          onWaiting={() => setBuffering(true)}
          onPlaying={() => setBuffering(false)}
          onError={() => {
            if (!hlsRef.current) {
              setFailed(true);
              setBuffering(false);
            }
          }}
        />
      )}

      {/* fallback: padrão de teste SMPTE */}
      {failed && (
        <div className="flicker absolute inset-0 flex flex-col">
          <div className="flex flex-[3]">
            {SMPTE_BARS.map((c) => (
              <span key={c} className="flex-1" style={{ backgroundColor: c, opacity: 0.75 }} />
            ))}
          </div>
          <div className="flex flex-[1]">
            {["#0000b4", "#131313", "#b400b4", "#131313", "#00b4b4", "#131313", "#b4b4b4"].map((c, i) => (
              <span key={i} className="flex-1" style={{ backgroundColor: c, opacity: 0.75 }} />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-pit/75">
            <div className="mx-4 max-w-md border border-line2 bg-ink/95 p-6 text-center shadow-2xl">
              <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-onair">FALHA DE SINAL • HLS-503</p>
              <h3 className="mt-2 font-display text-4xl tracking-wide text-fog">TRANSMISSÃO INSTÁVEL</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Não foi possível sintonizar o sinal da <strong className="text-fog">BDCTV</strong>. Verifique sua
                conexão e restaure a transmissão.
              </p>
              <button
                onClick={retry}
                className="mt-5 inline-flex items-center gap-2 border border-moss bg-moss/10 px-5 py-2 font-mono text-xs font-bold tracking-[0.2em] text-moss transition-colors duration-200 hover:bg-moss hover:text-ink"
              >
                <IconRefresh className="h-4 w-4" />
                RESTAURAR SINAL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* sintonizando */}
      {buffering && !failed && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-pit/70">
          <span className="pulse-ring h-3 w-3 rounded-full bg-moss" />
          <p className="drift-slow font-mono text-xs font-semibold tracking-[0.4em] text-mist">SINTONIZANDO SINAL…</p>
        </div>
      )}

      {/* tarja superior */}
      <div
        className={`absolute inset-x-0 top-0 z-20 flex items-start justify-between p-3 transition-opacity duration-300 sm:p-4 ${uiVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div className="flex items-center gap-2 rounded-sm bg-pit/85 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-fog backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-onair" />
          TC {timecode(now)}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-sm bg-pit/85 px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.22em] text-moss backdrop-blur-sm">
            BDC 04.1
          </span>
          <span className="rounded-sm border border-moss/50 bg-pit/85 px-2 py-1.5 font-mono text-[10px] font-bold tracking-widest text-fog backdrop-blur-sm">
            {streamMeta.quality !== "—" ? streamMeta.quality : "HD"}
          </span>
        </div>
      </div>

      {/* botão central */}
      {!playing && !failed && !buffering && (
        <button onClick={togglePlay} aria-label="Reproduzir" className="absolute inset-0 z-20 flex items-center justify-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-moss bg-pit/85 text-moss backdrop-blur-sm transition-transform duration-300 hover:scale-110">
            <IconPlay className="ml-1 h-9 w-9" />
          </span>
        </button>
      )}

      {/* barra de controles */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-pit via-pit/85 to-transparent px-3 pb-3 pt-12 transition-opacity duration-300 sm:px-4 ${uiVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            onClick={togglePlay}
            aria-label={playing ? "Pausar" : "Reproduzir"}
            className="text-fog transition-colors hover:text-moss"
          >
            {playing ? <IconPause className="h-6 w-6" /> : <IconPlay className="h-6 w-6" />}
          </button>

          <button
            onClick={toggleMute}
            aria-label={muted ? "Ativar som" : "Silenciar"}
            className="text-fog transition-colors hover:text-moss"
          >
            {muted ? <IconMute className="h-5 w-5" /> : <IconVolume className="h-5 w-5" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => onVolume(Number(e.target.value))}
            className="vol hidden sm:block"
            style={{ "--fill": (muted ? 0 : volume) * 100 } as CSSProperties}
            aria-label="Volume"
          />

          <span className="hidden min-w-0 flex-1 truncate font-display text-lg tracking-[0.08em] text-fog/90 md:block">
            {program.title}
            <span className="ml-2 align-middle font-mono text-[10px] tracking-[0.2em] text-mist">
              {program.start}–{program.end === "24:00" ? "00:00" : program.end}
            </span>
          </span>

          <span className="ml-auto flex items-center gap-2 rounded-sm bg-onair px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.24em] text-fog">
            <span className="blink-dot h-1.5 w-1.5 rounded-full bg-fog" />
            AO VIVO
          </span>
          <span className="hidden items-center gap-1.5 font-mono text-[11px] font-semibold text-mist sm:flex">
            <IconUsers className="h-4 w-4" />
            {viewers.toLocaleString("pt-BR")}
          </span>

          <button onClick={toggleFs} aria-label="Tela cheia" className="text-fog transition-colors hover:text-moss">
            {fs ? <IconCompress className="h-5 w-5" /> : <IconExpand className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* cantoneiras de monitor */}
      {["top-2 left-2 border-t-2 border-l-2", "top-2 right-2 border-t-2 border-r-2", "bottom-2 left-2 border-b-2 border-l-2", "bottom-2 right-2 border-b-2 border-r-2"].map((c) => (
        <span key={c} className={`pointer-events-none absolute z-10 h-4 w-4 border-moss/50 ${c}`} />
      ))}
    </div>
  );
}
