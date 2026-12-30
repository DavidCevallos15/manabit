import { City } from "@/components/city/City";
import { Button } from "@/components/ui/Button";
import { H2, Section } from "@/components/ui/Section";
import { EXTRAS, PAGE, priceLabel } from "@/content/services";
import { SERVICES_PATH } from "@/lib/site";

export function Pricing() {
  return (
    <Section tone="paper" id="precios" className="scene">
      <City scene="edge" tone="paper" />
      <H2 className="mx-auto max-w-[14em]">Precios completos, sin «pregúntame»</H2>
      <p className="mx-auto mt-5 max-w-[34em] text-balance text-lg text-soft">
        Pagas la mitad al empezar y la otra mitad cuando la ves publicada. Las cuentas y el dominio quedan a tu nombre.
      </p>
      <div className="ticket cut-lg mx-auto mt-12 max-w-[1180px] bg-card text-card-fg">
        <div className="flex flex-col">
          <h3 className="text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.02em]">{PAGE.name}</h3>
          <p className="mt-9 font-mono text-[clamp(5.5rem,11vw,10rem)] font-extrabold leading-[0.8] tracking-[-0.07em] text-card-accent">${PAGE.price}</p>
          <p className="mt-6 text-card-muted">{PAGE.line}</p>
          <ul className="bits mb-9 mt-7 text-lg leading-snug">{PAGE.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          <Button href={PAGE.wa} variant="card" size="lg" place="precios" className="mt-auto w-full">Empezar por WhatsApp</Button>
        </div>
        <div className="flex flex-col">
          <h3 className="text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.02em]">Aparte, si lo necesitas</h3>
          <dl className="mt-4">
            {EXTRAS.map((s) => (
              <div key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-t border-card-fg/20 py-5 first:border-0">
                <dt className="text-xl font-bold leading-tight">{s.name}</dt>
                <dd className="whitespace-nowrap font-mono text-2xl font-extrabold leading-none tracking-[-0.03em]">{priceLabel(s)}</dd>
                <dd className="col-span-2 mt-1.5 max-w-[34em] text-card-muted">{s.line}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto border-t border-card-fg/20 pt-5 text-card-muted"><b className="text-card-fg">No incluye:</b> {PAGE.excludes ? PAGE.excludes.charAt(0).toLowerCase() + PAGE.excludes.slice(1) : ""}</p>
        </div>
      </div>
      <a href={SERVICES_PATH} className="mt-7 inline-flex min-h-11 items-center font-bold underline underline-offset-[6px]">Ver cada servicio en detalle</a>
    </Section>
  );
}
