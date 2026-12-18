import { PL_SITE_URL, plPath } from "@/lib/routes";

type ServiceJsonLdProps = {
  name: string;
  serviceType: string;
  /** Polish path without the trailing slash, e.g. "/uslugi/bpo" */
  path: string;
  description: string;
};

/**
 * schema.org Service for a service page; provider points at the site-wide Organization
 * (app/layout.tsx). Same shape as on pomerico.com (apps/pomerico-com/src/lib/service-json-ld.tsx).
 */
export function ServiceJsonLd({ name, serviceType, path, description }: ServiceJsonLdProps) {
  const url = `${PL_SITE_URL}${plPath(path)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    inLanguage: "pl-PL",
    provider: { "@id": `${PL_SITE_URL}/#organization` },
    // Same list as the Organization schema in app/layout.tsx – keep both in sync.
    areaServed: [
      { "@type": "Country", name: "Poland" },
      { "@type": "Country", name: "Denmark" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Continent", name: "Europe" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
