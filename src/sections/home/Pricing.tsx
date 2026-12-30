import { Button } from "@/components/ui/Button";
import { H2, Section } from "@/components/ui/Section";
import { EXTRAS, PAGE, priceLabel } from "@/content/services";
import { SERVICES_PATH } from "@/lib/site";

export function Pricing() {
  return (
    <Section tone="paper" id="precios" className="flex flex-wrap gap-[clamp(40px,5vw,80px)]">
      <div className="min-w-0 flex-[1_1_380px]">
        <H2>Precios completos, sin «pregúntame»</H2>
        <p className="mt-5 max-w-[32em] text-lg text-soft">
          Pagas la mitad al empezar y la otra mitad cuando la ves publicada. Las cuentas y el dominio quedan a tu nombre.
        </p>
        <h3 className="mt-9 text-xl font-bold">La página de ${PAGE.price} incluye</h3>
        <ul className="mt-3 grid list-disc gap-2 pl-5">{PAGE.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        <h3 className="mt-7 text-xl font-bold">No incluye</h3>
        <p className="mt-2 max-w-[32em] text-soft">{PAGE.excludes}</p>
        <a href={SERVICES_PATH} className="mt-5 inline-flex min-h-11 items-center font-bold underline underline-offset-[5px]">Ver cada servicio en detalle</a>
      </div>
      <div className="min-w-0 flex-[1_1_480px]">
        <div className="cut bg-card p-[clamp(26px,3.2vw,46px)] text-card-fg">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="max-w-[9em] text-[1.75rem] font-bold leading-[1.08] tracking-[-0.02em]">{PAGE.name}</h3>
            <span className="font-mono text-[clamp(4rem,7vw,6.5rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-card-accent">${PAGE.price}</span>
          </div>
          <p className="mt-3.5 text-card-muted">{PAGE.line}</p>
          <dl className="mt-6 border-t-2 border-dashed border-card-fg/35 pt-2">
            {EXTRAS.map((s) => (
              <div key={s.id} className="flex justify-between gap-5 border-t border-card-fg/15 py-3.5 first:border-0">
                <dt><b className="text-[1.1875rem]">{s.name}</b><br />{s.line}</dt>
                <dd className="whitespace-nowrap font-mono text-[1.375rem] font-extrabold">{priceLabel(s)}</dd>
              </div>
            ))}
          </dl>
          <Button href={PAGE.wa} variant="card" size="lg" place="precios" className="mt-5 w-full">Empezar por WhatsApp</Button>
        </div>
      </div>
    </Section>
  );
}
