import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-fabricio-correa.vercel.app";
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/proyectos/", "/servicios", "/sobre-mi", "/ai-knowledge", "/llms.txt", "/api/knowledge"], disallow: ["/admin/", "/api/"] },
    ],
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
