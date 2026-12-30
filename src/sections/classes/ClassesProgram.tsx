import { Button } from "@/components/ui/Button";
import { H2, Section } from "@/components/ui/Section";
import { CLASS, CLASS_INCLUDES, CLASS_TIERS, CLASS_TOPICS, CTA_CLASS_GROUP } from "@/content/classes";
import { cn } from "@/lib/cn";

/** Qué se aprende, qué incluye y cuánto cuesta según el tamaño del grupo. */
export function ClassesProgram() {
  return (
    <>
      <Section tone="paper" id="temario" className="text-center">
        <H2 className="mx-auto max-w-[14em]">En {CLASS.duration} sales sabiendo hacerlo</H2>
        <p className="mx-auto mt-5 max-w-[34em] text-balance text-lg text-soft">Todo en una sola herramienta: {CLASS.tool} (antes {CLASS.toolFormerly}).</p>
        <div className="ticket cut-lg mx-auto mt-12 max-w-[1180px] bg-card text-card-fg">
          <div>
            <h3 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em]">Lo que aprendes</h3>
            <ul className="bits mt-5 text-xl leading-snug">{CLASS_TOPICS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="flex flex-col">
            <h3 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em]">Lo que te llevas</h3>
            <ul className="bits mb-8 mt-5 text-xl leading-snug">{CLASS_INCLUDES.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="mt-auto border-t border-card-fg/20 pt-6 text-card-muted">
              Necesitas la cuenta de Google de tu instituto y una computadora o celular con internet. Antes de la clase reviso con el grupo que la herramienta esté activa en esas cuentas.
            </p>
          </div>
        </div>
      </Section>
      <Section id="precios" className="text-center">
        <H2 className="mx-auto max-w-[14em]">Júntate con tus compañeros y pagan menos</H2>
        <p className="mx-auto mt-5 max-w-[34em] text-lg text-soft">El grupo se abre desde {CLASS.minGroup} personas. Cupo máximo: {CLASS.maxGroup}.</p>
        <ul className="mx-auto mt-12 grid max-w-[1180px] items-end gap-5 md:grid-cols-3">
          {CLASS_TIERS.map((tier) => (
            <li key={tier.id} className={cn("cut-lg px-6", tier.featured ? "bg-card py-14 text-card-fg" : "bg-surface py-9")}>
              <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">{tier.group}</h3>
              <p className={cn("mt-4 font-mono font-extrabold leading-none tracking-[-0.06em]", tier.featured ? "text-[clamp(5rem,9vw,8rem)] text-card-accent" : "text-[clamp(4rem,6vw,5.5rem)]")}>${tier.amount}</p>
              <p className={cn("mt-3", tier.featured ? "text-card-muted" : "text-muted")}>por persona</p>
            </li>
          ))}
        </ul>
        <Button href={CTA_CLASS_GROUP} size="lg" place="clases-grupo" className="mt-10">Armar mi grupo por WhatsApp</Button>
        <p className="mx-auto mt-5 max-w-[34em] text-muted">El día, la hora y la modalidad los coordino con cada grupo.</p>
        <p className="mx-auto mt-10 max-w-[60em] text-balance text-[15px] text-muted">
          Precios en dólares estadounidenses (USD), por persona y por clase. Google, Gemini y NotebookLM son marcas de Google LLC. Esta clase es independiente y no está afiliada a Google.
        </p>
      </Section>
    </>
  );
}
