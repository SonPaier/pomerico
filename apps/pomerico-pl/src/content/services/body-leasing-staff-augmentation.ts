import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "body-leasing-staff-augmentation",
  title: "Body leasing / staff augmentation",
  metaDescription:
    "Staff augmentation w Polsce: Pomerico zatrudnia specjalistów finansów, HR, IT i marketingu, którzy pracują w Twoim zespole. Elastycznie, bez długich umów.",
  hero: {
    heading: "Body leasing / staff augmentation w Polsce",
    description:
      "<p>Body leasing to <b>elastyczna usługa</b>: Pomerico deleguje do Twojego zespołu specjalistów m.in. z IT, HR, finansów, Mid Office i marketingu. Eksperci mogą pracować <b>wyłącznie</b> dla Twojej firmy lub w elastycznym wymiarze, pozostając formalnie zatrudnionymi przez Pomerico. Nie zajmujesz się formalnościami związanymi z zatrudnieniem, a zespół projektowy szybko zyskuje dodatkowe ręce do pracy.</p>",
    iconList: [
      { bold: "Elastyczny dostęp do specjalistów –", text: "Gdy ich potrzebujesz, Pomerico daje specjalistów z IT, HR, finansów, Mid Office i marketingu, żeby szybko powiększyć Twój zespół." },
      { bold: "Szybkie skalowanie projektów –", text: "Eksperci pracują wyłącznie dla Twojej firmy, w wymiarze dopasowanym do potrzeb, więc szybko zwiększasz moce projektowe." },
      { bold: "Prostsze zarządzanie zatrudnieniem –", text: "Wszystkie obowiązki związane z zatrudnieniem, płacami i zgodnością z przepisami przejmuje Pomerico, a Twój zespół skupia się na projekcie." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-wrench-maintenance-services.png", heading: "Eksperci od ręki", description: "Bez kosztów rekrutacji." },
    { icon: "/images/icon-handshake-business-partnership.png", heading: "Bez administracji kadrowej", description: "Wszystkie procesy związane z zatrudnieniem i administracją prowadzi Pomerico." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Łatwe skalowanie zespołu", description: "Szybko dostosowujesz wielkość zespołu projektowego do bieżących potrzeb." },
    { icon: "/images/icon-shield-compliance-protection.png", heading: "Wsparcie HR", description: "Przydzielamy HR Business Partnera, który pomaga zarządzać zespołem projektowym." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Integracja zespołu", description: "Gdy specjalista pracuje tylko dla Ciebie, tworzymy z Twoją firmą jeden zespół, który działa jak część organizacji." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Elastyczność", description: "Specjaliści w pełnym lub niepełnym wymiarze – w zależności od Twoich potrzeb." },
  ],
  targetAudience: {
    heading: "Dla kogo jest body leasing / staff augmentation?",
    description: "Body leasing / staff augmentation od Pomerico sprawdza się w firmach, które chcą szybko wzmocnić zespoły doświadczonymi specjalistami, zachować elastyczność i nie przepłacać.",
    items: [
      { bold: "Firm, które szybko powiększają zespoły –", text: "Gdy programistów, analityków, specjalistów finansowych, project managerów czy inżynierów potrzebujesz teraz – a nie za 3–6 miesięcy." },
      { bold: "Organizacji z czasowymi lukami kadrowymi –", text: "Sprawdza się przy długich nieobecnościach, nieoczekiwanych odejściach pracowników i w okresach wzmożonej pracy." },
      { bold: "Firm potrzebujących rzadkich lub niszowych kompetencji –", text: "Gdy rekrutacja wewnętrzna nie może znaleźć specjalistów o konkretnych umiejętnościach (np. SQL, Python, SAP, Big Data, automatyzacja, niszowe role finansowe). Pomerico specjalizuje się w docieraniu do kandydatów, których nie ma na portalach z ogłoszeniami. Korzystamy z direct search i zaawansowanych metod sourcingu." },
      { bold: "Firm, które nie chcą budować własnego HR ani działu rekrutacji –", text: "Przejmujemy rekrutację, weryfikację, administrację i wsparcie HR – Ty skupiasz się wyłącznie na zarządzaniu pracą." },
      { bold: "Globalnych firm rozwijających się w Polsce lub regionie CEE –", text: "Staff augmentation pozwala zatrudniać polskich ekspertów bez zakładania lokalnej spółki – korzystając z naszej obsługi prawnej i kadrowej." },
      { bold: "Startupów i scale-upów w fazie szybkiego wzrostu –", text: "Gdy zespół musi rosnąć od razu, w tempie roadmapy produktu, pipeline’u sprzedażowego lub potrzeb operacyjnych." },
      { bold: "Organizacji zmagających się z wysoką rotacją lub trudnościami rekrutacyjnymi –", text: "Pomerico zapewnia stabilne zespoły z roczną rotacją na poziomie 0–7%, więc wiedza zostaje w zespole, a praca idzie zgodnie z planem." },
      { bold: "Firm, które chcą obniżyć koszty bez utraty jakości –", text: "Dostajesz bardzo dobrych specjalistów w konkurencyjnych stawkach – bez długoterminowych umów, kosztów płacowych i obowiązków prawnych pracodawcy." },
    ],
  },
  tagline: {
    heading: "Specjaliści wtedy, kiedy ich potrzebujesz",
    description: "W body leasingu Pomerico szybko i na elastycznych zasadach uzupełniasz zespół o sprawdzonych specjalistów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od analizy: wymaganych umiejętności i poziomu doświadczenia, zakresu obowiązków i rezultatów, potrzebnych narzędzi i technologii, harmonogramu i wymiaru zaangażowania oraz oczekiwań kulturowych i komunikacyjnych. Dostajesz konkretny plan, wycenę i terminy." },
      { number: "02.", heading: "Sourcing i shortlista kandydatów", description: "Uruchamiamy nasze kanały i narzędzia sourcingowe. Specjalizujemy się w docieraniu do kandydatów, których nie ma na otwartym rynku." },
      { number: "03.", heading: "Wybór i podpisanie umowy", description: "Wybierasz specjalistę, z którym chcesz współpracować." },
      { number: "04.", heading: "Onboarding i integracja", description: "Specjalista przechodzi onboarding zgodnie z Twoimi procesami, narzędziami i oczekiwaniami. Dzięki sprawdzonemu onboardingowi klienci często mają 0% rotacji w pierwszym roku." },
      { number: "05.", heading: "Codzienna praca i monitoring efektywności", description: "Ty zarządzasz bieżącymi zadaniami – my zajmujemy się całą resztą. Pomerico stale wspiera specjalistę od strony HR, bada jego motywację i sprawdza efektywność, żeby jakość i zaangażowanie nie spadały z czasem." },
      { number: "06.", heading: "Raportowanie i optymalizacja", description: "Dostajesz: miesięczne podsumowania aktywności, wyniki KPI i SLA, opcje skalowania umowy oraz rekomendacje usprawnień." },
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
    answer: "To szybki i elastyczny sposób na włączenie do projektów ekspertów IT, HR, finansów lub marketingu. Są zatrudnieni u nas, ale pracują jak członkowie Twojego zespołu."
  },
  {
    question: "Jak szybko możecie zapewnić specjalistów?",
    answer: "Często w ciągu kilku dni. Dzięki własnej bazie kandydatów i wewnętrznemu zespołowi sourcingowemu znajdujemy doświadczonych ekspertów szybciej niż tradycyjne agencje rekrutacyjne w Polsce."
  },
  {
    question: "Dlaczego warto wybrać Pomerico do body leasingu / staff augmentation?",
    answer: "Bo działamy szybko i nie kosztem jakości. W naszych projektach rotacja nie przekracza 7%, a to znaczy, że budujemy stabilne, dobrze działające zespoły, a nie tylko przysyłamy ludzi."
  },
];
