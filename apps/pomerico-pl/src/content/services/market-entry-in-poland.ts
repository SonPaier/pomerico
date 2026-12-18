import type { ServicePageData, FAQItem } from "@pomerico/content";
import type { ComparisonTableProps } from "@pomerico/ui/ComparisonTable";
import type { DecisionCard } from "@pomerico/ui/DecisionCards";

export const marketEntryComparisonTable: ComparisonTableProps = {
  title: "4 modele. Jeden właściwy wybór\ndla Twojej sytuacji.",
  subtitle: "Jak wejść na rynek polski",
  columns: [
    {
      name: "Doradztwo przy wejściu na rynek",
      tagline: "Strategia i doradztwo prawne, zanim zaczniesz działać",
      highlight: "good",
    },
    {
      name: "Lokalna obsługa operacyjna",
      tagline: "Działaj w Polsce bez własnej spółki",
      highlight: "good",
      badge: "Najpopularniejszy",
    },
    {
      name: "Wejście i skalowanie",
      tagline: "Doradztwo + outsourcing jako pomost do własnej spółki",
      highlight: "good",
    },
    {
      name: "Własna spółka (sp. z o.o.)",
      tagline: "Pełna niezależność – ale i pełna złożoność",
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
        { text: "1500–5000 €+ (notariusz, KRS, obsługa prawna)", type: "bad" },
      ],
    },
    {
      label: "Kwestie prawne i zgodność z przepisami",
      values: [
        "Wskazówki i rekomendacje – wdrażasz samodzielnie",
        { text: "✓ W pełni prowadzone przez Pomerico", type: "good" },
        { text: "✓ Prowadzone przez Pomerico w okresie przejściowym", type: "good" },
        { text: "✗ Pełna odpowiedzialność po Twojej stronie – wymaga lokalnej wiedzy", type: "bad" },
      ],
    },
    {
      label: "Kadry i płace",
      values: [
        "Poza zakresem",
        { text: "✓ Kompleksowo: umowy, płace, ZUS, benefity", type: "good" },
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
        "Ponad 50 pracowników, aby koszty były uzasadnione",
      ],
    },
    {
      label: "Droga do własnej spółki",
      values: [
        "Pomagamy podjąć decyzję – bez wbudowanego etapu przejściowego",
        { text: "✓ Sprawne przejście, gdy będziesz gotowy", type: "good" },
        { text: "✓ Zaprojektowany jako pomost – założenie spółki w zakresie", type: "good" },
        "Już ją masz",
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
      "Otrzymujesz plan działania obejmujący kwestie prawne, podatkowe i operacyjne, zanim zaangażujesz jakiekolwiek zasoby. Idealny pierwszy krok.",
  },
  {
    icon: "⚡",
    model: "Lokalna obsługa operacyjna",
    quote: "„Musimy działać w Polsce od zaraz, bez zakładania spółki.”",
    description:
      "Najszybsza droga na rynek. Pomerico zajmuje się zatrudnieniem, HR, księgowością i zgodnością z przepisami – Ty skupiasz się na biznesie.",
  },
  {
    icon: "📈",
    model: "Wejście i skalowanie",
    quote: "„Planujemy długoterminową obecność, ale chcemy przejść do niej w uporządkowany sposób.”",
    description:
      "Zaczynasz od outsourcingu, stopniowo skalujesz działalność i przenosisz ją do własnej spółki, gdy będziesz gotowy.",
  },
  {
    icon: "🏢",
    model: "Własna spółka",
    quote: "„Postawiliśmy na Polskę i potrzebujemy pełnej niezależności.”",
    description:
      "Najlepsza opcja przy ponad 50 pracownikach i działalności długoterminowej. Pomerico nadal może wspierać Cię w formalnościach prawnych i bieżącym HR.",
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
      "<p>Usługa <b>wejścia na rynek polski</b> Pomerico to kompleksowe wsparcie dla zagranicznych firm, które planują rozpocząć działalność w Polsce. Oferujemy trzy elastyczne modele współpracy dopasowane do potrzeb Twojej firmy.</p><p><b>Doradztwo przy wejściu na rynek</b> – doradztwo prawne i podatkowe, analiza kosztów i rekomendacja najlepszej formy prawnej wejścia na rynek.</p><p><b>Lokalna obsługa operacyjna</b> – przejmujemy pełne wsparcie operacyjne, dzięki czemu możesz działać bez zakładania lokalnej spółki. Zajmujemy się zatrudnieniem pracowników, zarządzaniem HR, księgowością i zgodnością z przepisami. Możemy też oddelegować naszych specjalistów od księgowości, finansów, a nawet sprzedaży, którzy będą reprezentować Twoją firmę i sprzedawać jej usługi w Polsce.</p><p><b>Wejście i skalowanie</b> – połączenie doradztwa strategicznego z praktycznym outsourcingiem wybranych funkcji operacyjnych (HR, księgowość, administracja, IT) jako etap przejściowy przed założeniem własnej spółki.</p><p><b>Sales-as-a-Service</b> – uruchom i rozwijaj sprzedaż w Polsce dzięki naszej znajomości lokalnego rynku.</p><p><b>Marketing-as-a-Service</b> – pełne wsparcie w budowaniu i rozwijaniu Twojej marki na polskim rynku.</p><p><b>Doradztwo podatkowe i prawne</b> – zintegrowane wsparcie prawne i podatkowe, które zapewnia bezpieczne i sprawne działanie.</p>",
    iconList: [
      { bold: "Prostsze wejście na rynek –", text: "Pomerico zajmuje się całym uruchomieniem działalności w Polsce, w tym sprawami prawnymi, podatkowymi, kadrowymi i płacowymi, więc wchodzisz na rynek bez problemów operacyjnych." },
      { bold: "Szybki start operacyjny –", text: "Dzięki uporządkowanym procesom i znajomości lokalnego rynku szybko uruchamiasz i skalujesz działalność, unikając opóźnień i ryzyka na etapie organizacji." },
      { bold: "Zgodność z przepisami i kontrola ryzyka –", text: "Dzięki kompleksowemu wsparciu prawnemu, podatkowemu i operacyjnemu Twoja firma pozostaje w pełni zgodna z przepisami, ryzyko regulacyjne jest minimalne, a działalność przebiega bez zakłóceń." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-shield-compliance-protection.png", heading: "Kompleksowe wsparcie", description: "Obejmuje wszystkie kluczowe aspekty wejścia na polski rynek." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Elastyczne wejście na rynek", description: "Rozpoczynasz działalność bez formalnych obowiązków związanych z zakładaniem spółki." },
    { icon: "/images/icon-wrench-technical-support.png", heading: "Optymalizacja kosztów i ryzyka", description: "Korzystasz z lokalnego zaplecza Pomerico i unikasz kosztów administracyjnych i prawnych." },
    { icon: "/images/icon-checklist-full-support.png", heading: "Pełne wsparcie operacyjne", description: "Od biura i zarządzania zespołem po HR i zgodność z przepisami." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nasze wsparcie wejścia na rynek polski?",
    description: "Usługa wejścia na rynek polski jest dla organizacji międzynarodowych, które chcą zacząć działalność w Polsce szybko, zgodnie z przepisami i bez niepotrzebnych komplikacji. Zapewniamy kompletne rozwiązanie – od spraw prawnych, podatkowych i kadrowych po wsparcie operacyjne i administracyjne – a Ty możesz skupić się na budowaniu biznesu, a nie na biurokracji.",
    items: [
      { bold: "Firm planujących ekspansję do Polski –", text: "które potrzebują lokalnego partnera do obsługi kwestii prawnych, podatkowych i kadrowych." },
      { bold: "Firm otwierających nowy zakład (greenfield) –", text: "nową fabrykę, magazyn lub centrum operacyjne w Polsce, dla których przed startem trzeba zrekrutować, zatrudnić i wdrożyć cały zespół." },
      { bold: "Firm, które chcą przetestować polski rynek –", text: "zanim założą spółkę." },
      { bold: "Firm, które chcą zatrudniać lokalnych specjalistów i nimi zarządzać –", text: "(marketing, finanse, IT, operacje) bez otwierania spółki w Polsce." },
      { bold: "Firm, które cenią elastyczność i rozsądne koszty –", text: "a przy tym chcą zachować pełną kontrolę nad działalnością i jej przejrzystość." },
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
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od poznania Twojej organizacji. Analizujemy obecne procesy, możliwości zespołu, koszty i wyzwania operacyjne. Na tej podstawie wskazujemy obszary, w których outsourcing przyniesie największy zwrot z inwestycji (ROI)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Budujemy model BPO dopasowany do Twoich potrzeb: zakres, KPI, strukturę zespołu i narzędzia do raportowania. Każdy projekt ma przypisanego Project Managera i Team Leadera, którzy odpowiadają za jakość i komunikację." },
      { number: "03.", heading: "Wdrożenie i onboarding", description: "W ciągu kilku tygodni przejmujemy Twoje procesy operacyjne. Zajmujemy się rekrutacją, onboardingiem, zgodnością z przepisami, administracją kadrową i płacową, więc przejście odbywa się bez przestojów i zakłóceń. Twój zespół zaczyna działać – od razu." },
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
    answer: "Polska to największy rynek Europy Środkowo-Wschodniej, z wysoko wykwalifikowanymi kadrami i konkurencyjnymi kosztami pracy. Dzięki położeniu jest jednym z najatrakcyjniejszych ośrodków nearshoringu, zwłaszcza dla firm nordyckich i unijnych – z Kopenhagi do Gdańska leci się zaledwie godzinę. Z Pomerico zyskujesz lokalnego partnera outsourcingowego w Polsce i doradcę przy wejściu na rynek, który zna ten rynek od podszewki."
  },
  {
    question: "Czy muszę założyć spółkę, aby rozpocząć działalność w Polsce?",
    answer: "Niekoniecznie. Dzięki usługom EOR/PEO Pomerico możesz zatrudniać pracowników i działać od razu, bez tworzenia spółki zależnej – i odłożyć jej założenie do momentu, gdy Twój biznes będzie na to gotowy."
  },
  {
    question: "Czy Pomerico może pomóc mi zatrudnić pracowników przed założeniem spółki?",
    answer: "Tak, to jedna z największych zalet tego rozwiązania. W modelu EOR Pomerico zostaje oficjalnym pracodawcą, więc możesz zatrudniać i działać od razu, a w tym czasie przygotować się do długoterminowego wejścia na rynek."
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
    question: "Co obejmuje „wejście na rynek polski” i jak to działa?",
    answer: "Wejście na rynek polski to uruchomienie lub rozszerzenie działalności na polskim rynku ze wsparciem Pomerico w zakresie zgodności z przepisami, rekrutacji, płac, zatrudnienia w modelu EOR/PEO, organizacji biura, procesów HR i wdrożenia operacyjnego – bez konieczności budowania lokalnej infrastruktury od zera."
  },
];
