import type { Metadata } from "next";
import { CaseStudyJsonLd } from "@/lib/page-json-ld";
import { withOgImage } from "@/lib/og-image";
import { CaseStudyLayout } from "@pomerico/ui";
import { data } from "@/content/case-studies/hedepy";
import { allCaseStudyCards } from "@/content/case-studies/listing";
import { submitContactForm } from "@/app/actions/contact";

export const metadata: Metadata = withOgImage({
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: "/case-studies/hedepys-seamless-launch-in-poland-with-pomerico" },
  openGraph: {
    title: data.title,
    description: data.metaDescription,
    type: "article",
  },
});

export default function Page() {
  return (
    <>
      <CaseStudyJsonLd data={data} />
      <CaseStudyLayout data={data} allCaseStudyCards={allCaseStudyCards} submitAction={submitContactForm} />
    </>
  );
}
