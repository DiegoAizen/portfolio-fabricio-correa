export type ProjectStatus = "En desarrollo" | "MVP / piloto" | "Demo / prototipo" | "Diseño / planificación" | "Investigación" | "Laboratorio interno";

export function getStatusClass(status: ProjectStatus): string {
  switch (status) {
    case "En desarrollo": return "status-development";
    case "MVP / piloto": return "status-pilot";
    case "Demo / prototipo": return "status-demo";
    case "Diseño / planificación": return "status-planning";
    case "Investigación": return "status-research";
    case "Laboratorio interno": return "status-lab";
  }
}

export type PortfolioProject = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  contribution: string;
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
  whatsapp: "34613440223",
};

export const projects: PortfolioProject[] = [
  {
    slug: "ruti",
    name: "Ruti",
    category: "Movilidad · Aplicaciones",
    contribution: "Diseño de producto, arquitectura técnica y desarrollo de las aplicaciones y servicios backend.",
    tagline: "Movilidad compartida para conectar ciudades.",
    description:
      "Plataforma en desarrollo para movilidad compartida interurbana, con aplicaciones para pasajeros y profesionales y herramientas de coordinación para asociaciones.",
    challenge:
      "Organizar la demanda de viajes, los turnos y la disponibilidad de vehículos en rutas interurbanas donde la coordinación todavía depende de procesos manuales.",
    solution:
      "Diseño de una arquitectura con aplicaciones móviles y una API única que concentra las reglas de reservas, plazas, asociaciones, vehículos y despacho.",
    highlights: [
      "Aplicaciones diferenciadas para pasajeros y para operaciones de conductor/coordinador.",
      "Modelo multi-asociación con paradas, rutas, turnos, vehículos y colas.",
      "Reservas de grupos de hasta cuatro plazas con inventario de asientos centralizado en backend.",
      "Flujos previstos de embarque mediante código/QR y seguimiento del estado del viaje.",
    ],
    technologies: ["React Native", "Expo", "Next.js", "API Node.js", "Neon PostgreSQL", "Render"],
    status: "En desarrollo",
    featured: true,
    note: "Antes de un piloto público deben verificarse la modalidad de transporte, títulos habilitantes, rutas, paradas, seguros y requisitos aplicables en Ecuador.",
  },
  {
    slug: "bizzoo-comercio",
    name: "Bizzoo Comercio",
    category: "Marketplace · Comercio",
    contribution: "Diseño del producto y desarrollo de la experiencia móvil, web y flujos de comercio y reparto.",
    tagline: "Herramientas digitales para el comercio local.",
    description:
      "Marketplace en desarrollo que conecta comercios locales, clientes y repartidores mediante una experiencia de compra y gestión integrada.",
    challenge:
      "Facilitar que negocios locales puedan mostrar sus productos, recibir pedidos y coordinar recogidas o entregas desde un mismo ecosistema.",
    solution:
      "Construcción de una aplicación Expo con roles de cliente, comercio y delivery, una web de gestión y una base compartida en Supabase.",
    highlights: [
      "Catálogo y descubrimiento de comercios y productos.",
      "Pedidos con opciones de recogida y entrega.",
      "Gestión de pedidos para comercios.",
      "Operación de reparto con asignación, seguimiento y evidencia de entrega.",
      "El MVP mantiene efectivo; los pagos en línea siguen pendientes de proveedor y validación.",
    ],
    technologies: ["Expo", "React Native", "Next.js", "Supabase", "PostgreSQL"],
    status: "En desarrollo",
    featured: true,
    note: "Las integraciones y medios de pago pueden variar según el país.",
  },
  {
    slug: "bizzoo-asistente",
    name: "Bizzoo Asistente",
    category: "IA · Atención al cliente",
    contribution: "Definición del producto, prototipado del asistente y diseño de flujos conversacionales y operativos.",
    tagline: "Atención conversacional para negocios.",
    description:
      "Asistente empresarial configurable para WhatsApp y web, con un panel operativo para gestionar conversaciones, pedidos, citas, reservas y catálogo.",
    challenge:
      "Reducir tareas repetitivas de atención y ayudar a los negocios a responder de forma consistente a las consultas de sus clientes.",
    solution:
      "Prototipo web con simulador de conversación y módulos de recepción, pedidos/cocina, agenda, reservas y catálogo. La conexión de canales externos está sujeta a restricciones y validaciones de backend.",
    highlights: [
      "Panel de recepción para atender conversaciones y excepciones.",
      "Módulos de pedidos/cocina, agenda, reservas y catálogo.",
      "Simulador de conversación para probar el flujo antes de activar canales externos.",
      "Restricciones de servidor para cuotas, permisos y conexiones reales durante el demo.",
    ],
    technologies: ["Next.js", "Supabase", "WhatsApp", "IA conversacional", "APIs"],
    status: "Demo / prototipo",
    featured: true,
    note: "No confundir con Bizzoo Comercio: son productos distintos. El demo no habilita WhatsApp real persistente ni envíos externos sin autorización y controles del servidor.",
  },
  {
    slug: "gym-mpv",
    name: "Gym MPV",
    category: "SaaS · Fitness",
    contribution: "Arquitectura de producto y desarrollo de la plataforma web y móvil con backend compartido.",
    tagline: "Un ecosistema digital para gimnasios y entrenadores.",
    description:
      "Plataforma SaaS en desarrollo para gimnasios, entrenadores y usuarios, con web para negocios y aplicación móvil Expo conectadas a un backend compartido.",
    challenge:
      "Coordinar reservas, profesionales, clientes y servicios de entrenamiento sin fragmentar la experiencia entre herramientas inconexas.",
    solution:
      "Diseño de una primera demo donde un negocio invita a un socio y a un entrenador, y las relaciones y permisos se resuelven desde el backend.",
    highlights: [
      "Web para negocios y entrenadores; aplicación móvil para socios y entrenadores.",
      "Invitaciones por correo y asociación de usuarios con el centro o entrenador.",
      "Reservas, clases y gestión de clientes como alcance del producto.",
      "Rutinas, progreso y planificación como módulos previstos del ecosistema.",
    ],
    technologies: ["Next.js", "React", "React Native", "Expo", "Neon"],
    status: "En desarrollo",
    featured: true,
  },
  {
    slug: "domotica-ia",
    name: "Domótica + IA",
    category: "IoT · Automatización",
    contribution: "Investigación técnica y diseño de la arquitectura local/cloud y de automatización.",
    tagline: "Automatización inteligente con control local.",
    description:
      "Proyecto en fase inicial de diseño para una solución de hogar inteligente con dispositivos conectados, automatizaciones locales y servicios cloud.",
    challenge:
      "Conectar dispositivos y sensores de diferentes tipos manteniendo una ejecución local fiable y una experiencia sencilla para el usuario.",
    solution:
      "Diseño de arquitectura basado en Home Assistant, Node-RED y protocolos abiertos, con una futura capa de gestión y experiencias móviles.",
    highlights: [
      "Diseño de integración de sensores y actuadores.",
      "Automatizaciones locales y escenarios como alcance previsto.",
      "Evaluación de conectividad mediante MQTT, Zigbee y Matter.",
      "Arquitectura preparada para ampliar con funciones inteligentes.",
    ],
    technologies: ["Home Assistant", "Node-RED", "MQTT", "Zigbee", "Matter", "ESPHome"],
    status: "Diseño / planificación",
    featured: false,
    note: "El repositorio declara un arranque de desarrollo simulado: no hay instalaciones, cobros, pilotos ni despliegues productivos.",
  },
  {
    slug: "aizens-trading-floor",
    name: "Aizens Trading Floor",
    category: "I+D · Sistemas multiagente",
    contribution: "Diseño de la arquitectura multiagente, reglas de riesgo y herramientas de análisis y backtesting.",
    tagline: "Un laboratorio multiagente para análisis y backtesting.",
    description:
      "Entorno experimental para organizar agentes especializados por mercado y evaluar estrategias mediante datos, simulación y backtesting.",
    challenge:
      "Centralizar señales, pruebas y métricas de distintos enfoques de análisis sin perder trazabilidad ni control del riesgo.",
    solution:
      "Diseño de una arquitectura multiagente con áreas especializadas, panel de monitorización, entorno demo y controles de riesgo.",
    highlights: [
      "Agentes especializados por clase de activo.",
      "Backtesting y registro de resultados.",
      "Monitorización de rendimiento y drawdown.",
      "Entorno demo y controles de riesgo.",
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
    contribution: "Definición del producto, flujos de prospección y arquitectura de la plataforma.",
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
    status: "Diseño / planificación",
    featured: false,
  },
  {
    slug: "postalsorter",
    name: "PostalSorter",
    category: "OCR · Logística",
    contribution: "Diseño y desarrollo del MVP de OCR, clasificación postal y preparación de rutas.",
    tagline: "Clasificación postal asistida y planificación de rutas.",
    description:
      "Aplicación móvil MVP para empresas de mensajería que ayuda a clasificar correspondencia, validar direcciones y organizar rutas de reparto.",
    challenge:
      "Reducir la clasificación manual de correspondencia y facilitar la identificación de calles, portales y zonas de reparto.",
    solution:
      "Aplicación Expo con OCR local, validación geográfica y clasificación de correspondencia. La fotografía de la carta se procesa en el dispositivo y no se sube al servidor.",
    highlights: [
      "OCR local para capturar información de la carta.",
      "Validación de direcciones de Barcelona mediante GeoBCN y revisión humana.",
      "Clasificación por calle, tramo y código postal.",
      "Asignación de rutas y navegación mediante Google Maps.",
    ],
    technologies: ["Expo", "React Native", "ML Kit OCR", "GeoBCN", "Neon PostgreSQL", "Google Maps"],
    status: "MVP / piloto",
    featured: false,
    note: "MVP para demostración y piloto controlado. La presentación pública excluye datos postales, direcciones y detalles operativos de terceros."
  },
  {
    slug: "aizen-brain",
    name: "Aizen Brain",
    category: "IA · Infraestructura de conocimiento",
    contribution: "Integración de NotebookLM y MCP para consulta de conocimiento y continuidad entre agentes.",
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
    featured: false,
    note: "Se presenta solo a nivel conceptual; no se publican endpoints privados, identificadores ni credenciales.",
  },

  {
    slug: "localia",
    name: "Localia",
    category: "Comercio local · SaaS",
    contribution: "Definición inicial del producto y desarrollo de la base técnica compartida para web y móvil.",
    tagline: "Operaciones digitales para comercios con varias sucursales.",
    description: "Plataforma mobile-first en fase inicial para negocios locales, con aplicación de gestión, escaparates web y herramientas compartidas para inventario, pedidos y equipos.",
    challenge: "Unificar la operación de cada comercio y sus sucursales sin perder la identidad de marca, el control de inventario ni la trazabilidad de pedidos.",
    solution: "Fundación de un monorepo con aplicación móvil Expo, storefront web, paquetes compartidos y Supabase como base de datos.",
    highlights: [
      "Una página pública de marca por negocio.",
      "Identificador QR independiente para cada sucursal.",
      "Inventario, pedidos, información comercial y acceso de empleados por sucursal.",
      "Arquitectura compartida para móvil, web y reglas de negocio."
    ],
    technologies: ["Expo", "React Native", "Next.js", "Supabase", "TypeScript", "pnpm"],
    status: "Diseño / planificación",
    featured: false,
    note: "Fundación inicial del producto. Se presenta como proyecto independiente; no confundir con Bizzoo Comercio."
  },
  {
    slug: "applypilot",
    name: "ApplyPilot",
    category: "Productividad · Búsqueda laboral",
    contribution: "Diseño y desarrollo end-to-end del MVP personal de búsqueda y seguimiento de empleo.",
    tagline: "Un copiloto para organizar la búsqueda de empleo.",
    description: "MVP personal que reúne ofertas, las ordena por compatibilidad y ayuda a preparar y seguir postulaciones en España y Latinoamérica.",
    challenge: "Reducir el trabajo repetitivo de buscar ofertas, comparar requisitos y mantener el seguimiento de candidaturas en distintos portales y mercados.",
    solution: "Aplicación Next.js con backend FastAPI y Supabase para autenticación, preferencias, búsqueda, límites de uso y seguimiento de postulaciones.",
    highlights: [
      "Búsqueda real de ofertas para España, Ecuador y otros mercados soportados.",
      "Ranking explicado, deduplicación y filtros por perfil.",
      "Preparación de cartas y seguimiento de postulaciones.",
      "Datos aislados por usuario mediante Row Level Security."
    ],
    technologies: ["Next.js", "FastAPI", "Python", "Supabase", "PostgreSQL"],
    status: "MVP / piloto",
    featured: false,
    note: "Herramienta personal funcional y MVP técnico; no está abierta comercialmente ni procesa pagos reales."
  },
  {
    slug: "social-intelligence",
    name: "Social Intelligence Platform",
    category: "Analítica · Inteligencia artificial",
    contribution: "Definición del producto y desarrollo del MVP de analítica social agregada.",
    tagline: "Convierte conversación pública en señales útiles.",
    description: "Plataforma SaaS en desarrollo para monitorizar tendencias, temas y actividad pública de marcas, creadores y entidades, con análisis agregado y reportes.",
    challenge: "Unificar señales públicas de varias redes y convertir grandes volúmenes de conversación en tendencias, alertas y resúmenes comprensibles.",
    solution: "Arquitectura multi-tenant con Next.js, PostgreSQL en Neon, Drizzle y una capa de proveedores intercambiables para normalizar fuentes externas.",
    highlights: [
      "Monitorización de palabras clave, temas y perfiles públicos.",
      "Detección de tendencias, cambios y alertas.",
      "Análisis agregado de sentimiento y agrupación temática.",
      "Resúmenes e informes asistidos por IA."
    ],
    technologies: ["Next.js", "TypeScript", "Neon PostgreSQL", "Drizzle ORM", "NextAuth", "IA"],
    status: "En desarrollo",
    featured: false,
    note: "El alcance se limita a información pública y agregada. No contempla perfiles sensibles individuales ni microsegmentación política personal."
  },
  {
    slug: "financia-pyme-ai",
    name: "Financia Pyme AI",
    category: "IA · Ayudas públicas",
    contribution: "Definición del producto y arquitectura inicial del agente de ayudas públicas.",
    tagline: "Oportunidades de financiación pública con evidencia.",
    description: "Agente en diseño para ayudar a pymes y autónomos en España a localizar ayudas oficiales, evaluar requisitos y preparar expedientes documentales.",
    challenge: "Las convocatorias y requisitos están dispersos entre fuentes oficiales y cada empresa necesita entender qué oportunidades encajan y qué documentación falta.",
    solution: "Diseño de un flujo que combina vigilancia de fuentes oficiales, perfil empresarial persistente, reglas deterministas y asistencia IA con evidencia trazable.",
    highlights: [
      "Seguimiento de fuentes oficiales de ayudas y financiación.",
      "Evaluación de requisitos con reglas y referencias verificables.",
      "Priorización de oportunidades y checklist de documentos.",
      "Preparación del expediente para revisión humana."
    ],
    technologies: ["Next.js", "PostgreSQL", "Neon", "TypeScript", "Zod", "IA"],
    status: "Diseño / planificación",
    featured: false,
    note: "Proyecto en fase inicial. No garantiza elegibilidad ni sustituye la revisión profesional o la presentación oficial."
  },
  {
    slug: "logexa",
    name: "Logexa",
    category: "Logística · SaaS",
    contribution: "Diseño de la experiencia web y desarrollo de la base del portal comercial y de cuenta.",
    tagline: "Gestión inteligente de almacenes y operaciones.",
    description: "Ecosistema en desarrollo para la gestión de almacenes, con aplicación operativa móvil y una web comercial y de cuenta para planes, uso y facturación.",
    challenge: "Coordinar productos, ubicaciones, movimientos y tareas de almacén, y conectar esa operación con cuentas, planes y límites de servicio.",
    solution: "Diseño de una plataforma con experiencia operativa móvil y web Next.js conectada a PostgreSQL y servicios de suscripción.",
    highlights: [
      "Panel de administración, productos y movimientos recientes.",
      "Mapa visual 2.5D y ubicación de mercancía por estantería.",
      "Tareas de guardado y ubicación con trazabilidad.",
      "Estimador de planes, cuenta, consumo y facturación como alcance web."
    ],
    technologies: ["Next.js", "PostgreSQL", "Neon", "Stripe", "QR"],
    status: "En desarrollo",
    featured: false,
    note: "Proyecto en desarrollo. Las funciones comerciales y de facturación deben distinguirse de los flujos operativos que estén realmente desplegados."
  },
  {
    slug: "aizen-treasury",
    name: "Aizen Treasury",
    category: "Investigación · Sistemas financieros",
    contribution: "Diseño de la arquitectura de investigación y desarrollo del motor de simulación paper-only.",
    tagline: "Un laboratorio multi-mercado de tesorería simulada.",
    description: "Experimento de investigación con agentes de análisis, decisiones de cartera y un motor determinista de paper trading para validar flujos de forma controlada.",
    challenge: "Separar la investigación generada por agentes de las decisiones de cartera y del registro contable, manteniendo trazabilidad y límites de seguridad.",
    solution: "Backend FastAPI con PostgreSQL en Neon, informes normalizados, un gestor de cartera y un motor de ejecución exclusivamente simulado.",
    highlights: [
      "Workers de investigación con un esquema común.",
      "Decisiones de cartera separadas de los agentes de análisis.",
      "Registro de operaciones, posiciones y NAV simulados.",
      "Integraciones de testnet preparadas sin firma ni movimientos reales."
    ],
    technologies: ["Python", "FastAPI", "Neon PostgreSQL", "Paper Trading", "Alchemy"],
    status: "Laboratorio interno",
    featured: false,
    note: "Paper-only: no utiliza fondos reales, no firma transacciones y no ejecuta órdenes reales. No es asesoramiento financiero."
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
      "Hay rangos orientativos publicados: una landing page desde 250 €, una web corporativa desde 450 €, un asistente básico de WhatsApp desde 250 € y automatizaciones desde 150 €. Son importes iniciales sin IVA, no presupuestos cerrados. El precio final depende del alcance, las funcionalidades, las integraciones y los costes externos. Las cuotas mensuales y consumos de terceros se indican por separado.",
  },
  {
    question: "¿Bizzoo Comercio y Bizzoo Asistente son lo mismo?",
    answer:
      "No. Bizzoo Comercio es un marketplace para comercios, clientes y repartidores. Bizzoo Asistente es un producto independiente de atención y automatización conversacional para negocios, con casos de uso como restaurantes, belleza y reparación de móviles.",
  },
  {
    question: "¿Todos los proyectos del portafolio están publicados?",
    answer:
      "No. Cada proyecto muestra su estado para distinguir desarrollos activos, MVP, investigación y laboratorios internos. La presencia en el portafolio no significa que esté disponible comercialmente.",
  },
  {
    question: "¿Qué es ApplyPilot?",
    answer:
      "Es un MVP personal de búsqueda laboral que reúne ofertas, las ordena por compatibilidad y ayuda a preparar y seguir postulaciones. No está abierto comercialmente.",
  },
  {
    question: "¿Qué es Social Intelligence Platform?",
    answer:
      "Es una plataforma SaaS en desarrollo para analizar tendencias y conversación pública agregada sobre marcas, temas y perfiles públicos. No está diseñada para crear perfiles sensibles individuales.",
  },
  {
    question: "¿Qué es Financia Pyme AI?",
    answer:
      "Es un proyecto en diseño para localizar ayudas públicas para pymes y autónomos, revisar requisitos con evidencia y preparar documentación para revisión humana. No garantiza elegibilidad.",
  },
  {
    question: "¿Localia y Bizzoo Comercio son el mismo producto?",
    answer:
      "No. Bizzoo Comercio es un marketplace para comercios, clientes y repartidores. Localia es un proyecto independiente en fase inicial centrado en la operación de negocios y sucursales.",
  },
  {
    question: "¿Aizen Treasury opera con dinero real?",
    answer:
      "No. Es un laboratorio interno de paper trading: no utiliza fondos reales, no firma transacciones y no ejecuta órdenes reales.",
  },
];
