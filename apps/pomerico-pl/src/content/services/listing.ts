import type { ServiceCard, IconListItem } from "@pomerico/content";
import { aiTransformationCard } from "./ai-transformation";

export const servicesListingHero = {
  heading: "Usługi outsourcingowe w Polsce",
  description:
    "W Pomerico pomagamy firmom z całej Europy budować wydajne zespoły, usprawniać operacje i w pełni wykorzystywać potencjał wzrostu. Nasze usługi outsourcingowe odpowiadają na realne wyzwania biznesowe – od skalowania zespołów i poprawy efektywności operacyjnej po zapewnienie zgodności z przepisami i wsparcie transformacji AI.",
  iconList: [
    { bold: "Szybsza i sprawniejsza", text: "realizacja kluczowych procesów biznesowych" },
    { bold: "Mniejsza złożoność", text: "operacyjna i mniejsze obciążenie administracyjne" },
    { bold: "Dostęp", text: "do najlepszych specjalistów z wielu dziedzin" },
    { bold: "Zgodność z regulacjami", text: "i przepisami prawa" },
    { bold: "Długoterminowa skalowalność", text: "i odporność działalności firmy" },
  ] satisfies IconListItem[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allServiceCards: ServiceCard[] = [
  aiTransformationCard,
  { icon: "/images/icon-target-bpo-outsourcing.png", heading: "BPO – outsourcing procesów biznesowych", description: "Przejmujemy kompletne procesy biznesowe, dzięki czemu możesz skupić się na kluczowej strategii. Od operacji back office po obsługę klienta – nasze zespoły zapewniają mierzalny wzrost efektywności.", href: "/uslugi/bpo/" },
  { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "PEO – Professional Employer Organization", description: "Dziel się obowiązkami pracodawcy, zachowując pełną kontrolę operacyjną. Zajmujemy się płacami, benefitami i zgodnością z przepisami, a Ty możesz skupić się na zarządzaniu zespołem.", href: "/uslugi/peo/" },
  { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Outsourcing finansów i księgowości", description: "Zoptymalizowane operacje finansowe, niezawodna zgodność z przepisami i rzetelne raportowanie. Zapewniamy wykwalifikowanych specjalistów finansowych, którzy włączają się w Twoje procesy i szybciej dostarczają wyniki.", href: "/uslugi/outsourcing-finansow-i-ksiegowosci/" },
  { icon: "/images/icon-gears-recruitment-process.png", heading: "Body leasing / staff augmentation", description: "Elastycznie powiększaj zespół o sprawdzonych specjalistów, bez długoterminowych zobowiązań. Zyskaj szybki dostęp do ekspertów, którzy płynnie włączają się w Twoją obecną strukturę.", href: "/uslugi/wynajem-specjalistow/" },
  { icon: "/images/icon-hr-team-search.png", heading: "Outsourcing i doradztwo HR", description: "Strategiczne wsparcie HR – od rekrutacji, przez utrzymanie pracowników, po rozwój organizacji. Projektujemy i wdrażamy rozwiązania HR dopasowane do etapu rozwoju Twojej firmy.", href: "/oferta/hr-outsourcing/" },
  { icon: "/images/icon-magnifier-security-verification.png", heading: "EOR – Employer of Record", description: "Zatrudniaj legalnie w Polsce bez zakładania lokalnej spółki. Zajmujemy się umowami, płacami, podatkami i pełną zgodnością z przepisami, dzięki czemu możesz od razu wdrażać nowych pracowników.", href: "/uslugi/eor/" },
  { icon: "/images/icon-handshake-partnership.png", heading: "EOR + On Site", description: "Employer of Record w połączeniu ze stałym zarządzaniem i koordynacją na miejscu. Dbamy o to, aby Twoje zespoły zdalne działały tak sprawnie jak działy wewnętrzne.", href: "/uslugi/eor-on-site/" },
  { icon: "/images/icon-puzzle-team-integration.png", heading: "Usługi rekrutacyjne / RPO", description: "Pełny proces rekrutacji prowadzony przez doświadczonych specjalistów HR. Od sourcingu i selekcji po zatrudnienie – szybko dostarczamy wykwalifikowanych kandydatów.", href: "/oferta/agencja-rekrutacyjna/" },
  { icon: "/images/icon-globe-international-expansion.png", heading: "Wejście na rynek polski", description: "Uruchom działalność w Polsce z eksperckim wsparciem prawnym, podatkowym i kadrowym. Prowadzimy Cię przez każdy etap – od założenia spółki po zatrudnienie pierwszego lokalnego zespołu.", href: "/uslugi/wejscie-na-rynek-polski/" },
  { icon: "/images/icon-wrench-reduced-turnover.png", heading: "Doradztwo biznesowe / podatki i prawo", description: "Eksperckie doradztwo w zakresie polskich przepisów podatkowych, zgodności z prawem i strategii biznesowej. Pomagamy firmom międzynarodowym pewnie poruszać się w polskim otoczeniu regulacyjnym.", href: "/oferta/consulting-biznesowy/" },
  { icon: "/images/icon-workflow-process-automation.png", heading: "Nearshoring w Polsce", description: "Wykorzystaj wykwalifikowane kadry w Polsce i lokalizację w UE do efektywnego kosztowo nearshoringu. Budujemy zespoły pracujące wyłącznie dla Ciebie w Twojej strefie czasowej i zarządzamy nimi.", href: "/uslugi/nearshoring/" },
];
