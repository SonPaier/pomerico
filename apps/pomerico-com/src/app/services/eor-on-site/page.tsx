import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { withOgImage } from "@/lib/og-image";
import { ServicePageTemplate } from "@pomerico/ui";
import { data, faqItems } from "@/content/services/eor-on-site";
import { allCaseStudyCards } from "@/content/case-studies/listing";
import { clutchBadge } from "@/content/shared";
import { submitContactForm } from "@/app/actions/contact";
import { relatedServices } from "@/content/services/related";

const metaTitle = "EOR + On-Site Teams in Poland | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: data.metaDescription,
  alternates: { canonical: "/services/eor-on-site" },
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
  return (
    <>
      <ServiceJsonLd name="EOR + On-Site Teams in Poland" serviceType="Employer of record with on-site team" path="/services/eor-on-site" description={data.metaDescription} />
      <ServicePageTemplate relatedServices={relatedServices("eor-on-site")} data={data} allCaseStudyCards={allCaseStudyCards} clutchBadge={clutchBadge} submitAction={submitContactForm} faqItems={faqItems} />
    </>
  );
}
