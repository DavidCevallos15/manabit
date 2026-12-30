"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";

/** Inclina la placa unos grados hacia el puntero. Sin efecto en pantallas táctiles. */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`);
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return <div className="tilt" onPointerMove={move} onPointerLeave={leave}><div ref={ref} className="tilt-plate">{children}</div></div>;
}
