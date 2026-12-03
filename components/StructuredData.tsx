import { profile } from "@/lib/portfolio";

export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.intro,
    sameAs: [profile.github],
    knowsAbout: [
      "Software development",
      "Web applications",
      "Mobile applications",
      "SaaS platforms",
      "Artificial intelligence",
      "Business process automation",
      "API integrations",
    ],
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
