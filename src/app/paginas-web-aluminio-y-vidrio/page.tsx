import { MeasureDemo } from "@/components/demo/MeasureDemo";
import { Page } from "@/components/layout/Page";
import { Faq } from "@/components/ui/Faq";
import { Items } from "@/components/ui/Items";
import { JsonLd } from "@/components/ui/JsonLd";
import { H2, Section } from "@/components/ui/Section";
import { VisitOffer } from "@/components/ui/VisitOffer";
import { WORKSHOP_FAQ } from "@/content/faq";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { WORKSHOP_PATH, waLink } from "@/lib/site";

const description = "Página para talleres de aluminio y vidrio en Portoviejo y Manta: muestra tus obras y pide tipo de trabajo, sector y medidas por WhatsApp. $240.";
export const metadata = pageMeta(WORKSHOP_PATH, "Página web para talleres de aluminio y vidrio en Manabí | Manabit", description);
const WA = waLink("Hola David, tengo un taller de aluminio y vidrio y quiero la página que pide medidas. Estoy en: ");

const CASES = [
  ["Si te escriben pocos,", "te falta que te encuentren. Empezamos por la ficha de Google y la página."],
  ["Si te escriben y no alcanzas a responder,", "la página te ahorra las preguntas de siempre."],
  ["Si cotizas y nadie vuelve,", "una página no lo arregla. Ordenamos el seguimiento de tus presupuestos primero."],
] as const;
const INCLUDES = [
  ["Tu ficha de Google", "Rubro correcto, horario, zona de trabajo, fotos de obras y teléfono. La cuenta es tuya."],
  ["Tres obras tuyas", "Foto, sector y qué instalaste. Si no tienes buenas fotos, voy y las tomo con el celular."],
  ["La solicitud ordenada", "Tipo de trabajo, sector y medidas, en un solo mensaje de WhatsApp."],
  ["La cuenta de solicitudes", "Cuántas personas tocaron el botón cada mes, para saber si la página trabaja."],
] as const;

export default function WorkshopPage() {
  return (
    <Page tone="paper" invite={false}>
      <JsonLd data={serviceSchema(WORKSHOP_PATH, "Página web para talleres de aluminio y vidrio", description)} />
      <JsonLd data={faqSchema(WORKSHOP_FAQ)} />
      <Section tone="paper" bare className="pb-[clamp(56px,7vw,96px)] pt-[clamp(28px,4vw,56px)]">
        <h1 className="max-w-[15em] text-[clamp(2.5rem,5.2vw,4.875rem)] font-extrabold leading-none tracking-[-0.035em]">Página web para talleres de aluminio y vidrio en Portoviejo y Manta</h1>
        <p className="mt-6 max-w-[36em] text-xl leading-normal text-muted">Tus obras a la vista y un formulario que pide tipo de trabajo, sector y medidas. Tú solo abres WhatsApp y cotizas.</p>
        <MeasureDemo wa={WA} />
      </Section>
      <Section>
        <H2 className="max-w-[17em]">De las últimas cinco personas que te pidieron precio, ¿a cuántas les cotizaste y cuántas obras ganaste?</H2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-8 text-[1.1875rem]">
          {CASES.map(([a, b]) => <p key={a}><b>{a}</b> {b}</p>)}
        </div>
      </Section>
      <Section tone="paper" id="incluye"><H2>Qué dejo funcionando</H2><Items items={INCLUDES} /></Section>
      <VisitOffer title="Empezamos con una visita de 15 minutos a tu taller" text="Muéstrame tus últimas consultas y te digo si la página te conviene. Voy a talleres de Portoviejo y Manta." wa={WA} place="talleres-precio" />
      <Faq items={WORKSHOP_FAQ} title="Lo que preguntan los talleres" />
    </Page>
  );
}
