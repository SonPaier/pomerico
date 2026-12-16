import type { ServicePageData, FAQItem } from "@pomerico/content";
import type { ComparisonTableProps } from "@pomerico/ui/ComparisonTable";
import type { DecisionCard } from "@pomerico/ui/DecisionCards";

export const marketEntryComparisonTable: ComparisonTableProps = {
  title: "4 modele. Który pasuje\ndo Twojej sytuacji?",
  subtitle: "Jak wejść na rynek polski",
  columns: [
    {
      name: "Doradztwo przy wejściu na rynek",
      tagline: "Strategia i wsparcie prawne, zanim podejmiesz decyzję",
      highlight: "good",
    },
    {
      name: "Lokalna obsługa operacyjna",
      tagline: "Działaj w Polsce bez własnej spółki",
      highlight: "good",
      badge: "Najczęściej wybierany",
    },
    {
      name: "Wejście i skalowanie",
      tagline: "Doradztwo + outsourcing jako pomost do własnej spółki",
      highlight: "good",
    },
    {
      name: "Własna spółka (sp. z o.o.)",
      tagline: "Pełna niezależność, ale też najwięcej formalności",
      highlight: "bad",
    },
  ],
  rows: [
    {
      label: "Dla kogo",
      values: [
        "Firmy, które przed decyzją o Polsce potrzebują jasnego obrazu sytuacji",
        { text: "Szybkie, zgodne z prawem działanie bez zakładania spółki", type: "good" },
        "Ekspansja średnioterminowa z drogą do pełnej niezależności",
        "Długoterminowa obecność, ponad 50 pracowników, potrzeba pełnej kontroli operacyjnej",
      ],
    },
    {
      label: "Czas uruchomienia",
      values: [
        { text: "1–2 tygodnie", type: "good" },
        { text: "1–3 tygodnie", type: "good" },
        "2–6 tygodni",
        { text: "2–4 miesiące", type: "bad" },
      ],
    },
    {
      label: "Koszt uruchomienia",
      values: [
        "Wyłącznie wynagrodzenie za doradztwo",
        { text: "0 € za założenie spółki – brak kosztów na start", type: "good" },
        "Doradztwo + uruchomienie outsourcingu",
        { text: "1 500–5 000 €+ (notariusz, KRS, obsługa prawna)", type: "bad" },
      ],
    },
    {
      label: "Kwestie prawne i compliance",
      values: [
        "Wskazówki i rekomendacje – wdrażasz samodzielnie",
        { text: "✓ W całości po stronie Pomerico", type: "good" },
        { text: "✓ Po stronie Pomerico w okresie przejściowym", type: "good" },
        { text: "✗ Pełna odpowiedzialność po Twojej stronie – wymaga lokalnej wiedzy", type: "bad" },
      ],
    },
    {
      label: "Kadry i płace",
      values: [
        "Poza zakresem",
        { text: "✓ Wszystko: umowy, płace, ZUS, benefity", type: "good" },
        { text: "✓ W outsourcingu, dopóki nie zbudujesz własnych zasobów", type: "good" },
        { text: "✗ Twój zespół musi to prowadzić lub zatrudnić księgowego", type: "bad" },
      ],
    },
    {
      label: "Lokalny przedstawiciel / sprzedaż",
      values: [
        "Poza zakresem",
        { text: "✓ Specjaliści Pomerico mogą reprezentować Cię i sprzedawać w Twoim imieniu", type: "good" },
        "Dostępne jako opcja dodatkowa",
        "Rekrutujesz samodzielnie",
      ],
    },
    {
      label: "Elastyczność / wyjście",
      values: [
        "Rozliczenie projektowe, łatwe zakończenie",
        { text: "Skalowanie lub wyjście z 30-dniowym wypowiedzeniem", type: "good" },
        "Uporządkowany plan przejścia",
        { text: "Likwidacja: 3–12 miesięcy", type: "bad" },
      ],
    },
    {
      label: "Miesięczne obciążenie administracyjne",
      values: [
        "Minimalne – tylko konsultacje i raporty",
        { text: "Minimalne – jedna faktura, resztą zajmuje się Pomerico", type: "good" },
        "Niskie – podzielone między Ciebie i Pomerico",
        { text: "Wysokie – comiesięczne deklaracje, sprawozdania, konieczny księgowy", type: "bad" },
      ],
    },
    {
      label: "Optymalna wielkość zespołu",
      values: [
        "Dowolna – etap przed zatrudnieniem",
        { text: "1–50 pracowników", type: "good" },
        "5–100 pracowników",
        "Ponad 50 pracowników – dopiero wtedy koszty się opłacają",
      ],
    },
    {
      label: "Droga do własnej spółki",
      values: [
        "Pomagamy podjąć decyzję – bez etapu przejściowego w pakiecie",
        { text: "✓ Sprawne przejście, gdy będziesz gotowy", type: "good" },
        { text: "✓ Pomost do własnej spółki – jej założenie wchodzi w zakres", type: "good" },
        "Masz ją już od początku",
      ],
    },
  ],
  ctaLabel: "Porozmawiajmy – bezpłatna konsultacja →",
  ctaHref: "/kontakt/",
  footnote:
    "Nie wiesz, który model jest dla Ciebie? Większość firm wchodzących do Polski zaczyna od lokalnej obsługi operacyjnej lub modelu „wejście i skalowanie”, a po ustabilizowaniu działalności przechodzi na własną spółkę. Pomerico prowadzi Cię przez każdy etap.",
};

