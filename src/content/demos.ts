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
