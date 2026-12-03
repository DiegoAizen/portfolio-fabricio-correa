import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://diegocorrea.dev";
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/proyectos/", "/servicios", "/sobre-mi", "/ai-knowledge", "/llms.txt"], disallow: ["/admin/", "/api/"] },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
