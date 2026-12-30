import { H2, Section } from "@/components/ui/Section";

const STEPS = [
  ["Conversamos", "15 minutos. Me muestras cómo te piden precio o cita hoy."],
  ["Acordamos", "Alcance y fecha por escrito. Con $120 empiezo."],
  ["Pruebas", "La abres en tu celular, pides cambios y te mandas una solicitud de prueba."],
  ["Publicamos", "Pagas el saldo y queda en línea con tu dominio."],
] as const;

export function Founder() {
  return (
    <Section id="david">
      <div className="mx-auto grid max-w-[1180px] items-end gap-x-[clamp(36px,6vw,96px)] gap-y-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <img src="/media/work/david.webp" alt="David Cevallos, fundador de Manabit" width={320} height={400} loading="lazy" className="cut-lg aspect-[4/5] w-80 max-w-full object-cover object-top" />
        <div className="md:pb-4">
          <H2 className="max-w-[11em] !text-[clamp(2.25rem,5vw,4.5rem)] !leading-[0.98]">Hablas conmigo desde el primer mensaje</H2>
          <p className="mt-6 max-w-[34em] text-xl leading-normal text-soft">
            Soy David Cevallos, ingeniero en Tecnologías de la Información por la UTM. Trabajo solo, en Portoviejo, y voy a tu local si hace falta.
          </p>
        </div>
      </div>
      <ol className="stops mx-auto mt-14 max-w-[1180px]">
        {STEPS.map(([name, text]) => (
          <li key={name} className="stop"><b className="text-xl">{name}</b><p className="mt-1 text-soft">{text}</p></li>
        ))}
      </ol>
    </Section>
  );
}
