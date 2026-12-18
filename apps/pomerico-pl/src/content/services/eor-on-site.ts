import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "eor-on-site",
  title: "EOR + On Site",
  metaDescription:
    "Zatrudniaj zespoły na miejscu w Polsce i zarządzaj nimi bez lokalnej spółki. Usługa EOR + On Site od Pomerico obejmuje płace, zgodność z przepisami i administrację HR. Poproś o wycenę.",
  hero: {
    heading: "EOR + On Site w Polsce",
    description:
      "<p><b>Zatrudniaj zespoły na miejscu w Polsce i zarządzaj nimi – bez zakładania lokalnej spółki.</b></p><p>Dzięki EOR + On Site Pomerico umożliwia firmom międzynarodowym legalne zatrudnianie zespołów pracujących fizycznie na miejscu w Polsce i zarządzanie nimi – <b>bez tworzenia oddziału, spółki zależnej czy struktury prawnej.</b></p><p>Zostajemy oficjalnym pracodawcą i zajmujemy się całą zgodnością z przepisami, płacami, HR i dokumentacją, a Ty bezpośrednio zarządzasz pracą swoich pracowników w wybranej przez siebie lokalizacji.</p><p>Ten model jest idealny dla firm, które potrzebują fizycznej obecności – operacje, magazyny, produkcja, R&amp;D, specjaliści terenowi, zespoły lokalne – ale chcą uniknąć złożoności prawnej, podatkowej i kadrowej.</p>",
    iconList: [
      { bold: "Uproszczone zarządzanie zespołem –", text: "Pomerico działa jako oficjalny pracodawca i zajmuje się płacami, HR i zgodnością z przepisami, a Ty bezpośrednio zarządzasz pracownikami na miejscu." },
      { bold: "Szybkie uruchomienie zespołu –", text: "Szybko budujesz i rozwijasz zespoły stacjonarne w Polsce bez zakładania lokalnego oddziału czy spółki." },
      { bold: "Niezawodne operacje i zgodność z przepisami –", text: "Zarządzamy wszystkimi obowiązkami prawnymi, podatkowymi i kadrowymi, aby praca na miejscu przebiegała sprawnie i zgodnie z przepisami." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Opis roli i wymagań dotyczących pracy na miejscu", description: "Zbieramy szczegółowe informacje o Twoich potrzebach i wymaganiach. Otrzymujesz przejrzysty plan obejmujący koszty, kroki formalne i harmonogram onboardingu." },
    { icon: "/images/icon-folders-document-management.png", heading: "Rekrutacja lub przeniesienie pracownika", description: "Rekrutacja prowadzona przez Pomerico (bezpłatna dla klientów EOR) lub przeniesienie wybranego przez Ciebie pracownika do naszej struktury EOR. Zanim przedstawimy Ci kandydatów, przechodzą oni weryfikację behawioralną, ocenę umiejętności i ocenę dopasowania kulturowego." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Legalne zatrudnienie i zgodność z przepisami", description: "Pomerico zostaje oficjalnym pracodawcą i odpowiada za: umowy i dokumentację onboardingową, płace i podatki, przepisy BHP, benefity i ubezpieczenia, obsługę zwolnień lekarskich i urlopów, RODO i bezpieczeństwo danych oraz opiekę HR na miejscu." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Start pracy na miejscu", description: "Twój pracownik pracuje fizycznie w wybranej przez Ciebie lokalizacji. Ty zarządzasz codziennymi zadaniami, grafikiem i wynikami pracy; my zajmujemy się wszystkim, co dotyczy zatrudnienia, HR i płac." },
    { icon: "/images/icon-folders-document-management.png", heading: "Miesięczne raporty i przejrzyste koszty", description: "Otrzymujesz: jedną zbiorczą fakturę miesięczną, zestawienie płac, raporty HR i ewidencję obecności, informacje o zmianach w przepisach oraz monitoring umów." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Skalowanie zespołu na miejscu w dowolnym momencie", description: "Niezależnie od tego, czy potrzebujesz na miejscu 5, 20 czy 50 pracowników, skalowanie jest proste: bez formalności prawnych, bez obciążeń płacowych i bez ryzyka niezgodności z przepisami." },
  ],
  targetAudience: {
    heading: "Dla kogo jest EOR + On Site?",
    description: "Dla firm, które potrzebują fizycznej obecności w Polsce – bez budowania infrastruktury prawnej i kadrowej.",
    items: [
      { bold: "Globalnych firm wchodzących na polski rynek –", text: "Działasz na miejscu od razu, odkładając w czasie lub całkowicie unikając zakładania lokalnej spółki." },
      { bold: "Firm zarządzających zespołami produkcyjnymi, operacyjnymi lub magazynowymi –", text: "Idealne rozwiązanie dla zespołów z branży produkcyjnej, logistycznej, motoryzacyjnej, przemysłowej, usługowej lub utrzymania ruchu." },
      { bold: "Firm potrzebujących specjalistów technicznych na miejscu –", text: "SAP, automatyka, inżynieria, terenowe zespoły IT, wsparcie R&D, technicy sprzętowi i inni." },
      { bold: "Organizacji rozbudowujących lokalne zespoły na nowych rynkach lub w projektach pilotażowych –", text: "Testujesz działalność, budujesz pierwsze zespoły lub prowadzisz pilotaże na miejscu bez ryzyka prawnego i kadrowego." },
      { bold: "Firm, które chcą przewidywalnych kosztów i zerowego ryzyka niezgodności z przepisami –", text: "Zajmujemy się prawem pracy, podatkami, płacami, HR i przepisami BHP – Ty skupiasz się na operacjach." },
      { bold: "Firm, które potrzebują szybkiego zatrudnienia i uruchomienia pracy na miejscu –", text: "Dzięki sprawdzonej infrastrukturze dostarczamy specjalistów i uruchamiamy zespoły w ciągu 1–3 tygodni." },
    ],
  },
  tagline: {
    heading: "Twój partner EOR w Polsce",
    description: "Elastyczne zespoły stacjonarne i zdalne, w pełni zgodne z przepisami, przy minimalnych obciążeniach administracyjnych.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i zakresu stanowiska", description: "Analizujemy lokalizację, model pracy, potrzebny sprzęt, wymogi formalne i kompetencje niezbędne do pracy na miejscu." },
      { number: "02.", heading: "Rekrutacja lub przeniesienie pracownika", description: "Wyszukujemy, weryfikujemy i dopasowujemy kandydatów z wykorzystaniem direct search i profilowania behawioralnego albo przenosimy Twojego obecnego pracownika do naszej struktury EOR." },
      { number: "03.", heading: "Formalności zatrudnienia i BHP", description: "Pomerico zajmuje się wszystkimi formalnościami związanymi z zatrudnieniem: przygotowaniem umów, zgłoszeniem do systemu płacowego, wymogami medycyny pracy i dokumentacją." },
      { number: "04.", heading: "Start pracy na miejscu", description: "Pracownicy pracują bezpośrednio w wybranej przez Ciebie lokalizacji; Ty zarządzasz zadaniami, a my zajmujemy się HR, płacami i zgodnością z przepisami." },
      { number: "05.", heading: "Miesięczne raporty i przejrzystość operacyjna", description: "Otrzymujesz zbiorczą fakturę, zestawienie płac, raporty dotyczące zgodności z przepisami i informacje z obszaru HR." },
      { number: "06.", heading: "Skalowanie działalności na miejscu w dowolnym momencie", description: "Zwiększaj lub zmniejszaj zatrudnienie bez komplikacji prawnych, płacowych i administracyjnych." },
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
    answer: "Łączy prostotę prawną modelu <a href=\"/uslugi/eor/\">EOR</a> z fizyczną obecnością biura i zespołu w Polsce. Pracownicy są legalnie zatrudnieni przez Pomerico, ale na co dzień pracują na miejscu, w biurze przeznaczonym dla Twojego zespołu – tak jak we własnym oddziale, ale bez związanych z nim kosztów."
  },
  {
    question: "Czy Pomerico może zorganizować biuro i zarządzać jego działalnością?",
    answer: "Tak, zajmujemy się HR, płacami, zgodnością z przepisami, a nawet zarządzaniem biurem, dzięki czemu masz gotowy polski oddział „pod klucz”. Niektórzy klienci w ten sposób rozbudowali zespół do ponad 25 pracowników w ciągu 3 miesięcy."
  },
  {
    question: "Dlaczego EOR + On Site to cenne rozwiązanie dla firm nordyckich i europejskich?",
    answer: "Ponieważ Polska jest zaledwie godzinę lotu od Kopenhagi czy Sztokholmu, co czyni ją efektywnym kosztowo <a href=\"/uslugi/nearshoring/\">centrum nearshoringowym</a>. Z Pomerico zyskujesz lokalną realizację na międzynarodowym poziomie."
  },
  {
    question: "Czy EOR sprawdzi się przy czasowym, sezonowym lub projektowym zatrudnieniu na miejscu?",
    answer: "Oczywiście. Model EOR sprawdza się w przypadku długoterminowych, krótkoterminowych, pilotażowych, sezonowych lub projektowych zespołów na miejscu – w zależności od Twoich potrzeb operacyjnych."
  },
  {
    question: "Czy mogę zintegrować pracowników EOR na miejscu z moimi zespołami wewnętrznymi?",
    answer: "Tak. Pracownicy na miejscu działają pod Twoim bieżącym kierownictwem i pracują ramię w ramię z zespołami wewnętrznymi dokładnie tak jak zwykli pracownicy, a Pomerico w tle zajmuje się sprawami HR i zatrudnienia."
  },
  {
    question: "Czy Pomerico może zapewnić kierowników lub przełożonych dla zespołów na miejscu?",
    answer: "Tak. Możemy zapewnić na miejscu Team Leaderów, Supervisorów lub koordynatorów, którzy działają pod Twoim kierownictwem, ale formalnie pozostają zatrudnieni przez Pomerico."
  },
  {
    question: "Które dni są w Polsce dniami roboczymi?",
    answer: "Standardowy tydzień pracy w Polsce trwa 5 dni – od poniedziałku do piątku. W modelu EOR od Pomerico dopasowujemy harmonogram pracy do potrzeb Twojej firmy – możliwe są też inne modele (np. praca zmianowa lub projektowa), zawsze w pełnej zgodności z lokalnym prawem pracy."
  },
  {
    question: "Jakie są dni ustawowo wolne od pracy w Polsce?",
    answer: "W Polsce obowiązują oficjalne dni ustawowo wolne od pracy, w które pracownicy zazwyczaj nie pracują. W modelu EOR: zapewniamy pełną zgodność z lokalnym kalendarzem świąt, uwzględniamy święta w płacach i planowaniu zatrudnienia oraz pomagamy optymalizować dostępność zespołu (np. w projektach międzynarodowych)."
  },
  {
    question: "Ile godzin tygodniowo pracuje się w Polsce?",
    answer: "Standardowy czas pracy w Polsce to 40 godzin tygodniowo (8 godzin dziennie). W modelu EOR: zapewniamy pełną zgodność z Kodeksem pracy, zarządzamy nadgodzinami, urlopami i zwolnieniami lekarskimi (L4) oraz optymalizujemy koszty pracy i efektywność zespołu."
  },
  {
    question: "Ile godzin miesięcznie pracuje się w Polsce?",
    answer: "Liczba godzin pracy w miesiącu zależy od kalendarza (dni robocze i święta), ale średnio wynosi około 160–168 godzin. Z Pomerico: dokładnie wyliczamy czas pracy, uwzględniamy lokalne przepisy i święta oraz zapewniamy Twojej firmie przejrzyste raporty. Zachowujesz kontrolę bez obciążeń operacyjnych."
  },
  {
    question: "Jakie święta obchodzi się w Polsce?",
    answer: "W ciągu roku w Polsce przypada kilka dni ustawowo wolnych od pracy (np. Nowy Rok, Wielkanoc, Święto Pracy, Boże Narodzenie). W praktyce oznacza to okresowo mniejszą dostępność zespołu i konieczność planowania projektów z wyprzedzeniem. W Pomerico: pomagamy z wyprzedzeniem planować dostępność zespołu, proponujemy rozwiązania (np. rotacje, zastępstwa) i zapewniamy ciągłość działania firmy."
  },
];
