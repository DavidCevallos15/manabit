import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Metadatos de una página: título, descripción, canónica y tarjeta para compartir. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, locale: "es_EC", type: "website", siteName: site.name, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const absolute = (path: string) => new URL(path, site.url).toString();
