import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "bpo-business-process-outsourcing",
  title: "BPO – outsourcing procesów biznesowych",
  metaDescription:
    "Firma BPO z Gdańska: przejmujemy procesy finansowe, HR, administracyjne i back office, które prowadzi stały zespół. Stała opłata miesięczna, uzgodnione KPI.",
  hero: {
    heading: "BPO – outsourcing procesów biznesowych w Polsce",
    description:
      "<p>Outsourcing procesów biznesowych (BPO) w Pomerico oznacza przejęcie pełnej odpowiedzialności za wybrane procesy operacyjne w Twojej firmie – takie jak HR, administracja, finanse czy wsparcie IT. Dzięki temu rozwiązaniu otrzymujesz gotowe rezultaty bez angażowania własnych zasobów wewnętrznych. Pomerico zapewnia stały zespół specjalistów i profesjonalne zarządzanie oraz gwarantuje realizację uzgodnionych KPI. Pomerico to firma BPO z siedzibą w Gdańsku, która prowadzi te procesy dla klientów międzynarodowych.</p><p>Za Twoją zgodą wykorzystujemy AI przy powtarzalnych krokach w procesach, które dla Ciebie prowadzimy. Każdy wynik sprawdza i zatwierdza człowiek.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie wewnętrzne –", text: "Pomerico bierze pełną odpowiedzialność za procesy HR, finansowe, IT i administracyjne, dzięki czemu Twój zespół może skupić się na priorytetach strategicznych." },
      { bold: "Szybsze rezultaty operacyjne –", text: "Stałe zespoły i profesjonalne zarządzanie szybko dostarczają gotowe rezultaty, bez opóźnień i wąskich gardeł operacyjnych." },
      { bold: "Niezawodna realizacja wyników –", text: "Uzgodnione KPI są konsekwentnie realizowane, co zapewnia stabilne, przewidywalne i wysokiej jakości rezultaty operacyjne." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Optymalizacja kosztów operacyjnych", description: "Dzięki skutecznym rozwiązaniom podatkowym, prawnym i operacyjnym znacząco obniżamy koszty prowadzenia Twojej działalności. Współpraca z Pomerico to inwestycja, która się zwraca." },
    { icon: "/images/icon-folders-document-management.png", heading: "Pełne wsparcie administracyjne", description: "Rekrutacją, HR, płacami i benefitami w całości zarządza Pomerico, dzięki czemu możesz skupić się na obszarach strategicznych." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Skalowalność i szybkie uruchomienie", description: "Gotowe zespoły specjalistów możemy uruchomić w ciągu kilku dni, w zależności od usługi. Obejmuje to również rozwiązania nearshoringu w Polsce dla firm międzynarodowych." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Stały Project Manager", description: "Zapewniamy eksperta odpowiedzialnego za bieżącą komunikację, realizację celów i raportowanie wyników." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nasze BPO?",
    description: "Nasze rozwiązania BPO są przeznaczone dla organizacji, które chcą oszczędzać czas, obniżać koszty i skupić się na tym, co naprawdę napędza rozwój ich biznesu. Przejmujemy operacje, aby Twoje zespoły mogły skoncentrować się na strategii, innowacjach i skalowaniu.",
    items: [
      { bold: "Dynamicznie rozwijających się firm –", text: "które potrzebują skalowalnego wsparcia operacyjnego (np. HR, finanse, IT)." },
      { bold: "Firm, które chcą obniżyć koszty zatrudnienia –", text: "bez obniżania jakości usług." },
      { bold: "Firm działających międzynarodowo –", text: "które potrzebują zaufanego lokalnego partnera w Polsce, rozumiejącego przepisy, specyfikę rynku i kulturę." },
      { bold: "Firm ze złożonymi procesami –", text: "które wymagają automatyzacji, standaryzacji lub świeżego spojrzenia na optymalizację." },
      { bold: "Firm, które szukają partnera, a nie dostawcy –", text: "kogoś, kto rozumie ich cele i bierze pełną odpowiedzialność za wyniki." },
    ],
  },
  tagline: {
    heading: "Firmy wybierają BPO w Pomerico, ponieważ dostarczamy mierzalne wyniki – nie obietnice.",
    description: "92% skuteczności projektów, rotacja na poziomie 0–7% i całe zespoły wdrożone w mniej niż 3 tygodnie – przy przejrzystej, stałej opłacie miesięcznej i bez ukrytych kosztów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od poznania Twojej organizacji. Analizujemy obecne procesy, możliwości zespołu, koszty i wyzwania operacyjne. Na tej podstawie wskazujemy obszary, w których outsourcing przyniesie największy zwrot z inwestycji (ROI)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Budujemy model BPO dopasowany do Twoich potrzeb: określamy zakres, KPI, strukturę zespołu i narzędzia raportowe. Każdy projekt ma stałego Project Managera i Team Leadera, którzy odpowiadają za jakość i komunikację." },
      { number: "03.", heading: "Wdrożenie i onboarding", description: "W ciągu zaledwie kilku tygodni przejmujemy Twoje procesy operacyjne. Zajmujemy się rekrutacją, onboardingiem, zgodnością z przepisami, administracją kadrową i płacową, zapewniając płynne przejście bez przestojów i zakłóceń. Twój zespół zaczyna działać – od razu." },
      { number: "04.", heading: "Raportowanie i optymalizacja", description: "Zapewniamy regularne raporty i strategiczne rekomendacje. Na podstawie danych stale optymalizujemy procesy, koszty i efektywność. W ten sposób nasza współpraca staje się długoterminowym partnerstwem, a nie jednorazową usługą." },
    ],
  },
  details: {
    heading: "Czym się zajmujemy?",
    cards: [
      { icon: "/images/icon-person-growth-performance.png", heading: "Finanse i księgowość", description: "Administracja płacowa i kadrowa, controlling i raportowanie finansowe, fakturowanie i obsługa rozrachunków, budżetowanie i optymalizacja kosztów, zarządzanie przepływami pieniężnymi, sprawozdawczość podatkowa, wsparcie audytu, obsługa zakupów" },
      { icon: "/images/icon-gears-system-integration.png", heading: "HR i administracja", description: "Rekrutacja i pozyskiwanie talentów, zarządzanie HR i kadrami, administracja benefitów pracowniczych, programy onboardingu i retencji, szkolenia i rozwój, zarządzanie efektywnością, analityka HR" },
      { icon: "/images/icon-wrench-maintenance-services.png", heading: "IT i wsparcie techniczne", description: "Helpdesk i wsparcie techniczne, utrzymanie i konfiguracja systemów, monitoring aplikacji i rozwiązywanie problemów, zarządzanie dostępami użytkowników i infrastrukturą, monitoring bezpieczeństwa IT, wdrażanie oprogramowania, zarządzanie usługami chmurowymi" },
      { icon: "/images/icon-person-growth-performance.png", heading: "Wsparcie marketingu i sprzedaży", description: "Badania rynku i analiza danych, obsługa CRM i aktualizacja baz danych, planowanie i koordynacja kampanii, obsługa klienta i komunikacja z klientami, prowadzenie mediów społecznościowych, tworzenie treści, generowanie leadów" },
      { icon: "/images/icon-umbrella-cost-efficiency.png", heading: "Operacje i back office", description: "Obsługa zamówień i zarządzanie przepływem pracy, koordynacja logistyki, obsługa dostawców i podwykonawców, zarządzanie dokumentacją i raportowanie" },
      { icon: "/images/icon-id-card-employer-of-record.png", heading: "Zgodność z przepisami i zarządzanie ryzykiem", description: "Wsparcie w zakresie zgodności z przepisami, koordynacja audytu wewnętrznego, raportowanie ryzyka i kontrola procesów" },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group wyróżnia się wiedzą z zakresu HR i kultury organizacyjnej. Nasze doświadczenia potwierdzają, że Pomerico Group to nie tylko ekspert, ale też rzetelny partner, który rozumie wyzwania związane z funkcjonowaniem organizacji. Ich umiejętność trafnego diagnozowania problemów i tworzenia skutecznych rozwiązań sprawia, że współpraca z nimi to gwarancja rozwoju. Choć nie są dużą firmą, oferują przewagi wynikające z elastyczności, szybkiego podejmowania decyzji i prawdziwej troski we współpracy.",
      author: "Julia Kasparek-Guzik",
      role: "Dyrektor operacyjna",
      company: "Datumo",
      companyLogo: "/images/datumo-logo-trimmed.webp",
    },
  ],
  caseStudySlugs: [
    "hedepy",
    "60-zatrudnien-1600-aplikacji",
    "transformacja-hr-datumo",
    "country-sales-manager-kardex",
  ],
};

