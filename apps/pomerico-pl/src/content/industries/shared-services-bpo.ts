import type { IndustryPageData } from "@pomerico/content";

export const data: IndustryPageData = {
  slug: "shared-services-bpo",
  title: "Centra usług wspólnych / BPO",
  metaDescription:
    "Pomerico pomaga centrom SSC i BPO budować stabilne zespoły i sprawnie skalować operacje: EOR, płace, outsourcing HR i pełna obsługa back office.",
  hero: {
    heading: "Outsourcing dla centrów usług wspólnych i BPO",
    description:
      "<p>Od 2015 roku pomagamy centrom SSC i BPO w Polsce i w całej Europie budować stabilne zespoły i sprawnie skalować operacje. Wybierają nas firmy, którym zależy na przewidywalnych kosztach, zgodności z przepisami i możliwości szybkiego wzrostu.</p><p>Budujemy zespoły SSC/BPO w Polsce i nimi zarządzamy. Prowadzimy EOR, płace, outsourcing HR i cały back office zgodnie ze standardami międzynarodowymi. Dzięki temu, jak rekrutujemy i dbamy o zatrzymanie ludzi, rotacja w pierwszym roku wynosi 0–7%, czyli znacznie poniżej średniej rynkowej.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie wewnętrzne –", text: "Pomerico zarządza płacami, HR i back office, dzięki czemu Twoje zespoły mogą skupić się na swojej podstawowej pracy." },
      { bold: "Szybsze efekty operacyjne –", text: "sprawnie uruchamiamy zespoły SSC/BPO, więc możesz szybko rosnąć i dotrzymywać terminów projektów." },
      { bold: "Niezawodne wyniki –", text: "stabilne, przeszkolone zespoły z minimalną rotacją pracują na stałym, wysokim poziomie." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutujemy specjalistów, których nie znajdziesz na portalach z ogłoszeniami. Direct search i Assessment Center dopasowane do potrzeb SSC/BPO. Szybko rozbudowujemy zespoły projektowe i operacyjne." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing / staff augmentation", description: "Eksperci przypisani do projektów SSC oraz funkcji IT, finansowych i operacyjnych. Obsadzamy stanowiska wtedy, gdy są potrzebne: zgodnie z zapotrzebowaniem, harmonogramem projektów lub na potrzeby projektów specjalnych." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Zatrudniasz pracowników legalnie, bez zakładania spółki w Polsce. Przejmujemy wszystkie obowiązki kadrowe, płacowe i związane z compliance – również dla zespołów międzynarodowych." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Doradzamy przy uruchamianiu SSC lub BPO w Polsce. Na starcie pomagamy w sprawach prawnych, kadrowych, płacowych i operacyjnych, żeby wszystko było zgodne z przepisami i szybko ruszyło." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Outsourcing i doradztwo HR", description: "Prowadzimy HR, płace i administrację benefitów. Pomagamy zatrudniać specjalistów, liderów zespołów i personel operacyjny. Dajemy też czasowe wsparcie HR i doradzamy, jak poprawić wydajność zespołów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "BPO – outsourcing procesów biznesowych", description: "Outsourcing procesów administracyjnych i operacyjnych: HR, płace, księgowość, raportowanie i controlling. Przejmujemy back office, żeby zespoły SSC mogły skupić się na swojej podstawowej pracy." },
  ],
  benefits: [
    { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "Efektywność operacyjna", description: "Usprawnione procesy HR, płacowe i back office, a Twoje zespoły zajmują się najważniejszymi zadaniami." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Szybkie skalowanie", description: "Szybko rozbudowujesz zespoły SSC/BPO o specjalistów, którzy od razu wchodzą w Twoje procesy, zgodnie z potrzebami projektów." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Optymalizacja kosztów", description: "Niższe koszty stałe i operacyjne przy zachowaniu wysokiej jakości usług." },
    { icon: "/images/icon-gears-operations-management.png", heading: "Przewidywalne rezultaty", description: "Niska rotacja, przeszkolone zespoły i powtarzalna jakość pracy dają przewidywalne wyniki." },
  ],
  extraSections: [
    {
      heading: "Transformacja AI w centrach usług wspólnych",
      paragraphs: [
        "Jeśli Twoje centrum ma już narzędzia AI, a codzienna praca w AP, AR czy raportowaniu wygląda tak samo jak wcześniej, zaczynamy od procesu: opisujemy go, uzgadniamy jeden sposób pracy, szacujemy, gdzie AI pomoże, i prowadzimy pilotaż w Twoich systemach. Jeśli zmiana wymaga dodatkowych rąk do pracy, możemy dać ludzi do obsługi procesu, dopóki Twój zespół się nie dostosuje.",
      ],
      link: { label: "Zobacz transformację AI", href: "/uslugi/transformacja-ai/" },
    },
  ],
  tagline: {
    heading: "Z Pomerico prowadzenie SSC i BPO jest prostsze",
    description: "Ty zajmujesz się swoim biznesem, my resztą. Zespoły SSC/BPO, na których możesz polegać, gotowe do pracy od pierwszego dnia.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Rozpoznanie i ocena potrzeb", description: "Analizujemy Twoje potrzeby operacyjne, wymagania kadrowe i cele strategiczne, żeby zaprojektować rozwiązanie SSC/BPO dopasowane do Twojej firmy." },
      { number: "02.", heading: "Oferta i projekt rozwiązania", description: "Określamy zakres, oczekiwane rezultaty i strukturę zespołu pod Twoje cele biznesowe." },
      { number: "03.", heading: "Rekrutacja i budowa zespołu", description: "Pozyskujemy, weryfikujemy i wdrażamy specjalistów, dbając o właściwe kompetencje, doświadczenie i dopasowanie kulturowe." },
      { number: "04.", heading: "Onboarding i integracja", description: "Zespół wchodzi w Twoje procesy, systemy i sposób pracy, więc współpraca od początku idzie sprawnie." },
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
