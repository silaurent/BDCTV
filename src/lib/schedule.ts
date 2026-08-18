export const STREAM_URL = "https://video01.brascast.com/bdctv/bdctv/playlist.m3u8";
export const CHANNEL_NAME = "BDCTV";
export const CHANNEL_TAG = "WEBTV • CANAL 04.1";

export type Cat =
  | "jornalismo"
  | "cinema"
  | "serie"
  | "esportes"
  | "infantil"
  | "musica"
  | "variedades"
  | "debate"
  | "culinaria";

export interface Program {
  id: string;
  start: string; // "HH:MM"
  end: string; // "HH:MM" — "24:00" = meia-noite
  title: string;
  cat: Cat;
  desc: string;
  video: string;
  live?: boolean;
}

export const CAT_META: Record<Cat, { label: string; color: string }> = {
  jornalismo: { label: "Jornalismo", color: "#55a9ff" },
  cinema: { label: "Cinema", color: "#f6c453" },
  serie: { label: "Série", color: "#ff6e9c" },
  esportes: { label: "Esporte", color: "#3ddc85" },
  infantil: { label: "Infantil", color: "#5ce1e6" },
  musica: { label: "Música", color: "#c9a7ff" },
  variedades: { label: "Variedades", color: "#9fb2d9" },
  debate: { label: "Debate", color: "#ff8a5c" },
  culinaria: { label: "Culinária", color: "#a8e05f" },
};

const V = {
  bunny: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  dream: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  sintel: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  tears: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  blazes: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  escapes: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  fun: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  joyrides: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  meltdowns: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  subaru: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  gti: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
  bullrun: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
};

const weekdays: Program[] = [
  { id: "wd-00", start: "00:00", end: "05:00", title: "Corujão BDC", cat: "cinema", video: V.tears, desc: "Maratona de filmes para atravessar a madrugada sem tirar o olho da tela." },
  { id: "wd-01", start: "05:00", end: "06:00", title: "Primeiro Sinal", cat: "jornalismo", video: V.blazes, live: true, desc: "As manchetes que abrem o dia, direto da redação BDC." },
  { id: "wd-02", start: "06:00", end: "08:30", title: "BDC Manhã", cat: "jornalismo", video: V.blazes, live: true, desc: "Jornalismo ao vivo, prestação de serviço e a previsão do tempo para todo o país." },
  { id: "wd-03", start: "08:30", end: "09:30", title: "Giro Brasil", cat: "jornalismo", video: V.blazes, live: true, desc: "Um giro rápido e completo pelo que importa no Brasil e no mundo." },
  { id: "wd-04", start: "09:30", end: "11:00", title: "Você em Dia", cat: "variedades", video: V.gti, desc: "Comportamento, saúde e dicas práticas para deixar sua rotina em dia." },
  { id: "wd-05", start: "11:00", end: "12:00", title: "Cozinha BDC", cat: "culinaria", video: V.escapes, desc: "Receitas rápidas e baratas com os chefs da casa ao meio-dia." },
  { id: "wd-06", start: "12:00", end: "13:30", title: "Jornal BDC 1ª Edição", cat: "jornalismo", video: V.blazes, live: true, desc: "O telejornal mais assistido do horário de almoço, ao vivo." },
  { id: "wd-07", start: "13:30", end: "15:00", title: "Sessão da Tarde", cat: "cinema", video: V.bunny, desc: "O clássico da tarde para toda a família, sem cortes e sem intervalo." },
  { id: "wd-08", start: "15:00", end: "16:30", title: "Turma do BDC", cat: "infantil", video: V.dream, desc: "Desenhos, brincadeiras e diversão para a criançada depois da escola." },
  { id: "wd-09", start: "16:30", end: "18:00", title: "Cine Pipoca", cat: "cinema", video: V.sintel, desc: "Aventura e emoção em dose dupla na faixa mais querida da tarde." },
  { id: "wd-10", start: "18:00", end: "19:30", title: "BDC Esporte", cat: "esportes", video: V.joyrides, live: true, desc: "Resultados, bastidores e análise ao vivo do mundo esportivo." },
  { id: "wd-11", start: "19:30", end: "20:30", title: "Jornal BDC Noite", cat: "jornalismo", video: V.blazes, live: true, desc: "O fechamento do dia com as notícias que vão render amanhã." },
  { id: "wd-12", start: "20:30", end: "21:30", title: "Linha de Frente", cat: "debate", video: V.meltdowns, live: true, desc: "Debate quente com especialistas sobre o tema mais comentado do dia." },
  { id: "wd-13", start: "21:30", end: "22:30", title: "Protocolo 7", cat: "serie", video: V.dream, desc: "Série original BDC: agentes descobrem uma conspiração que cruza décadas." },
  { id: "wd-14", start: "22:30", end: "24:00", title: "Cine Max", cat: "cinema", video: V.tears, desc: "O grande filme da noite, em alta definição e som digital." },
];

