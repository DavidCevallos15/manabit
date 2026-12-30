/** Datos públicos del negocio. WhatsApp en formato internacional sin "+". */
export const site = {
  name: "Manabit Sistemas",
  tagline: "Páginas web que piden los datos por ti.",
  zone: "Portoviejo y Manta",
  /** Al comprar el dominio basta con definir NEXT_PUBLIC_SITE_URL y volver a desplegar. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://manabitsistemas.vercel.app",
  founder: "David Cevallos",
  founderTitle: "Ing. David Cevallos",
  portfolio: "https://davidcevallos.me",
  whatsappNumber: "593979107716",
  whatsappDisplay: "097\u00a0910\u00a07716",
  email: "jimdav1506ceva@gmail.com",
  social: {
    facebook: "https://www.facebook.com/manabitsistemas/",
    linkedin: "https://www.linkedin.com/in/jimmy-david-cevallos-zambrano-859876191/",
  },
} as const;

/** Enlace a WhatsApp con mensaje listo. Nunca envía nada solo. */
export function waLink(text: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const WA_GENERAL = waLink("Hola David, vi la web de Manabit y quiero hacerte una consulta.");
export const WA_WEB = waLink("Hola David, quiero la página que pide los datos ($240). Mi negocio es: ");

export const SERVICES_PATH = "/servicios";
export const WORKSHOP_PATH = "/paginas-web-aluminio-y-vidrio";
export const CLINIC_PATH = "/paginas-web-consultorios-y-estetica";
export const CLASSES_PATH = "/clases";
export const GALLERY_PATH = "/galeria";
export const PRIVACY_PATH = "/privacidad";
/** Ancla que se comparte al terminar cada clase. */
export const REVIEWS_ANCHOR = "resenas";
