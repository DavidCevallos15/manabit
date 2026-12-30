import type { Question } from "@/content/faq";
import { PAGE, SERVICES, type Service } from "@/content/services";
import { absolute } from "@/lib/seo";
import { site } from "@/lib/site";

const cities = ["Portoviejo", "Manta"].map((name) => ({ "@type": "City", name }));
const businessId = () => `${absolute("/")}#negocio`;

const offer = (s: Service) => ({
  "@type": "Offer",
  price: s.price,
  priceCurrency: "USD",
  itemOffered: { "@type": "Service", name: s.name, description: s.detail },
});

/** Ficha del negocio. Sin dirección: atiende en el local del cliente. */
export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId(),
  name: site.name,
  url: absolute("/"),
  image: absolute("/opengraph-image.png"),
  telephone: `+${site.whatsappNumber}`,
  email: site.email,
  priceRange: "$25 - $240",
  address: { "@type": "PostalAddress", addressLocality: "Portoviejo", addressRegion: "Manabí", addressCountry: "EC" },
  areaServed: cities,
  founder: { "@type": "Person", name: site.founder, url: site.portfolio },
  sameAs: [site.social.facebook],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Servicios", itemListElement: SERVICES.map(offer) },
});

export const serviceSchema = (path: string, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: absolute(path),
  areaServed: cities,
  provider: { "@id": businessId(), "@type": "ProfessionalService", name: site.name, url: absolute("/") },
  offers: { "@type": "Offer", price: PAGE.price, priceCurrency: "USD" },
});

export const faqSchema = (items: readonly Question[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