const saturday: Program[] = [
  { id: "sa-00", start: "00:00", end: "05:00", title: "Corujão BDC", cat: "cinema", video: V.sintel, desc: "Madrugada de cinema com os melhores títulos do acervo BDC." },
  { id: "sa-01", start: "05:00", end: "07:00", title: "Alvorada BDC", cat: "musica", video: V.fun, desc: "Clipes e sucessos para começar o sábado no ritmo certo." },
  { id: "sa-02", start: "07:00", end: "09:00", title: "BDC Manhã — Sábado", cat: "jornalismo", video: V.blazes, live: true, desc: "Edição especial de fim de semana com mais leveza e serviço." },
  { id: "sa-03", start: "09:00", end: "10:30", title: "Planeta Kids", cat: "infantil", video: V.dream, desc: "Manhã inteira de desenhos e quadros interativos para os pequenos." },
  { id: "sa-04", start: "10:30", end: "12:00", title: "Radical BDC", cat: "esportes", video: V.subaru, live: true, desc: "Esportes de ação: trilha, velocidade e adrenalina ao vivo." },
  { id: "sa-05", start: "12:00", end: "13:00", title: "Jornal BDC", cat: "jornalismo", video: V.blazes, live: true, desc: "As notícias da manhã e o giro pelo fim de semana." },
  { id: "sa-06", start: "13:00", end: "15:00", title: "Cine Aventura", cat: "cinema", video: V.bunny, desc: "Sessão dupla de aventura para a tarde de sábado." },
  { id: "sa-07", start: "15:00", end: "17:00", title: "Futebol BDC", cat: "esportes", video: V.joyrides, live: true, desc: "A rodada da semana com transmissão ao vivo direto do estádio." },
  { id: "sa-08", start: "17:00", end: "18:30", title: "Pós-Jogo", cat: "esportes", video: V.bullrun, live: true, desc: "Repercussão, lances polêmicos e entrevistas exclusivas." },
  { id: "sa-09", start: "18:30", end: "20:00", title: "Música na Veia", cat: "musica", video: V.fun, desc: "Shows acústicos e clipes dos artistas do momento." },
  { id: "sa-10", start: "20:00", end: "21:30", title: "Show da Semana", cat: "musica", video: V.fun, desc: "O grande show da semana, gravado nos palcos do Brasil." },
  { id: "sa-11", start: "21:30", end: "23:30", title: "Cine Sábado", cat: "cinema", video: V.tears, desc: "Blockbuster da noite de sábado em tela cheia." },
  { id: "sa-12", start: "23:30", end: "24:00", title: "Conexão BDC", cat: "variedades", video: V.escapes, desc: "Virais, tendências e cultura da internet para fechar o dia." },
];

