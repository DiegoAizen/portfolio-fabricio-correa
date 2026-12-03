import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { ThemeProvider } from "@/lib/context/ThemeContext";
import { profile } from "@/lib/portfolio";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(configuredSiteUrl ? { metadataBase: new URL(configuredSiteUrl) } : {}),
  title: { default: "Diego Correa — Software, SaaS & AI", template: "%s | Diego Correa" },
  description: "Portafolio de Diego Correa. Desarrollo de software, aplicaciones web y móviles, plataformas SaaS, inteligencia artificial y automatización.",
  applicationName: "Diego Correa Portfolio",
  keywords: ["Diego Correa", "desarrollo de software", "Next.js", "React Native", "SaaS", "inteligencia artificial", "automatización"],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Diego Correa",
    title: "Diego Correa — Software, SaaS & AI",
    description: "Productos digitales, aplicaciones y soluciones inteligentes.",
  },
  robots: { index: true, follow: true },
};

const navigation = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-mi", label: "Sobre mí" },
];

function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Navegación principal">
        <Link className="brand" href="/" aria-label="Diego Correa, inicio"><span className="brand-symbol">D<span>.</span></span><span>Diego Correa</span></Link>
        <div className="nav-links">{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        <Link href="/#contacto" className="nav-contact">Hablemos <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="brand" href="/"><span className="brand-symbol">D<span>.</span></span><span>Diego Correa</span></Link>
        <p>Software, producto e inteligencia artificial.</p>
        <div className="footer-links"><Link href="/ai-knowledge">Conocimiento IA</Link><Link href="/proyectos">Proyectos</Link><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <small>© {new Date().getFullYear()} Diego Correa. Hecho con intención.</small>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
