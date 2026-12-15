import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { withOgImage } from "@/lib/og-image";
import { ServicePageTemplate } from "@pomerico/ui";
import { data, faqItems, metaTitle, metaDescription, path } from "@/content/services/ai-transformation";
import { allCaseStudyCards } from "@/content/case-studies/listing";
import { clutchBadge } from "@/content/shared";
import { submitContactForm } from "@/app/actions/contact";
import { relatedServices } from "@/content/services/related";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: metaDescription,
  alternates: { canonical: path },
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
      <ServiceJsonLd name="AI Transformation" serviceType="AI transformation consulting" path={path} description={metaDescription} />
      <ServicePageTemplate
        data={data}
        allCaseStudyCards={allCaseStudyCards}
        clutchBadge={clutchBadge}
        submitAction={submitContactForm}
        faqItems={faqItems}
        relatedServices={relatedServices("ai-transformation")}
      />
    </>
  );
}