const sunday: Program[] = [
  { id: "su-00", start: "00:00", end: "06:00", title: "Corujão BDC", cat: "cinema", video: V.tears, desc: "A madrugada de domingo é cinema puro, sem interrupções." },
  { id: "su-01", start: "06:00", end: "08:00", title: "Amanhecer BDC", cat: "variedades", video: V.escapes, desc: "Reflexões, paisagens e boa música para um domingo tranquilo." },
  { id: "su-02", start: "08:00", end: "10:00", title: "Clube do Animê", cat: "infantil", video: V.dream, desc: "As melhores animações japonesas reunidas em uma só faixa." },
  { id: "su-03", start: "10:00", end: "12:00", title: "Domingo Livre", cat: "variedades", video: V.gti, desc: "Quadros de auditório, games com a plateia e prêmios ao vivo." },
  { id: "su-04", start: "12:00", end: "13:00", title: "Jornal BDC", cat: "jornalismo", video: V.blazes, live: true, desc: "Resumo da semana e o que esperar dos próximos dias." },
  { id: "su-05", start: "13:00", end: "16:00", title: "Domingo Maior", cat: "cinema", video: V.sintel, desc: "O filme mais aguardado da semana, em sessão estendida." },
  { id: "su-06", start: "16:00", end: "19:00", title: "Esporte Total", cat: "esportes", video: V.subaru, live: true, desc: "Tarde de rodada ao vivo com todos os jogos e gols em tempo real." },
  { id: "su-07", start: "19:00", end: "20:00", title: "Jornal BDC Noite", cat: "jornalismo", video: V.blazes, live: true, desc: "O fechamento do domingo e a preparação para a semana." },
  { id: "su-08", start: "20:00", end: "22:00", title: "Show de Domingo", cat: "musica", video: V.fun, desc: "Música ao vivo com convidados especiais no palco BDC." },
  { id: "su-09", start: "22:00", end: "24:00", title: "Tela Quente BDC", cat: "cinema", video: V.bunny, desc: "O encerramento da semana em grande estilo com um clássico moderno." },
];

/** Grade indexada pelo getDay() do JS: 0 = domingo … 6 = sábado */
const WEEK: Program[][] = [sunday, weekdays, weekdays, weekdays, weekdays, weekdays, saturday];

export const DAY_SHORT = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
export const DAY_FULL = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
/** Ordem de exibição da aba: segunda → domingo */
export const TAB_ORDER = [1, 2, 3, 4, 5, 6, 0];

export function getSchedule(jsDay: number): Program[] {
  return WEEK[jsDay];
}

export function parseHM(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

export function fmtDuration(start: string, end: string): string {
  const mins = parseHM(end) - parseHM(start);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h${m.toString().padStart(2, "0")}`;
}

export interface NowInfo {
  program: Program;
  index: number;
  progress: number; // 0..1
}

export function findCurrent(jsDay: number, minuteOfDay: number): NowInfo {
  const sched = getSchedule(jsDay);
  for (let i = 0; i < sched.length; i++) {
    const s = parseHM(sched[i].start);
    const e = parseHM(sched[i].end);
    if (minuteOfDay >= s && minuteOfDay < e) {
      return { program: sched[i], index: i, progress: (minuteOfDay - s) / (e - s) };
    }
  }
  return { program: sched[0], index: 0, progress: 0 };
}

export function upcomingAfter(jsDay: number, index: number, count: number): { program: Program; day: number }[] {
  const out: { program: Program; day: number }[] = [];
  let d = jsDay;
  let i = index + 1;
  while (out.length < count) {
    const sched = getSchedule(d);
    if (i >= sched.length) {
      d = (d + 1) % 7;
      i = 0;
      continue;
    }
    out.push({ program: sched[i], day: d });
    i++;
  }
  return out;
}

export function weekDates(base: Date): Date[] {
  const monday = new Date(base);
  monday.setDate(base.getDate() - ((base.getDay() + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export const SMPTE_BARS = ["#b4b4b4", "#b4b400", "#00b4b4", "#00b400", "#b400b4", "#b40000", "#0000b4"];

export const FEATURED: { title: string; cat: Cat; day: string; time: string; desc: string; big?: boolean }[] = [
  { title: "Futebol BDC", cat: "esportes", day: "SÁB", time: "15:00", desc: "Rodada ao vivo, direto do estádio, com narração da equipe BDC.", big: true },
  { title: "Linha de Frente", cat: "debate", day: "SEG–SEX", time: "20:30", desc: "O debate mais quente da TV aberta brasileira." },
  { title: "Domingo Maior", cat: "cinema", day: "DOM", time: "13:00", desc: "Sessão estendida com o filme mais aguardado da semana." },
  { title: "Protocolo 7", cat: "serie", day: "SEG–SEX", time: "21:30", desc: "Série original BDC — nova temporada inédita." },
  { title: "Show de Domingo", cat: "musica", day: "DOM", time: "20:00", desc: "Música ao vivo com convidados especiais." },
];