export const faqItems: FAQItem[] = [
  {
    question: "Czym jest BPO w Polsce i jak Pomerico realizuje outsourcing procesów biznesowych?",
    answer: "BPO oznacza powierzenie nam pełnej odpowiedzialności za wybrane procesy operacyjne, takie jak HR, finanse, administracja czy wsparcie IT. W Pomerico nie tylko „przejmujemy zadania” – dostarczamy gotowe, mierzalne rezultaty. Dzięki ponad 2500 zrealizowanym projektom i 92% skuteczności gwarantujemy efektywność, zgodność z przepisami i przejrzystość na każdym etapie."
  },
  {
    question: "Jakie procesy mogę powierzyć Pomerico?",
    answer: "Klienci powierzają nam płace, HR, rekrutację, controlling finansowy, IT Service Desk, a nawet pełną obsługę back office. Zapewniamy stałych Project Managerów i jasne KPI (SLA, wskaźniki jakości), dzięki czemu dokładnie wiesz, co otrzymujesz. To coś więcej niż outsourcing – to rozszerzenie Twojej firmy."
  },
  {
    question: "Jakie korzyści przyniesie mojej firmie BPO?",
    answer: "Oszczędności (nawet o 33% niższe koszty operacyjne w projektach klientów), wyższa produktywność (wzrost wydajności nawet o 38%) i znacząco niższa rotacja (0–7% w zespołach outsourcingowych). Co najważniejsze, zyskujesz zaufanego partnera, który zdejmuje z kadry zarządzającej obowiązki administracyjne i pozwala skupić się na rozwoju."
  },
  {
    question: "Czy BPO opłaca się małym firmom i startupom?",
    answer: "Tak. Outsourcing obniża koszty stałe, eliminuje potrzebę budowania wewnętrznych działów HR i finansów, a z Pomerico możesz zacząć już od jednego pracownika – bez minimalnej skali."
  },
  {
    question: "Czy outsourcing jest bezpieczny prawnie i zgodny z RODO?",
    answer: "Tak. Pomerico zapewnia pełną zgodność z prawem pracy, przepisami podatkowymi i ubezpieczeń społecznych, umowami, zasadami poufności i regulacjami branżowymi (np. DORA, RODO). Klienci otrzymują procesy gotowe do audytu i kompletną dokumentację."
  },
  {
    question: "Jak szybko można rozpocząć współpracę?",
    answer: "Zwykle w ciągu 2–3 tygodni, a przy wcześniej zweryfikowanych kandydatach nawet szybciej. W przypadku większych zespołów onboarding trwa zazwyczaj o 50% krócej niż rekrutacja wewnętrzna."
  },
  {
    question: "Czy zespół outsourcingowy może pracować w pełni zdalnie?",
    answer: "Tak, zespół outsourcingowy może pracować w pełni zdalnie. Pomerico specjalizuje się w budowaniu zdalnych zespołów w całej Europie i zarządzaniu nimi, zapewniając sprawną komunikację, wydajność i integrację z Twoimi procesami wewnętrznymi. Nasze zespoły korzystają z bezpiecznych narzędzi do współpracy, platform do zarządzania projektami i regularnego raportowania, aby utrzymać wysoką wydajność i odpowiedzialność także podczas pracy poza biurem. Praca zdalna daje dostęp do najlepszych specjalistów bez ograniczeń geograficznych, a my zajmujemy się koordynacją, zgodnością z przepisami i wsparciem operacyjnym, aby zapewnić sprawną realizację projektu."
  },
  {
    question: "Które branże najczęściej korzystają z BPO w Polsce?",
    answer: "BPO (Business Process Outsourcing) jest w Polsce szeroko wykorzystywane w wielu sektorach dzięki wykwalifikowanym kadrom, konkurencyjnym kosztom i solidnej infrastrukturze operacyjnej. Z usług BPO najczęściej korzystają: finanse i bankowość – procesy księgowe, płacowe, zgodność z przepisami i raportowanie; ubezpieczenia – administracja polis, likwidacja szkód i obsługa klienta; IT i technologie – tworzenie oprogramowania, wsparcie techniczne i operacje IT; produkcja i przemysł – zarządzanie łańcuchem dostaw, HR i procesy administracyjne; usługi wspólne i SSC – operacje back office, zakupy i wsparcie operacyjne. Polscy dostawcy BPO, tacy jak Pomerico, umożliwiają firmom z tych sektorów sprawne skalowanie zespołów, optymalizację kosztów i utrzymanie wysokiej jakości usług."
  },
  {
    question: "Czy mogę połączyć BPO z innymi usługami, takimi jak PEO, płace czy rekrutacja?",
    answer: "Tak, wielu klientów korzysta z modelu łączonego. Pomerico działa jako jeden partner w zakresie <a href=\"/oferta/hr-outsourcing/\">HR</a>, płac, spraw prawnych, <a href=\"/oferta/agencja-rekrutacyjna/\">rekrutacji</a> i operacji."
  },
  {
    question: "Czy w BPO korzystacie z AI?",
    answer: "Tylko tam, gdzie to pomaga, i tylko za Twoją zgodą. AI przejmuje powtarzalne kroki, a nasz zespół sprawdza i zatwierdza każdy wynik."
  },
];
