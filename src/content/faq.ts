export type Question = { q: string; a: string };

export const FAQ: readonly Question[] = [
  { q: "¿Y si ya tengo Instagram?", a: "Sirve para mostrar. La página sirve para que te encuentren en Google y te pidan precio con los datos completos. Las dos se enlazan." },
  { q: "¿Qué pasa si no pago el cuidado mensual?", a: "La página es tuya. Te entrego los archivos y te explico dónde alojarla." },
  { q: "¿Me aseguras salir primero en Google?", a: "No, y desconfía de quien lo prometa. Dejo tu ficha y tu página bien hechas y puedes ver cuántas personas llegaron y cuántas escribieron." },
  { q: "¿Das comprobante?", a: "Sí, nota de venta con mi RUC." },
];

export const WORKSHOP_FAQ: readonly Question[] = [
  { q: "¿La página calcula el precio?", a: "No. Pide los datos y tú pones el precio, porque depende del perfil, el vidrio y la instalación." },
  { q: "¿Y si el cliente no sabe las medidas?", a: "Puede poner una medida aproximada o pedir que vayas a medir. Igual te llega el tipo de trabajo y el sector." },
  { q: "No tengo buenas fotos de mis obras", a: "Voy y las tomo con el celular en una obra terminada. Con tres basta para empezar." },
];

export const CLINIC_FAQ: readonly Question[] = [
  { q: "¿La página confirma la cita sola?", a: "No. Te llega la solicitud con servicio, día y hora, y tú confirmas. Así no se cruza con tu agenda de siempre." },
  { q: "¿Guarda datos de salud de mis pacientes?", a: "No. El mensaje se arma en el celular del paciente y va directo a tu WhatsApp. La página no pide síntomas ni guarda historias clínicas." },
  { q: "Ya uso una aplicación de citas", a: "Entonces la página enlaza a esa aplicación. No te hago pagar dos veces por lo mismo." },
];
