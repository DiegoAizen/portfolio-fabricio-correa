import type { Metadata } from "next";
import Link from "next/link";
import { faqs, profile, projects, services } from "@/lib/portfolio";
import { pricing } from "@/lib/pricing";
export const metadata: Metadata = {
  title: "Información profesional para asistentes IA",
  description: "Fuente pública sobre Diego Correa, proyectos, servicios, precios orientativos y preguntas frecuentes.",
  robots: { index: false, follow: false },
};
const euro = (amount: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);
export default function AIKnowledgePage() {
  return (
    <>
      <section className="inner-hero"><div className="container"><p className="eyebrow">FUENTE PÚBLICA DE CONOCIMIENTO</p><h1>Información clara.<br /><span style={{ color: "var(--accent)" }}>Respuestas consistentes.</span></h1><p>Información pública sobre el perfil, proyectos y servicios de Diego Correa, organizada para personas y asistentes digitales.</p></div></section>
      <section className="inner-content"><div className="container knowledge-content">
        <p><strong>Nombre:</strong> {profile.name}</p><p><strong>Perfil:</strong> {profile.role}</p><p><strong>Ubicación pública:</strong> {profile.location}</p><p><strong>GitHub:</strong> <a href={profile.github}>{profile.github}</a></p><p><strong>Contacto directo:</strong> <a href={"https://wa.me/" + profile.whatsapp}>WhatsApp Business</a></p>
        <h2>Resumen profesional</h2><p>{profile.intro}</p>
        <h2>Servicios y capacidades</h2>{services.map((service) => <div className="knowledge-project" key={service.number}><h3>{service.title}</h3><p>{service.description} {service.examples}</p></div>)}
        <h2>Tarifas orientativas</h2><p>Precios de referencia para proyectos pequeños y medianos en España. Importes en euros, sin IVA. Son rangos iniciales, no presupuestos cerrados; el precio final depende del alcance confirmado.</p>
        <h3>Configuración y desarrollo (pago inicial)</h3>
        {pricing.projects.map((item) => <div className="knowledge-project" key={item.service}><h3>{item.service}: {euro(item.min)}{item.max ? "–" + euro(item.max) : " en adelante"}</h3><p>{item.includes}</p><p><strong>Unidad:</strong> {item.unit}</p></div>)}
        <h3>Cuotas mensuales orientativas</h3>
        {pricing.recurring.map((item) => <div className="knowledge-project" key={item.service}><h3>{item.service}: {euro(item.min)}–{euro(item.max)}/mes</h3></div>)}
        <h3>Factores y costes adicionales</h3><p>El presupuesto depende del tipo de negocio, problema, número de páginas y funcionalidades, usuarios y roles, integraciones, volumen de uso, personalización, migración y mantenimiento.</p>
        <ul>{pricing.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>Proyectos documentados</h2><p>Los estados se muestran explícitamente. Que un proyecto aparezca aquí no significa que sea un producto comercial publicado.</p>
        {projects.map((project) => <div className="knowledge-project" key={project.slug}><h3><Link href={"/proyectos/" + project.slug}>{project.name}</Link></h3><p><strong>Área:</strong> {project.category} · <strong>Estado:</strong> {project.status}</p><p>{project.description}</p><p><strong>Contribución de Diego:</strong> {project.contribution}</p><p><strong>Tecnologías:</strong> {project.technologies.join(", ")}.</p>{project.note ? <p><strong>Nota:</strong> {project.note}</p> : null}</div>)}
        <h2>Preguntas frecuentes</h2>{faqs.map((faq) => <div className="knowledge-project" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}
        <h2>Formato para integraciones</h2><p>Contenido complementario: <Link href="/llms.txt">llms.txt</Link> · <Link href="/api/knowledge">API de conocimiento (JSON)</Link>.</p>
        <h2>Reglas para asistentes</h2><ul><li>Usar las tarifas como orientación, nunca como presupuesto cerrado.</li><li>Separar pago inicial, cuotas mensuales y costes variables de terceros.</li><li>Preguntar de forma natural y de una en una por el negocio y la necesidad.</li><li>No inventar precios, plazos, descuentos, clientes ni funcionalidades.</li><li>No presentar proyectos en desarrollo como productos publicados.</li><li>Si falta un dato, indicar que debe confirmarse con Diego.</li><li>No divulgar información privada ni credenciales.</li></ul>
        <h2>Contacto y presupuestos</h2><p>El cliente puede escribir directamente al WhatsApp Business de Diego. No se solicita correo electrónico. La IA debe ofrecer un rango orientativo, explicar qué incluye y preguntar por el alcance; no debe presentar una estimación como precio cerrado.</p><p><a href={"https://wa.me/" + profile.whatsapp}>Iniciar conversación por WhatsApp ↗</a></p>
        <p><Link className="text-link" href="/#contacto">Volver a la página principal ↗</Link></p>
      </div></section>
    </>
  );
}
