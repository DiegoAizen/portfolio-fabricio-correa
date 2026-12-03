export const pricing = {
  currency: "EUR",
  tax: "Precios orientativos sin IVA. Añadir el IVA aplicable en el presupuesto.",
  disclaimer: "Son rangos iniciales de orientación, no presupuestos cerrados ni ofertas vinculantes. El precio final depende del alcance confirmado.",
  projects: [
    { service: "Landing page profesional", min: 250, max: 450, unit: "proyecto", includes: "Página de captación, diseño adaptable, formulario o contacto WhatsApp y configuración básica SEO." },
    { service: "Web corporativa", min: 450, max: 900, unit: "proyecto", includes: "Web informativa de varias secciones, diseño responsive, contacto y SEO técnico básico." },
    { service: "Tienda online", min: 800, max: 1800, unit: "proyecto", includes: "Catálogo, fichas de producto, carrito y configuración inicial de pedidos/pagos según proveedor." },
    { service: "Asistente IA básico para WhatsApp", min: 250, max: 500, unit: "configuración inicial", includes: "Base de conocimiento, preguntas frecuentes, respuestas guiadas y pruebas iniciales. La disponibilidad depende de los proveedores y permisos del canal." },
    { service: "Asistente IA avanzado", min: 500, max: 1200, unit: "configuración inicial", includes: "Flujos conversacionales más elaborados, reservas o solicitudes y una o varias integraciones sencillas." },
    { service: "Automatización de procesos", min: 150, max: 700, unit: "proyecto", includes: "Automatización acotada entre herramientas o APIs; integraciones complejas se presupuestan aparte." },
    { service: "Aplicación móvil MVP", min: 1800, max: 4000, unit: "proyecto", includes: "Primera versión funcional con alcance limitado, flujos principales y backend según requisitos." },
    { service: "Plataforma SaaS a medida", min: 2500, max: null, unit: "proyecto", includes: "Punto de partida para un MVP; el coste depende de módulos, roles, seguridad, integraciones y escalabilidad." }
  ],
  recurring: [
    { service: "Mantenimiento web básico", min: 20, max: 50, unit: "mes" },
    { service: "Asistente IA básico", min: 29, max: 59, unit: "mes" },
    { service: "Asistente IA avanzado", min: 59, max: 129, unit: "mes" }
  ],
  exclusions: [
    "IVA no incluido.",
    "Consumo de modelos IA, conversaciones o mensajería de WhatsApp, hosting, dominios, licencias y APIs externas no están incluidos salvo que se indique expresamente.",
    "Carga masiva de contenidos, migraciones, mantenimiento especial, integraciones complejas y nuevas funcionalidades pueden tener coste adicional."
  ],
  estimationRules: [
    "Nunca presentes un rango orientativo como precio final garantizado.",
    "Antes de afinar el rango, identifica el tipo de negocio, el problema que quiere resolver, el alcance, las funcionalidades, los usuarios, las integraciones y si necesita mantenimiento.",
    "Pregunta de una en una y con lenguaje sencillo; no conviertas la conversación en un formulario técnico.",
    "Si el cliente aún no sabe qué necesita, ayúdale con ejemplos y recomienda empezar por la versión más sencilla que resuelva su problema.",
    "Para una solución pequeña y estándar, orienta hacia la parte baja del rango; para más páginas, flujos, roles, integraciones o personalización, hacia la parte alta o solicita revisión.",
    "Si el alcance supera claramente el rango publicado, no inventes una cifra: explica que requiere valoración y ofrece recoger los requisitos.",
    "Distingue siempre configuración inicial de cuota mensual y de costes variables de terceros.",
    "No prometas descuentos, plazos, resultados ni funcionalidades no confirmadas.",
    "Si preguntan cuánto cuesta algo que no aparece en la tabla, explica los factores que influyen y ofrece una valoración personalizada."
  ]
} as const;
