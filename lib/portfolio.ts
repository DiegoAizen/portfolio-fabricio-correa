export type ProjectStatus = "En desarrollo" | "MVP / piloto" | "Investigación" | "Laboratorio interno";

export type PortfolioProject = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  note?: string;
};

export const profile = {
  name: "Diego Correa",
  role: "Desarrollador de software · Productos digitales e IA",
  headline: "Convierto ideas complejas en productos digitales útiles.",
  intro:
    "Diseño y construyo aplicaciones, plataformas SaaS y herramientas inteligentes. Me interesa conectar tecnología, producto y automatización para resolver problemas reales.",
  location: "España",
  github: "https://github.com/DiegoAizen",
};

export const projects: PortfolioProject[] = [
  {
    slug: "ruti",
    name: "Ruti",
    category: "Movilidad · Aplicaciones",
    tagline: "Movilidad compartida para conectar ciudades.",
    description:
      "Ecosistema digital de transporte compartido interurbano, con experiencias diferenciadas para pasajeros y profesionales y herramientas de coordinación para asociaciones.",
    challenge:
      "Organizar la demanda de viajes, los turnos y la disponibilidad de vehículos en rutas interurbanas donde la coordinación todavía depende de procesos manuales.",
    solution:
      "Diseño de una plataforma con aplicaciones móviles, gestión operativa y servicios backend para conectar reservas, profesionales, vehículos y coordinación.",
    highlights: [
      "Experiencias móviles para pasajeros y profesionales.",
      "Gestión de turnos, vehículos y colas por asociación.",
      "Flujos de reserva, embarque mediante QR y seguimiento del viaje.",
      "Arquitectura backend compartida para los distintos clientes.",
    ],
    technologies: ["React Native", "Expo", "Next.js", "Node.js", "Neon", "Vercel"],
    status: "En desarrollo",
    featured: true,
  },
  {
    slug: "bizzoo-comercio",
    name: "Bizzoo Comercio",
    category: "Marketplace · Comercio",
    tagline: "Herramientas digitales para el comercio local.",
    description:
      "Plataforma marketplace que conecta comercios, clientes y repartidores mediante una experiencia de compra y gestión integrada.",
    challenge:
      "Facilitar que negocios locales puedan mostrar sus productos, recibir pedidos y coordinar recogidas o entregas desde un mismo ecosistema.",
    solution:
      "Diseño de una solución con aplicación para clientes, entorno de gestión para comercios y experiencia operativa para repartidores.",
    highlights: [
      "Catálogo y descubrimiento de comercios y productos.",
      "Pedidos con opciones de recogida y entrega.",
      "Gestión de pedidos para comercios.",
      "Flujos de reparto y pagos según el mercado.",
    ],
    technologies: ["Next.js", "React Native", "Expo", "Stripe", "Bases de datos"],
    status: "En desarrollo",
    featured: true,
    note: "Las integraciones y medios de pago pueden variar según el país.",
  },
  {
    slug: "bizzoo-asistente",
    name: "Bizzoo Asistente",
    category: "IA · Atención al cliente",
    tagline: "Atención conversacional para restaurantes.",
    description:
      "Línea de producto independiente orientada a restaurantes que quieren automatizar conversaciones y tareas de atención mediante WhatsApp e inteligencia artificial.",
    challenge:
      "Reducir tareas repetitivas de atención y ayudar a los negocios a responder de forma consistente a las consultas de sus clientes.",
    solution:
      "Concepto de asistente conversacional conectado a información y procesos del restaurante, con automatizaciones que deben configurarse según cada negocio.",
    highlights: [
      "Atención conversacional como canal de entrada.",
      "Respuestas basadas en información del negocio.",
      "Automatización de consultas y flujos frecuentes.",
      "Separación clara entre información pública y acciones que requieren confirmación.",
    ],
    technologies: ["WhatsApp", "IA", "APIs", "Automatización"],
    status: "En desarrollo",
    featured: true,
    note: "No confundir con Bizzoo Comercio: son productos distintos.",
  },
  {
    slug: "gym-mpv",
    name: "Gym MPV",
    category: "SaaS · Fitness",
    tagline: "Un ecosistema digital para gimnasios y entrenadores.",
    description:
      "Plataforma web y móvil que reúne la gestión de centros deportivos, entrenadores y usuarios en un backend compartido.",
    challenge:
      "Coordinar reservas, profesionales, clientes y servicios de entrenamiento sin fragmentar la experiencia entre herramientas inconexas.",
    solution:
      "Arquitectura SaaS con una plataforma para negocios y una aplicación móvil con experiencias adaptadas a usuarios y entrenadores.",
    highlights: [
      "Gestión de centros, personal y entrenadores.",
      "Reservas y relación entre gimnasios y clientes.",
      "Experiencias diferenciadas por rol.",
      "Funciones de rutinas, nutrición y planificación asistida.",
    ],
    technologies: ["Next.js", "React", "React Native", "Expo", "Neon"],
    status: "En desarrollo",
    featured: true,
  },
  {
    slug: "domotica-ia",
    name: "Domótica + IA",
    category: "IoT · Automatización",
    tagline: "Automatización inteligente con control local.",
    description:
      "Diseño de una solución de hogar inteligente que combina dispositivos conectados, automatizaciones locales y servicios cloud.",
    challenge:
      "Conectar dispositivos y sensores de diferentes tipos manteniendo una ejecución local fiable y una experiencia sencilla para el usuario.",
    solution:
      "Arquitectura basada en Home Assistant, Node-RED y protocolos abiertos, con una capa de gestión y experiencias móviles.",
    highlights: [
      "Integración de sensores y actuadores.",
      "Automatizaciones locales y escenarios.",
      "Conectividad mediante MQTT, Zigbee y Matter.",
      "Diseño preparado para ampliar con funciones inteligentes.",
    ],
    technologies: ["Home Assistant", "Node-RED", "MQTT", "Zigbee", "Matter", "ESPHome"],
    status: "Investigación",
    featured: false,
    note: "Proyecto en fase de diseño y validación; no representa instalaciones comerciales desplegadas.",
  },
  {
    slug: "aizens-trading-floor",
    name: "Aizens Trading Floor",
    category: "I+D · Sistemas multiagente",
    tagline: "Un laboratorio multiagente para análisis y backtesting.",
    description:
      "Entorno experimental para organizar agentes especializados por mercado y evaluar estrategias mediante datos, simulación y backtesting.",
    challenge:
      "Centralizar señales, pruebas y métricas de distintos enfoques de análisis sin perder trazabilidad ni control del riesgo.",
    solution:
      "Diseño de una arquitectura multiagente con áreas especializadas, panel de monitorización y separación explícita entre simulación y ejecución real.",
    highlights: [
      "Agentes especializados por clase de activo.",
      "Backtesting y registro de resultados.",
      "Monitorización de rendimiento y drawdown.",
      "Separación de entornos demo y real.",
    ],
    technologies: ["Python", "MetaTrader 5", "MQL5", "Pine Script", "TradingView"],
    status: "Laboratorio interno",
    featured: false,
    note: "Proyecto experimental. No es un servicio de inversión ni promete rentabilidad.",
  },
  {
    slug: "aizens-agency",
    name: "Aizens Agency",
    category: "SaaS · Prospección comercial",
    tagline: "Inteligencia para descubrir oportunidades de negocio.",
    description:
      "Concepto de plataforma para investigar mercados locales, detectar carencias digitales y organizar oportunidades comerciales.",
    challenge:
      "Ayudar a identificar negocios que podrían beneficiarse de una web, automatización o asistente, y priorizar oportunidades con información verificable.",
    solution:
      "Diseño de módulos de prospección, análisis de presencia digital y seguimiento de oportunidades con apoyo de agentes IA.",
    highlights: [
      "Exploración de negocios por ciudad y sector.",
      "Análisis de presencia web y canales digitales.",
      "Identificación de oportunidades de mejora.",
      "Organización de contactos y seguimiento comercial.",
    ],
    technologies: ["Next.js", "Neon", "IA", "Agentes", "Automatización"],
    status: "En desarrollo",
  },
  {
    slug: "postalsorter",
    name: "PostalSorter",
    category: "OCR · Logística",
    tagline: "Clasificación postal asistida y planificación de rutas.",
    description:
      "Herramienta para capturar información postal, reconocer direcciones y apoyar la clasificación por sectores y la preparación de rutas.",
    challenge:
      "Reducir la clasificación manual de correspondencia y facilitar la identificación de calles, portales y zonas de reparto.",
    solution:
      "Flujo de captura con OCR, validación de direcciones y una capa de organización geográfica para apoyar la preparación de recorridos.",
    highlights: [
      "Extracción de datos de dirección mediante OCR.",
      "Validación de calle, portal y código postal.",
      "Clasificación por sectores y reglas de reparto.",
      "Preparación y optimización de rutas.",
    ],
    technologies: ["OCR", "Python", "Mapas", "Neon", "PostgreSQL"],
    status: "MVP / piloto",
    note: "La presentación pública excluye datos postales, direcciones y detalles operativos de terceros.",
  },
  {
    slug: "aizen-brain",
    name: "Aizen Brain",
    category: "IA · Infraestructura de conocimiento",
    tagline: "Conocimiento conectado para flujos de trabajo con IA.",
    description:
      "Infraestructura interna de experimentación para conectar documentación, cuadernos de conocimiento y agentes mediante herramientas interoperables.",
    challenge:
      "Mantener contexto y documentación reutilizable entre proyectos y sesiones de trabajo con asistentes.",
    solution:
      "Integración experimental de NotebookLM y un gateway MCP para consultar fuentes y facilitar flujos de conocimiento.",
    highlights: [
      "Conexión de fuentes documentales.",
      "Consultas sobre cuadernos de conocimiento.",
      "Integración mediante MCP.",
      "Documentación reutilizable para agentes.",
    ],
    technologies: ["MCP", "NotebookLM", "Vercel", "GitHub"],
    status: "Laboratorio interno",
    note: "Se presenta solo a nivel conceptual; no se publican endpoints privados, identificadores ni credenciales.",
  },
];

