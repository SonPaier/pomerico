import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "finance-outsourcing-contracting",
  title: "Outsourcing finansów i kontraktowanie",
  metaDescription:
    "Outsourcing finansów w Polsce: zespoły AP/AR, controlling i IFRS, specjaliści finansowi interim i konsultanci finansowi dla firm międzynarodowych.",
  hero: {
    heading: "Outsourcing finansów i kontraktowanie w Polsce",
    description:
      "<p><b>Niższe koszty, dokładniejsze rozliczenia i więcej czasu na rozwój firmy.</b></p><p>Pomerico Group prowadzi outsourcing finansów w Polsce i deleguje specjalistów oraz konsultantów finansowych do firm międzynarodowych i centrów usług wspólnych (SSC). Wspieramy obszary AP (accounts payable – rozrachunki z dostawcami), AR, RTR, controlling i raportowanie według MSSF (IFRS), w tym projekty SAP FI/CO, migracje do S/4HANA i transfery procesów do SSC. Pomagamy też automatyzować procesy finansowe, także z użyciem AI.</p><p>Nasi konsultanci finansowi pracowali m.in. dla rynków nordyckich (Dania, Szwecja, Norwegia) i niemieckiego, także przy transakcjach transgranicznych i fakturach międzynarodowych.</p>",
    iconList: [
      { bold: "Uporządkowane operacje finansowe –", text: "Pomerico prowadzi księgowość, controlling, płace i finanse operacyjne, dzięki czemu Twój zespół może skupić się na strategii i rozwoju." },
      { bold: "Szybsze efekty –", text: "Eksperci finansowi przypisani do Twojej firmy szybko i rzetelnie wykonują pracę, a Ty masz pełny wgląd w jej przebieg." },
      { bold: "Pewna zgodność z przepisami i raportowanie –", text: "Obowiązki finansowe i płacowe prowadzimy zgodnie z przepisami i co miesiąc na tym samym poziomie." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-strategy-market-entry.png", heading: "Niższe koszty", description: "Outsourcing operacji finansowych eliminuje koszty zatrudniania, szkoleń, nieobecności i oprogramowania, a także koszty ogólne i ryzyka związane z compliance. Klienci Pomerico zwykle sporo oszczędzają, a jakość pracy przy tym rośnie." },
    { icon: "/images/icon-folders-document-management.png", heading: "Zgodność z przepisami i dokładność", description: "Pilnujemy zgodności z polskimi i unijnymi przepisami: rachunkowymi, podatkowymi, płacowymi, sprawozdawczymi i o ochronie danych. Finanse działają bez błędów i niespodzianek, a dokumenty są zawsze gotowe do audytu." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Doświadczeni eksperci", description: "Pracują dla Ciebie doświadczeni konsultanci i specjaliści finansowi: AP, AR, RTR, controlling i raportowanie IFRS, a także SAP FI/CO, migracje do S/4HANA i transfery procesów do SSC." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Finanse, HR, płace i prawo u jednego partnera", description: "Nie musisz koordynować kilku dostawców. Prowadzimy procesy finansowe, administrację kadrową, płace, sprawy podatkowe i compliance w jednym miejscu." },
  ],
  services: {
    heading: "Usługi outsourcingu finansów w Polsce",
    cards: [
      { icon: "/images/icon-checklist-task-management.png", heading: "AP / AR / RTR", description: "Accounts Payable w ramach procesu Procure-to-Pay (PTP / P2P), Accounts Receivable w ramach Order-to-Cash (OTC / O2C) oraz Record-to-Report (RTR / R2R). Zajmujemy się fakturami, uzgodnieniami, płatnościami zbiorczymi, windykacją, księgowaniem transakcji wewnątrzgrupowych i zamknięciami okresów." },
      { icon: "/images/icon-gears-system-integration.png", heading: "Migracje SAP i przenoszenie procesów do SSC", description: "Wsparcie migracji SAP FI/CO i S/4HANA, transfer wiedzy, przejęcie procesów i organizacja pracy po migracji. Mamy doświadczenie w harmonizacji AP/RTR po fuzjach i w testowaniu przepływów w Coupa, Ariba i OCR." },
      { icon: "/images/icon-chart-growth-scalability.png", heading: "Controlling i IFRS", description: "Budżetowanie, prognozowanie, analiza odchyleń, modele alokacji kosztów oraz raportowanie zgodnie z MSSF (IFRS) i lokalnymi standardami rachunkowości." },
      { icon: "/images/icon-workflow-process-automation.png", heading: "AI i automatyzacja finansów", description: "Usprawnienia w finansach i controllingu z użyciem AI, Pythona, SQL, RPA, Power Query, VBA, R i Power BI.", link: { label: "Zobacz transformację AI", href: "/uslugi/transformacja-ai/" } },
      { icon: "/images/icon-shield-compliance-protection.png", heading: "Specjalistyczna sprawozdawczość ubezpieczeniowa", description: "Solvency II i formularze QRT (Quantitative Reporting Templates), MSSF 9 i oczekiwane straty kredytowe (ECL), kontrola portfela inwestycyjnego i raportowanie wewnątrzgrupowe oraz rozliczanie podatku od składek ubezpieczeniowych (IPT) w krajach europejskich." },
    ],
    itemsHeading: "Konsultanci finansowi w Polsce",
    items: [
      {
        icon: "lightbulb",
        heading: "Doradztwo księgowe, AP/AR, controlling i AI",
        paragraphs: [
          "Doradzamy zespołom finansowym i biurom rachunkowym i pracujemy razem z nimi: księgowość, usprawnienia z użyciem AI, Accounts Payable, Accounts Receivable i controlling. Możemy też dać doświadczonego księgowego, który pracuje bezpośrednio z Twoim zespołem.",
          "Przeglądamy uzgodnione procesy, wskazujemy, co można usprawnić, i ustalamy rekomendacje oraz to, kto odpowiada za ich wdrożenie.",
        ],
      },
      {
        icon: "users",
        heading: "Specjaliści finansowi interim",
        paragraphs: [
          "Zatrudnij przez Pomerico doświadczonego, zweryfikowanego konsultanta finansowego, który wesprze Twoje SSC lub dział finansowy podczas transferów procesów, migracji systemów, nieobecności w zespole lub chwilowych szczytów pracy.",
          "Zajmujemy się rekrutacją, płacami i administracją zatrudnienia, a Twój zespół kieruje uzgodnionymi zadaniami. Rozliczenie godzinowe lub miesięczne, na uzgodniony okres zlecenia.",
          "Konsultant pracuje z Twoim zespołem, ale nie ma umowy o pracę z Twoją firmą. Jeśli mamy dostępnego konsultanta o pasującym profilu, zlecenie może ruszyć od razu; w pozostałych przypadkach staramy się rozpocząć w ciągu dwóch tygodni. Termin startu potwierdzamy dla każdego zlecenia.",
        ],
      },
      {
        icon: "cog",
        heading: "Konsultant ds. transformacji finansów",
        paragraphs: [
          "Do projektu transformacji dostajesz osobę, która zna i finanse, i technologię. Konsultant ds. transformacji finansów (Finance Transformation Consultant) pomaga przy automatyzacji, migracji SAP i usprawnianiu procesów finansowych, tak żeby potrzeby finansów operacyjnych zgadzały się z systemami i raportowaniem.",
          "Konsultant pracuje przy projekcie od trzech do sześciu miesięcy. Rezultaty i zakres odpowiedzialności ustalamy przed startem.",
        ],
      },
      {
        icon: "clipboard-list",
        heading: "Specjaliści finansowi do projektów",
        paragraphs: [
          "Zaangażuj specjalistę lub zespół finansowy do konkretnego projektu, np. transferu procesów, transformacji lub migracji systemu.",
          "Wspólnie z Twoją organizacją ustalamy wymagane kompetencje, czas trwania projektu, rezultaty i sposób raportowania.",
        ],
      },
      {
        icon: "user-check",
        heading: "Specjaliści finansowi na długi okres",
        paragraphs: [
          "Stały specjalista lub zespół finansowy, który na co dzień obsługuje Twoje procesy finansowe.",
          "Pomerico odpowiada za rekrutację, zatrudnienie i administrację kadrową, a zakres prac, godziny pracy i podział odpowiedzialności ustalamy z Twoją organizacją.",
        ],
      },
      {
        icon: "git-merge",
        heading: "Projekty transferu procesów i integracji po fuzjach",
        paragraphs: [
          "Wsparcie przy transferach procesów finansowych i integracji po fuzjach, w tym transfer wiedzy, przejęcie procesów, harmonizacja AP/RTR i przekazanie prac.",
          "Zakres projektu, odpowiedzialności i rezultaty ustalamy wspólnie z Twoją organizacją.",
        ],
      },
      {
        icon: "file-warning",
        heading: "Specjalista ds. wyjątków finansowych na żądanie",
        paragraphs: [
          "Po automatycznym przetwarzaniu w zespołach finansowych często zostają przypadki wymagające specjalistycznej analizy: sporne faktury, błędy w danych dostawców, niezgodności między zamówieniem a przyjęciem towaru czy faktury transgraniczne wymagające ręcznego uzgodnienia.",
          "Specjalista ds. wyjątków finansowych (Finance Exception Specialist) analizuje takie przypadki, koordynuje ich rozwiązanie z właściwymi zespołami i dokumentuje powtarzające się problemy. Pracuje stale, w ramach uzgodnionej puli godzin w każdym okresie, a zakres, raportowanie i zasady eskalacji dopasowujemy do liczby takich spraw u Ciebie.",
        ],
      },
      {
        icon: "handshake",
        heading: "Wsparcie HR Business Partnera dla zespołów finansowych",
        paragraphs: [
          "Twój zespół finansowy dostaje wsparcie HR Business Partnera. Na czas zlecenia ustalamy, jakimi sprawami kadrowymi się zajmuje, za co odpowiada i jak współpracuje z Twoim działem HR.",
        ],
      },
    ],
  },
  targetAudience: {
    heading: "Dla kogo jest outsourcing finansów i kontraktowanie?",
    description: "Dla firm, które potrzebują dokładnych i przewidywalnych finansów oraz szybkiego wsparcia ekspertów, ale nie chcą zatrudniać na etat. To dobre rozwiązanie, jeśli chcesz wzmocnić lub powiększyć zespół finansowy bez wysokich kosztów, ryzyka i komplikacji.",
    items: [
      { bold: "Firmy bez własnego działu finansowego –", text: "startupy, scale-upy i firmy międzynarodowe wchodzące do Polski lub UE, które od razu potrzebują księgowości, controllingu, koordynacji płac lub raportowania – bez budowania wewnętrznego zespołu." },
      { bold: "Organizacje, które chcą obniżyć koszty operacji finansowych –", text: "firmy, które chcą obniżyć koszty zespołów finansowych o 30–40% dzięki outsourcingowi, stałym miesięcznym opłatom i lepszym procesom. (Przykład: klient zoptymalizował koszty o 33% i zwiększył produktywność o 38%)." },
      { bold: "Firmy szukające trudno dostępnych specjalistów finansowych –", text: "SSC, międzynarodowe zespoły finansowe i zagraniczne biura rachunkowe szukające specjalistów AP, AR, RTR lub controllingu z doświadczeniem procesowym, w SAP FI/CO i w raportowaniu wymaganym w danym zleceniu." },
      { bold: "Firmy objęte rygorystycznymi wymogami compliance –", text: "instytucje finansowe, grupy ubezpieczeniowe i duże firmy międzynarodowe, które muszą być gotowe do audytu, przestrzegać prawa i RODO, poprawnie rozliczać podatki i bezpiecznie raportować." },
      { bold: "Firmy w okresie wzrostu, transformacji lub M&A –", text: "zespoły finansowe potrzebujące wsparcia interim lub projektowego podczas transferów procesów, migracji ERP, fuzji lub nieobecności w zespole – w tym konsultanta ds. transformacji finansów do konkretnego projektu." },
      { bold: "Organizacje z wysoką rotacją lub trudnościami rekrutacyjnymi –", text: "jeśli stanowiska finansowe trudno obsadzić lub utrzymać, Pomerico daje specjalistów na długi okres przy rotacji 0–7%, więc praca idzie bez przerw, a wiedza zostaje w zespole." },
      { bold: "Firmy, które chcą automatyzować lub modernizować procesy –", text: "zespoły finansowe i biura rachunkowe usprawniające księgowość, AP, AR lub controlling dzięki AI i automatyzacji albo potrzebujące specjalistycznego wsparcia przy wyjątkach fakturowych, których nie rozwiązało automatyczne przetwarzanie." },
      { bold: "Firmy międzynarodowe zatrudniające w Polsce lub regionie CEE –", text: "outsourcing finansów pozwala rozwijać się w Polsce przy niskim ryzyku, bez zakładania spółki i zatrudniania lokalnych pracowników finansowych." },
      { bold: "Liderzy, którzy chcą skupić się na strategii, a nie na administracji finansowej –", text: "prezesi, dyrektorzy finansowi i założyciele, którzy wolą zajmować się wzrostem, rentownością i relacjami z inwestorami, a bieżące finanse, ich poprawność i zgodność z przepisami zostawiają Pomerico." },
    ],
  },
  tagline: {
    heading: "Usprawnij finanse w swojej firmie",
    description: "Przejmujemy finanse w całości albo dajemy specjalistów do Twojego zespołu. Raporty są rzetelne i zgodne z przepisami, a praca idzie sprawnie.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Najpierw poznajemy Twój model biznesowy, obecne procesy finansowe, problemy i cele. Sprawdzamy m.in.: zakres zadań księgowych, controllingowych i raportowych, wymogi compliance, narzędzia i oprogramowanie (ERP/SAP/SQL), obciążenie pracą i wymaganą dostępność oraz definicję KPI. Dostajesz konkretną propozycję z wyceną i harmonogramem." },
      { number: "02.", heading: "Wybór modelu współpracy", description: "Wybierasz model, który najlepiej pasuje do Twojej organizacji: outsourcing finansów – Pomerico prowadzi cały proces (end-to-end); kontraktowanie specjalistów – eksperci przypisani do Twojej firmy wspierają Twój dział finansowy; model hybrydowy – odpowiadamy za proces, a nasi eksperci pracują też w Twoim zespole. Model dopasowujemy do tego, jak faktycznie działa Twoja firma." },
      { number: "03.", heading: "Rekrutacja, weryfikacja i onboarding", description: "Jeśli potrzebujesz nowych specjalistów, Pomerico prowadzi rekrutację bezpłatnie dla klientów outsourcingowych. Wszystkie formalności, płace i kwestie prawne bierze na siebie Pomerico." },
      { number: "04.", heading: "Bieżąca praca i stałe wsparcie", description: "Specjalista lub zespół finansowy zaczyna pracę według Twoich procesów i KPI. Odpowiadamy za poprawność i zgodność z przepisami, dokumentację, bezpieczne przetwarzanie danych, płace i administrację kadrową." },
      { number: "05.", heading: "Zwiększanie lub zmniejszanie zespołu w dowolnym momencie", description: "Potrzebujesz dodatkowego księgowego? Controllera na okres szczytu? Całego zespołu do projektu transformacyjnego? Powiększamy lub zmniejszamy zespół w ciągu dni lub tygodni, a nie miesięcy – bez długiej rekrutacji i opóźnień we wdrożeniu." },
      { number: "06.", heading: "Długoterminowa współpraca i wsparcie strategiczne", description: "Z czasem stajemy się Twoim stałym partnerem w finansach. Wspieramy Cię przy audytach, cyklach budżetowych, zmianach podatkowych, ekspansji międzynarodowej i wdrożeniach systemów. Finanse działają stabilnie i przewidywalnie, a ich organizacja rośnie razem z firmą." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group ma świetny zespół liderów i ludzi o kreatywnych talentach. To osobowości, które w naturalny sposób przyciągają innych, a Zarząd firmy wyróżnia się w biznesie szczególnie etyczną postawą. Branża doradcza jest tu wyborem wynikającym z pasji do ludzi – i to widać.",
      author: "Marek Makarewicz",
      role: "Financial Modelling Associate",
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

export const faqItems: FAQItem[] = [
  {
    question: "Co obejmuje outsourcing finansów w Pomerico?",
    answer: "Prowadzimy księgowość, controlling, sprawozdawczość finansową, rozrachunki z odbiorcami i przygotowanie do audytu. Wielu klientów międzynarodowych powierza nam cały dział finansowy albo jego wzmocnienie. Dzięki temu finanse działają stabilnie, zgodnie z przepisami i sprawnie."
  },
  {
    question: "W jaki sposób outsourcing finansów obniża koszty?",
    answer: "Utrzymanie własnego zespołu finansowego bywa kosztowne i ryzykowne. Z Pomerico masz niższe koszty ogólne i dostęp do zespołu doświadczonych ekspertów finansowych. W praktyce oznacza to niższe koszty wynagrodzeń, mniejsze ryzyko w obszarze compliance i przewidywalne wydatki rozliczane jedną miesięczną fakturą."
  },
  {
    question: "Skąd mam pewność, że moje finanse są w Pomerico bezpieczne?",
    answer: "Od ponad 10 lat pracujemy dla firm międzynarodowych. Gwarantujemy zero kar za naruszenia przepisów i terminowe oddawanie wszystkich raportów. Pilnujemy terminów za Ciebie, a Ty możesz skupić się na wyprzedzaniu konkurencji."
  },
  {
    question: "Czy wspieracie w sprawach podatkowych i prawnych?",
    answer: "Tak. Nasze doradztwo prawne i podatkowe obejmuje umowy o pracę i zgodność z prawem pracy, RODO, podatki od wynagrodzeń i ZUS, optymalizację podatkową dla pracowników i współpracowników oraz zakładanie spółki w Polsce. Więcej informacji znajdziesz na stronie <a href=\"/oferta/consulting-biznesowy/\">Doradztwo biznesowe, podatkowe i prawne</a>."
  },
  {
    question: "Czy automatyzujecie procesy finansowe?",
    answer: "Tak, nasi eksperci pracują z SAP, SQL, Pythonem, narzędziami do przetwarzania danych i automatyzacji przepływów pracy."
  },
  {
    question: "Czy mogę zatrudnić tylko jednego eksperta?",
    answer: "Tak, możesz zacząć od jednego specjalisty i w każdej chwili rozszerzyć współpracę."
  },
];
