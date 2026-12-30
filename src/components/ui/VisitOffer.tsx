import { PAGE } from "@/content/services";
import { Button } from "./Button";
import { Section } from "./Section";

/** Precio grande + invitación a la visita. Común a las páginas por rubro. */
export function VisitOffer({ title, text, wa, place }: { title: string; text: string; wa: string; place: string }) {
  return (
    <Section id="precio" className="flex flex-wrap items-center gap-[clamp(36px,5vw,80px)] !bg-surface">
      <div className="min-w-0 flex-[1_1_360px]">
        <span className="block font-mono text-[clamp(5.5rem,12vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-accent">${PAGE.price}</span>
        <p className="mt-6 text-xl">$120 al empezar y $120 cuando la veas publicada. El dominio va aparte, unos $12 al año, y queda a tu nombre.</p>
      </div>
      <div className="min-w-0 flex-[1_1_420px]">
        <h2 className="text-[clamp(2rem,3.4vw,3.125rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">{title}</h2>
        <p className="mt-4 text-[1.1875rem] text-soft">{text}</p>
        <Button href={wa} size="lg" place={place} className="mt-7">Pedir la visita por WhatsApp</Button>
      </div>
    </Section>
  );
}
