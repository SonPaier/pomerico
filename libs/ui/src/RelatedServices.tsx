import type { ServiceCard } from "@pomerico/content";
import { SectionHeader } from "./SectionHeader";
import { ServiceCardGrid } from "./ServiceCardGrid";

interface RelatedServicesProps {
  cards: ServiceCard[];
  heading?: string;
  /** Card link text (default from ServiceCard: "Learn More") */
  linkLabel?: string;
}

/** "Related services" block at the bottom of a service page: internal links to neighbouring services. */
export function RelatedServices({ cards, heading = "Related Services", linkLabel }: RelatedServicesProps) {
  if (cards.length === 0) return null;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader heading={heading} align="center" />
        <ServiceCardGrid cards={cards} linkLabel={linkLabel} />
      </div>
    </section>
  );
}
