import type { CaseStudyCard } from "@pomerico/content";

// Wszystkie case studies (kolejność jak na pomerico.com). Strona główna pokazuje pierwsze 4.
// Strony szczegółowe: src/content/case-study-pages/*.ts

export const caseStudiesListingHero = {
  heading: "Case studies – outsourcing i rekrutacja w Polsce",
  description:
    "Zobacz, jak Pomerico pomaga firmom w całej Europie budować wydajne zespoły, wchodzić na nowe rynki i przekształcać działy HR. Każde case study pokazuje nasze praktyczne podejście i mierzalne efekty.",
  iconList: [] as { bold?: string; text: string }[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allCaseStudyCards: CaseStudyCard[] = [
  {
    slug: "hedepy",
    title: "Wejście na rynek bez komplikacji: płynny start Hedepy w Polsce z Pomerico",
    industry: "Opieka zdrowotna / terapia online",
    summary:
      "Czeska platforma terapii online Hedepy planowała ekspansję na rynek polski. Pomerico zapewniło pełne wsparcie w zakresie EOR, prawa, podatków i operacji.",
    image: "/images/hedepy-case-study-logo.jpg",
  },
  {
    slug: "transformacja-hr-datumo",
    title: "Transformacja HR w Datumo: kompleksowy projekt strategiczny",
    industry: "Technologie",
    industries: ["information-technology"],
    summary:
      "Pomerico przeprowadziło dla Datumo transformację HR obejmującą ponad 17 etapów: systemy rekrutacji, employer branding, projektowanie organizacji i wskaźniki efektywności.",
    image: "/images/datumo-case-study-logo.jpg",
  },
  {
    slug: "country-sales-manager-kardex",
    title: "Rekrutacja strategicznego lidera sprzedaży na potrzeby ekspansji rynkowej",
    industry: "Intralogistyka / automatyzacja magazynów",
    industries: ["intralogistics"],
    summary:
      "Kardex zwrócił się do Pomerico ze zleceniem o strategicznym znaczeniu – rekrutacją Country Sales Managera w ramach uporządkowanego procesu executive search.",
    image: "/images/kardex-logo.png",
  },
  {
    slug: "60-zatrudnien-1600-aplikacji",
    title: "60 zatrudnionych, 1600 aplikacji, 40 000 osób w zasięgu",
    industry: "Przetwórstwo spożywcze / produkcja",
    industries: ["manufacturing-industry"],
    summary:
      "Babord VAP powierzył Pomerico rekrutację 60 pracowników na nową linię produkcyjną, stawiając na zaangażowanie lokalnej społeczności i kreatywny sourcing w terenie.",
    image: "/images/babord-case-study-logo.png",
  },
  {
    slug: "ekspert-kontroli-jakosci",
    title: "Jak w zaledwie kilka tygodni pozyskaliśmy eksperta ds. kontroli jakości",
    industry: "Budownictwo przemysłowe",
    industries: ["manufacturing-industry"],
    summary:
      "Po tym, jak cztery agencje odrzuciły zlecenie, Pomerico w ciągu kilku tygodni zrekrutowało Quality Control Managera dla Joong Won Poland.",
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
      "Jak Pomerico zapewniło udaną sukcesję i zatrudniło idealnego lidera sieci serwisowej",
    industry: "Chłodnictwo transportowe / motoryzacja",
    industries: ["manufacturing-industry"],
    summary:
      "Pomerico zrekrutowało Service Network Managera dla Apex Thermo King w wieloetapowym procesie executive search, umożliwiając płynną sukcesję na stanowisko Service Directora.",
    image: "/images/thermo-king-case-study-logo.png",
  },
];

export const homepageCaseStudyCards: CaseStudyCard[] = allCaseStudyCards.slice(0, 4);
