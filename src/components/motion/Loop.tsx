"use client";
import { useEffect, useRef } from "react";

/** Video corto y mudo: se descarga al acercarse y solo corre mientras se ve. */
export function Loop({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return video.pause();
      if (!video.src) video.src = src;
      void video.play().catch(() => undefined);
    }, { threshold: 0.25 });
    io.observe(video);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className={className} />;
}
