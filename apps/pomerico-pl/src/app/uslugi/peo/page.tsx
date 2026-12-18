import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { relatedServices } from "@/content/services/related";
import { RelatedServices } from "@pomerico/ui";
import { plRelatedServicesHeading } from "@/content/ui-labels";
import { plAlternates } from "@/lib/routes";
import { withOgImage } from "@/lib/og-image";
import Image from "next/image";
import {
  data,
  peoQuickComparison,
  peoComparisonTable,
  faqItems,
} from "@/content/services/peo-professional-employer-organization";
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
import { ComparisonTable } from "@pomerico/ui";
import { QuickComparison } from "@pomerico/ui";
import { clutchBadge } from "@/content/shared";
import { allCaseStudyCards } from "@/content/case-studies";
import {
  plBreadcrumbAria,
  plBreadcrumbHome,
  plCardLinkLabel,
  plCaseStudyGridLabels,
  plCtaSectionLabels,
  plHeroTrustImageAlt,
  plServicePageLabels,
  plSiteUrl,
  plTestimonialCarouselProps,
} from "@/content/ui-labels";
import { submitContactForm } from "@/app/actions/contact";

const metaTitle = "PEO w Polsce – Professional Employer Organization | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: data.metaDescription,
  alternates: plAlternates("/uslugi/peo"),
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

  return (
    <>
      <ServiceJsonLd name="Professional Employer Organization (PEO) w Polsce" serviceType="Professional Employer Organization" path="/uslugi/peo" description={data.metaDescription} />
      {/* Hero */}
      <HeroSection data={data.hero} trustImageAlt={plHeroTrustImageAlt} />

      <Breadcrumbs
        items={[
          { label: plBreadcrumbHome, href: "/" },
          { label: plServicePageLabels.breadcrumbServices, href: "/uslugi/" },
          { label: data.title },
        ]}
        siteUrl={plSiteUrl}
        ariaLabel={plBreadcrumbAria}
      />

      {/* Szybkie porównanie PEO i EOR */}
      <QuickComparison {...peoQuickComparison} />

      {/* Korzyści */}
      {data.benefits.length > 0 && (
        <section className="bg-gray-bg py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeader
              heading={plServicePageLabels.benefitsHeading}
              subtitle={plServicePageLabels.benefitsSubtitle}
            />
            <ServiceCardGrid cards={data.benefits} linkLabel={plCardLinkLabel} />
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
                  {plServicePageLabels.targetAudiencePreheading}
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
                    alt={plServicePageLabels.clutchBadgeAlt}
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

      {/* Pełne porównanie PEO i EOR – zaraz po sekcji „Dla kogo” */}
      <div id="full-comparison">
        <ComparisonTable {...peoComparisonTable} />
      </div>

      {/* Hasło */}
      {data.tagline && (
        <TaglineSection
          heading={data.tagline.heading}
          description={data.tagline.description}
        />
      )}

      {/* Proces współpracy */}
      {data.process && (
        <ProcessSection
          heading={data.process.heading ?? plServicePageLabels.processHeading}
          steps={data.process.steps}
        />
      )}

      {/* Opinie klientów */}
      {data.testimonials && data.testimonials.length > 0 && (
        <TestimonialCarousel testimonials={data.testimonials} {...plTestimonialCarouselProps} />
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
              {plServicePageLabels.faqPreheading}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-dark lg:text-4xl">
              {plServicePageLabels.faqHeading}
            </h2>
          </div>
          <FaqJsonLd items={faqItems} />
          <Accordion items={faqItems} defaultOpen={0} />
        </div>
      </section>

      {/* CTA */}
      <RelatedServices cards={relatedServices("peo-professional-employer-organization")} heading={plRelatedServicesHeading} linkLabel={plCardLinkLabel} />

      <CTASection submitAction={submitContactForm} labels={plCtaSectionLabels} />
    </>
  );
}
