import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Analytics } from "@/components/layout/Analytics";
import { Loader } from "@/components/layout/Loader";
import { pageMeta } from "@/lib/seo";
import { SKY_EVENT, boot } from "@/lib/sky";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta(
    "/",
    `Páginas web y Google Maps en ${site.zone} | Manabit`,
    "Reviso tu ficha de Google y armo una página que pide los datos: el cliente elige y te llega ordenado a WhatsApp. $240, en Portoviejo y Manta.",
  ),
  authors: [{ name: site.founder, url: site.portfolio }],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#1c1e35", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-EC" data-theme="night" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(${boot.toString()})(${JSON.stringify(SKY_EVENT)})` }} />
      </head>
      <body>
        <Loader />
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
