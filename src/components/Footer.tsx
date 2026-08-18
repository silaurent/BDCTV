import { CHANNEL_NAME } from "../lib/schedule";
import { IconFacebook, IconInstagram, IconYoutube, IconWhatsapp, IconMail } from "./Icons";

const SCHEDULE_LINKS = [
  ["Transmissão ao vivo", "#transmissao"],
  ["Destaques da semana", "#destaques"],
  ["Grade completa", "#grade"],
  ["O que vem a seguir", "#a-seguir"],
] as const;

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", Icon: IconInstagram },
  { label: "YouTube", href: "https://youtube.com", Icon: IconYoutube },
  { label: "Facebook", href: "https://facebook.com", Icon: IconFacebook },
  { label: "WhatsApp", href: "https://wa.me", Icon: IconWhatsapp },
  { label: "E-mail", href: "mailto:contato@bdctv.com.br", Icon: IconMail },
];

export default function Footer() {
  return (
    <footer className="relative mt-28">
      {/* filete de assinatura */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="flex-1 bg-fern" />
        <span className="flex-1 bg-olive" />
        <span className="flex-[2] bg-moss" />
        <span className="flex-1 bg-sage" />
        <span className="w-16 bg-onair" />
      </div>

      <div className="border-t border-line bg-pit">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-5xl tracking-[0.04em] text-fog">
              {CHANNEL_NAME}
              <span className="text-moss">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
              A webtv que não sai do ar. Jornalismo, esporte, cinema e entretenimento 24 horas por dia, 7 dias por
              semana, direto do seu navegador.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-line text-mist transition-all duration-200 hover:-translate-y-1 hover:border-moss hover:text-moss"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-moss">NAVEGAÇÃO</p>
            <ul className="mt-4 space-y-2.5">
              {SCHEDULE_LINKS.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-mist transition-colors duration-200 hover:text-fog"
                  >
                    <span className="h-px w-3 bg-line2 transition-all duration-300 group-hover:w-5 group-hover:bg-moss" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-moss">SINAL E CONTATO</p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs tracking-[0.08em] text-mist">
              <li>TRANSMISSÃO • HLS 24/7</li>
              <li>STREAM • video01.brascast.com/bdctv</li>
              <li>PAUTA • pauta@bdctv.com.br</li>
              <li>COMERCIAL • comercial@bdctv.com.br</li>
            </ul>
            <a
              href="#transmissao"
              className="mt-6 inline-flex items-center gap-2 border border-moss bg-moss/10 px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.22em] text-moss transition-colors duration-200 hover:bg-moss hover:text-ink"
            >
              <span className="blink-dot h-1.5 w-1.5 rounded-full bg-onair" />
              ASSISTIR AO VIVO
            </a>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-[10px] tracking-[0.18em] text-dim sm:px-6">
            <p>© {new Date().getFullYear()} {CHANNEL_NAME} — TODOS OS DIREITOS RESERVADOS</p>
            <p>FEITO PELA EQUIPE DE ENGENHARIA BDC • BRT</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
