import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "body-leasing-staff-augmentation",
  title: "Body leasing / staff augmentation",
  metaDescription:
    "Staff augmentation i wynajem specjalistów (outstaffing) w Polsce: nasi specjaliści ds. finansów, HR, IT i marketingu pracują w Twoim zespole. Elastyczne skalowanie, bez długoterminowych zobowiązań.",
  hero: {
    heading: "Body leasing / staff augmentation w Polsce",
    description:
      "<p>Body leasing (znany też jako staff augmentation lub wynajem specjalistów) to <b>elastyczna usługa</b>, w ramach której Pomerico przydziela do Twojego zespołu specjalistów z różnych dziedzin – m.in. IT, HR, finansów, Mid Office czy marketingu. Eksperci mogą pracować <b>wyłącznie</b> dla Twojej firmy lub w elastycznym wymiarze, pozostając formalnie zatrudnionymi przez Pomerico. Dzięki temu unikasz formalności związanych z zatrudnieniem i możesz szybko zwiększyć możliwości realizacyjne swojego zespołu projektowego.</p>",
    iconList: [
      { bold: "Elastyczny dostęp do specjalistów –", text: "Pomerico zapewnia specjalistów z IT, HR, finansów, Mid Office i marketingu na żądanie, aby szybko powiększyć Twój zespół." },
      { bold: "Szybkie skalowanie projektów –", text: "Eksperci pracują wyłącznie dla Twojej firmy w elastycznym wymiarze, co pozwala szybko zwiększyć moce projektowe." },
      { bold: "Uproszczone zarządzanie zatrudnieniem –", text: "Wszystkie obowiązki związane z zatrudnieniem, płacami i zgodnością z przepisami przejmuje Pomerico, a Twój zespół może skupić się na realizacji projektu." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-wrench-maintenance-services.png", heading: "Natychmiastowy dostęp do ekspertów", description: "Bez kosztów rekrutacji." },
    { icon: "/images/icon-handshake-business-partnership.png", heading: "Bez administracji kadrowej", description: "Wszystkie procesy związane z zatrudnieniem i administracją prowadzi Pomerico." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Łatwe skalowanie zespołu", description: "Szybko dostosujesz wielkość zespołu projektowego do bieżących potrzeb biznesowych." },
    { icon: "/images/icon-shield-compliance-protection.png", heading: "Wsparcie HR", description: "Przydzielamy stałego HR Business Partnera, który wspiera zarządzanie zespołem projektowym." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Integracja zespołu", description: "W projektach na wyłączność tworzymy z Twoją firmą jeden wspólny zespół, w pełni zintegrowany z Twoją organizacją." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Elastyczność", description: "Zatrudniaj specjalistów w pełnym lub niepełnym wymiarze godzin – w zależności od potrzeb." },
  ],
  targetAudience: {
    heading: "Dla kogo jest body leasing / staff augmentation?",
    description: "Body leasing / staff augmentation od Pomerico to idealne rozwiązanie dla organizacji, które chcą wzmocnić swoje zespoły wysoko wykwalifikowanymi specjalistami, zachowując przy tym maksymalną elastyczność, szybkość działania i efektywność kosztową.",
    items: [
      { bold: "Firm, które szybko powiększają zespoły –", text: "gdy programistów, analityków, specjalistów finansowych, project managerów lub inżynierów potrzebujesz teraz – a nie za 3–6 miesięcy." },
      { bold: "Organizacji z przejściowymi lukami kadrowymi –", text: "idealne rozwiązanie na czas długich nieobecności, nieoczekiwanych odejść pracowników i okresów zwiększonego obciążenia pracą." },
      { bold: "Firm potrzebujących rzadkich lub niszowych kompetencji –", text: "gdy rekrutacja wewnętrzna nie może znaleźć specjalistów o konkretnych umiejętnościach (np. SQL, Python, SAP, Big Data, automatyzacja, niszowe role finansowe). Pomerico wyróżnia się w docieraniu do kandydatów niedostępnych na portalach z ogłoszeniami – dzięki direct search i zaawansowanym metodom sourcingu." },
      { bold: "Firm, które nie chcą budować własnego działu HR ani rekrutacji –", text: "przejmujemy rekrutację, weryfikację, administrację i wsparcie HR – Ty skupiasz się wyłącznie na zarządzaniu pracą." },
      { bold: "Globalnych firm rozwijających się w Polsce lub regionie CEE –", text: "staff augmentation pozwala zatrudniać polskich ekspertów bez zakładania lokalnej spółki, z wykorzystaniem naszej infrastruktury prawnej i kadrowej." },
      { bold: "Startupów i scale-upów w fazie szybkiego wzrostu –", text: "gdy liczba pracowników musi rosnąć wraz z roadmapą produktu, lejkiem sprzedażowym lub potrzebami operacyjnymi – od razu i elastycznie." },
      { bold: "Organizacji zmagających się z wysoką rotacją lub trudnościami rekrutacyjnymi –", text: "Pomerico zapewnia stabilne zespoły z roczną rotacją na poziomie 0–7%, co gwarantuje ciągłość wiedzy i przewidywalną realizację prac." },
      { bold: "Firm, które chcą obniżyć koszty bez utraty jakości –", text: "zyskujesz najlepszych specjalistów w konkurencyjnych stawkach – bez długoterminowych umów, kosztów płacowych i obciążeń prawnych." },
    ],
  },
  tagline: {
    heading: "Twoje zespoły na żądanie",
    description: "Body leasing w Pomerico to szybki, elastyczny i niezawodny wynajem specjalistów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od analizy wymaganych umiejętności i poziomu doświadczenia, zakresu obowiązków i rezultatów, potrzebnych narzędzi i technologii, oczekiwanego harmonogramu i wymiaru godzin oraz oczekiwań kulturowych i komunikacyjnych. Otrzymujesz przejrzysty plan, wycenę i terminy realizacji." },
      { number: "02.", heading: "Sourcing i shortlista kandydatów", description: "Pomerico uruchamia swój zaawansowany ekosystem sourcingowy. Specjalizujemy się w docieraniu do kandydatów niedostępnych na otwartym rynku." },
      { number: "03.", heading: "Wybór i podpisanie umowy", description: "Wybierasz specjalistę, z którym chcesz współpracować." },
      { number: "04.", heading: "Onboarding i integracja", description: "Specjalista przechodzi onboarding zgodnie z Twoimi procesami, narzędziami i oczekiwaniami. Dzięki naszym sprawdzonym procedurom onboardingu klienci często notują 0% rotacji w pierwszym roku." },
      { number: "05.", heading: "Codzienna praca i monitorowanie efektywności", description: "Ty zarządzasz bieżącymi zadaniami – my zajmujemy się całą resztą. Pomerico zapewnia stałe wsparcie HR, weryfikację motywacji i monitorowanie efektywności, aby utrzymać wysoką jakość i zaangażowanie w długim okresie." },
      { number: "06.", heading: "Raportowanie i optymalizacja", description: "Otrzymujesz: miesięczne podsumowania aktywności, wyniki KPI i SLA, możliwości skalowania umowy oraz rekomendacje usprawnień." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico wyróżnia się niezawodnością i skutecznością, dzięki czemu wiem, że mogę im w pełni zaufać. Ich efektywność w obszarze HR, marketingu i innych strategicznych dziedzin zasługuje na uznanie i stoi za imponującą jakością ich usług. To najlepsza firma w tej branży, z jaką miałem przyjemność współpracować. Gorąco polecam.",
      author: "Mikołaj Piec",
      role: "Właściciel",
      company: "Mera Automatic",
    },
  ],
  caseStudySlugs: [
    "hedepy",
    "transformacja-hr-datumo",
    "country-sales-manager-kardex",
    "60-zatrudnien-1600-aplikacji",
  ],
};

export const faqItems: FAQItem[] = [
  {
    question: "Czym jest body leasing / staff augmentation w Polsce i jak działa w Pomerico?",
    answer: "To szybki i elastyczny sposób na włączenie do Twoich projektów ekspertów IT, HR, finansów lub marketingu. Pozostają zatrudnieni u nas, ale pracują w pełni zintegrowani z Twoim zespołem."
  },
  {
    question: "Jak szybko możecie zapewnić specjalistów?",
    answer: "Często w ciągu kilku dni. Dzięki własnej bazie kandydatów i wewnętrznemu zespołowi sourcingowemu dostarczamy wykwalifikowanych ekspertów szybciej niż tradycyjne agencje rekrutacyjne w Polsce."
  },
  {
    question: "Dlaczego warto wybrać Pomerico do body leasingu / staff augmentation?",
    answer: "Ponieważ łączymy szybkość z jakością. W naszych projektach rotacja nie przekracza 7%, co dowodzi, że nie tylko zapewniamy ludzi – zapewniamy stabilne, skuteczne zespoły."
  },
];
