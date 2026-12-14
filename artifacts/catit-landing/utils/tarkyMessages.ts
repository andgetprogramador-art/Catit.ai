export type TarkyMood =
  | "idle"
  | "greeting"
  | "exploring"
  | "thinking"
  | "excited";

export type TarkySectionId =
  | "inicio"
  | "soluciones"
  | "productos"
  | "innovacion"
  | "contacto";

export const TARKY_SECTION_IDS: readonly TarkySectionId[] = [
  "inicio",
  "soluciones",
  "productos",
  "innovacion",
  "contacto",
];

export const tarkyMessages: Record<TarkySectionId, readonly string[]> = {
  inicio: [
    "¡Hola! Soy TARKY. ¿Exploramos algo extraordinario?",
    "Toda gran solución comienza con una buena idea.",
  ],
  soluciones: [
    "¿Tienes un proceso complicado? Quizá podamos simplificarlo.",
    "Cada problema merece una solución diseñada a su medida.",
  ],
  productos: [
    "Aquí las ideas se convierten en productos reales.",
    "¡Me gusta cuando la tecnología resuelve problemas!",
  ],
  innovacion: [
    "Estoy explorando nuevas posibilidades tecnológicas.",
    "¿Y si llevamos esa idea un poco más lejos?",
  ],
  contacto: [
    "¿Tienes algo en mente? Podemos comenzar a construirlo.",
    "¡Cuéntame tu idea! El primer paso es conversar.",
  ],
};

export const tarkyMoodBySection: Record<TarkySectionId, TarkyMood> = {
  inicio: "idle",
  soluciones: "exploring",
  productos: "exploring",
  innovacion: "exploring",
  contacto: "excited",
};
