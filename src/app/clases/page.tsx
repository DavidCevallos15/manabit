import { Page } from "@/components/layout/Page";
import { CLASS, CLASS_FROM } from "@/content/classes";
import { pageMeta } from "@/lib/seo";
import { CLASSES_PATH } from "@/lib/site";
import { ClassesHero } from "@/sections/classes/ClassesHero";
import { ClassesProgram } from "@/sections/classes/ClassesProgram";
import { Reviews } from "@/sections/classes/Reviews";

export const metadata = pageMeta(
  CLASSES_PATH,
  `Clases de ${CLASS.name} en vivo | Manabit`,
  `Clase en vivo para hacer tus deberes con inteligencia artificial: informes, diapositivas y mapas mentales con ${CLASS.tool}. Desde $${CLASS_FROM} por persona.`,
);

/** Es el link que se comparte por WhatsApp, también para pedir reseñas (#resenas). */
export default function ClassesPage() {
  return (
    <Page overlay invite={false}>
      <ClassesHero />
      <ClassesProgram />
      <Reviews />
    </Page>
  );
}
