import type { ServiceCard, IconListItem } from "@pomerico/content";
import { aiTransformationCard } from "./ai-transformation";

export const servicesListingHero = {
  heading: "Usługi outsourcingowe w Polsce",
  description:
    "W Pomerico pomagamy firmom z całej Europy budować wydajne zespoły, usprawniać operacje i w pełni wykorzystywać potencjał wzrostu. Nasze kompleksowe usługi odpowiadają na realne wyzwania biznesowe – od skalowania zespołów i poprawy efektywności operacyjnej po zapewnienie zgodności z przepisami i wsparcie transformacji AI.",
  iconList: [
    { bold: "Szybsza i sprawniejsza", text: "realizacja kluczowych procesów biznesowych" },
    { bold: "Mniejsza złożoność", text: "operacyjna i obciążenie administracyjne" },
    { bold: "Dostęp do najlepszych", text: "specjalistów z wielu dziedzin" },
    { bold: "Zgodność z przepisami", text: "prawa i regulacjami" },
    { bold: "Długoterminowa skalowalność", text: "i odporność działalności biznesowej" },
  ] satisfies IconListItem[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allServiceCards: ServiceCard[] = [
  aiTransformationCard,
  { icon: "/images/icon-target-bpo-outsourcing.png", heading: "BPO – outsourcing procesów biznesowych", description: "Przejmujemy całe procesy biznesowe, abyś mógł skupić się na kluczowej strategii. Od operacji back office po obsługę klienta – nasze zespoły zapewniają mierzalny wzrost efektywności.", href: "/oferta/outsourcing-procesow-biznesowych-bpo/" },
  { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "PEO – Professional Employer Organization", description: "Dzielisz obowiązki pracodawcy, zachowując pełną kontrolę operacyjną. Zajmujemy się płacami, benefitami i zgodnością z przepisami, a Ty zarządzasz swoim zespołem.", href: "/oferta/peo/" },
  { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Outsourcing finansów i kontraktowanie", description: "Uporządkowane operacje finansowe z zachowaniem zgodności z przepisami i rzetelnym raportowaniem. Zapewniamy wykwalifikowanych specjalistów finansowych, którzy wpisują się w Twoje procesy i szybciej dostarczają wyniki.", href: "/oferta/outsourcing-finansow/" },
  { icon: "/images/icon-gears-recruitment-process.png", heading: "Body leasing / staff augmentation", description: "Elastycznie skaluj zespół dzięki zweryfikowanym specjalistom, bez długoterminowych zobowiązań. Szybko zyskujesz ekspertów, którzy płynnie dołączają do Twojej struktury.", href: "/oferta/body-leasing/" },
  { icon: "/images/icon-hr-team-search.png", heading: "Outsourcing i doradztwo HR", description: "Strategiczne wsparcie HR – od rekrutacji po retencję i rozwój organizacji. Projektujemy i wdrażamy rozwiązania HR dopasowane do etapu rozwoju Twojej firmy.", href: "/oferta/hr-outsourcing/" },
  { icon: "/images/icon-magnifier-security-verification.png", heading: "EOR – Employer of Record", description: "Zatrudniaj legalnie w Polsce bez zakładania lokalnej spółki. Zajmujemy się umowami, płacami, podatkami i pełną zgodnością z przepisami, abyś mógł od razu wdrażać nowych pracowników.", href: "/oferta/employer-of-record-eor/" },
  { icon: "/images/icon-handshake-partnership.png", heading: "EOR + On Site", description: "Employer of Record połączony z dedykowanym zarządzaniem i koordynacją na miejscu. Dbamy o to, by Twoje zespoły zdalne działały równie sprawnie jak działy wewnętrzne.", href: "/oferta/eor-on-site/" },
  { icon: "/images/icon-puzzle-team-integration.png", heading: "Usługi rekrutacyjne / RPO", description: "Rekrutacja end-to-end prowadzona przez doświadczonych specjalistów HR. Od sourcingu i selekcji po zatrudnienie – szybko dostarczamy wykwalifikowanych kandydatów.", href: "/oferta/agencja-rekrutacyjna/" },
  { icon: "/images/icon-folders-document-management.png", heading: "Kontraktowanie IT", description: "Zyskaj dostęp do wykwalifikowanych specjalistów IT do projektów lub stałej współpracy. Pozyskujemy programistów, inżynierów i tech leadów we wszystkich głównych technologiach.", href: "/oferta/it-contracting/" },
  { icon: "/images/icon-globe-international-expansion.png", heading: "Wejście na rynek polski", description: "Uruchom działalność w Polsce z eksperckim wsparciem prawnym, podatkowym i kadrowym. Prowadzimy Cię przez każdy etap – od założenia spółki po zatrudnienie pierwszego lokalnego zespołu.", href: "/oferta/wejscie-na-rynek-polski/" },
  { icon: "/images/icon-wrench-reduced-turnover.png", heading: "Doradztwo biznesowe / podatki i prawo", description: "Eksperckie doradztwo w zakresie polskich przepisów podatkowych, zgodności prawnej i strategii biznesowej. Pomagamy firmom międzynarodowym pewnie poruszać się w polskim otoczeniu regulacyjnym.", href: "/oferta/consulting-biznesowy/" },
  { icon: "/images/icon-workflow-process-automation.png", heading: "Nearshoring w Polsce", description: "Wykorzystaj wykwalifikowane kadry w Polsce i lokalizację w UE do efektywnego kosztowo nearshoringu. Budujemy dedykowane zespoły pracujące w Twojej strefie czasowej i zarządzamy nimi.", href: "/oferta/nearshoring-w-polsce/" },
];
