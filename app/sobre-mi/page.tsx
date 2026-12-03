import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Conoce el enfoque de Diego Correa en desarrollo de software, producto digital, aplicaciones e inteligencia artificial.",
};

export default function AboutPage() {
  return (
    <>
      <section className="inner-hero"><div className="container"><p className="eyebrow">SOBRE MÍ / PERFIL</p><h1>Desarrollo con mirada<br /><span style={{ color: "var(--accent)" }}>de producto.</span></h1><p>{profile.role}. {profile.location}.</p></div></section>
      <section className="inner-content"><div className="container knowledge-content">
        <h2>Una visión práctica de la tecnología</h2>
        <p>Soy Diego Correa. Mi trabajo se centra en diseñar y construir productos digitales: aplicaciones web y móviles, plataformas SaaS, herramientas internas e integraciones con servicios e inteligencia artificial.</p>
        <p>Me interesa participar en el proceso completo: entender el problema, definir una solución, elegir una arquitectura proporcionada, desarrollar y validar el resultado.</p>
        <h2>Cómo trabajo</h2>
        <ul><li>Empiezo por el problema y las personas que utilizarán el producto.</li><li>Priorizo soluciones mantenibles y tecnología adecuada al contexto.</li><li>Divido el desarrollo en entregas pequeñas y comprobables.</li><li>Distingo claramente entre prototipos, MVP y productos publicados.</li></ul>
        <h2>Áreas de trabajo</h2>
        <p>Desarrollo full-stack, aplicaciones móviles, plataformas SaaS, integración de APIs, automatización de procesos, asistentes y herramientas basadas en IA.</p>
        <p><Link className="text-link" href="/proyectos">Explorar proyectos ↗</Link></p>
      </div></section>
    </>
  );
}
