import type { NavLink, NavItem } from "@pomerico/content";

// Adresy podstron odpowiadają strukturze pomerico.com – polskie wersje
// podstron powstaną pod tymi samymi ścieżkami.

// ── Menu główne (nagłówek) ───────────────────────────────

export const mainNav: NavItem[] = [
  { label: "Strona główna", href: "/" },
  { label: "O nas", href: "/o-nas/" },
  {
    label: "Usługi",
    href: "/uslugi/",
    children: [
      { label: "Transformacja AI", href: "/uslugi/transformacja-ai/" },
      { label: "BPO – outsourcing procesów biznesowych", href: "/uslugi/bpo/" },
      { label: "Outsourcing finansów i kontraktowanie", href: "/uslugi/outsourcing-finansow-i-ksiegowosci/" },
      { label: "Nearshoring w Polsce", href: "/uslugi/nearshoring/" },
      { label: "Wejście na rynek polski", href: "/uslugi/wejscie-na-rynek-polski/" },
      { label: "Doradztwo biznesowe / podatki i prawo", href: "/oferta/consulting-biznesowy/" },
      { label: "Usługi rekrutacyjne / RPO", href: "/oferta/agencja-rekrutacyjna/" },
      { label: "Outsourcing i doradztwo HR", href: "/oferta/hr-outsourcing/" },
      { label: "EOR + On Site", href: "/uslugi/eor-on-site/" },
      { label: "EOR – Employer of Record", href: "/uslugi/eor/" },
      { label: "Body leasing / staff augmentation", href: "/uslugi/wynajem-specjalistow/" },
      { label: "PEO – Professional Employer Organization", href: "/uslugi/peo/" },
    ],
  },
  {
    label: "Branże",
    href: "/branze/",
    children: [
      { label: "Intralogistyka", href: "/branze/intralogistyka/" },
      { label: "Bankowość i ubezpieczenia", href: "/branze/bankowosc-i-ubezpieczenia/" },
      { label: "Produkcja i przemysł", href: "/branze/produkcja/" },
      { label: "Centra usług wspólnych / BPO", href: "/branze/centra-uslug-wspolnych-ssc/" },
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
  { label: "Transformacja AI", href: "/uslugi/transformacja-ai/" },
  { label: "Nearshoring w Polsce", href: "/uslugi/nearshoring/" },
  { label: "Doradztwo biznesowe / podatki i prawo", href: "/oferta/consulting-biznesowy/" },
  { label: "Wejście na rynek polski", href: "/uslugi/wejscie-na-rynek-polski/" },
  { label: "Usługi rekrutacyjne / RPO", href: "/oferta/agencja-rekrutacyjna/" },
  { label: "EOR + On-Site", href: "/uslugi/eor-on-site/" },
  { label: "EOR – Employer of Record", href: "/uslugi/eor/" },
  { label: "Outsourcing i doradztwo HR", href: "/oferta/hr-outsourcing/" },
  { label: "Body leasing / staff augmentation", href: "/uslugi/wynajem-specjalistow/" },
  { label: "PEO – Professional Employer Organization", href: "/uslugi/peo/" },
  { label: "Outsourcing finansów i kontraktowanie", href: "/uslugi/outsourcing-finansow-i-ksiegowosci/" },
  { label: "BPO – outsourcing procesów biznesowych", href: "/uslugi/bpo/" },
];

export const footerIndustryLinks: NavLink[] = [
  { label: "Intralogistyka", href: "/branze/intralogistyka/" },
  { label: "Bankowość i ubezpieczenia", href: "/branze/bankowosc-i-ubezpieczenia/" },
  { label: "Produkcja i przemysł", href: "/branze/produkcja/" },
  { label: "Centra usług wspólnych / BPO", href: "/branze/centra-uslug-wspolnych-ssc/" },
];
