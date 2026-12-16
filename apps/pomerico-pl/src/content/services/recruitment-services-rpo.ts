import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "recruitment-services-rpo",
  title: "Usługi rekrutacyjne / RPO",
  metaDescription:
    "Agencja rekrutacyjna w Polsce: outsourcing rekrutacji (RPO), direct search i executive search na stanowiska w finansach, IT i inżynierii. Umów rozmowę.",
  hero: {
    heading: "Agencja rekrutacyjna w Polsce – RPO i executive search",
    description:
      "<p><b>Zatrudniaj najlepszych szybciej i trafniej, bez kosztów budowania własnego zespołu rekrutacyjnego.</b></p><p>Pomerico prowadzi rekrutacje i RPO (Recruitment Process Outsourcing – outsourcing procesów rekrutacyjnych) dla firm, które chcą powiększać zespoły, zatrudniać lepszych ludzi i dotrzeć do kandydatów, których nie ma na portalach z ogłoszeniami.<br/>Korzystamy z profilowania behawioralnego, weryfikacji kompetencji technicznych i metody Direct Search. Szukamy specjalistów, którzy dobrze wypadają nie tylko na rozmowie, ale przede wszystkim w codziennej pracy.</p><p>W modelu RPO Pomerico działa jak część Twojego działu rekrutacji: według Twoich procesów, w zgodzie z kulturą firmy i z myślą o jej celach.</p><p>AI wspiera naszych rekruterów w codziennej pracy, a każdą decyzję o zatrudnieniu podejmuje człowiek.</p>",
    iconList: [
      { bold: "Sprawne pozyskiwanie talentów –", text: "Pomerico działa jak część Twojego zespołu rekrutacyjnego i przedstawia najlepszych kandydatów, więc nie musisz budować własnego działu HR." },
      { bold: "Szybsze zatrudnienia –", text: "Dzięki profilowaniu behawioralnemu, weryfikacji technicznej i Direct Search szybko i trafnie rekrutujemy trudno dostępnych specjalistów." },
      { bold: "Pewne efekty –", text: "Kandydaci są dokładnie sprawdzeni i wdrożeni, więc od pierwszego dnia pracują efektywnie i pasują do kultury firmy." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-system-integration.png", heading: "Oszczędność czasu i zasobów", description: "Bierzemy na siebie rekrutację, a Twój zespół może zająć się rozwojem firmy." },
    { icon: "/images/icon-wrench-maintenance-services.png", heading: "Niższe koszty", description: "Nie płacisz za rekrutację wewnętrzną ani za koordynowanie kilku agencji." },
    { icon: "/images/icon-magnifier-quality-assurance.png", heading: "Gwarancja jakości", description: "Przedstawiamy kandydatów, którzy pasują i kompetencjami, i do kultury organizacyjnej." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Silniejsza marka pracodawcy", description: "Prowadzimy kampanie employer brandingowe, dzięki którym kandydaci chętniej wybierają Twoją firmę." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Wsparcie rekrutacyjne od 1 do ponad 100 stanowisk", description: "Dopasowujemy się do Twoich potrzeb – od pojedynczych specjalistycznych stanowisk po duże projekty rekrutacyjne i długoterminowe RPO prowadzone wewnątrz Twojej organizacji." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Kandydaci, których nie ma na otwartym rynku", description: "Pomerico specjalizuje się w docieraniu do wartościowych kandydatów dzięki Direct Search, zaawansowanej automatyzacji sourcingu, mapowaniu rynku i profilowaniu behawioralnemu." },
  ],
  targetAudience: {
    heading: "Dla kogo są nasze usługi rekrutacyjne / RPO?",
    description: "Z Pomerico szybciej, trafniej i przy minimalnym ryzyku zatrudniasz ludzi, których firma potrzebuje, żeby rosnąć. Bez kosztów budowania własnego zespołu rekrutacyjnego.",
    items: [
      { bold: "Firm szybko rozbudowujących zespoły –", text: "w okresach szybkiego wzrostu, wprowadzania nowych produktów lub ekspansji międzynarodowej." },
      { bold: "Firm uruchamiających nowe zakłady (greenfield) w Polsce –", text: "nowe fabryki, magazyny i linie produkcyjne, które przed startem potrzebują kompletnego zespołu zrekrutowanego od zera." },
      { bold: "Organizacji bez wewnętrznych zespołów rekrutacyjnych –", text: "z RPO nie musisz zatrudniać na etat rekruterów, specjalistów HR ani sourcerów." },
      { bold: "Firm zmagających się z niską jakością rekrutacji lub małym napływem kandydatów –", text: "zaawansowany sourcing Pomerico usuwa wąskie gardła i zapełnia pipeline kandydatów." },
      { bold: "Firm potrzebujących niszowych lub rzadkich specjalistów –", text: "IT (SQL, Python, DevOps, SAP), finanse, przemysł, R&D, HR, operacje, księgowość, inżynieria i inne obszary." },
      { bold: "Firm międzynarodowych budujących zespoły w Polsce lub UE –", text: "działamy jako Twój lokalny partner rekrutacyjny." },
      { bold: "Firm, które chcą przewidywalnych kosztów rekrutacji –", text: "RPO to jasne miesięczne rozliczenie bez wysokich prowizji agencyjnych." },
    ],
  },
  tagline: {
    heading: "Od sourcingu po onboarding",
    description: "Działamy jak część Twojego zespołu rekrutacyjnego: rośniemy razem z Twoimi potrzebami i szukamy najlepszych kandydatów na najważniejsze stanowiska.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Rozpoznanie potrzeb i plan zatrudnień", description: "Określamy potrzeby kadrowe, opisy stanowisk, wymagane kompetencje i harmonogram." },
      { number: "02.", heading: "Ustalenie struktury RPO", description: "Dobieramy odpowiedni model współpracy." },
      { number: "03.", heading: "Poszukiwanie i prezentacja kandydatów", description: "Wyszukujemy, weryfikujemy i przedstawiamy kandydatów w trybie ciągłym lub projektowym." },
      { number: "04.", heading: "Bieżące raportowanie i optymalizacja", description: "Cotygodniowe podsumowania, raporty z pipeline'u, analityka kandydatów i KPI efektywności." },
      { number: "05.", heading: "Zmiana wielkości zespołu RPO w dowolnym momencie", description: "Potrzebujesz jednego rekrutera czy całego zespołu? Dopasujemy zespół od ręki." },
    ],
  },
  details: {
    heading: "Co nas wyróżnia?",
    cards: [
      { icon: "/images/icon-recruitment-talent-search.png", heading: "Kandydaci, do których trudno dotrzeć", description: "Dzięki własnym metodom Direct Search, mocnemu marketingowi i własnym bazom danych docieramy do specjalistów, których nie ma na zwykłych portalach z ogłoszeniami." },
      { icon: "/images/icon-magnifier-security-verification.png", heading: "Doświadczenie w executive search", description: "Skutecznie rekrutujemy menedżerów wyższego szczebla, liderów zespołów i ekspertów, od których zależą wyniki firmy." },
      { icon: "/images/icon-magnifier-quality-assurance.png", heading: "Gwarancja jakości", description: "Przedstawiamy kandydatów, którzy pasują i kompetencjami, i do kultury organizacyjnej." },
      { icon: "/images/icon-gears-recruitment-process.png", heading: "Skalowalność procesu", description: "Od pojedynczych zatrudnień po całe działy – w tym projekty, w których w krótkim czasie zatrudniliśmy ponad 10 specjalistów." },
      { icon: "/images/icon-person-growth-performance.png", heading: "Elastyczność i szybkość", description: "Dopasowujemy się do Twoich celów, także przy pilnych rekrutacjach zamykanych w kilka dni." },
    ],
  },
  testimonials: [
    {
      quote: "W swojej karierze miałem przyjemność współpracować z wieloma agencjami rekrutacyjnymi. Muszę przyznać, że pieniądze wydane na usługi Pomerico Group okazały się doskonałą inwestycją. (…) Zdaję sobie sprawę, że tradycyjnymi metodami rekrutacji nigdy nie dotarłbym do tak wykwalifikowanych kandydatów, a byłaby to strata, na którą po prostu nie mogłem sobie pozwolić. (…) Projekt okazał się znacznie bardziej czasochłonny i kosztowny, niż pierwotnie zakładano, ale usługa została zrealizowana bez żadnych dodatkowych opłat – z najwyższą jakością i starannością do samego końca.",
      author: "Jakub Glinkowski",
      role: "Prezes Zarządu",
      company: "Apex-Thermo King Sp. z o.o.",
      companyLogo: "/images/thermo-king-logo-trimmed.webp",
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
    question: "Czym jest RPO i jak realizuje je Pomerico?",
    answer: "Outsourcing procesów rekrutacyjnych (RPO) w Polsce oznacza, że prowadzimy cały proces zatrudniania (end-to-end). Nie tylko przesyłamy CV: planujemy strategię, prowadzimy sourcing, testujemy kandydatów i wdrażamy nowych pracowników, tak jak robiłby to wewnętrzny dział HR."
  },
  {
    question: "Czym wyróżnia się rekrutacja w Pomerico?",
    answer: "Specjalizujemy się w rekrutacji na stałe. Docieramy do kandydatów niedostępnych na portalach z ogłoszeniami dzięki Direct Search, employer brandingowi i zaawansowanym narzędziom oceny. Dla jednego z klientów zbudowaliśmy 25-osobowy dział w niecałe 3 miesiące, z rotacją bliską 0% w pierwszym roku."
  },
  {
    question: "Jakie korzyści biznesowe daje RPO z Pomerico?",
    answer: "Przewidywalne wyniki, niższe koszty i dostęp do kandydatów, do których inaczej trudno dotrzeć. Przy 92% skuteczności rekrutacji klienci traktują nas jako długoterminowego partnera, a nie tylko dostawcę."
  },
  {
    question: "Co się stanie, jeśli zatrudniony kandydat szybko odejdzie?",
    answer: "W zależności od modelu RPO oferujemy gwarancję wymiany kandydata, a także wsparcie retencji, aby ograniczyć rotację."
  },
  {
    question: "Czy wspieracie employer branding i candidate experience?",
    answer: "Tak. W modelu RPO lepiej docieramy do kandydatów i lepiej się z nimi komunikujemy, a firma jest lepiej postrzegana na rynku pracy."
  },
  {
    question: "Czy Pomerico może prowadzić rekrutację end-to-end dla długoterminowych potrzeb kadrowych?",
    answer: "Tak, RPO służy właśnie do długoterminowej, przewidywalnej rekrutacji, którą można rozszerzać wraz z potrzebami."
  },
  {
    question: "Czy Pomerico może skompletować zespół dla nowego zakładu (greenfield) w Polsce?",
    answer: "Tak. W projektach greenfield – nowych fabrykach, magazynach czy zakładach produkcyjnych – rekrutujemy cały zespół od zera przed startem, w tym stanowiska techniczne, kierownicze i wspierające. Dla SSI Schäfer zbudowaliśmy zespół utrzymania ruchu dla nowego, zautomatyzowanego centrum dystrybucyjnego na Dolnym Śląsku: trzon zespołu zatrudniliśmy w 3 miesiące – w czasie o połowę krótszym od planowanego – a zespół rozrósł się do 35 osób."
  },
];