export const marketEntryDecisionCards: DecisionCard[] = [
  {
    icon: "🔍",
    model: "Doradztwo przy wejściu na rynek",
    quote: "„Rozważamy Polskę, ale jeszcze nie podjęliśmy decyzji.”",
    description:
      "Dostajesz plan działania obejmujący prawo, podatki i operacje, zanim zainwestujesz czas i pieniądze. Dobry pierwszy krok.",
  },
  {
    icon: "⚡",
    model: "Lokalna obsługa operacyjna",
    quote: "„Musimy działać w Polsce od zaraz, bez zakładania spółki.”",
    description:
      "Najszybsza droga na rynek. Pomerico zajmuje się zatrudnieniem, HR, księgowością i compliance – Ty skupiasz się na biznesie.",
  },
  {
    icon: "📈",
    model: "Wejście i skalowanie",
    quote: "„Chcemy zostać w Polsce na dłużej, ale dojść do tego krok po kroku.”",
    description:
      "Zaczynasz od outsourcingu, stopniowo się rozwijasz, a gdy będziesz gotowy, przenosisz działalność do własnej spółki.",
  },
  {
    icon: "🏢",
    model: "Własna spółka",
    quote: "„Postawiliśmy na Polskę i potrzebujemy pełnej niezależności.”",
    description:
      "Najlepsza opcja przy ponad 50 pracownikach i działalności długoterminowej. Pomerico nadal może wspierać Cię w kwestiach prawnych przy zakładaniu spółki i w bieżącym HR.",
  },
];

