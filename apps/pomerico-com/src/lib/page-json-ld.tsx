import type { CaseStudyPageData } from "@pomerico/content";

const SITE = "https://pomerico.com";
const ORG = { "@id": `${SITE}/#organization` };

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** schema.org Article for a case study: what it is about (the client) and who wrote it (Pomerico). */
export function CaseStudyJsonLd({ data }: { data: CaseStudyPageData }) {
  const url = `${SITE}/case-studies/${data.slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline: data.title,
        description: data.metaDescription,
        url,
        mainEntityOfPage: url,
        ...(data.image ? { image: `${SITE}${data.image}` } : {}),
        ...(data.client ? { about: { "@type": "Organization", name: data.client } } : {}),
        author: ORG,
        publisher: ORG,
      }}
    />
  );
}

/** schema.org AboutPage / ContactPage pointing at the site-wide Organization. */
export function OrganizationPageJsonLd({
  type,
  path,
  name,
  description,
}: {
  type: "AboutPage" | "ContactPage";
  path: string;
  name: string;
  description: string;
}) {
  const url = `${SITE}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": type,
        "@id": `${url}#webpage`,
        name,
        description,
        url,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: ORG,
        about: ORG,
      }}
    />
  );
}