export const services = [
  {
    number: "01",
    title: "Aplicaciones web y plataformas SaaS",
    description:
      "Productos web a medida, paneles de gestión y plataformas preparadas para crecer con las necesidades del negocio.",
    examples: "Portales, dashboards, marketplaces y herramientas internas.",
  },
  {
    number: "02",
    title: "Aplicaciones móviles",
    description:
      "Experiencias móviles para clientes, equipos operativos y profesionales, conectadas a servicios backend.",
    examples: "Aplicaciones Android e iOS con React Native y Expo.",
  },
  {
    number: "03",
    title: "Inteligencia artificial y asistentes",
    description:
      "Integración de IA en productos y procesos para consultar información, asistir a usuarios y automatizar tareas.",
    examples: "Asistentes conversacionales, agentes y búsqueda sobre conocimiento.",
  },
  {
    number: "04",
    title: "Automatización e integraciones",
    description:
      "Conexión de herramientas, APIs y sistemas existentes para reducir tareas manuales y mejorar los flujos de trabajo.",
    examples: "Integraciones, automatizaciones y sistemas conectados.",
  },
];

export const faqs = [
  {
    question: "¿Qué tipo de proyectos desarrolla Diego?",
    answer:
      "Desarrolla aplicaciones web y móviles, plataformas SaaS, marketplaces, herramientas internas, integraciones y soluciones que incorporan inteligencia artificial y automatización.",
  },
  {
    question: "¿Puede desarrollar una aplicación desde cero?",
    answer:
      "Sí. El alcance se define primero: objetivo, usuarios, funcionalidades, plataformas, integraciones, plazos y presupuesto.",
  },
  {
    question: "¿Trabaja con proyectos que ya existen?",
    answer:
      "La colaboración puede partir de una idea o de un producto existente. Primero hay que revisar su estado técnico y definir el trabajo necesario.",
  },
  {
    question: "¿Cuánto cuesta desarrollar un proyecto?",
    answer:
      "El presupuesto depende del alcance, la complejidad, las integraciones y las plataformas necesarias. No se publica una tarifa genérica; se prepara una estimación después de conocer los requisitos.",
  },
  {
    question: "¿Bizzoo Comercio y Bizzoo Asistente son lo mismo?",
    answer:
      "No. Bizzoo Comercio es un marketplace para comercios, clientes y repartidores. Bizzoo Asistente es una línea independiente de atención y automatización conversacional para restaurantes.",
  },
  {
    question: "¿Todos los proyectos del portafolio están publicados?",
    answer:
      "No. Cada proyecto muestra su estado para distinguir desarrollos activos, MVP, investigación y laboratorios internos. La presencia en el portafolio no significa que esté disponible comercialmente.",
  },
];
