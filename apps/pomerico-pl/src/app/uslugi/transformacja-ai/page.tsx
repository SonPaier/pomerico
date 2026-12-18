import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { relatedServices } from "@/content/services/related";
import { plAlternates } from "@/lib/routes";
import { withOgImage } from "@/lib/og-image";
import { ServicePageTemplate } from "@pomerico/ui";
import { data, faqItems, metaTitle, metaDescription, path } from "@/content/services/ai-transformation";
import { allCaseStudyCards } from "@/content/case-studies";
import { clutchBadge } from "@/content/shared";
import { plServicePageLabels, plSiteUrl } from "@/content/ui-labels";
import { submitContactForm } from "@/app/actions/contact";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: metaDescription,
  alternates: plAlternates(path),
  openGraph: {
    title: metaTitle,
    description: metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
  },
});

export default function Page() {
  return (
    <>
      <ServiceJsonLd name="Transformacja AI" serviceType="Doradztwo w zakresie transformacji AI" path="/uslugi/transformacja-ai" description={metaDescription} />
      <ServicePageTemplate
        relatedServices={relatedServices("ai-transformation")}
        data={data}
        allCaseStudyCards={allCaseStudyCards}
        clutchBadge={clutchBadge}
        submitAction={submitContactForm}
        faqItems={faqItems}
        labels={plServicePageLabels}
        siteUrl={plSiteUrl}
      />
    </>
  );
}
