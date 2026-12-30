"use client";
import { useEffect, type RefObject } from "react";

/**
 * Escribe en `--p` (0 a 1) cuánto se ha recorrido una sección fijada con `position: sticky`.
 * Todo lo demás lo calcula el CSS. Solo trabaja mientras la sección está en pantalla.
 */
export function useScene(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.scene = "on";
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request);
        request();
      } else {
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", request);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      delete el.dataset.scene;
    };
  }, [ref]);
}
