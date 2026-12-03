import type { Metadata } from "next";

/**
 * Polish URLs of pomerico.pl and their English counterparts on pomerico.com.
 *
 * pomerico.pl uses Polish slugs with a trailing slash (`trailingSlash: true` in
 * next.config.ts), so the pages that already existed on the old WordPress site
 * (/o-nas/, /kontakt/, /oferta/, /realizacje/, …) keep exactly the same address.
 * Decision of 2026-12-01.
 *
 * Each pair: [Polish path, English path on pomerico.com]. Paths without the
 * trailing slash; `plPath()` adds it.
 */
export const ROUTES: ReadonlyArray<readonly [pl: string, en: string]> = [
  ["/", "/"],
  ["/o-nas", "/about-us"],
  ["/kontakt", "/contact"],
  ["/faq", "/faq"],
  ["/polityka-prywatnosci", "/privacy-policy"],
  ["/klauzula-informacyjna", "/gdpr-information-clause"],

  ["/oferta", "/services"],
  ["/oferta/agencja-rekrutacyjna", "/services/recruitment-services-rpo"],
  ["/oferta/hr-outsourcing", "/services/hr-outsourcing-consulting"],
  ["/oferta/consulting-biznesowy", "/services/business-consulting-tax-law"],
  ["/oferta/outsourcing-finansow", "/services/finance-outsourcing-contracting"],
  ["/oferta/body-leasing", "/services/body-leasing-staff-augmentation"],
  ["/oferta/outsourcing-procesow-biznesowych-bpo", "/services/bpo-business-process-outsourcing"],
  ["/oferta/employer-of-record-eor", "/services/eor-employer-of-record"],
  ["/oferta/eor-on-site", "/services/eor-on-site"],
  ["/oferta/it-contracting", "/services/it-contracting"],
  ["/oferta/wejscie-na-rynek-polski", "/services/market-entry-in-poland"],
  ["/oferta/nearshoring-w-polsce", "/services/nearshoring-in-poland"],
  ["/oferta/peo", "/services/peo-professional-employer-organization"],
  ["/oferta/transformacja-ai", "/services/ai-transformation"],

  ["/branze", "/industries"],
  ["/branze/bankowosc-i-ubezpieczenia", "/industries/banking-insurance"],
  ["/branze/it", "/industries/information-technology"],
  ["/branze/intralogistyka", "/industries/intralogistics"],
  ["/branze/produkcja", "/industries/manufacturing-industry"],
  ["/branze/centra-uslug-wspolnych-bpo", "/industries/shared-services-bpo"],

  ["/realizacje", "/case-studies"],
  ["/realizacje/hedepy", "/case-studies/hedepys-seamless-launch-in-poland-with-pomerico"],
  ["/realizacje/transformacja-hr-datumo", "/case-studies/comprehensive-hr-transformation-driving-growth"],
  ["/realizacje/zespol-utrzymania-ruchu-magazyn", "/case-studies/building-a-multidisciplinary-maintenance-team-for-automated-warehousing"],
  ["/realizacje/sukcesja-lidera-sieci-serwisowej", "/case-studies/how-pomerico-ensured-a-successful-succession-and-hired-the-ideal-service-network-leader"],
  ["/realizacje/ekspert-kontroli-jakosci", "/case-studies/how-we-secured-a-quality-control-expert-in-just-weeks"],
  ["/realizacje/60-zatrudnien-1600-aplikacji", "/case-studies/60-hires-1600-applications-40000-people-reached"],
  ["/realizacje/country-sales-manager-kardex", "/case-studies/recruiting-a-strategic-country-sales-manager-for-market-expansion"],

  ["/blog", "/blog"],
  ["/blog/ai-act-w-hr-i-rekrutacji", "/blog/ai-act-in-hr-and-recruitment"],
  ["/blog/jawnosc-wynagrodzen", "/blog/pay-transparency-before-the-act-enters-into-force"],
  ["/blog/accounts-payable-pod-presja", "/blog/accounts-payable-under-pressure"],
  ["/blog/dokumentacja-procesow-accounts-payable", "/blog/accounts-payable-process-documentation"],
  ["/blog/bledy-w-onboardingu-accounts-payable", "/blog/accounts-payable-onboarding-mistakes"],
  ["/blog/rekrutacja-do-zespolu-accounts-payable", "/blog/recruiting-for-an-accounts-payable-team"],
  ["/blog/polskie-ssc-a-oczekiwania-skandynawow", "/blog/polish-sscs-and-scandinavian-expectations"],
  ["/blog/czego-chce-uslyszec-finance-manager-ssc", "/blog/what-an-ssc-finance-manager-really-wants-to-hear"],
  ["/blog/zatrudnienie-w-polsce", "/blog/hiring-in-poland"],
  ["/blog/jak-rekrutowac-skuteczniej", "/blog/how-to-hire-more-effectively"],
  ["/blog/dora-a-outsourcing", "/blog/dora-vs-outsourcing"],
];

export const PL_SITE_URL = "https://pomerico.pl";
export const EN_SITE_URL = "https://pomerico.com";

/** "/o-nas" → "/o-nas/" (the root stays "/"). */
export function plPath(path: string): string {
  return path === "/" || path.endsWith("/") ? path : `${path}/`;
}

/** English counterpart of a Polish path, or undefined when there is none. */
export function enPathFor(pl: string): string | undefined {
  const bare = pl !== "/" && pl.endsWith("/") ? pl.slice(0, -1) : pl;
  return ROUTES.find(([p]) => p === bare)?.[1];
}

/**
 * `alternates` for a page's metadata: canonical Polish URL (with trailing
 * slash) plus hreflang links to the English page on pomerico.com.
 */
export function plAlternates(pl: string): NonNullable<Metadata["alternates"]> {
  const canonical = plPath(pl);
  const en = enPathFor(pl);
  return {
    canonical,
    languages: {
      pl: `${PL_SITE_URL}${canonical}`,
      ...(en
        ? { en: `${EN_SITE_URL}${en === "/" ? "" : en}`, "x-default": `${EN_SITE_URL}${en === "/" ? "" : en}` }
        : {}),
    },
  };
}
