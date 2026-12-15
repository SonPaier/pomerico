import type { Metadata } from "next";
import { ServiceJsonLd } from "@/lib/service-json-ld";
import { withOgImage } from "@/lib/og-image";
import { ServicePageTemplate } from "@pomerico/ui";
import { data, faqItems } from "@/content/services/recruitment-services-rpo";
import { allCaseStudyCards } from "@/content/case-studies/listing";
import { clutchBadge } from "@/content/shared";
import { submitContactForm } from "@/app/actions/contact";
import { relatedServices } from "@/content/services/related";

const metaTitle = "Recruitment Agency Poland – RPO & Executive Search | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: metaTitle },
  description: data.metaDescription,
  alternates: { canonical: "/services/recruitment-services-rpo" },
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

export default function RecruitmentServicesRPOPage() {
  return (
    <>
      <ServiceJsonLd name="Recruitment Services & RPO in Poland" serviceType="Recruitment process outsourcing" path="/services/recruitment-services-rpo" description={data.metaDescription} />
      <ServicePageTemplate relatedServices={relatedServices("recruitment-services-rpo")} data={data} allCaseStudyCards={allCaseStudyCards} clutchBadge={clutchBadge} submitAction={submitContactForm} faqItems={faqItems} />
    </>
  );
}
