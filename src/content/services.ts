/** Servicios y precios: única fuente para la home, /servicios y los datos estructurados. */
import { waLink } from "@/lib/site";

export type Service = {
  id: string;
  name: string;
  /** Precio final en USD. */
  price: number;
  per?: "mes";
  /** Una línea para la lista de precios. */
  line: string;
  /** Detalle para /servicios. */
  detail: string;
  includes: readonly string[];
  excludes?: string;
  wa: string;
};

export const PAGE: Service = {
  id: "pagina",
  name: "Página que pide los datos",
  price: 240,
  line: "$120 al empezar y $120 al entregar",
  detail: "Tu negocio en Google y un formulario corto que le llega ordenado a tu WhatsApp. En el catálogo manabita se llama Chiflebit.",
  includes: [
    "Revisión de tu ficha de Google Maps",
    "Una página con tres trabajos tuyos, servicios y zona",
    "La solicitud que llega ordenada a tu WhatsApp",
    "Una ronda de cambios antes de publicar",
  ],
  excludes: "El dominio, que pagas directo al registrador (unos $12 al año), ni cobros en línea o facturación electrónica.",
  wa: waLink("Hola David, quiero la página que pide los datos ($240). Mi negocio es: "),
};

export const EXTRAS: readonly Service[] = [
  {
    id: "ficha",
    name: "Ficha de Google Maps y WhatsApp",
    price: 35,
    line: "Lo configuro en tu local. Si luego tomas la página, te descuento los $35.",
    detail: "Voy a tu local, en Portoviejo o Manta, y dejo tu negocio fácil de encontrar y de escribir. Pagas cuando lo veas funcionando.",
    includes: [
      "Ficha con rubro, teléfono, horario, ubicación y fotos",
      "WhatsApp Business con tu catálogo",
      "Respuesta automática para cuando estás atendiendo",
    ],
    wa: waLink("Hola David, quiero la ficha de Google Maps y WhatsApp ($35). Mi negocio es: "),
  },
  {
    id: "cuidado",
    name: "Cuidado mensual",
    price: 25,
    per: "mes",
    line: "Alojamiento, 45 minutos de cambios y un reporte de cuántas solicitudes llegaron.",
    detail: "Para que la página siga al día y sepas si trabaja. Lo dejas cuando quieras: la página es tuya.",
    includes: ["Alojamiento de la página", "45 minutos de cambios al mes", "Reporte de cuántas solicitudes llegaron"],
    wa: waLink("Hola David, quiero el cuidado mensual de mi página ($25 al mes). Mi página es: "),
  },
  {
    id: "diagnostico",
    name: "Diagnóstico para un sistema a la medida",
    price: 95,
    line: "Tres horas con tu equipo. Sales con el mapa del proceso y el costo por fases.",
    detail: "Para procesos que ninguna aplicación cubre. Si después hacemos el sistema, se cotiza por fases. En el catálogo manabita se llama Toquillabit.",
    includes: ["Tres horas con las personas que usan el proceso", "El mapa de cómo trabajan hoy", "Qué conviene automatizar y cuánto cuesta cada fase"],
    wa: waLink("Hola David, quiero el diagnóstico para un sistema a la medida ($95). Mi negocio es: "),
  },
];

export const SERVICES: readonly Service[] = [PAGE, ...EXTRAS];
export const priceLabel = (s: Service) => `$${s.price}${s.per ? `/${s.per}` : ""}`;
