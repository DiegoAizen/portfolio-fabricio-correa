import Link from "next/link";
import { faqs, getStatusClass, profile, projects, services } from "@/lib/portfolio";

const Arrow = () => <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>;

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article className={`project-card project-card-${index + 1}`}>
      <div className="project-card-topline">
        <span className="project-category">{project.category}</span>
        <span className={`project-status ${getStatusClass(project.status)}`}><i />{project.status}</span>
      </div>
      <div className="project-art" aria-hidden="true">
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-core"><span>{String(index + 1).padStart(2, "0")}</span></div>
        <span className="art-label">{project.name}</span>
      </div>
      <div className="project-card-copy">
        <h3>{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">
          {project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <Link className="text-link group" href={`/proyectos/${project.slug}`}>Explorar proyecto <Arrow /></Link>
      </div>
    </article>
  );
}

export default function PortfolioHome() {
  const featuredProjects = projects.filter((project) => project.featured);
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c") }} />
      <section className="hero-section" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-a" aria-hidden="true" />
        <div className="hero-glow hero-glow-b" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-kicker"><span className="pulse-dot" /> PORTAFOLIO INDEPENDIENTE <span className="kicker-line" /></div>
          <p className="hero-overline">Hola, soy {profile.name}</p>
          <h1>Construyo tecnología<br /><span>que resuelve problemas.</span></h1>
          <p className="hero-lead">{profile.intro}</p>
          <div className="hero-actions">
            <Link href="/proyectos" className="button button-primary">Explorar proyectos <Arrow /></Link>
            <Link href="/servicios" className="button button-secondary">Qué puedo desarrollar</Link>
          </div>
          <div className="hero-meta">
            <span>{profile.role}</span>
            <span className="meta-separator" />
            <span>{profile.location}</span>
          </div>
        </div>
        <a className="scroll-cue" href="#proyectos"><span /> Desplazar para explorar</a>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <p>DEL CONCEPTO AL PRODUCTO</p>
          <p>Software <span>·</span> SaaS <span>·</span> Mobile <span>·</span> AI <span>·</span> Automation</p>
        </div>
      </section>

      <section className="section projects-section" id="proyectos">
        <div className="container">
          <SectionHeading eyebrow="01 / TRABAJO SELECCIONADO" title="Ideas convertidas en sistemas." description="Una selección de productos y laboratorios que exploran distintas formas de aplicar el software a problemas reales." />
          <div className="projects-grid">
            {featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
          <div className="section-bottom-link"><Link className="text-link group" href="/proyectos">Ver todos los proyectos <Arrow /></Link></div>
        </div>
      </section>

      <section className="section services-section" id="servicios">
        <div className="container">
          <SectionHeading eyebrow="02 / CAPACIDADES" title="Tecnología con un propósito." description="No se trata solo de escribir código. Se trata de entender el problema, elegir la arquitectura adecuada y construir algo que pueda utilizarse." />
          <div className="services-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div><h3>{service.title}</h3><p>{service.description}</p><small>{service.examples}</small></div>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          <div className="section-bottom-link"><Link className="text-link group" href="/servicios">Conocer servicios <Arrow /></Link></div>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container approach-layout">
          <div><SectionHeading eyebrow="03 / FORMA DE TRABAJO" title="Pensar. Construir. Validar." description="Un proceso directo que mantiene el foco en el problema y evita añadir complejidad sin una razón." /></div>
          <div className="approach-steps">
            {[
              ["01", "Entender", "Definir el objetivo, los usuarios y el problema que merece resolverse."],
              ["02", "Diseñar", "Ordenar la experiencia, el alcance y las decisiones técnicas."],
              ["03", "Construir", "Desarrollar por bloques pequeños, mantenibles y verificables."],
              ["04", "Evolucionar", "Probar, medir y mejorar el producto con base en su uso real."],
            ].map(([number, title, description]) => (
              <div className="approach-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="sobre-mi">
        <div className="container about-panel">
          <div className="about-mark" aria-hidden="true"><span>DC</span><i /></div>
          <div className="about-copy">
            <p className="eyebrow">04 / SOBRE MÍ</p>
            <h2>Curiosidad técnica.<br /><span>Visión de producto.</span></h2>
            <p>Mi trabajo combina desarrollo full-stack, aplicaciones móviles e integración de servicios. Me gusta entender cómo funciona un negocio o proceso y convertir esa comprensión en una herramienta digital clara, útil y mantenible.</p>
            <Link className="text-link group" href="/sobre-mi">Más sobre mi enfoque <Arrow /></Link>
          </div>
          <div className="about-side-note"><span>ÁREAS DE INTERÉS</span><p>Producto digital<br />Arquitectura de software<br />Inteligencia artificial<br />Automatización</p></div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <div><SectionHeading eyebrow="05 / PREGUNTAS FRECUENTES" title="Antes de empezar." description="Algunas respuestas rápidas sobre capacidades, proyectos y colaboración." /></div>
          <div className="faq-list">
            {faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="container contact-inner">
          <p className="eyebrow">06 / SIGUIENTE PASO</p>
          <h2>¿Tienes un problema<br />que merece una solución?</h2>
          <p>Cuéntame qué quieres construir o mejorar. El primer paso es entender el objetivo y definir un alcance realista.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">Hablar por WhatsApp <Arrow /></a>
            <Link className="button button-secondary" href="/ai-knowledge">Información profesional</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
