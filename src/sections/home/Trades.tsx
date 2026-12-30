import { CLINIC_PATH, WORKSHOP_PATH } from "@/lib/site";

/** Una ventana corrediza que se abre y una semana que se llena: el dibujo explica el rubro. */
function WindowArt() {
  return (
    <svg viewBox="0 0 520 300" aria-hidden className="trade-art">
      <rect x="60" y="30" width="400" height="220" fill="#3a3e66" stroke="#eeebda" strokeWidth="8" />
      <g className="art-sash">
        <rect x="64" y="34" width="200" height="212" fill="#4a4f7d" stroke="#eeebda" strokeWidth="6" />
        <path d="M92 120L150 62M92 156L186 62" stroke="#b7b5ad" strokeWidth="4" />
      </g>
      <path d="M262 34V246" stroke="#eeebda" strokeWidth="6" />
      <path d="M60 276H460M60 268V284M460 268V284" stroke="#eeebda" strokeWidth="3" />
      <rect x="205" y="264" width="110" height="24" fill="#282b4a" />
      <text x="260" y="283" textAnchor="middle" fill="#eeebda" className="font-mono text-[20px] font-bold">1,60 m</text>
    </svg>
  );
}

function AgendaArt() {
  const taken = new Set([1, 3, 6, 9, 10, 14, 17, 18]);
  return (
    <svg viewBox="0 0 520 300" aria-hidden className="trade-art">
      {["L", "M", "M", "J", "V", "S"].map((d, i) => <text key={i} x={79 + i * 72} y="42" textAnchor="middle" fill="#b7b5ad" className="font-mono text-[18px] font-bold">{d}</text>)}
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={48 + (i % 6) * 72} y={60 + Math.floor(i / 6) * 54} width="62" height="44" fill={i === 11 ? "#d4573f" : taken.has(i) ? "#eeebda" : "#3a3e66"} className={i === 11 ? "art-slot" : undefined} />
      ))}
    </svg>
  );
}

const TRADES = [
  { href: WORKSHOP_PATH, title: "Talleres de aluminio y vidrio", text: "De las últimas cinco personas que te pidieron precio, ¿a cuántas les cotizaste?", more: "Ver cómo quedaría la tuya", art: <WindowArt /> },
  { href: CLINIC_PATH, title: "Estética y consultorios", text: "¿Cuántos mensajes van y vienen antes de que un paciente tenga día y hora?", more: "Ver cómo pedirían la cita", art: <AgendaArt /> },
] as const;

export function Trades() {
  return (
    <section data-theme="night" aria-label="Rubros" className="street bg-bg text-fg">
      {TRADES.map((t) => (
        <a key={t.href} href={t.href} className="trade cut-lg group relative grid content-between gap-10 bg-surface p-[clamp(28px,4vw,60px)]">
          <span className="grid place-items-center py-2">{t.art}</span>
          <span className="block">
            <span className="block text-[clamp(1.875rem,3vw,2.875rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{t.title}</span>
            <span className="mt-3 block max-w-[30em] text-lg text-soft">{t.text}</span>
            <span className="mt-6 inline-block font-bold underline underline-offset-[6px]">{t.more}</span>
          </span>
        </a>
      ))}
    </section>
  );
}
