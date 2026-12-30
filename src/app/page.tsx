import type { CSSProperties } from "react";
import { City } from "@/components/city/City";
import { SentenceDemo } from "@/components/demo/SentenceDemo";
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
    <Page overlay>
      <JsonLd data={businessSchema()} />
      <JsonLd data={faqSchema(FAQ)} />
      <Section id="inicio" bare className="scene grid items-start pb-[250px] pt-[104px] sm:pb-[380px] min-[900px]:min-h-[max(100svh,760px)] min-[900px]:items-center min-[900px]:pb-14 min-[900px]:pt-28">
        <City scene="hero" priority />
        <div className="scene-in">
          <h1 className="mx-auto text-[clamp(2.625rem,5.9vw,6.25rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
            {["Que te encuentren", "en Google y te escriban", "con los datos listos"].map((line, i) => (
              <span key={line} className="line"><span style={{ "--i": i } as CSSProperties}>{line} </span></span>
            ))}
          </h1>
          <p className="settle mx-auto mb-7 mt-6 max-w-[33em] text-balance text-xl leading-normal text-soft" style={{ "--d": 260 } as CSSProperties}>
            Reviso tu ficha de Google Maps y armo una página con tus trabajos. El cliente elige lo que necesita y a tu WhatsApp llega esto:
          </p>
          <div className="settle" style={{ "--d": 340 } as CSSProperties}><SentenceDemo /></div>
          <div className="settle mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3" style={{ "--d": 420 } as CSSProperties}>
            <Button href={WA_WEB} size="lg" place="inicio" className="!bg-accent !text-bg">Quiero la mía por $240</Button>
            <a href="#precios" className="inline-flex min-h-11 items-center font-bold underline underline-offset-[6px]">Ver qué incluye</a>
          </div>
        </div>
      </Section>
      <Order backdrop={<City scene="order" tone="paper" />} />
      <Trades />
      <Work />
      <Pricing />
      <Founder />
      <Faq items={FAQ} />
    </Page>
  );
}
