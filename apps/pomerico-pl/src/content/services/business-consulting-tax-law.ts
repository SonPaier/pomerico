import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "business-consulting-tax-law",
  title: "Doradztwo biznesowe / podatki i prawo",
  metaDescription:
    "Doradztwo biznesowe, podatkowe i prawne w Polsce. Dbamy o zgodność Twojej firmy z przepisami, żebyś mógł się spokojnie rozwijać.",
  hero: {
    heading: "Doradztwo biznesowe, podatkowe i prawne w Polsce",
    description:
      "<p><b>Polskie przepisy bez niespodzianek. Dbamy o zgodność prawną, podatkową i operacyjną Twojej firmy, żebyś mógł się spokojnie rozwijać.</b></p><p>Pomerico prowadzi doradztwo biznesowe, podatkowe i prawne dla firm, które działają w Polsce albo dopiero wchodzą na polski rynek.<br/>Łączymy wiedzę prawniczą, doradztwo operacyjne i compliance kadrowo-płacowy, żeby Twoja firma działała sprawnie, bezpiecznie i bez zbędnych kosztów – bez względu na wielkość i etap rozwoju.<br/>Pomożemy Ci w bieżącej obsłudze prawnej, sprawach podatkowych, założeniu spółki, organizacji działalności czy ograniczaniu ryzyka regulacyjnego – na każdym etapie.</p>",
    iconList: [
      { bold: "Zgodność z przepisami bez kłopotu –", text: "Pomerico zajmuje się wszystkimi sprawami prawnymi, podatkowymi i operacyjnymi, w tym compliance kadrowo-płacowym, więc Twój zespół może zająć się rozwojem firmy." },
      { bold: "Szybsze wejście na rynek –", text: "Dzięki sprawdzonym procesom i radom ekspertów szybko uruchomisz działalność w Polsce i rozwiniesz ją bez opóźnień, unikając ryzyka przy rejestracji, podatkach i zgodności z przepisami." },
      { bold: "Gwarancja bezpieczeństwa operacyjnego –", text: "Masz stałą opiekę ekspertów, więc Twoja firma działa w pełni zgodnie z przepisami, bez ryzyka sankcji czy przestojów." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-process-optimization.png", heading: "Doradztwo prawne (Polska / UE)", description: "Umowy o pracę i dokumentacja, zgodność z prawem pracy, RODO i bezpieczeństwo danych, regulaminy i polityki wewnętrzne, zapobieganie sporom i ograniczanie ryzyka, formy współpracy: B2B / UoP / EOR / PEO." },
    { icon: "/images/icon-chart-growth-scalability.png", heading: "Doradztwo biznesowe i operacyjne", description: "Strategia wejścia na rynek i założenie spółki, optymalizacja procesów (HR, płace, finanse), audyty zgodności, ocena ryzyka operacyjnego, procesy onboardingu i obiegu dokumentów, wsparcie restrukturyzacji i skalowania." },
    { icon: "/images/icon-folders-document-management.png", heading: "Doradztwo podatkowe i płacowe", description: "Zgodność płacowa i modele kalkulacji wynagrodzeń, podatki, ZUS, benefity i dodatki, optymalizacja podatkowa dla pracowników i kontraktorów, obsługa płac transgranicznych, symulacje kosztów zatrudnienia lub założenia spółki." },
  ],
  targetAudience: {
    heading: "Rozpoznajesz swoją sytuację?",
    description: "Najbardziej przydajemy się firmom na etapie, w którym błędy w compliance kosztują więcej niż pomoc eksperta.",
    items: [
      { bold: "Wejście do Polski", text: "Spółka czy EOR, struktura podatkowa, pierwsze umowy o pracę, obowiązki regulacyjne – wszystko rozpisujemy, zanim podejmiesz decyzję." },
      { bold: "Szybki wzrost", text: "Sprawdzamy obecne rozwiązania, łatamy luki w compliance i porządkujemy sprawy prawne i kadrowe tak, żeby nadążały za wzrostem firmy." },
      { bold: "Restrukturyzacja", text: "Gdy trzeba uporządkować strukturę prawną, zasady HR, dokumentację wewnętrzną i procesy." },
    ],
  },
  tagline: {
    heading: "Nie wiesz, od czego zacząć? Opisz nam swoją sytuację.",
    description: "Bez formularzy i bez zobowiązań – po prostu konkretna odpowiedź od kogoś, kto zna polskie przepisy.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Analizujemy Twój model biznesowy, obecne ryzyka, dokumentację, struktury płacowe i wymogi regulacyjne. Dostajesz jasny plan z priorytetami i rekomendacjami." },
      { number: "02.", heading: "Wybór modelu doradztwa", description: "Wybierasz zakres: stałe wsparcie prawne i podatkowe, pakiety godzin doradczych, projekty compliance (audyty, polityki, przenoszenie procesów), pomoc przy wejściu na rynek lub restrukturyzacji." },
      { number: "03.", heading: "Dokumentacja i wdrożenie zgodności", description: "Przygotowujemy lub aktualizujemy: umowy, aneksy, regulaminy, polityki, dokumentację RODO, struktury płacowe, procesy administracji kadrowej i procesy operacyjne." },
      { number: "04.", heading: "Bieżące wsparcie i opieka ekspertów", description: "Śledzimy zmiany w przepisach, pilnujemy zgodności, doradzamy przy decyzjach kadrowych i pomagamy w codziennej pracy firmy." },
      { number: "05.", heading: "Skalowanie i zarządzanie ryzykiem", description: "Gdy firma rośnie, aktualizujemy jej strukturę prawną, dokumentację, rozwiązania podatkowe i procesy HR, żeby nadal działała bezpiecznie i sprawnie." },
    ],
  },
  details: {
    heading: "Trzy obszary – odpowiedź na każde pytanie o compliance.",
    subheading: "Bez względu na to, czy wchodzisz do Polski po raz pierwszy, szybko się rozwijasz, czy przechodzisz restrukturyzację – sprawy prawne, podatkowe i operacyjne bierzemy na siebie, żeby Twój zespół nie musiał się nimi zajmować.",
    cards: [
      { icon: "/images/icon-gears-process-optimization.png", heading: "Doradztwo prawne (Polska / UE)", description: "Nie masz pewności, czy Twój model zatrudnienia jest zgodny z prawem? Przeglądamy umowy, struktury B2B i dokumentację pracowniczą – i wskazujemy ryzyka, zanim staną się problemami. Umowy o pracę i dokumentacja, zgodność z prawem pracy, RODO i bezpieczeństwo danych, regulaminy i polityki wewnętrzne, zapobieganie sporom i ograniczanie ryzyka, formy współpracy: B2B / UoP / EOR / PEO." },
      { icon: "/images/icon-chart-growth-scalability.png", heading: "Doradztwo biznesowe i operacyjne", description: "Planujesz otworzyć spółkę w Polsce, ale nie wiesz, jaka forma prawna pasuje do Twojej struktury? Rozpisujemy możliwości, liczymy koszty i przeprowadzamy Cię przez rejestrację. Strategia wejścia na rynek i założenie spółki, optymalizacja procesów (HR, płace, finanse), audyty zgodności, ocena ryzyka operacyjnego, procesy onboardingu i obiegu dokumentów, wsparcie restrukturyzacji i skalowania." },
      { icon: "/images/icon-folders-document-management.png", heading: "Doradztwo podatkowe i płacowe", description: "Zatrudniasz specjalistów w Polsce i zastanawiasz się, jak to zrobić bez przepłacania? Przygotowujemy pełne symulacje kosztów: UoP, B2B czy EOR – na prawdziwych liczbach, a nie szacunkach. Zgodność płacowa i modele kalkulacji wynagrodzeń, podatki, ZUS, benefity i dodatki, optymalizacja podatkowa dla pracowników i kontraktorów, obsługa płac transgranicznych, symulacje kosztów zatrudnienia lub założenia spółki." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group ma świetny zespół liderów i ludzi o kreatywnych talentach. To osobowości, które w naturalny sposób przyciągają innych, a Zarząd firmy wyróżnia się w biznesie szczególnie etyczną postawą. Branża doradcza jest tu wyborem wynikającym z pasji do ludzi – i to widać.",
      author: "Marek Makarewicz",
      role: "Financial Modeling Associate",
      company: "London Stock Exchange Group",
    },
  ],
  caseStudySlugs: [
    "hedepy",
    "transformacja-hr-datumo",
    "country-sales-manager-kardex",
    "60-zatrudnien-1600-aplikacji",
  ],
};

