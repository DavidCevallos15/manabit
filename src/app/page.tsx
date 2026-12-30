import type { CSSProperties } from "react";
import { RequestDemo } from "@/components/demo/RequestDemo";
import { Tilt } from "@/components/motion/Tilt";
import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { FAQ } from "@/content/faq";
import { businessSchema, faqSchema } from "@/lib/schema";
import { WA_WEB } from "@/lib/site";
import { Founder } from "@/sections/home/Founder";
import { Pricing } from "@/sections/home/Pricing";
import { Order } from "@/sections/home/Order";
import { Trades } from "@/sections/home/Trades";
import { Work } from "@/sections/home/Work";

export default function Home() {
  return (
    <Page>
      <JsonLd data={businessSchema()} />
      <JsonLd data={faqSchema(FAQ)} />
      <Section id="inicio" bare className="hero flex flex-wrap items-center gap-[clamp(40px,5vw,80px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(28px,4vw,64px)]">
        <div className="min-w-0 flex-[1_1_460px]">
          <h1 className="text-[clamp(2.5rem,5.15vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            {["Que te encuentren", "en Google y te", "escriban con los", "datos listos."].map((line, i) => (
              <span key={line} className="line"><span style={{ "--i": i } as CSSProperties}>{line} </span></span>
            ))}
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
        <div className="min-w-0 max-w-[600px] flex-[1_1_440px]"><Tilt><RequestDemo ids={["taller", "consultorio"]} /></Tilt></div>
      </Section>
      <Order />
      <Trades />
      <Work />
      <Pricing />
      <Founder />
      <Faq items={FAQ} />
    </Page>
  );
}
