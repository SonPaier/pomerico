import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "bpo-business-process-outsourcing",
  title: "BPO – outsourcing procesów biznesowych",
  metaDescription:
    "BPO w Polsce: przejmujemy procesy finansowe, HR, administracyjne i back office. Stały zespół z managerem, stała opłata miesięczna, uzgodnione KPI.",
  hero: {
    heading: "BPO – outsourcing procesów biznesowych w Polsce",
    description:
      "<p>W ramach BPO Pomerico przejmuje pełną odpowiedzialność za wybrane procesy w Twojej firmie, np. HR, administrację, finanse czy wsparcie IT. Dostajesz gotowe rezultaty i nie angażujesz w to swoich ludzi. Twoimi sprawami zajmuje się stały zespół specjalistów z doświadczonym managerem, a uzgodnione KPI gwarantujemy.</p><p>Za Twoją zgodą korzystamy z AI przy powtarzalnych krokach w procesach, które dla Ciebie prowadzimy. Każdy wynik sprawdza i zatwierdza człowiek.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie zespołu –", text: "Pomerico bierze pełną odpowiedzialność za procesy HR, finansowe, IT i administracyjne, a Twój zespół może zająć się strategią." },
      { bold: "Szybsze efekty operacyjne –", text: "Stały zespół i doświadczony manager szybko oddają gotowe rezultaty, bez opóźnień i wąskich gardeł." },
      { bold: "Przewidywalna jakość –", text: "Konsekwentnie trzymamy się uzgodnionych KPI, więc wyniki są stabilne, przewidywalne i dobrej jakości." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Niższe koszty operacyjne", description: "Dzięki dobrze dobranym rozwiązaniom podatkowym, prawnym i operacyjnym wyraźnie obniżamy koszty prowadzenia działalności. Współpraca z Pomerico się zwraca." },
    { icon: "/images/icon-folders-document-management.png", heading: "Administracja w całości po naszej stronie", description: "Rekrutację, HR, płace i benefity w całości prowadzi Pomerico, a Ty zajmujesz się strategią." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Szybki start i łatwe skalowanie", description: "Gotowe zespoły specjalistów możemy uruchomić w ciągu kilku dni, zależnie od usługi. Dotyczy to także nearshoringu do Polski dla firm międzynarodowych." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Project Manager przypisany do projektu", description: "Jedna osoba odpowiada za bieżącą komunikację, realizację celów i raportowanie wyników." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nasze BPO?",
    description: "BPO od Pomerico jest dla firm, które chcą oszczędzić czas i pieniądze i zająć się tym, co naprawdę je rozwija. Przejmujemy bieżące operacje, a Twoje zespoły mogą skupić się na strategii, nowych pomysłach i wzroście.",
    items: [
      { bold: "Szybko rosnących firm –", text: "które potrzebują wsparcia operacyjnego rosnącego razem z nimi (np. HR, finanse, IT)." },
      { bold: "Firm chcących obniżyć koszty zatrudnienia –", text: "bez kompromisów w jakości usług." },
      { bold: "Firm działających międzynarodowo –", text: "które potrzebują zaufanego partnera w Polsce, znającego lokalne przepisy, specyfikę rynku i kulturę." },
      { bold: "Organizacji ze złożonymi procesami –", text: "które trzeba zautomatyzować, ujednolicić albo usprawnić świeżym okiem." },
      { bold: "Firm szukających partnera, a nie dostawcy –", text: "kogoś, kto rozumie ich cele i bierze pełną odpowiedzialność za wyniki." },
    ],
  },
  tagline: {
    heading: "Firmy wybierają BPO od Pomerico, bo pokazujemy mierzalne wyniki, a nie obietnice.",
    description: "92% skuteczności projektów, rotacja na poziomie 0–7% i całe zespoły uruchomione w mniej niż 3 tygodnie – przy przejrzystej, stałej opłacie miesięcznej i bez ukrytych kosztów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Najpierw poznajemy Twoją organizację. Analizujemy obecne procesy, możliwości zespołu, koszty i problemy operacyjne. Na tej podstawie wskazujemy obszary, w których outsourcing najbardziej się opłaci." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Układamy model BPO pod Twoje potrzeby: ustalamy zakres, KPI, strukturę zespołu i narzędzia raportowe. Każdy projekt ma swojego Project Managera i Team Leadera, którzy odpowiadają za jakość i komunikację." },
      { number: "03.", heading: "Wdrożenie i onboarding", description: "W ciągu kilku tygodni przejmujemy Twoje procesy operacyjne. Zajmujemy się rekrutacją, onboardingiem, zgodnością z przepisami, administracją kadrową i płacową. Przejście odbywa się bez przestojów i zakłóceń, a zespół pracuje od pierwszego dnia." },
      { number: "04.", heading: "Raportowanie i optymalizacja", description: "Regularnie przesyłamy raporty i rekomendacje strategiczne. Na podstawie danych stale poprawiamy procesy, koszty i efektywność. Dzięki temu współpraca staje się długoterminowym partnerstwem, a nie jednorazową usługą." },
    ],
  },
  details: {
    heading: "Czym się zajmujemy?",
    cards: [
      { icon: "/images/icon-person-growth-performance.png", heading: "Finanse i księgowość", description: "Administracja płacowa i kadrowa, controlling i raportowanie finansowe, fakturowanie i obsługa rozrachunków, budżetowanie i optymalizacja kosztów, zarządzanie przepływami pieniężnymi, sprawozdawczość podatkowa, wsparcie audytu, obsługa zakupów" },
      { icon: "/images/icon-gears-system-integration.png", heading: "HR i administracja", description: "Rekrutacja i pozyskiwanie talentów, zarządzanie kadrami, administracja benefitów pracowniczych, programy onboardingu i retencji, szkolenia i rozwój, zarządzanie wynikami, analityka HR" },
      { icon: "/images/icon-wrench-maintenance-services.png", heading: "IT i wsparcie techniczne", description: "Helpdesk i wsparcie techniczne, utrzymanie i konfiguracja systemów, monitoring aplikacji i rozwiązywanie problemów, zarządzanie dostępami i infrastrukturą, monitoring bezpieczeństwa IT, wdrażanie oprogramowania, zarządzanie usługami chmurowymi" },
      { icon: "/images/icon-person-growth-performance.png", heading: "Wsparcie marketingu i sprzedaży", description: "Badania rynku i analiza danych, obsługa CRM i aktualizacja baz danych, planowanie i koordynacja kampanii, obsługa klienta i komunikacja z klientami, prowadzenie mediów społecznościowych, tworzenie treści, generowanie leadów" },
      { icon: "/images/icon-umbrella-cost-efficiency.png", heading: "Operacje i back office", description: "Obsługa zamówień i zarządzanie przepływem pracy, koordynacja logistyki, wsparcie dostawców i podwykonawców, zarządzanie dokumentacją i raportowanie" },
      { icon: "/images/icon-id-card-employer-of-record.png", heading: "Compliance i zarządzanie ryzykiem", description: "Pilnowanie zgodności z przepisami, koordynacja audytu wewnętrznego, raportowanie ryzyka i kontrola procesów" },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group wyróżnia się wiedzą z zakresu HR i kultury organizacyjnej. Nasze doświadczenia potwierdzają, że Pomerico Group to nie tylko ekspert, ale też rzetelny partner, który rozumie wyzwania związane z funkcjonowaniem organizacji. Trafnie identyfikują problemy i projektują skuteczne rozwiązania, dlatego współpraca z nimi to gwarancja rozwoju. Choć nie są dużą firmą, oferują przewagi wynikające z elastyczności, szybkiego podejmowania decyzji i prawdziwej troski we współpracy.",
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
    answer: "BPO oznacza powierzenie nam pełnej odpowiedzialności za wybrane procesy operacyjne, takie jak HR, finanse, administracja czy wsparcie IT. W Pomerico nie kończy się na „przejęciu zadań”: oddajemy gotowe, mierzalne rezultaty. Ponad 2500 zrealizowanych projektów i 92% skuteczności pokazują, że na każdym etapie pracujemy sprawnie, zgodnie z przepisami i przejrzyście."
  },
  {
    question: "Jakie procesy mogę przekazać Pomerico?",
    answer: "Klienci powierzają nam płace, HR, rekrutację, controlling finansowy, IT Service Desk, a nawet całe operacje back office. Każdy projekt ma swojego Project Managera i jasne KPI (SLA, wskaźniki jakości), więc dokładnie wiesz, co dostajesz. W praktyce działamy jak część Twojej firmy."
  },
  {
    question: "Jakie korzyści przyniesie mojej firmie BPO?",
    answer: "Oszczędności (nawet o 33% niższe koszty operacyjne w projektach klientów), wyższa produktywność (wzrost wydajności nawet o 38%) i znacznie niższa rotacja (0–7% w zespołach outsourcingowych). Przede wszystkim masz zaufanego partnera, który zdejmuje z kadry zarządzającej administrację, żeby mogła zająć się rozwojem firmy."
  },
  {
    question: "Czy BPO opłaca się małym firmom i startupom?",
    answer: "Tak. Outsourcing obniża koszty stałe, eliminuje potrzebę budowania wewnętrznych działów HR i finansów, a z Pomerico możesz zacząć już od jednego pracownika – bez minimalnej skali."
  },
  {
    question: "Czy outsourcing jest bezpieczny prawnie i zgodny z RODO?",
    answer: "Tak. Pomerico pilnuje pełnej zgodności z prawem pracy, przepisami podatkowymi i ubezpieczeniowymi, wymogami umownymi, zasadami poufności i regulacjami branżowymi (np. DORA, RODO). Klienci dostają procesy, które da się audytować, i kompletną dokumentację."
  },
  {
    question: "Jak szybko można rozpocząć współpracę?",
    answer: "Zwykle w ciągu 2–3 tygodni, a przy wcześniej zweryfikowanych kandydatach nawet szybciej. W przypadku większych zespołów onboarding trwa zazwyczaj o 50% krócej niż rekrutacja wewnętrzna."
  },
  {
    question: "Czy zespół outsourcingowy może pracować w pełni zdalnie?",
    answer: "Tak, zespół outsourcingowy może pracować całkowicie zdalnie. Pomerico specjalizuje się w budowaniu zdalnych zespołów w całej Europie i zarządzaniu nimi. Dbamy o sprawną komunikację, wydajność i dopasowanie do Twoich procesów wewnętrznych. Zespoły korzystają z bezpiecznych narzędzi do współpracy i platform do zarządzania projektami oraz regularnie raportują, więc pracują wydajnie i odpowiedzialnie także poza biurem. Praca zdalna pozwala zatrudnić najlepszych specjalistów niezależnie od tego, gdzie mieszkają, a my zajmujemy się koordynacją, zgodnością z przepisami i wsparciem operacyjnym, żeby projekt szedł sprawnie."
  },
  {
    question: "Które branże najczęściej korzystają z BPO w Polsce?",
    answer: "BPO (Business Process Outsourcing) jest w Polsce popularne w wielu sektorach, bo są tu dobrze przygotowani specjaliści, konkurencyjne koszty i solidna infrastruktura. Najczęściej z usług BPO korzystają: finanse i bankowość – księgowość, płace, compliance i raportowanie; ubezpieczenia – obsługa polis, likwidacja szkód i obsługa klienta; IT i technologie – rozwój oprogramowania, wsparcie techniczne i operacje IT; produkcja i przemysł – zarządzanie łańcuchem dostaw, HR i procesy administracyjne; centra usług wspólnych (SSC) – operacje back office, zakupy i wsparcie operacyjne. Polscy dostawcy BPO, tacy jak Pomerico, pomagają firmom z tych sektorów sprawnie powiększać zespoły, obniżać koszty i utrzymywać wysoką jakość usług."
  },
  {
    question: "Czy mogę połączyć BPO z innymi usługami, takimi jak PEO, płace czy rekrutacja?",
    answer: "Tak, wielu klientów korzysta z modelu łączonego. Pomerico może być jednym partnerem od HR, płac, spraw prawnych, rekrutacji i operacji."
  },
  {
    question: "Czy w BPO korzystacie z AI?",
    answer: "Tylko tam, gdzie to pomaga, i tylko za Twoją zgodą. AI przejmuje powtarzalne kroki, a nasz zespół sprawdza i zatwierdza każdy wynik."
  },
];
