import type { Metadata } from "next";
import { plAlternates } from "@/lib/routes";
import { withOgImage } from "@/lib/og-image";
import { IndustryPageTemplate } from "@pomerico/ui";
import { data } from "@/content/industries/banking-insurance";
import { allCaseStudyCards } from "@/content/case-studies";
import { submitContactForm } from "@/app/actions/contact";
import { faqItems } from "@/content/faq";
import { plIndustryPageLabels, plSiteUrl } from "@/content/ui-labels";

const TITLE = "Outsourcing HR dla bankowości i ubezpieczeń | Pomerico";

export const metadata: Metadata = withOgImage({
  title: { absolute: TITLE },
  description: data.metaDescription,
  alternates: plAlternates("/branze/bankowosc-i-ubezpieczenia"),
  openGraph: {
    title: TITLE,
    description: data.metaDescription,
  },
});

export default function BankingInsurancePage() {
  return (
    <IndustryPageTemplate
      data={data}
      allCaseStudyCards={allCaseStudyCards}
      submitAction={submitContactForm}
      faqItems={faqItems.slice(0, 5)}
      labels={plIndustryPageLabels}
      siteUrl={plSiteUrl}
    />
  );
}
