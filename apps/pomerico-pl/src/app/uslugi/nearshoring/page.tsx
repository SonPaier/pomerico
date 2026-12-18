import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { relatedServices } from "@/content/services/related";
import { RelatedServices } from "@pomerico/ui";
import { plRelatedServicesHeading, plCardLinkLabel } from "@/content/ui-labels";
import { plAlternates } from "@/lib/routes";
import { withOgImage } from "@/lib/og-image";
import Image from "next/image";
import { data, faqItems } from "@/content/services/nearshoring-in-poland";
import { HeroSection } from "@pomerico/ui";
import { ServiceCardGrid } from "@pomerico/ui";
import { IconList } from "@pomerico/ui";
import { CTASection } from "@pomerico/ui";
import { TestimonialCarousel, Accordion } from "@pomerico/ui/client";
import { CaseStudyGrid } from "@pomerico/ui";
import { SectionHeader } from "@pomerico/ui";
import { ProcessSection } from "@pomerico/ui";
import { TaglineSection } from "@pomerico/ui";
import { Breadcrumbs } from "@pomerico/ui";
import { FaqJsonLd } from "@pomerico/ui";
import { clutchBadge } from "@/content/shared";
import { allCaseStudyCards } from "@/content/case-studies";
import { submitContactForm } from "@/app/actions/contact";
import {
  plBreadcrumbAria,
  plCaseStudyGridLabels,
  plCtaSectionLabels,
  plHeroTrustImageAlt,
  plServicePageLabels,
  plSiteUrl,
  plTestimonialCarouselProps,
} from "@/content/ui-labels";

const metaTitle = "Nearshoring w Polsce – zespoły w UE | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: data.metaDescription,
  alternates: plAlternates("/uslugi/nearshoring"),
  openGraph: {
    title: metaTitle,
    description: data.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: data.metaDescription,
  },
});

export default function Page() {
  const slugs = data.caseStudySlugs;
  const l = plServicePageLabels;

  return (
    <>
      <ServiceJsonLd name="Nearshoring w Polsce" serviceType="Nearshoring" path="/uslugi/nearshoring" description={data.metaDescription} />
      {/* Hero */}
      <HeroSection data={data.hero} trustImageAlt={plHeroTrustImageAlt} />

      <Breadcrumbs
        items={[
          { label: l.breadcrumbHome, href: "/" },
          { label: l.breadcrumbServices, href: "/uslugi/" },
          { label: data.title },
        ]}
        siteUrl={plSiteUrl}
        ariaLabel={plBreadcrumbAria}
      />

      {/* Proces współpracy – na górze strony (jak na pomerico.com) */}
      {data.process && (
        <ProcessSection
          heading={data.process.heading ?? l.processHeading}
          steps={data.process.steps}
        />
      )}

      {/* Korzyści */}
      {data.benefits.length > 0 && (
        <section className="bg-gray-bg py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeader
              heading={l.benefitsHeading}
              subtitle={l.benefitsSubtitle}
            />
            <ServiceCardGrid cards={data.benefits} linkLabel={l.cardLinkLabel} />
          </div>
        </section>
      )}

      {/* Dla kogo */}
      {data.targetAudience && (
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-primary-red">
                  {l.targetAudiencePreheading}
                </p>
                <h2 className="font-heading mt-2 text-3xl font-bold text-dark lg:text-4xl">
                  {data.targetAudience.heading}
                </h2>
                <div
                  className="mt-6 text-base leading-relaxed text-dark/80"
                  dangerouslySetInnerHTML={{
                    __html: data.targetAudience.description,
                  }}
                />
                <div className="mt-8 flex items-center justify-between max-w-sm">
                  <Image
                    src={clutchBadge}
                    alt={l.clutchBadgeAlt}
                    width={80}
                    height={87}
                    className="max-w-[80px] shrink-0"
                  />
                </div>
              </div>
              <div>
                {data.targetAudience.items &&
                  data.targetAudience.items.length > 0 && (
                    <IconList items={data.targetAudience.items} variant="light" />
                  )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tagline */}
      {data.tagline && (
        <TaglineSection
          heading={data.tagline.heading}
          description={data.tagline.description}
        />
      )}

      {/* Jak to działa? */}
      {data.details && (
        <section className="bg-gray-bg py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeader heading={data.details.heading} />
            <ServiceCardGrid cards={data.details.cards} linkLabel={l.cardLinkLabel} />
          </div>
        </section>
      )}

      {/* Opinie */}
      {data.testimonials && data.testimonials.length > 0 && (
        <TestimonialCarousel
          testimonials={data.testimonials}
          {...plTestimonialCarouselProps}
        />
      )}

      {/* Case studies */}
      {slugs && slugs.length > 0 && (
        <CaseStudyGrid
          cards={allCaseStudyCards.filter((c) => slugs.includes(c.slug))}
          {...plCaseStudyGridLabels}
        />
      )}

      {/* FAQ */}
      <section className="bg-gray-bg py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-primary-red">
              {l.faqPreheading}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-dark lg:text-4xl">
              {l.faqHeading}
            </h2>
          </div>
          <FaqJsonLd items={faqItems} />
          <Accordion items={faqItems} defaultOpen={0} />
        </div>
      </section>

      {/* CTA */}
      <RelatedServices cards={relatedServices("nearshoring-in-poland")} heading={plRelatedServicesHeading} linkLabel={plCardLinkLabel} />

      <CTASection submitAction={submitContactForm} labels={plCtaSectionLabels} />
    </>
  );
}
