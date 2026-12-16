import type { ServiceCard, IconListItem } from "@pomerico/content";
import { aiTransformationCard } from "./ai-transformation";

export const servicesListingHero = {
  heading: "Usługi outsourcingowe w Polsce",
  description:
    "Pomagamy firmom z całej Europy budować wydajne zespoły, usprawniać operacje i rosnąć. Zajmujemy się konkretnymi problemami biznesowymi: od powiększania zespołów i poprawy efektywności, przez zgodność z przepisami, po transformację AI.",
  iconList: [
    { bold: "Szybsze i sprawniejsze", text: "prowadzenie najważniejszych procesów biznesowych" },
    { bold: "Mniej komplikacji", text: "w operacjach i mniej pracy administracyjnej" },
    { bold: "Dostęp do najlepszych", text: "specjalistów z wielu dziedzin" },
    { bold: "Zgodność z przepisami", text: "prawa i regulacjami" },
    { bold: "Stabilny wzrost", text: "i odporność firmy na zmiany" },
  ] satisfies IconListItem[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allServiceCards: ServiceCard[] = [
  aiTransformationCard,
  { icon: "/images/icon-target-bpo-outsourcing.png", heading: "BPO – outsourcing procesów biznesowych", description: "Przejmujemy całe procesy biznesowe, a Ty skupiasz się na strategii. Od back office po obsługę klienta – nasze zespoły pracują wydajniej, a efekty da się zmierzyć.", href: "/uslugi/bpo/" },
  { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "PEO – Professional Employer Organization", description: "Dzielisz się z nami obowiązkami pracodawcy i zachowujesz pełną kontrolę operacyjną. My zajmujemy się płacami, benefitami i zgodnością z przepisami, a Ty zarządzasz zespołem.", href: "/uslugi/peo/" },
  { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Outsourcing finansów i kontraktowanie", description: "Uporządkowane finanse, zgodność z przepisami i rzetelne raporty. Dajemy Ci wykwalifikowanych specjalistów finansowych, którzy szybko wchodzą w Twoje procesy i szybciej dają wyniki.", href: "/uslugi/outsourcing-finansow-i-ksiegowosci/" },
  { icon: "/images/icon-gears-recruitment-process.png", heading: "Body leasing / staff augmentation", description: "Powiększasz zespół o sprawdzonych specjalistów wtedy, kiedy potrzebujesz, bez długoterminowych zobowiązań. Eksperci szybko dołączają do Twojego zespołu i od razu wchodzą w pracę.", href: "/uslugi/wynajem-specjalistow/" },
  { icon: "/images/icon-hr-team-search.png", heading: "Outsourcing i doradztwo HR", description: "Wspieramy HR od rekrutacji, przez utrzymanie pracowników, po rozwój organizacji. Projektujemy i wdrażamy rozwiązania HR dopasowane do etapu, na którym jest Twoja firma.", href: "/oferta/hr-outsourcing/" },
  { icon: "/images/icon-magnifier-security-verification.png", heading: "EOR – Employer of Record", description: "Zatrudniasz legalnie w Polsce bez zakładania spółki. My zajmujemy się umowami, płacami, podatkami i pełną zgodnością z przepisami, a Ty od razu wdrażasz nowych pracowników.", href: "/uslugi/eor/" },
  { icon: "/images/icon-handshake-partnership.png", heading: "EOR + On Site", description: "Employer of Record plus koordynator na miejscu, który zarządza zespołem. Dbamy o to, żeby Twoje zespoły zdalne pracowały tak sprawnie jak działy wewnętrzne.", href: "/uslugi/eor-on-site/" },
  { icon: "/images/icon-puzzle-team-integration.png", heading: "Usługi rekrutacyjne / RPO", description: "Doświadczeni specjaliści HR prowadzą całą rekrutację: od sourcingu i selekcji po zatrudnienie. Szybko znajdujemy wykwalifikowanych kandydatów.", href: "/oferta/agencja-rekrutacyjna/" },
  { icon: "/images/icon-globe-international-expansion.png", heading: "Wejście na rynek polski", description: "Pomagamy uruchomić działalność w Polsce: prawo, podatki i kadry. Prowadzimy Cię przez każdy etap – od założenia spółki po zatrudnienie pierwszego lokalnego zespołu.", href: "/uslugi/wejscie-na-rynek-polski/" },
  { icon: "/images/icon-wrench-reduced-turnover.png", heading: "Doradztwo biznesowe / podatki i prawo", description: "Doradzamy w sprawach polskich podatków, zgodności z prawem i strategii biznesowej. Pomagamy firmom międzynarodowym pewnie poruszać się w polskich przepisach.", href: "/oferta/consulting-biznesowy/" },
  { icon: "/images/icon-workflow-process-automation.png", heading: "Nearshoring w Polsce", description: "Nearshoring w Polsce to wykwalifikowani specjaliści, lokalizacja w UE i niższe koszty. Budujemy zespoły, które pracują tylko dla Ciebie i w Twojej strefie czasowej, i zarządzamy nimi.", href: "/uslugi/nearshoring/" },
];
