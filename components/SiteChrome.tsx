"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/portfolio";

const navigation = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-mi", label: "Sobre mí" },
];

export default function SiteChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <header className="site-header">
        <nav className="container nav-shell" aria-label="Navegación principal">
          <Link className="brand" href="/" aria-label="Diego Correa, inicio"><span className="brand-symbol">D<span>.</span></span><span>Diego Correa</span></Link>
          <div className="nav-links">{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
          <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="nav-contact">Hablar por WhatsApp <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="container footer-inner">
          <Link className="brand" href="/"><span className="brand-symbol">D<span>.</span></span><span>Diego Correa</span></Link>
          <p>Software, producto e inteligencia artificial.</p>
          <div className="footer-links"><Link href="/ai-knowledge">Conocimiento IA</Link><Link href="/proyectos">Proyectos</Link><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
          <small>© {new Date().getFullYear()} Diego Correa. Hecho con intención.</small>
        </div>
      </footer>
    </>
  );
}
