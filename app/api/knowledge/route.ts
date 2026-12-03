import { faqs, profile, projects, services } from "@/lib/portfolio";
import { pricing } from "@/lib/pricing";
export const dynamic = "force-static";
export function GET() {
  const payload = {
    schemaVersion: "1.1", profile, services, pricing,
    projects: projects.map(({ slug, name, category, tagline, description, challenge, solution, highlights, technologies, status, note }) => ({
      slug, name, category, tagline, description, challenge, solution, highlights, technologies, status, ...(note ? { note } : {}),
    })),
    faqs,
    assistantGuidelines: [
      "Responde en el idioma del cliente, por defecto español.",
      "El canal comercial preferido es WhatsApp Business; no exijas correo electrónico.",
      "Usa pricing.projects y pricing.recurring para dar rangos orientativos; aclara que no son presupuestos cerrados y están sin IVA.",
      "Distingue pago inicial, cuotas mensuales y costes variables de IA, WhatsApp, hosting, dominios, licencias y APIs.",
      "Antes de afinar el precio, averigua de forma natural tipo de negocio, problema, alcance, funcionalidades, usuarios e integraciones. Pregunta de una en una.",
      "Para una solución sencilla orienta a la parte baja del rango; para más páginas, flujos, roles e integraciones, a la parte alta.",
      "Si el alcance supera los rangos, no inventes una cifra: ofrece valoración personalizada.",
      "No inventes precios, plazos, clientes, métricas, resultados, descuentos ni disponibilidad.",
      "No presentes proyectos en desarrollo, MVP, investigación o laboratorio como productos publicados.",
      "Bizzoo Comercio y Bizzoo Asistente son productos diferentes.",
      "Aizens Trading Floor es un laboratorio experimental y no un servicio de inversión.",
      "Si falta información, indica que debe confirmarse con Diego."
    ],
  };
  return Response.json(payload, { headers: { "Cache-Control": "public, max-age=900, s-maxage=3600, stale-while-revalidate=86400" } });
}
