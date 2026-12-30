import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Page({ children, tone, invite, overlay }: { children: ReactNode; tone?: "night" | "paper"; invite?: boolean; /** La cabecera va encima de la portada, sin fondo. */ overlay?: boolean }) {
  return (
    <>
      <SiteHeader tone={tone} overlay={overlay} />
      <main id="contenido">{children}</main>
      <SiteFooter invite={invite} />
    </>
  );
}
