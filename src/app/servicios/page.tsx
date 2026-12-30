import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SERVICES } from "@/content/services";
import { businessSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SERVICES_PATH } from "@/lib/site";

export const metadata = pageMeta(
  SERVICES_PATH,
  "Servicios y precios de páginas web y Google Maps | Manabit",
  "Página que pide los datos $240, ficha de Google Maps y WhatsApp $35, cuidado mensual $25 y diagnóstico para sistemas $95. En Portoviejo y Manta.",
);

export default function ServicesPage() {
  return (
    <Page overlay>
      <JsonLd data={businessSchema()} />
      <PageHero title="Cuatro servicios y lo que cuestan" text="El precio que ves es el que pagas. Trabajo con negocios de Portoviejo y Manta." />
      <Section tone="paper">
        <div className="mx-auto max-w-[1180px]">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="grid gap-x-12 gap-y-5 border-t border-fg/25 py-10 first:border-0 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,15rem)_minmax(0,1.2fr)_minmax(0,1fr)]">
              <p className="font-mono text-[clamp(3.25rem,5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">${s.price}{s.per && <span className="text-xl tracking-normal"> al {s.per}</span>}</p>
              <div>
                <h2 className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.02em]">{s.name}</h2>
                <p className="mt-3 max-w-[34em] text-lg text-soft">{s.detail}</p>
                <Button href={s.wa} place={`servicios-${s.id}`} className="mt-6">Pedirlo por WhatsApp</Button>
              </div>
              <div>
                <h3 className="font-bold">Incluye</h3>
                <ul className="mt-2 bits">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                {s.excludes && <p className="mt-4 text-muted"><b>No incluye:</b> {s.excludes.charAt(0).toLowerCase() + s.excludes.slice(1)}</p>}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </Page>
  );
}
