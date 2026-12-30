export type DemoId = "taller" | "consultorio";
type Demo = {
  label: string;
  /** Negocio inventado para el ejemplo. */
  business: string;
  steps: readonly { question: string; options: readonly string[] }[];
  initial: readonly number[];
  message: (answers: readonly string[]) => string;
};

const low = (s = "") => s.toLowerCase();

export const DEMOS: Record<DemoId, Demo> = {
  taller: {
    label: "Taller de aluminio",
    business: "Aluminios del Puente",
    steps: [
      { question: "¿Qué necesitas?", options: ["Ventana", "Mampara de baño", "Puerta"] },
      { question: "¿En qué sector?", options: ["Portoviejo", "Manta", "Montecristi"] },
      { question: "Medidas aproximadas", options: ["1,20 × 1,00 m", "2,00 × 2,10 m", "No sé, vengan a medir"] },
    ],
    initial: [1, 1, 1],
    message: ([what, where, size]) =>
      `Hola, vi sus trabajos en la página. Necesito: ${low(what)}. Sector: ${where}. Medidas: ${size?.startsWith("No sé") ? "por tomar en sitio" : size}. ¿Me ayuda con el precio?`,
  },
  consultorio: {
    label: "Consultorio",
    business: "Consultorio Vera",
    steps: [
      { question: "¿Qué necesitas?", options: ["Primera consulta", "Limpieza facial", "Control"] },
      { question: "¿Qué día?", options: ["Entre semana", "Sábado", "Lo antes posible"] },
      { question: "¿A qué hora?", options: ["En la mañana", "En la tarde"] },
    ],
    initial: [0, 1, 1],
    message: ([what, day, time]) => `Hola, quiero agendar: ${low(what)}. Día: ${low(day)}. Horario: ${low(time)}. ¿Qué hora tiene libre?`,
  },
};

type Sentence = { label: string; start: string; fields: readonly { name: string; options: readonly string[]; initial: number }[]; end: string };

/** El mismo pedido, escrito en una frase: se usa en la portada. */
export const SENTENCES: Record<DemoId, Sentence> = {
  taller: {
    label: "Taller de aluminio",
    start: "Hola, vi sus trabajos. Necesito",
    fields: [
      { name: "Qué necesita", options: ["una ventana", "una mampara de baño", "una puerta"], initial: 1 },
      { name: "En qué sector", options: ["en Portoviejo", "en Manta", "en Montecristi"], initial: 1 },
      { name: "Medidas", options: ["de 1,20 × 1,00 m", "de 2,00 × 2,10 m", "y no sé las medidas"], initial: 1 },
    ],
    end: "¿Me ayuda con el precio?",
  },
  consultorio: {
    label: "Consultorio",
    start: "Hola, quiero agendar",
    fields: [
      { name: "Qué necesita", options: ["una primera consulta", "una limpieza facial", "un control"], initial: 0 },
      { name: "Qué día", options: ["entre semana", "el sábado", "lo antes posible"], initial: 1 },
      { name: "A qué hora", options: ["en la mañana", "en la tarde"], initial: 1 },
    ],
    end: "¿Qué hora tiene libre?",
  },
};
