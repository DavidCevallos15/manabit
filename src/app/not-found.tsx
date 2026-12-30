import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SERVICES_PATH } from "@/lib/site";

export default function NotFound() {
  return (
    <Page overlay>
      <PageHero title="Esta página ya no está aquí" text="Puede que haya cambiado de dirección. Desde aquí llegas a lo demás.">
        <Button href="/" size="lg">Ir al inicio</Button><Button href={SERVICES_PATH} variant="ghost" size="lg">Ver precios</Button>
      </PageHero>
    </Page>
  );
}
