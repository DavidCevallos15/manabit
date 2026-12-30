"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Choice } from "./Choice";

const TYPES = ["Ventana corrediza", "Mampara de baño", "Puerta"] as const;
const metres = (cm: number) => `${(cm / 100).toFixed(2).replace(".", ",")} m`;

/** Configurador de medidas: dibuja la pieza a escala y arma el mensaje. */
export function MeasureDemo({ wa }: { wa: string }) {
  const [width, setWidth] = useState(160);
  const [height, setHeight] = useState(120);
  const [type, setType] = useState<string>(TYPES[0]);

  const k = 190 / 240;
  const w = width * k;
  const h = height * k;
  const x = 130 - w / 2;
  const y = 130 - h / 2;
  const shine = Math.max(6, Math.min(w / 2 - 32, h - 32));
  const labelX = Math.min(250, x + w + 22);
  const text = { textAnchor: "middle" as const, fill: "currentColor", className: "font-mono text-[15px] font-bold" };

  return (
    <div className="mt-12 flex flex-wrap items-stretch gap-7">
      <div className="cut min-w-0 flex-[1_1_520px] bg-card p-[clamp(22px,3vw,42px)] text-card-fg">
        <h2 className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.02em]">Arma tu pedido</h2>
        <p className="mt-1.5 text-card-muted">Así la pediría tu cliente. Mueve las medidas.</p>
        <div className="mt-6 flex flex-wrap items-center gap-8">
          <svg viewBox="0 0 260 280" role="img" aria-label={`${type} de ${metres(width)} por ${metres(height)}`} className="h-[280px] min-w-0 flex-[1_1_240px]">
            <rect x={x} y={y} width={w} height={h} fill="#3a3e66" stroke="currentColor" strokeWidth="7" />
            <path d={`M130 ${y}V${y + h}`} stroke="currentColor" strokeWidth="5" />
            <path d={`M${x + 16} ${y + 16 + shine}L${x + 16 + shine} ${y + 16}`} stroke="#b7b5ad" strokeWidth="3" />
            <text x="130" y={y + h + 28} {...text}>{metres(width)}</text>
            <text x={labelX} y="135" transform={`rotate(90 ${labelX} 130)`} {...text}>{metres(height)}</text>
          </svg>
          <div className="grid min-w-0 flex-[1_1_260px] gap-5">
            <label className="font-bold">Ancho: {metres(width)}
              <input type="range" min="60" max="240" step="10" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="block h-11 w-full accent-[#eeebda]" />
            </label>
            <label className="font-bold">Alto: {metres(height)}
              <input type="range" min="60" max="240" step="10" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="block h-11 w-full accent-[#eeebda]" />
            </label>
            <div role="group" aria-label="Tipo de trabajo" className="flex flex-wrap gap-2">
              {TYPES.map((t) => <Choice key={t} label={t} on={t === type} onPick={() => setType(t)} />)}
            </div>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col justify-center gap-4">
        <h2 className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.02em]">Lo que te llega</h2>
        <p aria-live="polite" className="bg-[#dad6c1] px-[22px] py-5 text-[1.1875rem] font-semibold leading-[1.45]">
          Hola, vi sus obras en la página. Necesito: {type.toLowerCase()} de {metres(width)} × {metres(height)}. Sector: Manta. ¿Me ayuda con el precio?
        </p>
        <p className="text-muted">Sin formularios largos ni registro. El precio lo pones tú: la página no lo calcula ni lo promete.</p>
        <Button href={wa} size="lg" place="talleres-demo" className="self-start">Quiero esto en mi taller</Button>
      </div>
    </div>
  );
}
