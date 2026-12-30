import { H2, Section } from "@/components/ui/Section";

const STEPS = [
  ["Conversamos", "15 minutos. Me muestras cómo te piden precio o cita hoy."],
  ["Acordamos", "Alcance y fecha por escrito. Con $120 empiezo."],
  ["Pruebas", "La abres en tu celular, pides cambios y te mandas una solicitud de prueba."],
  ["Publicamos", "Pagas el saldo y queda en línea con tu dominio."],
] as const;

export function Founder() {
  return (
    <Section id="david" className="flex flex-wrap items-center gap-[clamp(36px,5vw,80px)]">
      <img src="/media/work/david.webp" alt="David Cevallos, fundador de Manabit" width={320} height={400} loading="lazy" className="cut aspect-[4/5] w-80 max-w-full shrink object-cover object-top" />
      <div className="min-w-0 flex-[1_1_480px]">
        <H2>Hablas conmigo desde el primer mensaje</H2>
        <p className="mt-5 max-w-[34em] text-lg text-soft">
          Soy David Cevallos, ingeniero en Tecnologías de la Información por la UTM. Trabajo solo, en Portoviejo, y voy a tu local si hace falta.
        </p>
        <ol className="mt-7">
          {STEPS.map(([name, text]) => (
            <li key={name} className="grid gap-x-4 border-t border-line py-4 sm:grid-cols-[7em_minmax(0,1fr)]"><b>{name}</b><span>{text}</span></li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
