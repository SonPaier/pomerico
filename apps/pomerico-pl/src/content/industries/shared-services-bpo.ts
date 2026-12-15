import type { IndustryPageData } from "@pomerico/content";

export const data: IndustryPageData = {
  slug: "shared-services-bpo",
  title: "Centra usług wspólnych / BPO",
  metaDescription:
    "Pomerico pomaga centrom SSC i BPO budować stabilne zespoły i sprawnie skalować operacje: EOR, płace, outsourcing HR i pełna obsługa back office.",
  hero: {
    heading: "Outsourcing dla centrów usług wspólnych i BPO",
    description:
      "<p>Od 2015 roku pomagamy organizacjom SSC i BPO w Polsce i w całej Europie budować stabilne zespoły i efektywnie skalować operacje. Nasze know-how i doświadczenie sprawiają, że jesteśmy partnerem pierwszego wyboru dla firm, które oczekują przewidywalnych kosztów, zgodności z przepisami i skalowalności.</p><p>Pomerico specjalizuje się w budowaniu zespołów SSC/BPO w Polsce i zarządzaniu nimi. Zapewniamy EOR, obsługę płac, outsourcing HR i pełne zarządzanie back office zgodnie ze standardami międzynarodowymi. Nasze strategie rekrutacji i retencji pozwalają utrzymać rotację pracowników w pierwszym roku na poziomie 0–7% – znacznie poniżej średniej rynkowej.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie wewnętrzne –", text: "Pomerico zarządza płacami, HR i back office, dzięki czemu Twoje zespoły mogą skupić się na kluczowej działalności." },
      { bold: "Szybsze efekty operacyjne –", text: "sprawnie uruchamiane zespoły SSC/BPO zapewniają płynne skalowanie, efektywność i terminową realizację projektów." },
      { bold: "Niezawodne wyniki –", text: "stabilne, w pełni przeszkolone zespoły z minimalną rotacją gwarantują powtarzalną, wysoką jakość." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutacja specjalistów niedostępnych na tradycyjnych portalach z ogłoszeniami. Direct search i Assessment Center dopasowane do potrzeb SSC/BPO. Szybkie skalowanie zespołów projektowych i operacyjnych." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing / staff augmentation", description: "Dedykowani eksperci wspierający projekty SSC oraz funkcje IT, finansowe i operacyjne. Elastyczne obsadzanie stanowisk zgodnie z zapotrzebowaniem, harmonogramem projektów lub inicjatywami specjalnymi." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Zatrudniaj pracowników w pełni legalnie, bez zakładania lokalnej spółki w Polsce. Przejmujemy wszystkie obowiązki kadrowe, płacowe i związane z compliance – również dla zespołów międzynarodowych." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Doradztwo przy uruchamianiu działalności SSC lub BPO w Polsce. Wsparcie prawne, kadrowe, płacowe i operacyjne na starcie, które zapewnia zgodność z przepisami i szybkie wdrożenie." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Outsourcing i doradztwo HR", description: "Kompleksowe zarządzanie HR, płacami i administracją benefitów. Wsparcie w zatrudnianiu specjalistów, liderów zespołów i personelu operacyjnego. Czasowe wsparcie HR i doradztwo strategiczne w zakresie optymalizacji wydajności zespołów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "BPO – outsourcing procesów biznesowych", description: "Outsourcing procesów administracyjnych i operacyjnych: HR, płace, księgowość, raportowanie i controlling. Zarządzanie back office, dzięki któremu zespoły SSC mogą skupić się na kluczowej działalności." },
  ],
  benefits: [
    { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "Efektywność operacyjna", description: "Usprawnione procesy HR, płacowe i back office, dzięki którym Twoje zespoły skupiają się na kluczowych zadaniach." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Szybkie skalowanie", description: "Błyskawicznie rozbudowuj zespoły SSC/BPO o w pełni zintegrowanych specjalistów, zgodnie z potrzebami projektów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Optymalizacja kosztów", description: "Niższe koszty stałe i zoptymalizowane koszty operacyjne przy zachowaniu wysokiej jakości usług." },
    { icon: "/images/icon-gears-operations-management.png", heading: "Przewidywalne rezultaty", description: "Niska rotacja, w pełni przeszkolone zespoły i powtarzalna jakość realizacji gwarantują przewidywalne wyniki." },
  ],
  extraSections: [
    {
      heading: "Transformacja AI w centrach usług wspólnych",
      paragraphs: [
        "Jeśli Twoje centrum ma już narzędzia AI, a codzienna praca w AP, AR czy raportowaniu wygląda tak samo jak wcześniej, zaczynamy od procesu: opisujemy go, uzgadniamy jeden sposób pracy, szacujemy, gdzie AI pomoże, i prowadzimy pilotaż w Twoich systemach. Jeśli zmiana wymaga dodatkowych rąk do pracy, możemy zapewnić dodatkowe osoby do obsługi procesu, dopóki Twój zespół się nie dostosuje.",
      ],
      link: { label: "Zobacz transformację AI", href: "/uslugi/transformacja-ai/" },
    },
  ],
  tagline: {
    heading: "Z Pomerico SSC i BPO stają się proste",
    description: "Skup się na swoim biznesie, a resztą zajmiemy się my – rzetelne zespoły SSC/BPO gotowe do pracy od pierwszego dnia.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Rozpoznanie i ocena potrzeb", description: "Analizujemy Twoje potrzeby operacyjne, wymagania kadrowe i cele strategiczne, aby zaprojektować rozwiązanie SSC/BPO szyte na miarę." },
      { number: "02.", heading: "Oferta i projekt rozwiązania", description: "Określamy zakres, rezultaty i strukturę zespołu – w zgodzie z Twoimi celami biznesowymi." },
      { number: "03.", heading: "Rekrutacja i budowa zespołu", description: "Pozyskujemy, weryfikujemy i wdrażamy specjalistów, dbając o właściwe kompetencje, doświadczenie i dopasowanie kulturowe." },
      { number: "04.", heading: "Onboarding i integracja", description: "Zespoły zostają w pełni zintegrowane z Twoimi procesami, systemami i sposobem pracy, co zapewnia płynną współpracę." },
      { number: "05.", heading: "Zarządzanie operacyjne i wsparcie", description: "Pomerico zajmuje się HR, płacami, compliance i bieżącymi operacjami, monitorując KPI i wyniki." },
      { number: "06.", heading: "Ciągła optymalizacja i raportowanie", description: "Regularnie raportujemy wyniki, dostosowujemy wielkość zespołu lub zakres ról i stale podnosimy efektywność oraz jakość." },
    ],
  },
  testimonials: [
    {
      quote: "Mimo ponad 30 lat doświadczenia zawodowego w branży IT szkolenie prowadzone przez Pomerico Group okazało się dla mnie niezwykle interesujące i wartościowe, a co najważniejsze – starannie przygotowane.",
      author: "Zenon Ruta",
      role: "Infrastructure Operations Expert",
      company: "Nordea",
    },
  ],
};
