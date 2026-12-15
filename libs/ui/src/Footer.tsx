import Link from "next/link";
import Image from "next/image";
import type { NavLink, ContactPerson } from "@pomerico/content";
import { ContactInfo } from "./ContactInfo";
import { ConsentPreferencesButton } from "./CookieConsent";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 font-ui text-sm font-bold uppercase tracking-wider text-dark">
        {title}
      </h3>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="py-1 font-ui text-sm text-dark/70 transition-colors hover:text-dark"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface FooterProps {
  logo: string;
  linkedinUrl: string;
  clutchBadge: string;
  contactPerson: ContactPerson;
  companyLinks: NavLink[];
  serviceLinks: NavLink[];
  industryLinks: NavLink[];
  /** Optional line under the bottom bar, e.g. a registry number (pomerico.pl: KRAZ). */
  legalNote?: string;
  columnTitles?: {
    company?: string;
    services?: string;
    industry?: string;
  };
  /** Overrides for built-in texts (defaults: English) */
  labels?: {
    contactUs?: string;
    bookConsultation?: string;
    /** Target of the consultation button (default /contact#book-consultation) */
    bookConsultationHref?: string;
    consentPreferences?: string;
    linkedinAria?: string;
    clutchAlt?: string;
  };
}

export function Footer({
  logo,
  linkedinUrl,
  clutchBadge,
  contactPerson,
  companyLinks,
  serviceLinks,
  industryLinks,
  legalNote,
  columnTitles,
  labels,
}: FooterProps) {
  return (
    <footer className="bg-gray-bg border-t border-dark/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <FooterColumn title={columnTitles?.company ?? "Company"} links={companyLinks} />
            <Image
              src={clutchBadge}
              alt={labels?.clutchAlt ?? "Clutch top company"}
              width={120}
              height={130}
              className="mt-6 w-24"
            />
          </div>

          <FooterColumn title={columnTitles?.services ?? "Services"} links={serviceLinks} />
          <FooterColumn title={columnTitles?.industry ?? "Industry"} links={industryLinks} />
          <ContactInfo
            person={contactPerson}
            label={labels?.contactUs}
            ctaLabel={labels?.bookConsultation}
            ctaHref={labels?.bookConsultationHref}
          />
        </div>
      </div>

      <div className="border-t border-dark/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/">
            <Image
              src={logo}
              alt="Pomerico Group"
              width={172}
              height={36}
              className="h-8 w-auto max-w-[172px]"
            />
          </Link>
          <div className="flex items-center gap-6">
            <ConsentPreferencesButton label={labels?.consentPreferences} />
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels?.linkedinAria ?? "Pomerico on LinkedIn"}
              className="text-dark/60 transition-colors hover:text-dark"
            >
            <svg
              width="24"
              height="24"
              viewBox="0 0 448 512"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
            </svg>
            </a>
          </div>
        </div>
        {legalNote && (
          <p className="mx-auto max-w-7xl px-6 pb-6 text-xs text-dark/60">{legalNote}</p>
        )}
      </div>
    </footer>
  );
}
