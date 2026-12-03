import type { Metadata } from "next";
import ProjectCatalog from "@/components/ProjectCatalog";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos de software, aplicaciones, plataformas SaaS, inteligencia artificial y automatización desarrollados o investigados por Diego Correa.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="inner-hero"><div className="container"><p className="eyebrow">PORTAFOLIO / PROYECTOS</p><h1>Trabajo en progreso.<br /><span style={{ color: "var(--accent)" }}>Ideas en movimiento.</span></h1><p>Productos digitales, herramientas y laboratorios. Cada ficha indica su estado para distinguir lo que está en desarrollo de lo que es investigación o trabajo interno.</p></div></section>
      <section className="inner-content"><div className="container"><ProjectCatalog /></div></section>
    </>
  );
}
