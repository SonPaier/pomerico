import type { Metadata, Viewport } from "next";
import { Open_Sans } from "next/font/google";
import { Header, CookieConsent } from "@pomerico/ui/client";
import { Analytics, Footer, GtmNoScript } from "@pomerico/ui";
import {
  pomericoLogo,
  companyLinkedin,
  clutchBadge,
  contactWiktoria,
  phones,
} from "@/content/shared";
import {
  mainNav,
  footerCompanyLinks,
  footerServiceLinks,
  footerIndustryLinks,
} from "@/content/navigation";
import { plHeaderAriaLabels } from "@/content/ui-labels";
import { ConsultationScroll } from "./ConsultationScroll";
import "./globals.css";

const GTM_ID = "GTM-5TQ3M3L";

// GTM (and the GA4 tags inside it) loads only on the live Vercel production deployment,
// so visits to localhost and preview URLs don't end up in pomerico.pl's real analytics.
const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#183B6E",
};

const DEFAULT_TITLE = "Outsourcing BPO i finansów w Polsce | Pomerico";
const DEFAULT_DESCRIPTION =
  "Outsourcing BPO i finansów w Polsce: zespoły finansowe, rekrutacja, Employer of Record i outsourcing HR dla firm międzynarodowych. Siedziba w Gdańsku.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pomerico.pl"),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Pomerico Group",
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://pomerico.pl",
    siteName: "Pomerico Group",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  alternates: {
    canonical: "/",
    languages: {
      pl: "https://pomerico.pl/",
      en: "https://pomerico.com",
      "x-default": "https://pomerico.com",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={openSans.variable}>
      <body className="font-body text-dark">
        {IS_PRODUCTION && <Analytics gtmId={GTM_ID} />}
        {IS_PRODUCTION && <GtmNoScript gtmId={GTM_ID} />}
        {/* Organization + WebSite – the same graph as on pomerico.com (app/layout.tsx), in the .pl version */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://pomerico.pl/#organization",
                  name: "Pomerico Group",
                  legalName: "Pomerico Group Sp. z o.o.",
                  url: "https://pomerico.pl",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://pomerico.pl/images/pomerico-group-logo-brand-colors.png",
                  },
                  description:
                    "Pomerico Group to partner BPO i outsourcingu finansów z siedzibą w Gdańsku. Od 2015 roku dostarczamy zespoły finansowe, rekrutację, EOR i outsourcing HR dla międzynarodowych firm działających w Polsce.",
                  foundingDate: "2015",
                  foundingLocation: { "@type": "Place", name: "Gdańsk, Polska" },
                  founder: {
                    "@type": "Person",
                    name: "Sebastian Kunc",
                    jobTitle: "General Manager",
                    url: "https://www.linkedin.com/in/sebastian-kunc/",
                  },
                  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 11, maxValue: 50 },
                  slogan: "Budujemy skuteczne zespoły",
                  knowsAbout: [
                    "outsourcing procesów biznesowych (BPO)",
                    "outsourcing finansów i księgowości",
                    "rekrutacja w finansach",
                    "accounts payable i accounts receivable (AP/AR)",
                    "controlling",
                    "outsourcing rekrutacji (RPO)",
                    "obsługa płac",
                    "Employer of Record (EOR)",
                    "body leasing / staff augmentation",
                    "outsourcing HR",
                    "nearshoring",
                    "wejście na rynek polski",
                    "transformacja AI",
                    "mapowanie procesów biznesowych",
                    "ocena gotowości na AI",
                    "zgodność z AI Act",
                    "centra usług wspólnych (SSC)",
                    "BPO",
                  ],
                  // Same list as ServiceJsonLd (lib/service-json-ld.tsx) – keep both in sync.
                  areaServed: [
                    { "@type": "Country", name: "Poland" },
                    { "@type": "Country", name: "Denmark" },
                    { "@type": "Country", name: "United States" },
                    { "@type": "Country", name: "Australia" },
                    { "@type": "Continent", name: "Europe" },
                  ],
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Szafarnia 11/F8",
                    addressLocality: "Gdańsk",
                    addressRegion: "województwo pomorskie",
                    postalCode: "80-755",
                    addressCountry: "PL",
                  },
                  contactPoint: [
                    {
                      "@type": "ContactPoint",
                      telephone: phones.pl.schema,
                      email: "biuro@pomerico.pl",
                      contactType: "sales",
                      availableLanguage: ["Polish", "English", "Danish"],
                    },
                  ],
                  sameAs: [
                    "https://www.linkedin.com/company/pomerico/",
                    "https://www.facebook.com/pomericogroup/",
                    "https://clutch.co/profile/pomerico-group",
                    "https://www.outsourceaccelerator.com/company/pomerico-group-2/",
                    "https://www.refetrust.com/agency/pomerico-group",
                    "https://www.wikidata.org/wiki/Q138844186",
                    "https://pomerico.com",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://pomerico.pl/#website",
                  url: "https://pomerico.pl",
                  name: "Pomerico Group",
                  publisher: { "@id": "https://pomerico.pl/#organization" },
                  inLanguage: "pl-PL",
                },
              ],
            }),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-primary-blue focus:px-4 focus:py-2 focus:text-white"
        >
          Przejdź do treści
        </a>
        <Header
          logo={pomericoLogo}
          navigation={mainNav}
          ctaLabel="BEZPŁATNA KONSULTACJA"
          ctaLabelMobile="KONSULTACJA"
          ctaHref="/kontakt/#book-consultation"
          topBarPhones={[
            { label: "PL", number: phones.pl.display },
          ]}
          topBarEmail="biuro@pomerico.pl"
          ariaLabels={plHeaderAriaLabels}
        />
        <main id="main-content">{children}</main>
        <Footer
          logo={pomericoLogo}
          linkedinUrl={companyLinkedin}
          clutchBadge={clutchBadge}
          contactPerson={contactWiktoria}
          companyLinks={footerCompanyLinks}
          serviceLinks={footerServiceLinks}
          industryLinks={footerIndustryLinks}
          legalNote="Agencja zatrudnienia wpisana do rejestru KRAZ pod numerem 13050"
          columnTitles={{ company: "Firma", services: "Usługi", industry: "Branże" }}
          labels={{
            clutchAlt: "Odznaka Clutch – wyróżniona firma",
            contactUs: "Kontakt",
            bookConsultation: "Umów bezpłatną konsultację",
            bookConsultationHref: "/kontakt/#book-consultation",
            consentPreferences: "Ustawienia cookies",
            linkedinAria: "Pomerico na LinkedIn",
          }}
        />
        <ConsultationScroll />
        <CookieConsent locale="pl" />
      </body>
    </html>
  );
}
