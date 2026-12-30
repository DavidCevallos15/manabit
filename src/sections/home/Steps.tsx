import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { H2, Section } from "@/components/ui/Section";

const Frame = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`cut h-[190px] bg-card p-6 text-card-fg ${className}`}>{children}</div>
);

const chip = "px-3 py-2";
const STEPS: readonly { title: string; text: string; art: ReactNode }[] = [
  {
    title: "Te busca",
    text: "Tu ficha de Google muestra rubro, horario, fotos y teléfono correctos.",
    art: (
      <Frame className="flex flex-col justify-center gap-3">
        <span className="bg-card-fg px-3 py-2 text-sm font-semibold text-card">ventanas de aluminio manta</span>
        <span className="text-base font-bold">Tu negocio</span>
        <span className="text-sm text-[#d9d6c8]">Abierto. Cómo llegar. Sitio web</span>
      </Frame>
    ),
  },
  {
    title: "Ve tu trabajo",
    text: "Tres trabajos reales con foto, lugar y qué hiciste. Sin fotos de banco.",
    art: (
      <Frame className="grid grid-cols-3 gap-2.5">
        <span className="bg-[#5d6079]" /><span className="bg-card-fg" /><span className="bg-[#5d6079]" />
        <span className="col-span-2 bg-card-fg" /><span className="bg-[#5d6079]" />
      </Frame>
    ),
  },
  {
    title: "Elige lo que necesita",
    text: "Tres toques. Las preguntas son las que hoy haces tú por chat.",
    art: (
      <Frame className="flex flex-wrap content-center gap-2 text-sm font-semibold">
        {["Ventana", "Mampara", "Puerta", "Manta", "Portoviejo"].map((t) => (
          <span key={t} className={`${chip} ${t === "Mampara" || t === "Manta" ? "bg-card-fg text-card" : "bg-[#3a3e66]"}`}>{t}</span>
        ))}
      </Frame>
    ),
  },
  {
    title: "Tú cotizas",
    text: "Abres WhatsApp y ya sabes qué, dónde y de qué tamaño.",
    art: (
      <Frame className="flex items-center">
        <span className="bg-[#e1dcc4] px-4 py-3.5 text-[15px] font-semibold leading-[1.4] text-card">Mampara de baño, Manta, 2,00 × 2,10 m. ¿Me ayuda con el precio?</span>
      </Frame>
    ),
  },
];

export function Steps() {
  return (
    <Section tone="paper">
      <H2 className="max-w-[18em]">De la búsqueda a un mensaje que puedes responder</H2>
      <ol className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-7 gap-y-8">
        {STEPS.map((s) => (
          <li key={s.title}>
            <Reveal className="flex flex-col gap-4">
              {s.art}
              <h3 className="text-[1.375rem] font-bold leading-[1.15]">{s.title}</h3>
              <p className="-mt-2">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
