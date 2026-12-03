import type { NavLink, NavItem } from "@pomerico/content";

// Adresy podstron odpowiadają strukturze pomerico.com – polskie wersje
// podstron powstaną pod tymi samymi ścieżkami.

// ── Menu główne (nagłówek) ───────────────────────────────

export const mainNav: NavItem[] = [
  { label: "Strona główna", href: "/" },
  { label: "O nas", href: "/o-nas/" },
  {
    label: "Usługi",
    href: "/oferta/",
    children: [
      { label: "Transformacja AI", href: "/oferta/transformacja-ai/" },
      { label: "BPO – outsourcing procesów biznesowych", href: "/oferta/outsourcing-procesow-biznesowych-bpo/" },
      { label: "Outsourcing finansów i kontraktowanie", href: "/oferta/outsourcing-finansow/" },
      { label: "Nearshoring w Polsce", href: "/oferta/nearshoring-w-polsce/" },
      { label: "Wejście na rynek polski", href: "/oferta/wejscie-na-rynek-polski/" },
      { label: "Doradztwo biznesowe / podatki i prawo", href: "/oferta/consulting-biznesowy/" },
      { label: "Usługi rekrutacyjne / RPO", href: "/oferta/agencja-rekrutacyjna/" },
      { label: "Outsourcing i doradztwo HR", href: "/oferta/hr-outsourcing/" },
      { label: "EOR + On Site", href: "/oferta/eor-on-site/" },
      { label: "EOR – Employer of Record", href: "/oferta/employer-of-record-eor/" },
      { label: "Body leasing / staff augmentation", href: "/oferta/body-leasing/" },
      { label: "PEO – Professional Employer Organization", href: "/oferta/peo/" },
      { label: "Kontraktowanie IT", href: "/oferta/it-contracting/" },
    ],
  },
  {
    label: "Branże",
    href: "/branze/",
    children: [
      { label: "Intralogistyka", href: "/branze/intralogistyka/" },
      { label: "Bankowość i ubezpieczenia", href: "/branze/bankowosc-i-ubezpieczenia/" },
      { label: "Technologie informatyczne", href: "/branze/it/" },
      { label: "Produkcja i przemysł", href: "/branze/produkcja/" },
      { label: "Centra usług wspólnych / BPO", href: "/branze/centra-uslug-wspolnych-bpo/" },
    ],
  },
  { label: "Case studies", href: "/realizacje/" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Kontakt", href: "/kontakt/" },
];

// ── Stopka ───────────────────────────────────────────────

export const footerCompanyLinks: NavLink[] = [
  { label: "Strona główna", href: "/" },
  { label: "O nas", href: "/o-nas/" },
  { label: "Case studies", href: "/realizacje/" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Kontakt", href: "/kontakt/" },
  { label: "Polityka prywatności", href: "/polityka-prywatnosci/" },
  { label: "Klauzula informacyjna RODO", href: "/klauzula-informacyjna/" },
];

export const footerServiceLinks: NavLink[] = [
  { label: "Transformacja AI", href: "/oferta/transformacja-ai/" },
  { label: "Nearshoring w Polsce", href: "/oferta/nearshoring-w-polsce/" },
  { label: "Doradztwo biznesowe / podatki i prawo", href: "/oferta/consulting-biznesowy/" },
  { label: "Wejście na rynek polski", href: "/oferta/wejscie-na-rynek-polski/" },
  { label: "Kontraktowanie IT", href: "/oferta/it-contracting/" },
  { label: "Usługi rekrutacyjne / RPO", href: "/oferta/agencja-rekrutacyjna/" },
  { label: "EOR + On-Site", href: "/oferta/eor-on-site/" },
  { label: "EOR – Employer of Record", href: "/oferta/employer-of-record-eor/" },
  { label: "Outsourcing i doradztwo HR", href: "/oferta/hr-outsourcing/" },
  { label: "Body leasing / staff augmentation", href: "/oferta/body-leasing/" },
  { label: "PEO – Professional Employer Organization", href: "/oferta/peo/" },
  { label: "Outsourcing finansów i kontraktowanie", href: "/oferta/outsourcing-finansow/" },
  { label: "BPO – outsourcing procesów biznesowych", href: "/oferta/outsourcing-procesow-biznesowych-bpo/" },
];

export const footerIndustryLinks: NavLink[] = [
  { label: "Intralogistyka", href: "/branze/intralogistyka/" },
  { label: "Bankowość i ubezpieczenia", href: "/branze/bankowosc-i-ubezpieczenia/" },
  { label: "Technologie informatyczne", href: "/branze/it/" },
  { label: "Produkcja i przemysł", href: "/branze/produkcja/" },
  { label: "Centra usług wspólnych / BPO", href: "/branze/centra-uslug-wspolnych-bpo/" },
];
