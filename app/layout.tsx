import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import StructuredData from "@/components/StructuredData";
import { profile } from "@/lib/portfolio";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-fabricio-correa.vercel.app";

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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <StructuredData />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
