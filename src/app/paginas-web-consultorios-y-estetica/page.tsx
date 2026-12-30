import { RequestDemo } from "@/components/demo/RequestDemo";
import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Items } from "@/components/ui/Items";
import { JsonLd } from "@/components/ui/JsonLd";
import { H2, Section } from "@/components/ui/Section";
import { VisitOffer } from "@/components/ui/VisitOffer";
import { CLINIC_FAQ } from "@/content/faq";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { CLINIC_PATH, waLink } from "@/lib/site";

const description = "Página para consultorios y centros de estética en Portoviejo y Manta: el paciente elige servicio, día y hora, y te llega ordenado a WhatsApp. $240.";
export const metadata = pageMeta(CLINIC_PATH, "Página web para consultorios y estética en Manabí | Manabit", description);
const WA = waLink("Hola David, tengo un consultorio o centro de estética y quiero la página que pide servicio, día y hora. Estoy en: ");

const INCLUDES = [
  ["Tu ficha de Google", "Especialidad correcta, horario de atención, ubicación y teléfono. La cuenta es tuya."],
  ["Tus servicios explicados", "Qué es cada uno, cuánto dura y para quién es. Precio, solo si quieres mostrarlo."],
  ["La solicitud ordenada", "Servicio, día y hora preferidos, en un solo mensaje de WhatsApp. Tú confirmas."],
  ["La cuenta de solicitudes", "Cuántas personas tocaron el botón cada mes, para saber si la página trabaja."],
] as const;

export default function ClinicPage() {
  return (
    <Page tone="paper" invite={false}>
      <JsonLd data={serviceSchema(CLINIC_PATH, "Página web para consultorios y centros de estética", description)} />
      <JsonLd data={faqSchema(CLINIC_FAQ)} />
      <Section tone="paper" bare className="flex flex-wrap items-center gap-[clamp(40px,5vw,80px)] pb-[clamp(56px,7vw,96px)] pt-[clamp(28px,4vw,56px)]">
        <div className="min-w-0 flex-[1_1_460px]">
          <h1 className="text-[clamp(2.5rem,4.8vw,4.5rem)] font-extrabold leading-none tracking-[-0.035em]">Página web para consultorios y centros de estética en Portoviejo y Manta</h1>
          <p className="mt-6 max-w-[34em] text-xl leading-normal text-muted">El paciente elige servicio, día y hora antes de escribirte. Tú confirmas con un mensaje, no con seis.</p>
          <Button href={WA} size="lg" place="consultorios-inicio" className="mt-8">Quiero esto en mi consultorio</Button>
        </div>
        <div className="min-w-0 max-w-[600px] flex-[1_1_440px]"><RequestDemo ids={["consultorio"]} /></div>
      </Section>
      <Section>
        <H2 className="max-w-[17em]">Abre tu última cita en WhatsApp y cuenta los mensajes</H2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-8 text-[1.1875rem]">
          <p><b>Si fueron más de cuatro,</b> las preguntas de siempre pueden hacerse antes de que te escriban.</p>
          <p><b>Si te preguntan dónde quedas,</b> empezamos por tu ficha de Google.</p>
          <p><b>Si reservan y no llegan,</b> una página no lo arregla. Primero vemos cómo recuerdas las citas.</p>
        </div>
      </Section>
      <Section tone="paper" id="incluye"><H2>Qué dejo funcionando</H2><Items items={INCLUDES} /></Section>
      <VisitOffer title="Empezamos con una visita de 15 minutos a tu consultorio" text="Me cuentas cómo agendan hoy y te digo si la página te conviene. Voy a consultorios de Portoviejo y Manta." wa={WA} place="consultorios-precio" />
      <Faq items={CLINIC_FAQ} title="Lo que preguntan los consultorios" />
    </Page>
  );
}
