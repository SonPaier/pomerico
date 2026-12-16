import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "eor-on-site",
  title: "EOR + On Site",
  metaDescription:
    "Zatrudniaj zespoły na miejscu w Polsce i zarządzaj nimi bez lokalnej spółki. EOR + On Site od Pomerico: płace, compliance i administracja HR. Poproś o wycenę.",
  hero: {
    heading: "EOR + On Site w Polsce",
    description:
      "<p><b>Zatrudniaj zespoły pracujące na miejscu w Polsce i zarządzaj nimi – bez zakładania lokalnej spółki.</b></p><p>Model EOR + On Site pozwala firmom międzynarodowym legalnie zatrudniać zespoły pracujące stacjonarnie w Polsce i nimi zarządzać – <b>bez tworzenia oddziału, spółki zależnej czy struktury prawnej.</b></p><p>Zostajemy formalnym pracodawcą i odpowiadamy za compliance, płace, HR i dokumentację, a Ty bezpośrednio kierujesz pracą zespołu w wybranym przez siebie miejscu.</p><p>To dobry model dla firm, które muszą być fizycznie obecne w Polsce – operacje, magazyny, produkcja, R&amp;D, specjaliści terenowi, zespoły lokalne – ale nie chcą zajmować się sprawami prawnymi, podatkowymi i kadrowymi.</p>",
    iconList: [
      { bold: "Prostsze zarządzanie zespołem –", text: "Pomerico jest formalnym pracodawcą i zajmuje się płacami, HR i compliance, a Ty bezpośrednio kierujesz pracownikami na miejscu." },
      { bold: "Szybkie uruchomienie zespołu –", text: "Budujesz i skalujesz zespoły stacjonarne w Polsce bez zakładania oddziału czy spółki." },
      { bold: "Sprawne operacje i zgodność z przepisami –", text: "Bierzemy na siebie wszystkie obowiązki prawne, podatkowe i kadrowe, więc praca na miejscu idzie sprawnie i zgodnie z przepisami." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Opis roli i wymagań na miejscu", description: "Zbieramy szczegółowe informacje o Twoich potrzebach i wymaganiach. Dostajesz jasny plan: koszty, kroki formalne i harmonogram onboardingu." },
    { icon: "/images/icon-folders-document-management.png", heading: "Rekrutacja lub przeniesienie pracownika", description: "Rekrutacja prowadzona przez Pomerico (bezpłatna dla klientów EOR) lub przeniesienie wskazanego przez Ciebie pracownika do naszej struktury EOR. Zanim przedstawimy Ci kandydatów, każdy z nich przechodzi weryfikację behawioralną, ocenę umiejętności i dopasowania kulturowego." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Legalne zatrudnienie i compliance", description: "Pomerico zostaje formalnym pracodawcą i odpowiada za: umowy i dokumentację onboardingową, płace i podatki, BHP, benefity i ubezpieczenia, obsługę zwolnień lekarskich i urlopów, RODO i bezpieczeństwo danych oraz opiekę HR na miejscu." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Start pracy na miejscu", description: "Pracownik pracuje stacjonarnie we wskazanej przez Ciebie lokalizacji. Ty zarządzasz codziennymi zadaniami, grafikiem i wynikami; my – wszystkim, co dotyczy zatrudnienia, HR i płac." },
    { icon: "/images/icon-folders-document-management.png", heading: "Miesięczne raporty i przejrzyste koszty", description: "Co miesiąc dostajesz: jedną zbiorczą fakturę, zestawienie płac, raporty HR i ewidencję czasu pracy, informacje o zmianach w compliance oraz monitoring umów." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Wielkość zespołu zmieniasz, kiedy chcesz", description: "Potrzebujesz na miejscu 5, 20 czy 50 osób? Zmiana wielkości zespołu jest prosta: bez formalności prawnych, bez obciążeń płacowych i bez ryzyka niezgodności z przepisami." },
  ],
  targetAudience: {
    heading: "Dla kogo jest EOR + On Site?",
    description: "Dla firm, które potrzebują fizycznej obecności w Polsce – bez budowania infrastruktury prawnej i kadrowej.",
    items: [
      { bold: "Globalnych firm wchodzących na polski rynek –", text: "Działasz na miejscu od razu, a zakładanie lokalnej spółki możesz odłożyć albo w ogóle go uniknąć." },
      { bold: "Firm zarządzających zespołami produkcyjnymi, operacyjnymi lub magazynowymi –", text: "Model sprawdza się w produkcji, logistyce, motoryzacji, przemyśle, serwisie i utrzymaniu ruchu." },
      { bold: "Firm potrzebujących specjalistów technicznych na miejscu –", text: "SAP, automatyka, inżynieria, terenowe zespoły IT, wsparcie R&D, technicy sprzętowi i inni." },
      { bold: "Organizacji budujących lokalne zespoły na nowych rynkach lub w pilotażach –", text: "Sprawdzasz działalność w praktyce, budujesz pierwsze zespoły lub prowadzisz pilotaże na miejscu bez ryzyka prawnego i kadrowego." },
      { bold: "Firm oczekujących przewidywalnych kosztów i zerowego ryzyka compliance –", text: "Zajmujemy się prawem pracy, podatkami, płacami, HR i BHP – Ty skupiasz się na operacjach." },
      { bold: "Firm, które muszą szybko zatrudniać i uruchamiać pracę na miejscu –", text: "Mamy sprawdzone zaplecze, więc znajdujemy specjalistów i uruchamiamy zespoły w 1–3 tygodnie." },
    ],
  },
  tagline: {
    heading: "Twój partner EOR w Polsce",
    description: "Elastyczne zespoły stacjonarne i zdalne, zatrudnione w pełni zgodnie z przepisami i z minimum administracji po Twojej stronie.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i zakresu stanowiska", description: "Analizujemy lokalizację, model pracy, potrzebny sprzęt, wymogi formalne i kompetencje niezbędne do pracy na miejscu." },
      { number: "02.", heading: "Rekrutacja lub przeniesienie pracownika", description: "Wyszukujemy, weryfikujemy i dopasowujemy kandydatów metodą direct search i profilowania behawioralnego albo przenosimy Twojego obecnego pracownika do naszej struktury EOR." },
      { number: "03.", heading: "Formalności zatrudnienia i BHP", description: "Pomerico zajmuje się wszystkimi formalnościami: przygotowaniem umów, zgłoszeniem do systemu płacowego, wymogami medycyny pracy i dokumentacją." },
      { number: "04.", heading: "Start pracy na miejscu", description: "Pracownicy pracują bezpośrednio we wskazanej przez Ciebie lokalizacji; Ty zarządzasz zadaniami, my – HR, płacami i compliance." },
      { number: "05.", heading: "Miesięczne raporty i pełny wgląd w działania", description: "Dostajesz zbiorczą fakturę, zestawienie płac, raporty compliance i informacje z obszaru HR." },
      { number: "06.", heading: "Zmiana wielkości zespołu w dowolnym momencie", description: "Zatrudnienie zwiększasz lub zmniejszasz bez komplikacji prawnych, płacowych i administracyjnych." },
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
    question: "Czym EOR + On Site różni się od standardowego EOR?",
    answer: "Łączy prostotę prawną modelu EOR z fizyczną obecnością biura i zespołu w Polsce. Pracownicy są legalnie zatrudnieni przez Pomerico, ale na co dzień pracują na miejscu, w biurze przeznaczonym dla Twojego zespołu – jak we własnym oddziale, tylko bez jego kosztów."
  },
  {
    question: "Czy Pomerico może zorganizować biuro i zarządzać nim?",
    answer: "Tak – zajmujemy się HR, płacami, compliance, a nawet administracją biura, dzięki czemu masz gotowy polski oddział „pod klucz”. Niektórzy klienci w ten sposób zwiększyli zespół do ponad 25 osób w ciągu 3 miesięcy."
  },
  {
    question: "Dlaczego EOR + On Site to dobre rozwiązanie dla firm skandynawskich i europejskich?",
    answer: "Bo Polska jest zaledwie godzinę lotu od Kopenhagi czy Sztokholmu, a koszty są tu niższe – to dobre miejsce na nearshoring. Pomerico działa lokalnie, ale na międzynarodowym poziomie."
  },
  {
    question: "Czy EOR sprawdzi się przy zatrudnieniu czasowym, sezonowym lub projektowym na miejscu?",
    answer: "Oczywiście. Model EOR sprawdza się w przypadku zespołów długo- i krótkoterminowych, pilotażowych, sezonowych lub projektowych – w zależności od Twoich potrzeb operacyjnych."
  },
  {
    question: "Czy pracownicy EOR na miejscu mogą współpracować z moim zespołem wewnętrznym?",
    answer: "Tak. Pracownicy na miejscu działają pod Twoim bieżącym kierownictwem i pracują ramię w ramię z zespołem wewnętrznym jak zwykli pracownicy, a Pomerico w tle zajmuje się sprawami HR i zatrudnienia."
  },
  {
    question: "Czy Pomerico może zapewnić kierowników lub koordynatorów dla zespołów na miejscu?",
    answer: "Tak. Możemy zapewnić Team Leaderów, Supervisorów lub koordynatorów, którzy działają pod Twoim kierownictwem, ale formalnie są zatrudnieni przez Pomerico."
  },
  {
    question: "Które dni są w Polsce dniami roboczymi?",
    answer: "Standardowy tydzień pracy w Polsce trwa 5 dni – od poniedziałku do piątku. W modelu EOR dopasowujemy harmonogram pracy do potrzeb Twojej firmy – możliwe są też inne układy (np. praca zmianowa lub projektowa), zawsze w pełnej zgodności z lokalnym prawem pracy."
  },
  {
    question: "Jakie są dni ustawowo wolne od pracy w Polsce?",
    answer: "W Polsce obowiązują oficjalne dni ustawowo wolne od pracy, w które pracownicy zazwyczaj nie pracują. W modelu EOR Pomerico pilnuje lokalnego kalendarza świąt, uwzględnia święta w płacach i planowaniu pracy zespołu oraz pomaga dobrze zaplanować dostępność pracowników (np. w projektach międzynarodowych)."
  },
  {
    question: "Ile godzin tygodniowo pracuje się w Polsce?",
    answer: "Standardowy czas pracy w Polsce to 40 godzin tygodniowo (8 godzin dziennie). W modelu EOR pilnujemy pełnej zgodności z Kodeksem pracy, zajmujemy się nadgodzinami, urlopami i zwolnieniami lekarskimi (L4) oraz pomagamy obniżyć koszty pracy i zwiększyć efektywność zespołu."
  },
  {
    question: "Ile godzin miesięcznie pracuje się w Polsce?",
    answer: "Liczba godzin pracy w miesiącu zależy od kalendarza (dni robocze i święta), ale średnio wynosi około 160–168 godzin. W Pomerico dokładnie wyliczamy wymiar czasu pracy z uwzględnieniem lokalnych przepisów i świąt, a Twoja firma dostaje czytelne raporty. Masz kontrolę, ale bez obciążeń operacyjnych."
  },
  {
    question: "Jakie święta obchodzi się w Polsce?",
    answer: "W ciągu roku w Polsce przypada kilka dni ustawowo wolnych od pracy (np. Nowy Rok, Wielkanoc, Święto Pracy, Boże Narodzenie). W praktyce oznacza to okresowo mniejszą dostępność zespołu i konieczność wcześniejszego planowania projektów. W Pomerico pomagamy z wyprzedzeniem planować obłożenie zespołu, proponujemy rozwiązania (np. rotacje, zastępstwa) i dbamy o ciągłość działania firmy."
  },
];