/** Karty trzech obszarów doradztwa (sekcja „Trzy obszary…”) */
export const consultingCards = [
  {
    icon: "/images/icon-gears-process-optimization.png",
    heading: "Doradztwo prawne (Polska / UE)",
    quote: "Nie masz pewności, czy Twój model zatrudnienia jest zgodny z prawem? Przeglądamy umowy, struktury B2B i dokumentację pracowniczą – i wskazujemy ryzyka, zanim staną się problemami.",
    items: [
      "Umowy o pracę i dokumentacja",
      "Zgodność z prawem pracy",
      "RODO i bezpieczeństwo danych",
      "Regulaminy i polityki wewnętrzne",
      "Zapobieganie sporom i ograniczanie ryzyka",
      "Formy współpracy: B2B / UoP / EOR / PEO",
    ],
  },
  {
    icon: "/images/icon-chart-growth-scalability.png",
    heading: "Doradztwo biznesowe i operacyjne",
    quote: "Planujesz otworzyć spółkę w Polsce, ale nie wiesz, jaka forma prawna pasuje do Twojej struktury? Rozpisujemy możliwości, liczymy koszty i przeprowadzamy Cię przez rejestrację.",
    items: [
      "Strategia wejścia na rynek i założenie spółki",
      "Optymalizacja procesów (HR, płace, finanse)",
      "Audyty zgodności",
      "Ocena ryzyka operacyjnego",
      "Procesy onboardingu i obiegu dokumentów",
      "Wsparcie restrukturyzacji i skalowania",
    ],
  },
  {
    icon: "/images/icon-folders-document-management.png",
    heading: "Doradztwo podatkowe i płacowe",
    quote: "Zatrudniasz specjalistów w Polsce i zastanawiasz się, jak to zrobić bez przepłacania? Przygotowujemy pełne symulacje kosztów: UoP, B2B czy EOR – na prawdziwych liczbach, a nie szacunkach.",
    items: [
      "Zgodność płacowa i modele kalkulacji wynagrodzeń",
      "Podatki, ZUS, benefity i dodatki",
      "Optymalizacja podatkowa dla pracowników i kontraktorów",
      "Obsługa płac transgranicznych",
      "Symulacje kosztów zatrudnienia lub założenia spółki",
    ],
  },
];

