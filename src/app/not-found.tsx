import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SERVICES_PATH } from "@/lib/site";

export default function NotFound() {
  return (
    <Page>
      <Section bare className="pb-section-y pt-[clamp(28px,4vw,56px)]">
        <h1 className="max-w-[12em] text-[clamp(2.625rem,5.6vw,5.25rem)] font-extrabold leading-none tracking-[-0.035em]">Esta página ya no está aquí</h1>
        <p className="mt-6 max-w-[34em] text-xl text-soft">Puede que haya cambiado de dirección. Desde aquí llegas a lo demás.</p>
        <div className="mt-8 flex flex-wrap gap-3.5"><Button href="/" size="lg">Ir al inicio</Button><Button href={SERVICES_PATH} variant="ghost" size="lg">Ver precios</Button></div>
      </Section>
    </Page>
  );
}
