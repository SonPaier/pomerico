import type { IndustryPageData } from "@pomerico/content";
import { aiInYourBackOffice } from "./shared-sections";

export const data: IndustryPageData = {
  slug: "information-technology",
  title: "Technologie informatyczne",
  metaDescription:
    "Pomerico dostarcza ekspertów i dedykowane zespoły IT w modelach body leasingu, RPO i outsourcingu – rozwiązania dopasowane do potrzeb firm globalnych.",
  hero: {
    heading: "Outsourcing IT",
    description:
      "<p><strong>Pomerico dostarcza ekspertów i dedykowane zespoły IT w modelach body leasingu, RPO i outsourcingu – z rozwiązaniami dopasowanymi do potrzeb firm działających globalnie.</strong></p><p>Specjalizujemy się w Big Data, AI, DevOps, wsparciu IT i tworzeniu oprogramowania. Pomagamy firmom szybko skalować projekty, uzupełniać luki kompetencyjne i skracać czas realizacji. Nasze zespoły mają nie tylko wysokie kompetencje techniczne, ale też w pełni integrują się z Twoimi procesami, co zapewnia płynną współpracę i realny wpływ na wyniki.</p><p>Niezależnie od tego, czy potrzebujesz w pełni dedykowanego zespołu, specjalistów na żądanie, czy rozwiązania hybrydowego, Pomerico zapewnia szybkość, niezawodność i doskonałość operacyjną – a Twoja organizacja może skupić się na inicjatywach strategicznych i innowacjach.</p>",
    iconList: [
      { bold: "Elastyczne skalowanie zespołów IT –", text: "szybko wdrażaj specjalistów IT zgodnie z potrzebami projektu, bez opóźnień związanych z rekrutacją wewnętrzną." },
      { bold: "Szybsza realizacja projektów –", text: "skróć time-to-market dzięki ekspertom w Big Data, AI, DevOps i tworzeniu oprogramowania." },
      { bold: "Niezawodne, zintegrowane operacje IT –", text: "starannie zweryfikowane i zarządzane zespoły IT gwarantują płynną integrację, zgodność z przepisami i stałą wydajność." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing IT", description: "Programiści, inżynierowie, analitycy i specjaliści DevOps na żądanie – do projektów i transformacji. Szybka wymiana osób na stanowisku i brak ryzyka rekrutacyjnego. Pełne wsparcie HR, prawne i płacowe." },
    { icon: "/images/icon-gears-comprehensive-support.png", heading: "Body leasing / staff augmentation", description: "Błyskawicznie rozbuduj zespół technologiczny o zweryfikowanych specjalistów, którzy pracują bezpośrednio z Twoim zespołem produktowym lub delivery. Płynna integracja z Twoimi procesami. Elastyczna współpraca – krótko- lub długoterminowa. Najskuteczniejsze przy szczytach obciążenia i skalowaniu." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Outsourcing IT (zespoły zarządzane)", description: "W pełni zarządzane zespoły developerskie, wsparcia, automatyzacji lub danych, pracujące zdalnie lub stacjonarnie w Polsce. Przewidywalne koszty miesięczne. Liderzy zespołów i realizacja oparta na KPI. Praca zdalna, hybrydowa lub stacjonarna." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Usługi rekrutacyjne / RPO", description: "Budujemy zespoły IT z wykorzystaniem direct search, profilowania behawioralnego i pogłębionej weryfikacji technicznej. Dostęp do pasywnych kandydatów na poziomie senior. Weryfikacja techniczna w cenie. 92% skuteczności rekrutacji." },
    { icon: "/images/icon-gears-system-integration.png", heading: "EOR / EOR + On Site", description: "Zatrudniaj specjalistów IT w Polsce bez zakładania lokalnej spółki. Pełne, zgodne z prawem zatrudnienie w Polsce. Płace, benefity i compliance po naszej stronie. Idealne przy ekspansji w UE i zespołach pilotażowych." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Nearshoring w Polsce", description: "Buduj całe zespoły IT w Polsce – jakość na poziomie UE przy niższych kosztach. Koszty operacyjne niższe o 30–40%. Programiści, DevOps, Data, QA, Cloud. W pełni zarządzane przez Pomerico." },
  ],
  extraSections: [aiInYourBackOffice],
  tagline: {
    heading: "Wzmacniamy zespoły IT. Przyspieszamy wyniki. Dostarczamy realny efekt.",
    description: "Szybkie wdrożenie, stabilne zespoły i przewidywalne koszty – Twoje projekty IT przyspieszają bez ryzyka.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Zaczynamy od poznania Twoich celów biznesowych, zakresu projektu, struktury zespołu, technologii, harmonogramu i priorytetów rekrutacyjnych. Otrzymujesz przejrzystą mapę drogową z rekomendowanymi rolami, przewidywaną dostępnością kandydatów, kosztami i modelami współpracy (EOR, kontraktowanie, zatrudnienie na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Pomerico przygotowuje dopasowany plan pozyskania kandydatów na Twoje stanowiska. Określamy: wymagane kompetencje i poziom doświadczenia, wskaźniki sukcesu dla każdej roli, oczekiwania behawioralne i kulturowe, stos technologiczny i potrzeby projektowe." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Wspólnie wybieramy strukturę dopasowaną do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez lokalnej spółki\nKontraktowanie / staff augmentation – maksymalna elastyczność\nRekrutacja stała – budowa zespołu na lata\nModel hybrydowy – połączenie modeli dla optymalnego kosztu i stabilności.\n\nWszystkie kwestie prawne, płacowe i compliance bierze na siebie Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Koordynujemy wszystkie formalności. Twój zespół nearshore staje się w pełni operacyjny i zintegrowany z Twoimi procesami, narzędziami, rytuałami i stylem komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i operacyjne", description: "Twój zespół skupia się na realizacji zadań – my zajmujemy się całą resztą." },
      { number: "06.", heading: "Skalowanie zespołu", description: "Wraz z rozwojem Twojej działalności Pomerico szybko rozbudowuje zespół nearshore – niezależnie od tego, czy potrzebujesz jednego dodatkowego specjalisty, całego zespołu, czy rozbudowy kilku działów. Skalowanie przebiega płynnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
    ],
  },
  testimonials: [
    {
      quote: "W Datumo specjalizujemy się w obszarze Big Data i chmury, świadcząc usługi dla renomowanych firm amerykańskich, m.in. z Nowego Jorku. Z przyjemnością potwierdzamy naszą współpracę z Pomerico Group jako dostawcą usług outsourcingowych. Głównym celem współpracy była poprawa wskaźników w obszarach takich jak rekrutacja, sourcing i ogólna efektywność pracy. Pomerico Group wyróżnia się wiedzą z zakresu HR i kultury organizacyjnej. Nasze doświadczenia potwierdzają, że Pomerico Group to nie tylko ekspert, ale także rzetelny partner, który rozumie wyzwania związane z funkcjonowaniem organizacji.",
      author: "Julia Kasparek-Guzik",
      role: "Dyrektor operacyjna",
      company: "Datumo",
      companyLogo: "/images/datumo-logo-trimmed.webp",
    },
  ],
};