/** Karty sekcji „Rozpoznajesz swoją sytuację?” */
export const situationSection = {
  heading: "Rozpoznajesz swoją sytuację?",
  description:
    "Najbardziej przydajemy się firmom na etapie, w którym błędy w compliance kosztują więcej niż pomoc eksperta.",
};

export const situationCards = [
  {
    icon: "🌍",
    label: "Wejście do Polski",
    quote: "„Wchodzimy do Polski i musimy wiedzieć, z czym to się wiąże – prawnie i finansowo.”",
    description: "Spółka czy EOR, struktura podatkowa, pierwsze umowy o pracę, obowiązki regulacyjne – wszystko rozpisujemy, zanim podejmiesz decyzję.",
    tags: ["Technologie", "Logistyka", "Finanse", "Handel"],
  },
  {
    icon: "⚡",
    label: "Szybki wzrost",
    quote: "„Zatrudniamy w Polsce 10–50 osób, a nasze rozwiązania kadrowe i prawne nie nadążają za tempem.”",
    description: "Sprawdzamy obecne rozwiązania, łatamy luki w compliance i porządkujemy sprawy prawne i kadrowe tak, żeby nadążały za wzrostem firmy.",
    tags: ["Scale-upy", "Firmy z udziałem PE", "BPO / SSC", "Produkcja"],
  },
  {
    icon: "📝",
    label: "Restrukturyzacja",
    quote: "„Mamy spółkę w Polsce, ale od lat nikt nie przeglądał naszych umów, płac ani zgodności z przepisami.”",
    description: "Pełny audyt zgodności, przegląd umów, ponowne przeliczenie płac i ocena ryzyka regulacyjnego – zanim problem zamieni się w karę.",
    tags: ["Działające spółki", "Po przejęciu", "Przygotowanie do audytu"],
  },
];

