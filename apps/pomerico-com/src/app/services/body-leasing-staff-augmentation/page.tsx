import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { withOgImage } from "@/lib/og-image";
import { ServicePageTemplate } from "@pomerico/ui";
import { data, faqItems } from "@/content/services/body-leasing-staff-augmentation";
import { allCaseStudyCards } from "@/content/case-studies/listing";
import { clutchBadge } from "@/content/shared";
import { submitContactForm } from "@/app/actions/contact";
import { relatedServices } from "@/content/services/related";

const metaTitle = "Staff Augmentation Poland – Body Leasing | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: data.metaDescription,
  alternates: { canonical: "/services/body-leasing-staff-augmentation" },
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
      <ServiceJsonLd name="Body Leasing / Staff Augmentation in Poland" serviceType="Staff augmentation" path="/services/body-leasing-staff-augmentation" description={data.metaDescription} />
      <ServicePageTemplate relatedServices={relatedServices("body-leasing-staff-augmentation")} data={data} allCaseStudyCards={allCaseStudyCards} clutchBadge={clutchBadge} submitAction={submitContactForm} faqItems={faqItems} />
    </>
  );
}