export const data: ServicePageData = {
  slug: "market-entry-in-poland",
  title: "Wejście na rynek polski",
  metaDescription:
    "Wejście na rynek polski: porównaj EOR z założeniem spółki w Polsce i skorzystaj ze wsparcia prawnego, podatkowego, kadrowego i księgowego przy ekspansji.",
  hero: {
    heading: "Wejście na rynek polski",
    description:
      "<p>Usługa <b>wejścia na rynek polski</b> to pomoc dla zagranicznych firm, które chcą zacząć działalność w Polsce. Masz do wyboru trzy modele współpracy, które dopasujemy do Twojej firmy.</p><p><b>Doradztwo przy wejściu na rynek</b> – doradztwo prawne i podatkowe, analiza kosztów i rekomendacja najlepszej formy prawnej wejścia na rynek.</p><p><b>Lokalna obsługa operacyjna</b> – przejmujemy całą obsługę operacyjną, więc możesz działać bez zakładania lokalnej spółki. Zatrudniamy pracowników, prowadzimy HR i księgowość oraz pilnujemy zgodności z przepisami. Możemy też oddelegować naszych specjalistów od księgowości, finansów, a nawet sprzedaży, którzy będą reprezentować Twoją firmę i sprzedawać jej usługi w Polsce.</p><p><b>Wejście i skalowanie</b> – doradztwo strategiczne i outsourcing wybranych obszarów (HR, księgowość, administracja, IT) na czas przejściowy, zanim założysz własną spółkę.</p><p><b>Sales-as-a-Service</b> – uruchamiamy i rozwijamy Twoją sprzedaż w Polsce, korzystając ze znajomości lokalnego rynku.</p><p><b>Marketing-as-a-Service</b> – pomagamy budować i rozwijać Twoją markę na polskim rynku.</p><p><b>Doradztwo podatkowe i prawne</b> – pomoc prawna i podatkowa w jednym miejscu, żeby firma działała bezpiecznie i sprawnie.</p>",
    iconList: [
      { bold: "Prostsze wejście na rynek –", text: "Pomerico zajmuje się całym uruchomieniem działalności w Polsce, w tym sprawami prawnymi, podatkowymi, kadrowymi i płacowymi, więc wchodzisz na rynek bez problemów operacyjnych." },
      { bold: "Szybki start operacyjny –", text: "Dzięki sprawdzonym procesom i znajomości lokalnego rynku szybko zaczynasz i rozwijasz działalność, bez opóźnień i ryzyka na starcie." },
      { bold: "Zgodność z przepisami i kontrola ryzyka –", text: "Pomagamy w sprawach prawnych, podatkowych i operacyjnych, więc firma działa w pełni zgodnie z przepisami, z minimalnym ryzykiem regulacyjnym i bez przestojów." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-shield-compliance-protection.png", heading: "Wsparcie na każdym etapie", description: "Zajmujemy się wszystkimi ważnymi sprawami związanymi z wejściem na polski rynek." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Elastyczne wejście na rynek", description: "Zaczynasz działalność bez formalności związanych z zakładaniem spółki." },
    { icon: "/images/icon-wrench-technical-support.png", heading: "Optymalizacja kosztów i ryzyka", description: "Korzystasz z lokalnego zaplecza Pomerico i unikasz kosztów administracyjnych i prawnych." },
    { icon: "/images/icon-checklist-full-support.png", heading: "Pełne wsparcie operacyjne", description: "Od biura i zarządzania zespołem po HR i compliance." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nasze wsparcie wejścia na rynek polski?",
    description: "Usługa wejścia na rynek polski jest dla organizacji międzynarodowych, które chcą zacząć działalność w Polsce szybko, zgodnie z przepisami i bez niepotrzebnych komplikacji. Bierzemy na siebie wszystko – od spraw prawnych, podatkowych i kadrowych po obsługę operacyjną i administracyjną – żebyś mógł budować biznes, a nie walczyć z biurokracją.",
    items: [
      { bold: "Firm planujących ekspansję do Polski –", text: "które potrzebują lokalnego partnera do obsługi kwestii prawnych, podatkowych i kadrowych." },
      { bold: "Firm otwierających nowy zakład (greenfield) –", text: "nową fabrykę, magazyn lub centrum operacyjne w Polsce, dla których przed startem trzeba zrekrutować, zatrudnić i wdrożyć cały zespół." },
      { bold: "Firm, które chcą przetestować polski rynek –", text: "zanim założą spółkę." },
      { bold: "Firm, które chcą zatrudniać lokalnych specjalistów i nimi zarządzać –", text: "(marketing, finanse, IT, operacje) bez otwierania spółki w Polsce." },
      { bold: "Firm, które cenią elastyczność i rozsądne koszty –", text: "a przy tym chcą zachować pełną kontrolę i wgląd w działania." },
      { bold: "Firm szukających partnera, a nie tylko dostawcy –", text: "kogoś, kto rozumie ich cele, działa na miejscu i daje mierzalne wyniki." },
    ],
  },
  tagline: {
    heading: "Bez względu na skalę działamy jak Twój lokalny zespół w Polsce.",
    description: "Wspieramy zarówno globalne korporacje wchodzące na polski rynek, jak i szybko rosnące firmy technologiczne i usługowe rozwijające działalność w Europie Środkowej.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od poznania Twojej organizacji. Analizujemy obecne procesy, możliwości zespołu, koszty i wyzwania operacyjne. Na tej podstawie wskazujemy obszary, w których outsourcing najbardziej się opłaci." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Ustalamy model BPO pod Twoje potrzeby: zakres, KPI, strukturę zespołu i narzędzia do raportowania. Każdy projekt ma swojego Project Managera i Team Leadera, którzy odpowiadają za jakość i komunikację." },
      { number: "03.", heading: "Wdrożenie i onboarding", description: "W ciągu kilku tygodni przejmujemy Twoje procesy operacyjne. Zajmujemy się rekrutacją, onboardingiem, zgodnością z przepisami, administracją kadrową i płacową, więc przejście odbywa się bez przestojów i zakłóceń. Twój zespół działa od pierwszego dnia." },
      { number: "04.", heading: "Raportowanie i optymalizacja", description: "Regularnie przesyłamy raporty i rekomendacje strategiczne. Na podstawie danych stale poprawiamy procesy, koszty i efektywność. Dzięki temu współpraca staje się długoterminowym partnerstwem, a nie jednorazową usługą." },
    ],
  },
  details: {
    heading: "Jak to działa",
    cards: [
      { icon: "/images/icon-recruitment-talent-search.png", heading: "Rekrutacja", description: "Znajdujemy specjalistów, do których nie dotrzesz samodzielnie – od inżynierów po analityków i ekspertów IT." },
      { icon: "/images/icon-handshake-partnership-reliability.png", heading: "Zatrudnienie", description: "Zatrudniamy ich na umowach zgodnych z prawem, prowadzimy płace i dbamy o pełne bezpieczeństwo prawne." },
      { icon: "/images/icon-puzzle-team-integration.png", heading: "Onboarding", description: "Wprowadzamy nowych pracowników do zespołu i kultury Twojej firmy." },
      { icon: "/images/icon-strategy-market-entry.png", heading: "Operacje", description: "Zajmujemy się bieżącym HR, motywacją, organizacją biura i wyposażeniem." },
      { icon: "/images/icon-shield-compliance-protection.png", heading: "Wsparcie", description: "Masz stałą opiekę naszych ekspertów, którzy działają jak Twój wewnętrzny zespół." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico wyróżnia się rzetelnością i efektywnością, dzięki czemu wiem, że mogę im w pełni zaufać. Ich skuteczność w HR, marketingu i innych obszarach strategicznych zasługuje na uznanie i stoi za imponującą jakością ich usług. To najlepsza firma w branży, z jaką miałem przyjemność współpracować. Zdecydowanie polecam.",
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
    question: "Jak Pomerico może pomóc mi wejść na polski rynek?",
    answer: "Oferujemy doradztwo, outsourcing i modele mieszane. Obejmują one HR, płace, sprzedaż, zarządzanie biurem, podatki i sprawy prawne. Możesz działać bez zakładania spółki, w pełni zgodnie z przepisami."
  },
  {
    question: "Jakie korzyści daje współpraca z Pomerico przy wejściu na rynek?",
    answer: "Szybsze wejście, niższe koszty i mniejsze ryzyko. Pomagaliśmy firmom, które w kilka tygodni zbudowały od zera pełne zespoły i oszczędziły w ten sposób miesiące przygotowań."
  },
  {
    question: "Dlaczego Polska to strategiczna lokalizacja dla biznesu?",
    answer: "Polska to największy rynek Europy Środkowo-Wschodniej, z wysoko wykwalifikowanymi kadrami i konkurencyjnymi kosztami pracy. Dzięki położeniu jest jednym z najatrakcyjniejszych ośrodków nearshoringu, zwłaszcza dla firm nordyckich i unijnych – z Kopenhagi do Gdańska leci się zaledwie godzinę. Pomerico to lokalny partner od outsourcingu i doradztwa przy wejściu na rynek, który zna Polskę od podszewki."
  },
  {
    question: "Czy muszę założyć spółkę, aby rozpocząć działalność w Polsce?",
    answer: "Niekoniecznie. Dzięki usługom EOR/PEO Pomerico możesz zatrudniać pracowników i działać od razu, bez tworzenia spółki zależnej – i odłożyć jej założenie do momentu, gdy Twój biznes będzie na to gotowy."
  },
  {
    question: "Czy Pomerico może pomóc mi zatrudnić pracowników przed założeniem spółki?",
    answer: "Tak, to jedna z największych zalet tego rozwiązania. W modelu EOR Pomerico zostaje formalnym pracodawcą, więc możesz zatrudniać i działać od razu, a w tym czasie przygotować się do długoterminowej obecności na rynku."
  },
  {
    question: "Czy Pomerico może zbudować zespół dla nowej lokalizacji lub fabryki w Polsce?",
    answer: "Tak. W inwestycjach typu greenfield rekrutujemy, zatrudniamy i wdrażamy cały zespół od zera, aby był gotowy przed uruchomieniem zakładu. Zrealizowaliśmy to dla nowego, zautomatyzowanego centrum dystrybucyjnego na Dolnym Śląsku (case study SSI Schäfer)."
  },
  {
    question: "Czy Pomerico wspiera organizację biura lub pracę hybrydową?",
    answer: "Tak. Pomagamy zorganizować biuro i pracę hybrydową, zarządzamy sprzętem i przygotowujemy onboarding dopasowany do Twoich potrzeb operacyjnych."
  },
  {
    question: "Czy mogę przetestować polski rynek, zanim w pełni się zaangażuję?",
    answer: "Tak, zatrudnienie w modelu EOR pozwala uruchomić zespół pilotażowy lub niewielką działalność i rozwijać ją później, zależnie od wyników i popytu."
  },
  {
    question: "Jak rozpocząć wejście na polski rynek z Pomerico?",
    answer: "Wystarczy, że przedstawisz swoje cele kadrowe lub operacyjne. Przygotujemy pełny plan wejścia na rynek z harmonogramem, stanowiskami, kosztami i najlepszą strukturą prawną, aby szybko i bezpiecznie uruchomić działalność."
  },
  {
    question: "Co obejmuje wejście na rynek polski i jak to działa?",
    answer: "Wejście na rynek polski to uruchomienie lub rozwój działalności w Polsce. Pomerico pomaga przy zgodności z przepisami, rekrutacji, płacach, zatrudnieniu w modelu EOR/PEO, organizacji biura, procesach HR i onboardingu – nie musisz budować lokalnej infrastruktury od zera."
  },
];