/** Nagłówek sekcji korzyści na tej stronie */
export const benefitsSection = {
  heading: "W czym pomagamy",
  subtitle: "Doradztwo w trzech głównych obszarach.",
};

export const faqItems: FAQItem[] = [
  {
    question: "Czym jest doradztwo biznesowe w Pomerico?",
    answer: "To doradztwo strategiczne w sprzedaży, marketingu, restrukturyzacji i skalowaniu firmy. Proponujemy praktyczne rozwiązania sprawdzone w ponad 2500 projektach."
  },
  {
    question: "Jak wpływa to na rentowność?",
    answer: "Pomagamy obniżyć koszty operacyjne, uporządkować strukturę firmy i opracować skuteczną strategię sprzedaży i marketingu. Klienci często obniżają koszty o 10% i więcej oraz zwiększają produktywność."
  },
  {
    question: "Dlaczego Pomerico jest lepszym partnerem niż duże firmy doradcze?",
    answer: "Działamy szybko i elastycznie, w rozsądnych kosztach. W odróżnieniu od dużych korporacji dopasowujemy się do Twojej sytuacji i dajemy przewidywalne, mierzalne wyniki bez zawyżonych kosztów ogólnych."
  },
  {
    question: "Czy potrzebuję spółki, aby zatrudniać pracowników w Polsce?",
    answer: "Nie. Przez Pomerico możesz legalnie zatrudniać w modelu EOR/PEO i działać od razu, a obowiązki prawne związane z zatrudnieniem bierzemy na siebie."
  },
  {
    question: "Czy Pomerico pomoże mojej firmie w sprawach prawa pracy i umów?",
    answer: "Tak, przygotowujemy umowy, aktualizujemy polityki, dbamy o zgodność z prawem pracy i pomagamy zapobiegać sporom oraz ryzyku prawnemu."
  },
  {
    question: "Czy oferujecie doradztwo podatkowe i płacowe dla firm międzynarodowych?",
    answer: "Tak. Obejmuje ono ZUS, benefity, dodatki, naliczanie wynagrodzeń, optymalizację podatkową i struktury zatrudnienia transgranicznego."
  },
  {
    question: "Jak pomagacie przy wejściu na rynek polski?",
    answer: "Pomagamy w rekrutacji, wyborze formy prawnej, sprawach podatkowych, procesach operacyjnych i organizacji biura. Oferujemy też modele EOR/PEO, dzięki którym szybko wejdziesz na rynek."
  },
  {
    question: "Czy możecie przeprowadzić audyt naszych obecnych procesów HR, płacowych lub prawnych?",
    answer: "Tak, przeprowadzamy pełne audyty zgodności z jasnymi rekomendacjami i wsparciem we wdrożeniu."
  },
  {
    question: "Czy oferujecie długoterminowe lub stałe wsparcie doradcze?",
    answer: "Tak, wielu klientów korzysta ze stałego doradztwa, żeby firma pozostała zgodna z przepisami także wtedy, gdy rośnie."
  },
];
