import type { IndustryPageData } from "@pomerico/content";

export const data: IndustryPageData = {
  slug: "shared-services-bpo",
  title: "Centra usług wspólnych / BPO",
  metaDescription:
    "Pomerico pomaga organizacjom SSC i BPO budować stabilne zespoły i sprawnie skalować operacje dzięki EOR, obsłudze płac, outsourcingowi HR i pełnemu zarządzaniu back office.",
  hero: {
    heading: "Outsourcing dla centrów usług wspólnych i BPO",
    description:
      "<p>Od 2015 roku pomagamy organizacjom SSC i BPO w Polsce i w całej Europie budować stabilne zespoły i sprawnie skalować operacje. Dzięki know-how i doświadczeniu jesteśmy partnerem pierwszego wyboru dla firm, którym zależy na przewidywalnych kosztach, zgodności z przepisami i skalowalności.</p><p>Pomerico specjalizuje się w budowaniu zespołów SSC/BPO w Polsce i zarządzaniu nimi. Zapewniamy EOR, obsługę płac, outsourcing HR i pełne zarządzanie back office zgodnie ze standardami międzynarodowymi. Dzięki naszym strategiom rekrutacji i utrzymania pracowników rotacja w pierwszym roku wynosi 0–7%, podczas gdy średnie rynkowe są znacznie wyższe.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie wewnętrzne –", text: "Pomerico zarządza płacami, HR i operacjami back office, dzięki czemu Twoje zespoły mogą skupić się na podstawowej działalności." },
      { bold: "Szybsze efekty operacyjne –", text: "szybko uruchamiane zespoły SSC/BPO zapewniają płynne skalowanie, wydajność i terminową realizację projektów." },
      { bold: "Niezawodne wyniki –", text: "stabilne, w pełni przeszkolone zespoły o minimalnej rotacji gwarantują powtarzalne rezultaty wysokiej jakości." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutacja specjalistów niedostępnych na tradycyjnych portalach z ogłoszeniami. Direct search i Assessment Center dopasowane do potrzeb SSC/BPO. Szybkie skalowanie zespołów projektowych i operacyjnych." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing / staff augmentation", description: "Eksperci przypisani do wsparcia projektów SSC oraz funkcji IT, finansowych i operacyjnych. Elastyczne obsadzanie stanowisk w zależności od zapotrzebowania, harmonogramu projektów lub inicjatyw specjalnych." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Zatrudniaj pracowników w pełni legalnie, bez zakładania lokalnej spółki w Polsce. Zarządzaj wszystkimi obowiązkami kadrowymi, płacowymi i związanymi ze zgodnością z przepisami – również w przypadku zespołów międzynarodowych." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Doradztwo przy uruchamianiu działalności SSC lub BPO w Polsce. Wsparcie w organizacji kwestii prawnych, kadrowych, płacowych i operacyjnych, które zapewnia zgodność z przepisami i szybki start." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Outsourcing i doradztwo HR", description: "Pełne zarządzanie HR, płacami i administracją benefitów pracowniczych. Wsparcie w zatrudnianiu specjalistów, liderów zespołów i personelu operacyjnego. Czasowe wsparcie HR i doradztwo strategiczne w optymalizacji wydajności zespołów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "BPO – outsourcing procesów biznesowych", description: "Outsourcing procesów administracyjnych i operacyjnych: HR, płace, księgowość, raportowanie i controlling. Zarządzanie back office, dzięki któremu zespoły SSC mogą skupić się na podstawowej działalności." },
  ],
  benefits: [
    { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "Efektywność operacyjna", description: "Usprawnij procesy HR, płacowe i back office, aby Twoje zespoły mogły skupić się na kluczowych zadaniach biznesowych." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Szybkie skalowanie", description: "Szybko skaluj zespoły SSC/BPO dzięki w pełni zintegrowanym specjalistom, odpowiadając na potrzeby projektów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Optymalizacja kosztów", description: "Obniż koszty ogólne i optymalizuj koszty operacyjne, zachowując wysoką jakość usług." },
    { icon: "/images/icon-gears-operations-management.png", heading: "Przewidywalne rezultaty", description: "Niska rotacja, w pełni przeszkolone zespoły i powtarzalna realizacja zapewniają przewidywalne wyniki." },
  ],
  extraSections: [
    {
      heading: "Transformacja AI dla centrów usług wspólnych",
      paragraphs: [
        "Jeśli Twoje centrum ma już narzędzia AI, a codzienna praca w AP, AR czy raportowaniu wygląda tak samo, zaczynamy od procesu: opisujemy go, uzgadniamy jeden sposób pracy, szacujemy, gdzie AI pomaga, i prowadzimy pilotaż w Twoich systemach. Jeśli zmiana wymaga dodatkowych rąk do pracy, możemy zapewnić ludzi do obsługi procesu na czas, gdy Twój zespół się dostosowuje.",
      ],
      link: { label: "Zobacz transformację AI", href: "/uslugi/transformacja-ai/" },
    },
  ],
  tagline: {
    heading: "Pomerico upraszcza SSC i BPO",
    description: "Skup się na swoim biznesie, my zajmiemy się resztą – niezawodne zespoły SSC/BPO gotowe do pracy od pierwszego dnia.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Rozpoznanie i ocena", description: "Analizujemy Twoje potrzeby operacyjne, wymagania kadrowe i cele strategiczne, aby zaprojektować dopasowane rozwiązanie SSC/BPO." },
      { number: "02.", heading: "Oferta i projekt rozwiązania", description: "Określamy zakres, rezultaty i strukturę zespołu zgodnie z Twoimi celami biznesowymi." },
      { number: "03.", heading: "Rekrutacja i budowa zespołu", description: "Pozyskujemy, weryfikujemy i wdrażamy specjalistów, zapewniając właściwe kompetencje, doświadczenie i dopasowanie kulturowe." },
      { number: "04.", heading: "Onboarding i integracja", description: "Zespoły są w pełni zintegrowane z Twoimi procesami, systemami i przepływem pracy, co zapewnia płynną współpracę." },
      { number: "05.", heading: "Zarządzanie operacyjne i wsparcie", description: "Pomerico obsługuje HR, płace, zgodność z przepisami i bieżące operacje, monitorując KPI i wyniki." },
      { number: "06.", heading: "Ciągła optymalizacja i raportowanie", description: "Zapewniamy regularne raporty z wyników, w razie potrzeby dostosowujemy wielkość zespołu lub role i dbamy o stałą poprawę efektywności i jakości." },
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
