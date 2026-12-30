"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useScene } from "@/lib/useScene";

/** Mensajes sueltos y el dato del pedido que cada uno aporta (null: solo ruido). */
const MESSAGES = [
  { text: "Buenas", x: -34, y: -31, r: -9, z: 40 },
  { text: "¿Precio?", x: 30, y: -34, r: 8, z: 120 },
  { text: "Es una mampara", x: -30, y: -6, r: 5, z: 160, row: 0 },
  { text: "¿Hacen instalación?", x: 32, y: -12, r: -6, z: 30 },
  { text: "Aquí en Manta", x: 27, y: 12, r: 7, z: 190, row: 1 },
  { text: "de 2 por 2,10", x: -33, y: 20, r: -7, z: 90, row: 2 },
  { text: "¿Me ayuda?", x: 2, y: -20, r: -4, z: 210 },
  { text: "¿Sigue ahí?", x: 33, y: 31, r: -10, z: 60 },
  { text: "Disculpe, para cuándo sería", x: -14, y: 37, r: 5, z: 20 },
] as const;

const ORDER = [
  ["Trabajo", "Mampara de baño"],
  ["Sector", "Manta"],
  ["Medidas", "2,00 × 2,10 m"],
] as const;

/** Escena fijada: al bajar, los mensajes sueltos se ordenan en un solo pedido. */
export function Order({ backdrop }: { backdrop?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref);
  return (
    <section ref={ref} data-theme="paper" className="order bg-bg text-fg" aria-labelledby="orden-titulo">
      <div className="order-stage px-section-x">
        {backdrop}
        <div className="order-copy">
          <h2 id="orden-titulo" className="order-a">Nueve mensajes para saber qué necesita un cliente</h2>
          <p className="order-b">Tu página los convierte en uno que ya puedes cotizar</p>
        </div>
        <div className="order-space" aria-hidden>
          {MESSAGES.map((m, i) => {
            const style = { "--x": m.x, "--y": m.y, "--r": `${m.r}deg`, "--z": `${m.z}px`, "--i": i, ...("row" in m ? { "--row": m.row } : {}) } as CSSProperties;
            return <span key={m.text} className={"row" in m ? "bubble bubble-data" : "bubble"} style={style}>{m.text}</span>;
          })}
          <div className="order-plate cut">
            {ORDER.map(([label, value], i) => (
              <div key={label} className="order-row" style={{ "--row": i } as CSSProperties}><span>{label}</span><b>{value}</b></div>
            ))}
            <span className="order-stamp">Listo para cotizar</span>
          </div>
        </div>
      </div>
    </section>
  );
}
