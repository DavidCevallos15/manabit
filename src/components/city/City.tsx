import type { CSSProperties } from "react";
import { cityFile, cityPlan, type CityName, type CityTone } from "@/lib/city-scenes";
import { cn } from "@/lib/cn";
import { CityLights } from "./CityLights";

/** Lo que se mueve: mensajes que van por las calles hasta «tu negocio». */
function Messages({ name, className }: { name: CityName; className: string }) {
  const { width, height, routes, door, pin } = cityPlan(name);
  if (!door || !pin) return null;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={name.endsWith("-tall") ? "xMidYMax slice" : "xMidYMid slice"} className={cn("city-moves", className)}>
      {routes.map((r, i) => (
        <path key={i} d={r.d} className="c-bit" strokeDasharray={`11 ${r.length + 20}`} style={{ "--len": r.length, "--i": i } as CSSProperties} />
      ))}
      <path d="M-13 0L0 -8L13 0L0 8Z" className="c-ping" style={{ "--x": `${Math.round(door[0])}px`, "--y": `${Math.round(door[1])}px` } as CSSProperties} />
      <g transform={`translate(${Math.round(pin[0])} ${Math.round(pin[1])})`} className="c-tag">
        <path d="M0 0V-34M-66 -76L-58 -84H74V-42L66 -34H-66Z" />
        <text x="4" y="-52" textAnchor="middle">Tu negocio</text>
      </g>
    </svg>
  );
}

type Props = { scene: "hero" | "close" | "band" | "edge" | "order"; tone?: CityTone; /** Primera pantalla: se descarga ya. */ priority?: boolean };

/** Fondo de ciudad. En `hero` y `close` los mensajes viajan hasta tu negocio. */
export function City({ scene, tone = "night", priority = false }: Props) {
  const tall: CityName = `${scene}-tall`;
  const wideSrc = `/ciudad/${cityFile(scene, tone)}`;
  return (
    <div className="city" aria-hidden>
      <picture>
        <source media="(min-width: 1200px)" srcSet={wideSrc} />
        <img src={`/ciudad/${cityFile(tall, tone)}`} alt="" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
      </picture>
      {tone === "night" && <CityLights src={wideSrc} />}
      <Messages name={scene} className="city-wide" />
      <Messages name={tall} className="city-tall" />
    </div>
  );
}
