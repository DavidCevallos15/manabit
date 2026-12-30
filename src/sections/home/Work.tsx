"use client";
import { useRef, type FocusEvent } from "react";
import { Loop } from "@/components/motion/Loop";
import { GALLERY_PATH } from "@/lib/site";
import { useScene } from "@/lib/useScene";

const DEMO = "https://manabit-propuestas.pages.dev/demos";
const WORK = [
  { id: "restore", name: "Restore Chiropractic", kind: "Cliente", trade: "Consultorio en Charlotte, Estados Unidos", text: "Web en dos idiomas con acceso a sus citas.", href: "https://www.restorechiropracticcare.com/" },
  { id: "dintel", name: "Dintel", kind: "Demostración", trade: "Remodelación", text: "La casa se desarma y se vuelve a armar mientras bajas.", href: `${DEMO}/dintel/` },
  { id: "estudio-faro", name: "Estudio Faro", kind: "Demostración", trade: "Contadores", text: "Las facturas de una tormenta se ordenan y levantan un faro.", href: `${DEMO}/estudio-faro/` },
  { id: "sereno", name: "Sereno", kind: "Demostración", trade: "Sombreros de paja toquilla", text: "Un sombrero se teje hebra por hebra hasta que amanece.", href: `${DEMO}/sereno/` },
  { id: "tamarindo", name: "Tamarindo", kind: "Demostración", trade: "Autolavado", text: "La camioneta llega con lodo y el ticket suma cada servicio.", href: `${DEMO}/tamarindo/` },
] as const;

/** En pantallas anchas la fila avanza de lado con el scroll; en el celular se desliza con el dedo. */
export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useScene(section);

  /** Con teclado: lleva la página hasta la pieza enfocada. */
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const s = section.current, t = track.current;
    if (!s || !t || !s.dataset.scene || window.innerWidth < 1024 || !e.target.matches(":focus-visible")) return;
    const card = e.target.closest<HTMLElement>("article");
    if (!card) return;
    const travel = t.scrollWidth - window.innerWidth;
    const share = Math.min(1, card.offsetLeft / Math.max(1, travel));
    window.scrollTo({ top: s.offsetTop + share * (s.offsetHeight - window.innerHeight) });
  };

  return (
    <section ref={section} id="trabajos" data-theme="night" className="work bg-bg text-fg" aria-labelledby="trabajos-titulo">
      <div className="work-stage">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-section-x">
          <h2 id="trabajos-titulo" className="text-[clamp(2.125rem,3.8vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">Trabajos que puedes abrir y tocar</h2>
          <a href={GALLERY_PATH} className="cut-sm lift inline-flex min-h-11 items-center bg-surface px-5 py-3 font-bold leading-tight">Ver toda la galería</a>
        </div>
        <div ref={track} onFocus={onFocus} className="work-track">
          {WORK.map((w) => (
            <article key={w.id} className="work-card">
              <a href={w.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="cut-lg overflow-hidden bg-surface">
                  <Loop src={`/media/work/${w.id}.mp4`} poster={`/media/work/${w.id}.webp`} className="work-media" />
                </div>
                <div className="mt-5 grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                  <div>
                    <h3 className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] underline-offset-[6px] group-hover:underline">{w.name}</h3>
                    <p className="mt-1 text-muted">{w.kind}. {w.trade}</p>
                  </div>
                  <p className="text-lg text-soft">{w.text}</p>
                </div>
              </a>
            </article>
          ))}
          <article className="work-card">
            <a href={GALLERY_PATH} data-theme="paper" className="gallery-card cut-lg group">
              <img src="/ciudad/band-paper.svg" alt="" loading="lazy" />
              <span className="text-balance text-[clamp(1.875rem,3.6vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.035em]">Todas mis webs están en la galería</span>
              <span className="hidden max-w-[26em] text-balance text-lg text-soft sm:block">Propuestas para negocios de Manabí, menús para mesas y plantillas por rubro.</span>
              <span className="cut-sm bg-fg px-6 py-3.5 text-lg font-bold leading-tight text-bg">Abrir la galería</span>
            </a>
          </article>
        </div>
        <div aria-hidden className="avenue" />
        <p className="px-section-x text-[15px] text-muted">Las demostraciones son marcas inventadas: muestran hasta dónde puede llegar la tuya.</p>
      </div>
    </section>
  );
}
