import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Page({ children, tone, invite, overlay, sky }: { children: ReactNode; tone?: "night" | "paper"; invite?: boolean; /** La cabecera va encima de la portada, sin fondo. */ overlay?: boolean; /** La cabecera sigue el cielo de la portada. */ sky?: boolean }) {
  return (
    <>
      <SiteHeader tone={tone} overlay={overlay} sky={sky} />
      <main id="contenido">{children}</main>
      <SiteFooter invite={invite} />
    </>
  );
}
