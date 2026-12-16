import type { CaseStudyCard } from "@pomerico/content";

// Wszystkie case studies (kolejność jak na pomerico.com). Strona główna pokazuje pierwsze 4.
// Strony szczegółowe: src/content/case-study-pages/*.ts

export const caseStudiesListingHero = {
  heading: "Case studies – outsourcing i rekrutacja w Polsce",
  description:
    "Zobacz, jak Pomerico pomaga firmom z całej Europy budować wydajne zespoły, wchodzić na nowe rynki i zmieniać sposób działania HR. Każde case study opisuje, jak pracowaliśmy i jakie efekty osiągnęliśmy.",
  iconList: [] as { bold?: string; text: string }[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allCaseStudyCards: CaseStudyCard[] = [
  {
    slug: "hedepy",
    title: "Jak Hedepy bez komplikacji weszło na rynek polski z Pomerico",
    industry: "Opieka zdrowotna / terapia online",
    summary:
      "Czeska platforma terapii online Hedepy planowała wejście na rynek polski. Pomerico pomogło w EOR oraz w sprawach prawnych, podatkowych i operacyjnych.",
    image: "/images/hedepy-case-study-logo.jpg",
  },
  {
    slug: "transformacja-hr-datumo",
    title: "Transformacja HR w Datumo: ponad 17 etapów zmian",
    industry: "Technologie",
    industries: ["information-technology"],
    summary:
      "Pomerico przeprowadziło dla Datumo transformację HR obejmującą ponad 17 etapów: systemy rekrutacji, employer branding, projektowanie struktury organizacyjnej i wskaźniki efektywności.",
    image: "/images/datumo-case-study-logo.jpg",
  },
  {
    slug: "country-sales-manager-kardex",
    title: "Rekrutacja lidera sprzedaży na potrzeby ekspansji rynkowej",
    industry: "Intralogistyka / automatyzacja magazynów",
    industries: ["intralogistics"],
    summary:
      "Kardex zlecił Pomerico rekrutację na kluczowe stanowisko Country Sales Managera. Prowadziliśmy ją jako uporządkowany proces executive search.",
    image: "/images/kardex-logo.png",
  },
  {
    slug: "60-zatrudnien-1600-aplikacji",
    title: "60 zatrudnionych, 1600 aplikacji, 40 000 osób w zasięgu",
    industry: "Przetwórstwo spożywcze / produkcja",
    industries: ["manufacturing-industry"],
    summary:
      "Babord VAP powierzył Pomerico rekrutację 60 pracowników na nową linię produkcyjną. Pomogły w tym współpraca z lokalną społecznością i nieszablonowy sourcing w terenie.",
    image: "/images/babord-case-study-logo.png",
  },
  {
    slug: "ekspert-kontroli-jakosci",
    title: "Jak w kilka tygodni pozyskaliśmy eksperta ds. kontroli jakości",
    industry: "Budownictwo przemysłowe",
    industries: ["manufacturing-industry"],
    summary:
      "Po tym, jak cztery agencje odmówiły realizacji zlecenia, Pomerico w ciągu kilku tygodni zrekrutowało Quality Control Managera dla Joong Won Poland.",
    image: "/images/joong-won-poland-logo.png",
  },
  {
    slug: "zespol-utrzymania-ruchu-magazyn",
    title: "Budowa interdyscyplinarnego zespołu utrzymania ruchu dla zautomatyzowanego magazynu",
    industry: "Intralogistyka / magazynowanie",
    industries: ["intralogistics"],
    summary:
      "SSI Schaefer powierzył Pomerico zbudowanie od zera 35-osobowego zespołu utrzymania ruchu w zaledwie 3 miesiące – w czasie o połowę krótszym od planowanego.",
    image: "/images/ssi-schaefer-case-study-logo.png",
  },
  {
    slug: "sukcesja-lidera-sieci-serwisowej",
    title:
      "Jak Pomerico znalazło właściwego lidera sieci serwisowej i pomogło przeprowadzić sukcesję",
    industry: "Chłodnictwo transportowe / motoryzacja",
    industries: ["manufacturing-industry"],
    summary:
      "Pomerico zrekrutowało Service Network Managera dla Apex Thermo King w wieloetapowym procesie executive search. Dzięki temu sukcesja na stanowisko Service Directora przebiegła płynnie.",
    image: "/images/thermo-king-case-study-logo.png",
  },
];

export const homepageCaseStudyCards: CaseStudyCard[] = allCaseStudyCards.slice(0, 4);
