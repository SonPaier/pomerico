import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "finance-outsourcing-contracting",
  title: "Outsourcing finansów i księgowości",
  metaDescription:
    "Outsourcing finansów i księgowości w Polsce: zespoły AP/AR, controllingu i IFRS, specjaliści finansowi interim oraz konsultanci dla firm międzynarodowych.",
  hero: {
    heading: "Outsourcing finansów i księgowości w Polsce",
    description:
      "<p><b>Obniż koszty. Zwiększ dokładność. Skup się na tym, co napędza Twój biznes.</b></p><p>Pomerico Group świadczy specjalistyczne usługi outsourcingu finansów i księgowości w Polsce, zapewnia specjalistów finansowych w modelu kontraktowym oraz konsultantów finansowych dla firm międzynarodowych i centrów usług wspólnych (SSC). Wspieramy obszary AP, AR, RTR, controlling i raportowanie według MSSF (IFRS), w tym projekty SAP FI/CO, migracje do S/4HANA i transfery procesów do SSC. Nasz zespół wspiera też usprawnienia z wykorzystaniem AI i automatyzację procesów finansowych.</p><p>Nasi konsultanci finansowi mają doświadczenie we wspieraniu m.in. rynków nordyckich (Dania, Szwecja, Norwegia) i niemieckiego, w tym transakcji transgranicznych i faktur międzynarodowych.</p>",
    iconList: [
      { bold: "Zoptymalizowane operacje finansowe –", text: "Pomerico prowadzi księgowość, controlling, płace i finanse operacyjne, dzięki czemu Twój zespół może skupić się na strategii i rozwoju." },
      { bold: "Szybsze rezultaty finansowe –", text: "Eksperci finansowi przypisani do Twojej firmy szybko dostarczają rzetelne wyniki, zapewniając pełną przejrzystość i efektywność." },
      { bold: "Niezawodna zgodność z przepisami i raportowanie –", text: "Wszystkie obowiązki finansowe i płacowe realizujemy profesjonalnie, gwarantując zgodność z przepisami i stałą jakość pracy." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-strategy-market-entry.png", heading: "Redukcja kosztów", description: "Outsourcing operacji finansowych eliminuje koszty zatrudniania pracowników, szkoleń, nieobecności, oprogramowania i koszty ogólne, a także ryzyka związane ze zgodnością z przepisami. Klienci współpracujący z Pomerico regularnie osiągają znaczące oszczędności, a jednocześnie podnoszą jakość." },
    { icon: "/images/icon-folders-document-management.png", heading: "Gwarantowana zgodność z przepisami i dokładność", description: "Zapewniamy pełną zgodność z polskimi i unijnymi przepisami finansowymi – w zakresie rachunkowości, podatków, płac, sprawozdawczości i ochrony danych. Twoje operacje finansowe stają się wolne od błędów, przewidywalne i gotowe do audytu." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Dostęp do ekspertów najwyższej klasy", description: "Zyskujesz dostęp do doświadczonych konsultantów i specjalistów finansowych w obszarach AP, AR, RTR, controllingu i raportowania IFRS, w tym SAP FI/CO, migracji do S/4HANA i transferów procesów do SSC." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Jeden partner do finansów, HR, płac i spraw prawnych", description: "Koniec z chaosem wielu dostawców. Prowadzimy procesy finansowe, administrację kadrową, płace, sprawy podatkowe i zgodność z przepisami – wszystko w jednym miejscu." },
  ],
  services: {
    heading: "Co oferujemy: usługi outsourcingu finansów i księgowości w Polsce",
    cards: [
      { icon: "/images/icon-checklist-task-management.png", heading: "AP / AR / RTR", description: "Outsourcing accounts payable w ramach procesu Procure-to-Pay (PTP / P2P), accounts receivable w ramach Order-to-Cash (OTC / O2C) oraz Record-to-Report (RTR / R2R). Wsparcie obejmuje faktury, uzgodnienia, płatności zbiorcze, windykację, księgowość wewnątrzgrupową i zamknięcia okresów." },
      { icon: "/images/icon-gears-system-integration.png", heading: "Migracje SAP i transfery procesów do SSC", description: "Wsparcie migracji SAP FI/CO i S/4HANA, transfer wiedzy, przejęcie procesów i organizacja pracy operacyjnej po migracji. Nasze doświadczenie obejmuje harmonizację AP/RTR po fuzjach oraz testowanie przepływów pracy w Coupa, Ariba i OCR." },
      { icon: "/images/icon-chart-growth-scalability.png", heading: "Controlling i IFRS", description: "Budżetowanie, prognozowanie, analiza odchyleń, modele alokacji kosztów oraz raportowanie zgodnie z MSSF (IFRS) i lokalnymi standardami rachunkowości." },
      { icon: "/images/icon-workflow-process-automation.png", heading: "AI i automatyzacja finansów", description: "Wsparcie usprawnień w finansach i controllingu z wykorzystaniem AI, Pythona, SQL, RPA, Power Query, VBA, R i Power BI.", link: { label: "Zobacz Transformację AI", href: "/uslugi/transformacja-ai/" } },
      { icon: "/images/icon-shield-compliance-protection.png", heading: "Specjalistyczna sprawozdawczość ubezpieczeniowa", description: "Solvency II i formularze QRT (Quantitative Reporting Templates), MSSF 9 i oczekiwane straty kredytowe (ECL), kontrola portfela inwestycyjnego i raportowanie wewnątrzgrupowe oraz raportowanie podatku od składek ubezpieczeniowych (IPT) w krajach europejskich." },
    ],
    itemsHeading: "Konsultanci finansowi w Polsce",
    items: [
      {
        icon: "lightbulb",
        heading: "Doradztwo w zakresie księgowości, AI, AP/AR i controllingu",
        paragraphs: [
          "Praktyczne doradztwo i bezpośrednie wsparcie dla zespołów finansowych i biur rachunkowych w zakresie księgowości, usprawnień z wykorzystaniem AI, accounts payable, accounts receivable i controllingu – w tym doświadczony księgowy pracujący bezpośrednio z Twoim zespołem.",
          "Analizujemy uzgodnione procesy, wskazujemy możliwości usprawnień oraz określamy rekomendacje i odpowiedzialność za ich wdrożenie.",
        ],
      },
      {
        icon: "users",
        heading: "Specjaliści finansowi interim",
        paragraphs: [
          "Zatrudnij przez Pomerico doświadczonego, sprawdzonego konsultanta finansowego, który wesprze Twoje SSC lub zespół finansowy podczas transferów procesów, migracji systemów, nieobecności w zespole lub przejściowych szczytów pracy.",
          "Zajmujemy się rekrutacją, płacami i administracją zatrudnienia, a Twój zespół kieruje uzgodnionymi zadaniami – przy rozliczeniu godzinowym lub miesięcznym i na uzgodniony okres zlecenia.",
          "Konsultant wspiera Twój zespół bez bezpośredniej umowy o pracę z Twoją organizacją. Jeśli dostępny jest konsultant o odpowiednim profilu, zlecenie może rozpocząć się od razu; w przeciwnym razie staramy się rozpocząć je w ciągu dwóch tygodni. Datę rozpoczęcia potwierdzamy dla każdego zlecenia.",
        ],
      },
      {
        icon: "cog",
        heading: "Konsultant ds. transformacji finansów",
        paragraphs: [
          "Wnieś wiedzę z zakresu finansów i technologii do konkretnego projektu transformacyjnego. Konsultant ds. transformacji finansów (Finance Transformation Consultant) wspiera automatyzację, prace związane z migracją SAP i optymalizację procesów finansowych, łącząc wymagania finansów operacyjnych z systemami i raportowaniem.",
          "Zaangażuj konsultanta do projektu trwającego od trzech do sześciu miesięcy – z rezultatami i zakresem odpowiedzialności uzgodnionymi przed rozpoczęciem prac.",
        ],
      },
      {
        icon: "clipboard-list",
        heading: "Specjaliści finansowi do projektów",
        paragraphs: [
          "Zaangażuj specjalistę lub zespół finansowy do konkretnego projektu, np. transferu procesów, transformacji lub migracji systemu.",
          "Wymagane kompetencje, czas trwania projektu, rezultaty i sposób raportowania uzgadniamy z Twoją organizacją.",
        ],
      },
      {
        icon: "user-check",
        heading: "Długoterminowi specjaliści finansowi",
        paragraphs: [
          "Pozyskaj stałego specjalistę lub zespół finansowy, który będzie na bieżąco wspierać Twoje procesy finansowe.",
          "Pomerico zajmuje się rekrutacją w obszarze finansów, zatrudnieniem i administracją kadrową, a zakres prac, godziny pracy i podział odpowiedzialności są uzgadniane z Twoją organizacją.",
        ],
      },
      {
        icon: "git-merge",
        heading: "Realizacja projektów transferu procesów i fuzji",
        paragraphs: [
          "Wsparcie przy transferach procesów finansowych i integracji po fuzjach, w tym transfer wiedzy, przejęcie procesów, harmonizacja AP/RTR i przekazanie prac.",
          "Zakres projektu, odpowiedzialności i rezultaty określamy wspólnie z Twoją organizacją.",
        ],
      },
      {
        icon: "file-warning",
        heading: "Specjalista ds. wyjątków finansowych na żądanie",
        paragraphs: [
          "Automatyczne przetwarzanie może pozostawiać zespołom finansowym przypadki wymagające specjalistycznej analizy: sporne faktury, błędy w danych dostawców, niezgodności między zamówieniem a przyjęciem towaru czy faktury transgraniczne wymagające ręcznego uzgodnienia.",
          "Specjalista ds. wyjątków finansowych (Finance Exception Specialist) analizuje takie przypadki, koordynuje ich rozwiązanie z właściwymi zespołami i dokumentuje powtarzające się problemy. Usługa zapewnia stałe wsparcie w ramach uzgodnionej, cyklicznej puli godzin, a zakres, raportowanie i zasady eskalacji dopasowujemy do Twojego obciążenia pracą.",
        ],
      },
      {
        icon: "handshake",
        heading: "Wsparcie HR Business Partnera dla zespołów finansowych",
        paragraphs: [
          "Zapewnij swojemu zespołowi finansowemu wsparcie HR Business Partnera – z zakresem spraw pracowniczych, odpowiedzialnością i zasadami współpracy z Twoim wewnętrznym działem HR uzgodnionymi na potrzeby zlecenia.",
        ],
      },
    ],
  },
  targetAudience: {
    heading: "Dla kogo jest outsourcing finansów i księgowości?",
    description: "Dla firm, które potrzebują dokładności, szybkości, wsparcia ekspertów i przewidywalnych operacji finansowych – bez zatrudniania pracowników na etat. Outsourcing finansów i księgowości w Pomerico jest przeznaczony dla organizacji, które chcą wzmocnić lub rozbudować swoje kompetencje finansowe, utrzymując przy tym niskie koszty, ryzyko i złożoność.",
    items: [
      { bold: "Firmy bez wewnętrznego działu finansowego –", text: "startupy, scale-upy i firmy międzynarodowe wchodzące do Polski lub UE, które potrzebują natychmiastowego dostępu do księgowości, controllingu, koordynacji płac lub raportowania – bez budowania wewnętrznego zespołu." },
      { bold: "Organizacje, które chcą obniżyć koszty operacji finansowych –", text: "firmy, które chcą obniżyć koszty zespołów finansowych o 30–40% dzięki outsourcingowi, przewidywalnym miesięcznym opłatom i optymalizacji procesów. (Przykład: klient osiągnął 33% optymalizacji kosztów i 38% wzrostu produktywności)." },
      { bold: "Firmy potrzebujące trudno dostępnych specjalistów finansowych –", text: "SSC, międzynarodowe zespoły finansowe i zagraniczne biura rachunkowe szukające specjalistów AP, AR, RTR lub controllingu z doświadczeniem procesowym, w SAP FI/CO i w raportowaniu, jakiego wymaga dane zlecenie." },
      { bold: "Firmy działające przy rygorystycznych wymogach zgodności z przepisami –", text: "instytucje finansowe, grupy ubezpieczeniowe, globalne przedsiębiorstwa – organizacje, które muszą zapewnić gotowość do audytu, zgodność z prawem i RODO, poprawność rozliczeń podatkowych oraz raportowanie wolne od ryzyka." },
      { bold: "Firmy w okresie wzrostu, transformacji lub M&A –", text: "zespoły finansowe potrzebujące wsparcia interim lub projektowego podczas transferów procesów, migracji ERP, fuzji lub nieobecności w zespole – w tym konsultanta ds. transformacji finansów do określonego projektu." },
      { bold: "Organizacje z wysoką rotacją lub trudnościami rekrutacyjnymi –", text: "jeśli stanowiska finansowe są trudne do obsadzenia lub niestabilne, Pomerico zapewnia długoterminowych specjalistów przy rotacji na poziomie 0–7%, co gwarantuje ciągłość pracy i zachowanie wiedzy w zespole." },
      { bold: "Firmy, które chcą automatyzować lub modernizować procesy –", text: "zespoły finansowe i biura rachunkowe usprawniające księgowość, AP, AR lub controlling dzięki AI i automatyzacji albo potrzebujące specjalistycznego wsparcia przy wyjątkach fakturowych, które pozostają nierozwiązane po automatycznym przetwarzaniu." },
      { bold: "Firmy międzynarodowe zatrudniające w Polsce lub regionie CEE –", text: "outsourcing finansów to mało ryzykowna opcja dla globalnych firm rozwijających działalność w Polsce bez zakładania spółki i zatrudniania lokalnych pracowników finansowych." },
      { bold: "Liderzy, którzy chcą skupić się na strategii, a nie na administracji finansowej –", text: "prezesi, dyrektorzy finansowi i założyciele, którzy wolą skupić się na wzroście, rentowności i relacjach z inwestorami, podczas gdy Pomerico dba o bieżące operacje, ich poprawność i zgodność z przepisami." },
    ],
  },
  tagline: {
    heading: "Zoptymalizuj swoje operacje finansowe",
    description: "Pomerico prowadzi outsourcing finansów od początku do końca procesu i zapewnia specjalistów finansowych w modelu kontraktowym, dbając o rzetelne raportowanie, zgodność z przepisami i sprawność operacyjną.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Zaczynamy od poznania Twojego modelu biznesowego, obecnych procesów finansowych, wyzwań i celów. Obejmuje to: zakres zadań księgowych, controllingowych i raportowych, wymogi zgodności z przepisami, narzędzia i oprogramowanie (ERP/SAP/SQL), obciążenie pracą i wymaganą dostępność oraz definicję KPI. Otrzymujesz przejrzystą propozycję z jasną wyceną i harmonogramem." },
      { number: "02.", heading: "Wybór modelu współpracy", description: "Wybierasz strukturę najlepiej dopasowaną do Twojej organizacji: outsourcing finansów – Pomerico prowadzi proces od początku do końca; kontraktowanie specjalistów finansowych – przypisani do Twojej firmy specjaliści wspierają Twój wewnętrzny dział finansowy; model hybrydowy – przejęcie odpowiedzialności za proces plus eksperci pracujący w Twoim zespole. Ta elastyczność zapewnia pełne dopasowanie do realiów działania Twojej firmy." },
      { number: "03.", heading: "Rekrutacja, weryfikacja i onboarding", description: "Jeśli potrzebujesz nowych specjalistów, Pomerico prowadzi rekrutację bezpłatnie dla klientów outsourcingowych. Wszystkie formalności, płace i kwestie prawne bierze na siebie Pomerico." },
      { number: "04.", heading: "Bieżąca praca i stałe wsparcie", description: "Przypisany do Twojej firmy specjalista lub zespół finansowy rozpoczyna pracę zgodnie z Twoimi procesami i KPI. Bierzemy odpowiedzialność za poprawność i zgodność z przepisami, dokumentację, bezpieczne przetwarzanie danych, płace i administrację kadrową." },
      { number: "05.", heading: "Zwiększanie lub zmniejszanie skali w dowolnym momencie", description: "Potrzebujesz jednego dodatkowego księgowego? Controllera na okres szczytu? Całego zespołu do projektu transformacyjnego? Możemy zwiększyć lub zmniejszyć skalę Twoich operacji finansowych w ciągu dni lub tygodni, a nie miesięcy – bez długich procesów rekrutacyjnych i opóźnień we wdrażaniu." },
      { number: "06.", heading: "Długofalowe partnerstwo i wsparcie strategiczne", description: "Pomerico staje się Twoim długoterminowym partnerem w finansach. Wspieramy Cię przy: audytach, cyklach budżetowych, zmianach podatkowych, ekspansji międzynarodowej i wdrożeniach systemów. Twoje operacje finansowe stają się stabilne, przewidywalne i w pełni dopasowane do rozwoju Twojej firmy." },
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
    answer: "Zajmujemy się księgowością, controllingiem, sprawozdawczością finansową, należnościami i przygotowaniem do audytu. Wielu naszych klientów międzynarodowych powierza nam całkowite zastąpienie lub wzmocnienie swoich działów finansowych – co zapewnia stabilność, zgodność z przepisami i efektywność."
  },
  {
    question: "W jaki sposób outsourcing finansów obniża koszty?",
    answer: "Utrzymanie własnego zespołu finansowego może być kosztowne i ryzykowne. Z Pomerico obniżasz koszty ogólne, a jednocześnie zyskujesz dostęp do zespołu doświadczonych ekspertów finansowych. W praktyce oznacza to niższe koszty wynagrodzeń, mniejsze ryzyko naruszenia przepisów i przewidywalne wydatki rozliczane jedną miesięczną fakturą."
  },
  {
    question: "Skąd mam pewność, że moje finanse są w Pomerico bezpieczne?",
    answer: "Mamy ponad 10 lat doświadczenia we wspieraniu firm międzynarodowych, dlatego gwarantujemy zero kar za naruszenia przepisów i terminowe dostarczanie wszystkich raportów. Działamy jako Twój partner finansowy – zawsze przed terminem, dzięki czemu Ty możesz wyprzedzać rynek."
  },
  {
    question: "Czy wspieracie w sprawach podatkowych i prawnych?",
    answer: "Tak. Nasze doradztwo prawne i podatkowe obejmuje umowy o pracę i zgodność z prawem pracy, RODO, podatki od wynagrodzeń i ZUS, optymalizację podatkową dla pracowników i współpracowników oraz zakładanie spółki w Polsce. Więcej informacji znajdziesz na stronie <a href=\"/oferta/consulting-biznesowy/\">Doradztwo biznesowe, podatki i prawo</a>."
  },
  {
    question: "Czy automatyzujecie procesy finansowe?",
    answer: "Tak, nasi eksperci pracują z SAP, SQL i Pythonem, a także zajmują się przetwarzaniem danych i automatyzacją przepływów pracy."
  },
  {
    question: "Czy mogę zatrudnić tylko jednego eksperta?",
    answer: "Tak, możesz zacząć od jednego specjalisty i w każdej chwili rozszerzyć współpracę."
  },
];
