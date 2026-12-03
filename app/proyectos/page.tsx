import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos de software, aplicaciones, plataformas SaaS, inteligencia artificial y automatización desarrollados o investigados por Diego Correa.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="inner-hero"><div className="container"><p className="eyebrow">PORTAFOLIO / PROYECTOS</p><h1>Trabajo en progreso.<br /><span style={{ color: "var(--accent)" }}>Ideas en movimiento.</span></h1><p>Productos digitales, herramientas y laboratorios. Cada ficha indica su estado para distinguir lo que está en desarrollo de lo que es investigación o trabajo interno.</p></div></section>
      <section className="inner-content"><div className="container catalog-grid">
        {projects.map((project) => (
          <article className="catalog-card" key={project.slug}>
            <div className="project-card-topline" style={{ padding: 0, border: 0 }}><span className="project-category">{project.category}</span><span className="project-status"><i />{project.status}</span></div>
            <h2>{project.name}</h2><p>{project.tagline}</p><p>{project.description}</p>
            <div className="tag-list">{project.technologies.slice(0,5).map((tech) => <span key={tech}>{tech}</span>)}</div>
            <Link className="text-link group" href={`/proyectos/${project.slug}`}>Ver ficha <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div></section>
    </>
  );
}
