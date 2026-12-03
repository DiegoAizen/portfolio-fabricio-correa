import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Conoce el enfoque de Diego Correa en desarrollo de software, producto digital, aplicaciones e inteligencia artificial.",
};

const technologyGroups = [
  { title: "Web y frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Aplicaciones móviles", items: ["React Native", "Expo", "Expo Router"] },
  { title: "Backend y datos", items: ["Node.js", "PostgreSQL", "Neon", "Supabase", "Firebase", "FastAPI"] },
  { title: "IA y automatización", items: ["Integración de modelos IA", "MCP", "NotebookLM", "Node-RED", "Home Assistant", "MQTT"] },
  { title: "Herramientas e investigación", items: ["GitHub", "Vercel", "Render", "MetaTrader 5", "MQL5", "Pine Script"] },
];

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
        <h2>Tecnologías y herramientas</h2>
        <p>Herramientas utilizadas en distintos proyectos y laboratorios. La lista no representa un nivel de dominio uniforme ni implica que cada tecnología esté desplegada en producción.</p>
        <div className="tech-groups">{technologyGroups.map((group) => <section className="tech-group" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div></section>)}</div>
        <h2>Proyectos y experimentación</h2>
        <p>El portafolio incluye productos en desarrollo, MVP y laboratorios internos. Cada ficha identifica su estado para no confundir una prueba o una planificación con un producto comercial publicado.</p>
        <p><Link className="text-link" href="/proyectos">Explorar proyectos ↗</Link></p>
      </div></section>
    </>
  );
}
