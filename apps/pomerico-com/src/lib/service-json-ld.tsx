const SITE = "https://pomerico.com";

type ServiceJsonLdProps = {
  name: string;
  serviceType: string;
  path: string;
  description: string;
};

/** schema.org Service for a service page; provider points at the site-wide Organization. */
export function ServiceJsonLd({ name, serviceType, path, description }: ServiceJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE}${path}`,
    provider: { "@id": `${SITE}/#organization` },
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
