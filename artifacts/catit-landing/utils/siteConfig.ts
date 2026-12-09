export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  description: string;
};

export type FeatureIcon =
  | "code"
  | "package"
  | "flask"
  | "brain"
  | "cpu"
  | "gamepad";

export type BentoFeature = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: FeatureIcon;
  href: string;
  accent: "cyan" | "teal" | "violet";
  tags: string[];
  status: "available" | "coming-soon";
};

export const siteConfig = {
  brand: {
    name: "Catit.ai",
    tagline: "Technology shaped around your ideas.",
    assistant: "TARKY",
  },

  navigation: [
    {
      id: "inicio",
      label: "Inicio",
      href: "#inicio",
      description: "Conoce CAtiT.ai",
    },
    {
      id: "soluciones",
      label: "Soluciones",
      href: "#soluciones",
      description: "Desarrollo a medida",
    },
    {
      id: "productos",
      label: "Productos",
      href: "#productos",
      description: "Creaciones propias",
    },
    {
      id: "innovacion",
      label: "Innovación",
      href: "#innovacion",
      description: "Lo que estamos explorando",
    },
    {
      id: "contacto",
      label: "Contacto",
      href: "#contacto",
      description: "Hablemos de tu idea",
    },
  ] satisfies NavigationItem[],

  hero: {
    eyebrow: "DESARROLLO TECNOLÓGICO A TU MEDIDA",
    title: "Tu idea. Nuestra ingeniería.",
    highlight: "Una solución real.",
    description:
      "Diseñamos y desarrollamos experiencias digitales, aplicaciones y soluciones tecnológicas adaptadas a lo que necesitas.",
    primaryCta: "Cuéntanos tu idea",
    secondaryCta: "Explorar soluciones",
  },

  sections: {
    solutions: {
      eyebrow: "QUÉ PODEMOS CONSTRUIR",
      title: "Tecnología diseñada alrededor de tus necesidades.",
      description:
        "Desde una idea inicial hasta una solución digital completa. Diseñamos herramientas que se adaptan a las personas, procesos y objetivos de cada proyecto.",
    },

    products: {
      eyebrow: "NUESTRAS CREACIONES",
      title: "Ideas propias. Productos con identidad.",
      description:
        "Desarrollamos modelos y productos tecnológicos propios, con una visión de evolución continua.",
    },

    innovation: {
      eyebrow: "CATIT LAB",
      title: "Explorando lo que viene.",
      description:
        "Experimentamos con nuevas tecnologías para crear formas más inteligentes de interactuar con el mundo digital y físico.",
    },

    contact: {
      eyebrow: "HAGAMOS ALGO EXTRAORDINARIO",
      title: "Tu próxima idea comienza aquí.",
      description:
        "Cuéntanos qué tienes en mente. TARKY te ayudará a organizar tu idea y descubrir el siguiente paso.",
      cta: "Iniciar mi proyecto",
    },
  },

  features: [
    {
      id: "custom-development",
      eyebrow: "SERVICIOS PERSONALIZADOS",
      title: "Desarrollo a medida",
      description:
        "Aplicaciones de escritorio, móviles y soluciones web construidas alrededor de las necesidades de cada cliente.",
      icon: "code",
      href: "#contacto",
      accent: "cyan",
      tags: ["Desktop", "Mobile", "Web", "Tablet"],
      status: "available",
    },
    {
      id: "own-products",
      eyebrow: "PRODUCTOS PROPIOS",
      title: "Creaciones CAtiT.ai",
      description:
        "Diseñamos, construimos y evolucionamos productos digitales propios para resolver problemas reales.",
      icon: "package",
      href: "#productos",
      accent: "teal",
      tags: ["MicroApps", "Software", "Videojuegos"],
      status: "available",
    },
    {
      id: "innovation-lab",
      eyebrow: "LABORATORIO DE INNOVACIÓN",
      title: "Más allá de lo digital",
      description:
        "Exploramos agentes inteligentes y asistentes físicos que conectan software, inteligencia artificial y dispositivos.",
      icon: "flask",
      href: "#innovacion",
      accent: "violet",
      tags: ["Agentes IA", "IoT", "Robótica"],
      status: "available",
    },
  ] satisfies BentoFeature[],

  innovation: [
    {
      id: "ai-agents",
      title: "Agentes de IA",
      description:
        "Asistentes inteligentes personalizados capaces de colaborar en tareas y procesos.",
      icon: "brain" as const,
      status: "coming-soon" as const,
    },
    {
      id: "physical-assistants",
      title: "Asistentes físicos",
      description:
        "Dispositivos inteligentes que conectan interacción física, sensores y asistentes digitales.",
      icon: "cpu" as const,
      status: "coming-soon" as const,
    },
  ],
} as const;
