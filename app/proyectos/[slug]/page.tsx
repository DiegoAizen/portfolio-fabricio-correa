import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStatusClass, projects } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Proyecto no encontrado" };
  return { title: project.name, description: project.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="inner-hero"><div className="container"><Link className="text-link" href="/proyectos">← Volver a proyectos</Link><p className="eyebrow" style={{ marginTop: 34 }}>{project.category}</p><h1>{project.name}</h1><p>{project.tagline}</p><div className={`project-status ${getStatusClass(project.status)}`} style={{ marginTop: 20 }}><i />{project.status}</div></div></section>
      <section className="inner-content"><div className="container detail-layout">
        <div className="detail-main">
          <p>{project.description}</p>
          <h2>Mi contribución</h2><p>{project.contribution}</p>
          <h2>El reto</h2><p>{project.challenge}</p>
          <h2>Enfoque de solución</h2><p>{project.solution}</p>
          <h2>Áreas principales</h2><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          {project.note ? <p><strong>Nota de alcance:</strong> {project.note}</p> : null}
          <h2>Tecnologías</h2><div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          <p style={{ marginTop: 44 }}><Link className="text-link" href="/#contacto">Hablar sobre un proyecto similar ↗</Link></p>
        </div>
        <aside className="detail-aside"><h3>Ficha del proyecto</h3><p><strong>Estado</strong><br />{project.status}</p><p><strong>Área</strong><br />{project.category}</p><p><strong>Visibilidad</strong><br />Descripción pública resumida</p><p>La información técnica se limita a tecnologías y funcionalidades que pueden describirse sin divulgar detalles internos o sensibles.</p></aside>
      </div></section>
    </>
  );
}
