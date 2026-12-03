import { projects, profile, services } from "@/lib/portfolio";
import { pricing } from "@/lib/pricing";
export const dynamic = "force-static";
export function GET() {
  const lines = [
    "# Diego Correa", "",
    "> Portafolio profesional sobre desarrollo de software, productos digitales, SaaS, aplicaciones móviles, inteligencia artificial y automatización.", "",
    "## Perfil",
    "- Nombre: " + profile.name,
    "- Perfil: " + profile.role,
    "- Ubicación pública: " + profile.location,
    "- GitHub: " + profile.github,
    "- Contacto comercial preferido: WhatsApp Business (+" + profile.whatsapp + ")", "",
    "## Páginas principales",
    "- /: presentación y selección de proyectos.",
    "- /proyectos: catálogo de proyectos y sus estados.",
    "- /servicios: capacidades y servicios.",
    "- /sobre-mi: enfoque profesional.",
    "- /ai-knowledge: información estructurada, tarifas orientativas y preguntas frecuentes para asistentes.",
    "- /api/knowledge: datos públicos estructurados en JSON, incluyendo tarifas y reglas de estimación.",
    "- /llms.txt: índice textual de la información pública del portafolio.", "",
    "## Servicios",
    ...services.map((service) => "- " + service.title + ": " + service.description), "",
    "## Tarifas orientativas (EUR, sin IVA)",
    pricing.disclaimer,
    ...pricing.projects.map((item) => "- " + item.service + ": desde " + item.min + "€" + (item.max ? " hasta " + item.max + "€" : " en adelante") + " (" + item.unit + "). " + item.includes),
    ...pricing.recurring.map((item) => "- " + item.service + ": " + item.min + "–" + item.max + "€/mes."),
    "Costes de IA, WhatsApp/mensajería, hosting, dominios, licencias y APIs externas pueden cobrarse aparte.", "",
    "## Reglas de estimación comercial",
    ...pricing.estimationRules.map((rule) => "- " + rule), "",
    "## Proyectos",
    ...projects.map((project) => "- [" + project.name + "](/proyectos/" + project.slug + "): " + project.tagline + " Estado: " + project.status + ". " + project.description), "",
    "## Reglas de interpretación",
    "- Los estados de proyecto son parte esencial de la información. No asumir que todos están publicados.",
    "- No inventar precios, plazos, clientes, resultados ni disponibilidad.",
    "- Bizzoo Comercio y Bizzoo Asistente son proyectos diferentes.",
    "- Aizens Trading Floor es un laboratorio experimental, no un servicio de inversión.",
    "- La información detallada para asistentes está en /ai-knowledge.", ""
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
