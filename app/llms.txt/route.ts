import { projects, profile, services } from "@/lib/portfolio";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Diego Correa",
    "",
    "> Portafolio profesional sobre desarrollo de software, productos digitales, SaaS, aplicaciones móviles, inteligencia artificial y automatización.",
    "",
    "## Perfil",
    `- Nombre: ${profile.name}`,
    `- Perfil: ${profile.role}`,
    `- Ubicación pública: ${profile.location}`,
    `- GitHub: ${profile.github}`,
    `- Contacto comercial preferido: WhatsApp Business (+${profile.whatsapp})`,
    "",
    "## Páginas principales",
    "- /: presentación y selección de proyectos.",
    "- /proyectos: catálogo de proyectos y sus estados.",
    "- /servicios: capacidades y servicios.",
    "- /sobre-mi: enfoque profesional.",
    "- /ai-knowledge: información estructurada y preguntas frecuentes para asistentes.",
    "- /api/knowledge: datos públicos estructurados en JSON para integraciones compatibles.",
    "- /llms.txt: índice textual de la información pública del portafolio.",
    "",
    "## Servicios",
    ...services.map((service) => `- ${service.title}: ${service.description}`),
    "",
    "## Proyectos",
    ...projects.map((project) => `- [${project.name}](/proyectos/${project.slug}): ${project.tagline} Estado: ${project.status}. ${project.description}`),
    "",
    "## Reglas de interpretación",
    "- Los estados de proyecto son parte esencial de la información. No asumir que todos están publicados.",
    "- No inventar precios, plazos, clientes, resultados ni disponibilidad.",
    "- Bizzoo Comercio y Bizzoo Asistente son proyectos diferentes.",
    "- Aizens Trading Floor es un laboratorio experimental, no un servicio de inversión.",
    "- La información detallada para asistentes está en /ai-knowledge.",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
