import type { ServiceCard } from "@pomerico/content";
import { allServiceCards } from "./listing";

/**
 * "Related Services" block at the bottom of each service page (internal links between services).
 * Keys and values are service slugs (/services/<slug>). IT Contracting is left out on purpose:
 * the service is being retired, so no page links to it and it gets no block of its own.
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

export function relatedServices(slug: string): ServiceCard[] {
  return (relatedSlugs[slug] ?? [])
    .map((s) => allServiceCards.find((c) => c.href === `/services/${s}`))
    .filter((c): c is ServiceCard => Boolean(c));
}
