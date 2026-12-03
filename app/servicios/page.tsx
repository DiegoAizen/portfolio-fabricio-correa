import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Desarrollo de software, aplicaciones web y móviles, plataformas SaaS, inteligencia artificial e integración de automatizaciones.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="inner-hero"><div className="container"><p className="eyebrow">SERVICIOS / CAPACIDADES</p><h1>Soluciones digitales<br /><span style={{ color: "var(--accent)" }}>para necesidades reales.</span></h1><p>El alcance se define según el problema, las personas que utilizarán la solución y los sistemas con los que debe integrarse.</p></div></section>
      <section className="inner-content"><div className="container services-list">
        {services.map((service) => <article className="service-row" key={service.number}><span className="service-number">{service.number}</span><div><h2>{service.title}</h2><p>{service.description}</p><small>{service.examples}</small></div><span className="service-arrow">↗</span></article>)}
        <div style={{ paddingTop: 42 }}><h2 style={{ fontSize: 26, letterSpacing: "-.04em" }}>¿Tienes una necesidad concreta?</h2><p style={{ color: "var(--muted)", maxWidth: 560, fontSize: 13, lineHeight: 1.8 }}>Podemos empezar definiendo el objetivo, el alcance funcional y las integraciones necesarias. El presupuesto se prepara después de conocer esos requisitos.</p><Link className="button button-primary" href="/#contacto">Conocer a Diego ↗</Link></div>
      </div></section>
    </>
  );
}
