"use client";
import { useEffect, useRef } from "react";

/**
 * Cambia la imagen del fondo por el mismo SVG en línea: así circulan los carros, los techos se encienden
 * con el mouse y los colores pasan de día a noche sin volver a descargar. Todo se detiene fuera de pantalla
 * y se aligera solo si el equipo no llega a 34 cuadros por segundo.
 */
export function CityLive({ wide, tall }: { wide: string; tall: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    const scene = el?.closest<HTMLElement>(".scene");
    if (!el || !scene) return;
    const big = window.matchMedia("(min-width: 1200px)");
    const small = window.matchMedia("(max-width: 899px)");
    let loaded = "";
    let gone = false;
    /** En equipos lentos baja la carga por pasos: 1 = la mitad de los carros y menos nieve, 2 = carros quietos. */
    const measure = () => {
      const root = document.documentElement;
      const level = Number(root.dataset.lite ?? 0);
      if (gone || level >= 2 || document.hidden || scene.hasAttribute("data-still")) return;
      const start = performance.now();
      let frames = 0;
      const tick = (now: number) => {
        frames++;
        if (now - start < 1500) return void requestAnimationFrame(tick);
        if (frames / ((now - start) / 1000) >= 34) return;
        root.dataset.lite = String(level + 1);
        setTimeout(measure, 800);
      };
      requestAnimationFrame(tick);
    };
    const load = () => {
      const src = big.matches ? wide : tall;
      if (loaded === src) return;
      loaded = src;
      fetch(src)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
        .then((text) => {
          const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
          if (gone || loaded !== src || svg.nodeName !== "svg") return;
          svg.setAttribute("preserveAspectRatio", !big.matches && small.matches ? "xMidYMax slice" : "xMidYMid slice");
          el.replaceChildren(document.adoptNode(svg));
          setTimeout(measure, 2500);
        })
        .catch(() => { loaded = ""; }); // queda la imagen quieta
    };
    const io = new IntersectionObserver(([entry]) => {
      scene.toggleAttribute("data-still", !entry?.isIntersecting);
      if (entry?.isIntersecting) load();
    }, { rootMargin: "80px" });
    io.observe(scene);
    big.addEventListener("change", load);
    return () => { gone = true; io.disconnect(); big.removeEventListener("change", load); };
  }, [wide, tall]);
  return <div ref={host} className="city-live" />;
}
