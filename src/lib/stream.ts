export interface StreamMeta {
  status: "connecting" | "live" | "error";
  quality: string; // ex.: "720p"
  bitrateKbps: number;
  buffer: number; // segundos de buffer à frente
}

export const INITIAL_STREAM: StreamMeta = {
  status: "connecting",
  quality: "—",
  bitrateKbps: 0,
  buffer: 0,
};
