import type { ServiceCard } from "@pomerico/content";
import { ROUTES, plPath } from "@/lib/routes";
import { allServiceCards } from "./listing";

/**
 * Blok „Powiązane usługi” na dole każdej strony usługi (linki wewnętrzne między usługami).
 * Ta sama mapa co na pomerico.com (apps/pomerico-com/src/content/services/related.ts):
 * klucze i wartości to slugi .com (/services/<slug>), a adresy .pl bierzemy z ROUTES.
 */
const relatedSlugs: Record<string, string[]> = {
  "ai-transformation": ["finance-outsourcing-contracting", "bpo-business-process-outsourcing", "body-leasing-staff-augmentation"],
  "body-leasing-staff-augmentation": ["eor-employer-of-record", "recruitment-services-rpo", "finance-outsourcing-contracting"],
  "bpo-business-process-outsourcing": ["finance-outsourcing-contracting", "hr-outsourcing-consulting", "nearshoring-in-poland"],
  "business-consulting-tax-law": ["market-entry-in-poland", "eor-employer-of-record", "peo-professional-employer-organization"],
  "eor-employer-of-record": ["peo-professional-employer-organization", "eor-on-site", "market-entry-in-poland"],
  "eor-on-site": ["eor-employer-of-record", "nearshoring-in-poland", "recruitment-services-rpo"],
  "finance-outsourcing-contracting": ["bpo-business-process-outsourcing", "body-leasing-staff-augmentation", "recruitment-services-rpo"],
  "hr-outsourcing-consulting": ["recruitment-services-rpo", "peo-professional-employer-organization", "bpo-business-process-outsourcing"],
  "market-entry-in-poland": ["eor-employer-of-record", "business-consulting-tax-law", "nearshoring-in-poland"],
  "nearshoring-in-poland": ["bpo-business-process-outsourcing", "eor-employer-of-record", "market-entry-in-poland"],
  "peo-professional-employer-organization": ["eor-employer-of-record", "hr-outsourcing-consulting", "body-leasing-staff-augmentation"],
  "recruitment-services-rpo": ["hr-outsourcing-consulting", "body-leasing-staff-augmentation", "finance-outsourcing-contracting"],
};

function plHrefFor(enSlug: string): string | undefined {
  const pair = ROUTES.find(([, en]) => en === `/services/${enSlug}`);
  return pair ? plPath(pair[0]) : undefined;
}

export function relatedServices(enSlug: string): ServiceCard[] {
  return (relatedSlugs[enSlug] ?? [])
    .map((s) => plHrefFor(s))
    .map((href) => allServiceCards.find((c) => c.href === href))
    .filter((c): c is ServiceCard => Boolean(c));
}
