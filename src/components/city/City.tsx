import type { CSSProperties } from "react";
import { cityFile, cityPlan, type CityName, type CityTone } from "@/lib/city-scenes";
import { cn } from "@/lib/cn";
import { CityLive } from "./CityLive";
import { Festive } from "./Festive";

type Scene = "hero" | "close" | "band" | "edge" | "order";
type Ask = { text: string; x: number; y: number };

/** Lo que pregunta la gente mientras busca un local. Van apareciendo por turnos; el último es quien lo encuentra. */
const ASKS: Partial<Record<CityName, readonly Ask[]>> = {
  hero: [
    { text: "¿Dónde queda este local?", x: 208, y: 380 },
    { text: "¿Estarán abiertos hoy?", x: 1392, y: 300 },
    { text: "¿Tienen WhatsApp?", x: 178, y: 760 },
    { text: "¿Hacen mamparas?", x: 1240, y: 890 },
    { text: "¿Cuánto me costará?", x: 262, y: 200 },
  ],
  "hero-tall": [
    { text: "¿Dónde queda?", x: 240, y: 1290 },
    { text: "¿Estarán abiertos hoy?", x: 340, y: 1484 },
    { text: "¿Tienen WhatsApp?", x: 256, y: 1388 },
  ],
  close: [
    { text: "¿Dónde me atienden hoy?", x: 1330, y: 330 },
    { text: "¿Alguien conoce uno en Manta?", x: 1230, y: 790 },
    { text: "¿Tienen fotos de sus trabajos?", x: 560, y: 820 },
  ],
  "close-tall": [
    { text: "¿Alguien conoce uno en Manta?", x: 420, y: 760 },
    { text: "¿Tienen fotos?", x: 236, y: 1060 },
  ],
};
const TURN = 3.2;

function Bubble({ text, className, ...pos }: Ask & { className: string; style?: CSSProperties }) {
  const { x, y, style } = pos;
  const w = Math.round(text.length * 10.6 + 34);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className} style={style}>
        <path d={`M${-w / 2 + 9} -62H${w / 2}V-27L${w / 2 - 9} -18H8V-9H0V0H-8V-18H${-w / 2}V-53Z`} />
        <text y="-34" textAnchor="middle">{text}</text>
      </g>
    </g>
  );
}

/** Letrero de «tu negocio» y conversación alrededor. */
function Talk({ name, className }: { name: CityName; className: string }) {
  const { width, height, door, pin } = cityPlan(name);
  if (!door || !pin) return null;
  const asks = ASKS[name] ?? [];
  const cycle = `${(asks.length + 2) * TURN}s`;
  const turn = (i: number) => ({ "--cycle": cycle, "--at": `${(i * TURN + 1.4).toFixed(1)}s` }) as CSSProperties;
  const [px, py] = [Math.round(pin[0]), Math.round(pin[1])];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={name.endsWith("-tall") ? "xMidYMax slice" : "xMidYMid slice"} className={cn("city-talk", className)}>
      <path d="M-13 0L0 -8L13 0L0 8Z" className="c-ping" style={{ "--x": `${Math.round(door[0])}px`, "--y": `${Math.round(door[1])}px` } as CSSProperties} />
      <g transform={`translate(${px} ${py})`} className="c-tag">
        <path d="M0 0V-34M-66 -76L-58 -84H74V-42L66 -34H-66Z" />
        <text x="4" y="-52" textAnchor="middle">Tu negocio</text>
      </g>
      <image href="/galeria/santa-hat.svg" x={px - 98} y={py - 124} width="78" height="59" className="only-xmas" />
      {asks.map((a, i) => <Bubble key={a.text} {...a} className="ask-bubble" style={turn(i)} />)}
      <Bubble text="¡Lo encontré!" x={px} y={py - 92} className="ask-bubble found" style={turn(asks.length)} />
    </svg>
  );
}

type Props = { scene: Scene; tone?: CityTone; /** Con tráfico, conversación, clima y fiestas. */ live?: boolean; priority?: boolean };

export function City({ scene, tone = "night", live = false, priority = false }: Props) {
  const tall = `${scene}-tall` as CityName;
  const src = (name: CityName, t: CityTone) => `/ciudad/${cityFile(name, t)}`;
  if (!live) {
    return (
      <div className="city" aria-hidden>
        <picture>
          <source media="(min-width: 1200px)" srcSet={src(scene, tone)} />
          <img src={src(tall, tone)} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />
        </picture>
      </div>
    );
  }
  const url = (name: CityName, t: CityTone) => `url(${src(name, t)})`;
  const vars = { "--wide-night": url(scene, "night"), "--wide-day": url(scene, "paper"), "--tall-night": url(tall, "night"), "--tall-day": url(tall, "paper") } as CSSProperties;
  return (
    <div className="city" aria-hidden style={vars}>
      <div className="city-still" />
      <CityLive wide={src(scene, "night")} tall={src(tall, "night")} />
      <Festive />
      <Talk name={scene} className="city-wide" />
      <Talk name={tall} className="city-tall" />
    </div>
  );
}
