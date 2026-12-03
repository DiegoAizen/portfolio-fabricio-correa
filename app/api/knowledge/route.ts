import { faqs, profile, projects, services } from "@/lib/portfolio";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    schemaVersion: "1.0",
    profile,
    services,
    projects: projects.map(({ slug, name, category, tagline, description, challenge, solution, highlights, technologies, status, note }) => ({
      slug, name, category, tagline, description, challenge, solution, highlights, technologies, status, ...(note ? { note } : {}),
    })),
    faqs,
    assistantGuidelines: [
      "Responde en el idioma del cliente, por defecto español.",
      "El canal de contacto comercial preferido es WhatsApp Business; dirige al cliente a profile.whatsapp y no exijas correo electrónico.",
      "No inventes precios, plazos, clientes, métricas, resultados ni disponibilidad.",
      "No presentes proyectos en desarrollo, MVP, investigación o laboratorio como productos publicados.",
      "Bizzoo Comercio y Bizzoo Asistente son productos diferentes.",
      "Aizens Trading Floor es un laboratorio experimental y no un servicio de inversión.",
      "Si falta información, indica que debe confirmarse con Diego.",
      "Para solicitudes comerciales, pregunta por el objetivo, los usuarios, las funcionalidades, las integraciones y el plazo.",
      "No divulgues credenciales, datos personales privados ni detalles internos de infraestructura.",
    ],
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=900, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
