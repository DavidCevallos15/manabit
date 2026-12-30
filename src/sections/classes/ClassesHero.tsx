import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { CLASS, CTA_CLASS } from "@/content/classes";
import { REVIEWS_ANCHOR } from "@/lib/site";

/** Cabecera de /clases: es el link que se comparte por WhatsApp. */
export function ClassesHero() {
  return (
    <PageHero
      id="inicio"
      title="Haz tus deberes más rápido con inteligencia artificial"
      text={`Una clase en vivo, paso a paso y desde cero, con la cuenta de Google que ya te dio tu instituto. La dicta el ${CLASS.teacher}.`}
    >
      <Button href={CTA_CLASS} size="lg" place="clases-inicio" className="!bg-accent !text-bg">Apartar mi cupo</Button>
      <a href={`#${REVIEWS_ANCHOR}`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-[6px]">Dejar mi reseña</a>
    </PageHero>
  );
}
