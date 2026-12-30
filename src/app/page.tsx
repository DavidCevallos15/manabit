import { RequestDemo } from "@/components/demo/RequestDemo";
import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { H2, Section } from "@/components/ui/Section";
import { FAQ } from "@/content/faq";
import { businessSchema, faqSchema } from "@/lib/schema";
import { CLINIC_PATH, WA_WEB, WORKSHOP_PATH } from "@/lib/site";
import { Founder } from "@/sections/home/Founder";
import { Pricing } from "@/sections/home/Pricing";
import { Steps } from "@/sections/home/Steps";
import { Work } from "@/sections/home/Work";

const TRADES = [
  { href: WORKSHOP_PATH, title: "Talleres de aluminio y vidrio", text: "De las últimas cinco personas que te pidieron precio, ¿a cuántas les cotizaste?", more: "Ver cómo quedaría la tuya" },
  { href: CLINIC_PATH, title: "Estética y consultorios", text: "¿Cuántos mensajes van y vienen antes de que un paciente tenga día y hora?", more: "Ver cómo pedirían la cita" },
] as const;

export default function Home() {
  return (
    <Page>
      <JsonLd data={businessSchema()} />
      <JsonLd data={faqSchema(FAQ)} />
      <Section id="inicio" bare className="flex flex-wrap items-center gap-[clamp(40px,5vw,80px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(28px,4vw,64px)]">
        <div className="min-w-0 flex-[1_1_460px]">
          <h1 className="text-[clamp(2.625rem,5.6vw,5.25rem)] font-extrabold leading-none tracking-[-0.035em]">
            Que te encuentren en Google y te escriban con los datos listos.
          </h1>
          <p className="mt-7 max-w-[34em] text-xl leading-normal text-soft">
            Reviso tu ficha de Google Maps y armo una página con tus trabajos. El cliente elige lo que necesita y te llega a WhatsApp sin que tengas que preguntar.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button href={WA_WEB} size="lg" place="inicio">Quiero la mía por $240</Button>
            <Button href="#precios" variant="ghost" size="lg">Ver qué incluye</Button>
          </div>
          <p className="mt-5 text-muted">Para negocios de Portoviejo y Manta. Te respondo yo, David.</p>
        </div>
        <div className="min-w-0 max-w-[600px] flex-[1_1_440px]"><RequestDemo ids={["taller", "consultorio"]} /></div>
      </Section>
      <Steps />
      <Pricing />
      <Section className="!bg-surface">
        <H2 className="max-w-[16em]">Hecha para cómo trabaja tu negocio</H2>
        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
          {TRADES.map((t) => (
            <a key={t.href} href={t.href} className="cut lift flex min-h-[280px] flex-col gap-4 bg-bg p-[clamp(26px,3vw,44px)]">
              <h3 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em]">{t.title}</h3>
              <p className="text-lg text-soft">{t.text}</p>
              <span className="mt-auto font-bold underline underline-offset-[5px]">{t.more}</span>
            </a>
          ))}
        </div>
      </Section>
      <Work />
      <Founder />
      <Faq items={FAQ} />
    </Page>
  );
}
