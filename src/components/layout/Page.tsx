import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Page({ children, tone, invite }: { children: ReactNode; tone?: "night" | "paper"; invite?: boolean }) {
  return (
    <>
      <SiteHeader tone={tone} />
      <main id="contenido">{children}</main>
      <SiteFooter invite={invite} />
    </>
  );
}
