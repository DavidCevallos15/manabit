"use client";
import { useEffect, useRef } from "react";

/**
 * Con mouse, los techos se encienden al pasar. La primera vez que se mueve el puntero cambia
 * la imagen del fondo por el mismo SVG en línea; en celular no descarga ni hace nada.
 */
export function CityLights({ src }: { src: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = host.current?.closest("section, footer");
    if (!section || !window.matchMedia("(hover: hover) and (min-width: 1200px)").matches) return;
    const wake = () => {
      fetch(src)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
        .then((text) => {
          const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
          if (svg.nodeName === "svg") host.current?.replaceChildren(document.adoptNode(svg));
        })
        .catch(() => undefined); // queda la imagen
    };
    section.addEventListener("pointermove", wake, { once: true });
    return () => section.removeEventListener("pointermove", wake);
  }, [src]);
  return <div ref={host} className="city-lights" />;
}
