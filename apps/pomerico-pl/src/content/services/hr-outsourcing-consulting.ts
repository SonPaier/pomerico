import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "hr-outsourcing-consulting",
  title: "Outsourcing i doradztwo HR",
  metaDescription:
    "Outsourcing HR w Polsce: doradztwo HR, interim HR, koordynacja płac, offboarding i outplacement dla firm międzynarodowych. Umów bezpłatną rozmowę.",
  hero: {
    heading: "Outsourcing i doradztwo HR",
    description:
      "<p><b>Silniejsze zespoły, sprawniejsze procesy HR</b> i zatrudnianie bez obaw.<br/>Pomerico prowadzi pełny <b>outsourcing HR w Polsce</b>: doradztwo HR, interim HR management i HR contracting. Obejmujemy cały cykl życia pracownika, od rekrutacji i onboardingu po offboarding i outplacement. Pomagamy firmom lepiej zarządzać ludźmi, pracować sprawniej i skuteczniej pozyskiwać kandydatów.</p><p>Możesz skorzystać ze <b>strategicznego doradztwa HR</b>, czasowego wsparcia albo specjalisty HR, który pracuje w Twojej firmie. W każdym z tych modeli wnosimy wiedzę, procesy i narzędzia, które przyspieszają rozwój i zmniejszają ryzyko operacyjne.</p>",
    iconList: [
      { bold: "Uporządkowane procesy HR –", text: "Pomerico zarządza procesami HR, płacami i zgodnością z przepisami, a Twój zespół może zająć się strategią." },
      { bold: "Szybsze pozyskiwanie talentów –", text: "Dzięki interim HR, doradztwu i HR contractingowi szybciej docierasz do najlepszych kandydatów." },
      { bold: "HR, na którym można polegać –", text: "Prowadzimy HR fachowo, a zarządzanie ludźmi działa stabilnie i sprawnie." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-brain-knowledge-expertise.png", heading: "Niższa rotacja pracowników", description: "Dzięki przemyślanemu zarządzaniu talentami i systemom motywacyjnym." },
    { icon: "/images/icon-handshake-business-partnership.png", heading: "Lepsze dopasowanie zespołu", description: "Dzięki starannemu planowaniu ścieżek kariery i rozwojowi dopasowanemu do każdej osoby. Pomerico łączy wszystkie funkcje HR w jednym miejscu, co upraszcza procesy i oszczędza Twój czas." },
    { icon: "/images/icon-id-card-employee-documentation.png", heading: "Większe zaangażowanie i efektywność", description: "Dzięki wdrożeniu narzędzi wzmacniających motywację i kulturę organizacyjną." },
    { icon: "/images/icon-talent-acquisition-search.png", heading: "Doświadczeni eksperci HR", description: "Pracują z Tobą doświadczeni dyrektorzy HR i HR Business Partnerzy, którzy szybko wdrażają dobre rozwiązania i porządkują HR: wprowadzają strukturę, przejrzystość i dojrzałe procesy." },
  ],
  details: {
    heading: "Co oferujemy",
    cards: [
      {
        icon: "/images/icon-person-growth-performance.png",
        heading: "Doradztwo HR",
        description: "Audyt procesów HR. Definiowanie struktury i zakresów odpowiedzialności. Tworzenie matryc kompetencji. Wdrażanie narzędzi i procesów HR. Systemy oceny i motywacji. Strategie kultury organizacyjnej i zaangażowania. Podstawy employer brandingu. Tworzenie dokumentacji i procedur HR.",
      },
      {
        icon: "/images/icon-wrench-maintenance-services.png",
        heading: "HR Leadership-as-a-Service",
        description: "Interim HR Manager. Interim Head of People. Interim Talent Acquisition Lead. Kryzysowe przywództwo HR (fuzje, restrukturyzacje).",
      },
      {
        icon: "/images/icon-gears-system-integration.png",
        heading: "HR contracting (interim / HR na żądanie)",
        description: "HR Generalist / HRBP na kontrakcie. Talent Acquisition na kontrakcie. Czasowe wsparcie HR przy szybkim wzroście firmy. Cała funkcja HR zarządzana zewnętrznie. Zastępstwa na czas urlopu macierzyńskiego. Role HR w projektach. Interim HR Specialist zatrudniony przez Pomerico. Specjaliści Mid Office na kontrakcie.",
      },
      {
        icon: "/images/icon-handshake-partnership.png",
        heading: "Offboarding i outplacement",
        description: "Uporządkowany offboarding w ramach outsourcingu HR w Polsce: wypowiedzenia i dokumentacja zakończenia współpracy zgodnie z polskim prawem pracy, zarządzanie procesem przekazania obowiązków, checklisty zwrotu sprzętu i odbierania dostępów, rozliczenie końcowe skoordynowane z płacami. Exit interviews z raportem o przyczynach odejść. Wsparcie przy restrukturyzacji: planowanie zwolnień, plany komunikacji i przygotowanie menedżerów do trudnych rozmów. Programy outplacementu dla odchodzących pracowników: doradztwo zawodowe, pomoc przy CV i profilu LinkedIn, przygotowanie do rozmów kwalifikacyjnych i aktywne wsparcie w szukaniu pracy.",
      },
      {
        icon: "/images/icon-brain-knowledge-expertise.png",
        heading: "AI w HR",
        description: "Pomoc w przygotowaniu polityki AI i przegląd narzędzi HR, z których korzysta Twoja firma, z uwzględnieniem AI Act.",
        link: { label: "AI Act w HR i rekrutacji", href: "/blog/ai-act-w-hr-i-rekrutacji/" },
      },
    ],
  },
  targetAudience: {
    heading: "Dla kogo jest doradztwo i HR contracting?",
    description: "Dla firm, które chcą mieć nowoczesne i skuteczne HR, rosnące razem z firmą, bez budowania wszystkiego od zera. Usługa jest skierowana do…",
    items: [
      { bold: "Szybko rosnących firm, którym brakuje struktury HR –", text: "Startupów, scale-upów i nowych jednostek biznesowych, które potrzebują: onboardingu, procesów rekrutacyjnych, opisów stanowisk, dokumentacji HR, ram kultury organizacyjnej i systemów zaangażowania." },
      { bold: "Organizacji bez własnego HR lub z przeciążonym działem HR –", text: "Przejmujemy obsługę kadrową, a zarząd ma czas na strategię." },
      { bold: "Firm z problemem jakości rekrutacji lub wysokiej rotacji –", text: "Pomerico usuwa przyczynę problemu. Pomagają w tym: ocena behawioralna, analiza dopasowania kulturowego, lepszy sourcing i przebudowa procesów HR." },
      { bold: "Firm szukających specjalistów HR na czas określony lub do projektów –", text: "Gdy wsparcie HR jest potrzebne od zaraz: zastępstwa macierzyńskie, wypalenie w zespole HR, szczyty rekrutacyjne, projekty transformacyjne." },
      { bold: "Firm rozbudowujących zespoły IT, finansów, operacji lub sprzedaży –", text: "Budujemy procesy rekrutacji i onboardingu, które zapobiegają wąskim gardłom i nietrafionym zatrudnieniom." },
      { bold: "Liderów, którzy chcą, żeby HR planowało, a nie tylko reagowało –", text: "Pomerico pomaga ustalić: strategię personalną, model przywództwa, systemy oceny, ścieżki rozwoju i sukcesji." },
      { bold: "Firm potrzebujących wsparcia przy offboardingu i outplacemencie –", text: "Przy restrukturyzacji, redukcji zatrudnienia czy zamknięciu lokalizacji w Polsce planujemy i prowadzimy tę część zmiany, która dotyczy ludzi: zgodne z prawem rozstania, jasną komunikację i programy outplacementu, które chronią wizerunek pracodawcy i morale zespołu, który zostaje." },
    ],
  },
  tagline: {
    preheading: "Twój zewnętrzny dział HR",
    heading: "Chcesz uprościć HR w swojej firmie?",
    description: "Pomerico elastycznie, fachowo i zgodnie z przepisami zajmuje się rekrutacją, płacami i obsługą pracowników, a Twój zespół może skupić się na tym, co najważniejsze.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza i diagnoza", description: "Analizujemy Twoje problemy, strukturę, potrzeby rekrutacyjne i obecne procesy HR. Dostajesz jasną diagnozę i plan działań HR dla Twojej firmy." },
      { number: "02.", heading: "Określenie zakresu i wybór modelu", description: "Doradztwo HR (projekty i wsparcie strategiczne), HR contracting (specjaliści na żądanie), HR hybrydowy (stałe wsparcie + specjaliści). Ustalamy zakres, liczbę godzin, KPI i częstotliwość raportowania." },
      { number: "03.", heading: "Dobór i weryfikacja specjalistów", description: "Starannie wybieramy i sprawdzamy specjalistów HR: profilowanie behawioralne, ocena dopasowania kulturowego i pogłębiona ocena kompetencji. Do Ciebie trafiają tylko eksperci, którzy pasują do Twojej organizacji." },
      { number: "04.", heading: "Wdrożenie i uruchomienie HR", description: "Zaczynamy od razu: rozwiązujemy pilne problemy, porządkujemy procesy, przygotowujemy dokumentację, wdrażamy narzędzia i usprawniamy rekrutację. Już po kilku tygodniach widzisz mierzalną poprawę." },
      { number: "05.", heading: "Bieżące wsparcie HR, raportowanie i monitoring KPI", description: "Regularnie raportujemy m.in.: skuteczność rekrutacji, retencję, efektywność, zaangażowanie i sprawność procesów. Zawsze wiesz, co dzieje się w obszarze zarządzania ludźmi." },
      { number: "06.", heading: "Rozwój i długoterminowa współpraca", description: "Wraz z rozwojem firmy dostosowujemy strukturę HR: więcej procesów, programy talentowe, zaawansowana analityka HR, rozwój przywództwa, planowanie sukcesji. Masz dobrze poukładane HR bez kosztów budowania go od zera u siebie." },
    ],
  },
  testimonials: [
    {
      quote: "Głównym celem naszej współpracy była poprawa wskaźników w obszarach takich jak rekrutacja, sourcing i ogólna efektywność pracy. Pomerico Group wyróżnia się wiedzą z zakresu HR i kultury organizacyjnej. Nasze doświadczenia potwierdzają, że Pomerico Group to nie tylko ekspert, ale też rzetelny partner, który rozumie wyzwania związane z funkcjonowaniem organizacji. Ich umiejętność trafnego diagnozowania problemów i tworzenia skutecznych rozwiązań sprawia, że współpraca z nimi to gwarancja rozwoju. Choć nie są dużą firmą, ich atutem jest elastyczność, szybkie podejmowanie decyzji i autentyczne zaangażowanie we współpracę.",
      author: "Julia Kasparek-Guzik",
      role: "Dyrektor operacyjna",
      company: "Datumo",
      companyLogo: "/images/datumo-logo-trimmed.webp",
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
    question: "Jakie obszary obejmuje doradztwo HR?",
    answer: "Prowadzimy audyty, opracowujemy strategie rekrutacyjne, projektujemy ścieżki kariery i programy benefitowe, a także zapewniamy zewnętrznych dyrektorów HR lub HRBP do prowadzenia projektów transformacyjnych."
  },
  {
    question: "Jak doradztwo HR pomaga zatrzymać pracowników?",
    answer: "Łączymy narzędzia motywacyjne, kulturę organizacyjną i ścieżki kariery w jedną całość, zgodną ze strategią firmy. Nasi klienci odnotowują wyraźny spadek rotacji i wyższe wskaźniki zaangażowania."
  },
  {
    question: "Dlaczego warto powierzyć doradztwo HR firmie Pomerico?",
    answer: "Bo łączymy akademicką wiedzę o HR z praktyką biznesową. Nie kończymy na doradztwie: wdrażamy zmiany, usprawniamy je i pokazujemy mierzalną poprawę."
  },
  {
    question: "Jak HR contracting wspiera firmy bez własnego działu HR?",
    answer: "W pełni przejmujemy obsługę HR – dokumentację, onboarding, polityki, proces rekrutacji, wsparcie pracowników i monitoring efektywności – więc masz sprawny dział HR, nie zatrudniając go u siebie."
  },
  {
    question: "Jakie są korzyści z zewnętrznego konsultanta HR w porównaniu z zatrudnieniem wewnętrznym?",
    answer: "Od razu masz eksperta, nie czekasz na rekrutację, płacisz mniej, ograniczasz ryzyko związane z zatrudnieniem i korzystasz ze sprawdzonych metod i narzędzi HR, których używają specjaliści Pomerico."
  },
  {
    question: "Które procesy HR można w pełni zlecić na zewnątrz?",
    answer: "Rekrutację, onboarding i offboarding, administrację kadrową, modele kompetencyjne, zarządzanie efektywnością, inicjatywy kulturowe, badania zaangażowania, dokumentację, audyty HR i systemy rozwoju talentów."
  },
  {
    question: "Czym różnią się doradztwo HR, HR contracting i interim HR?",
    answer: "Doradztwo HR koncentruje się na analizie, projektowaniu i usprawnianiu procesów HR (onboarding, ocena pracownicza, rekrutacja, kultura, kompetencje). W HR contractingu specjalista HR pracuje w Twojej firmie na elastycznych zasadach. Interim HR to doświadczony lider HR (HR Manager, HRBP, Head of People), który czasowo zarządza funkcją HR w okresie wzrostu lub zmian organizacyjnych."
  },
  {
    question: "Kiedy warto zatrudnić specjalistę interim HR?",
    answer: "Gdy firma szybko rośnie, przechodzi restrukturyzację, zmaga się z wysoką rotacją, brakuje jej lidera HR albo potrzebuje zastępstwa na czas urlopu macierzyńskiego lub długiej nieobecności."
  },
  {
    question: "Jak doradztwo HR podnosi jakość rekrutacji i obniża koszty błędnych zatrudnień?",
    answer: "Pomerico stosuje profilowanie behawioralne, matryce kompetencji, analizę dopasowania kulturowego i ustrukturyzowane rozmowy kwalifikacyjne. Dzięki temu zatrudnienia są znacznie trafniejsze, a koszty błędnych decyzji spadają."
  },
  {
    question: "Czy oferujecie offboarding i outplacement w Polsce?",
    answer: "Tak. Pomerico prowadzi offboarding i outplacement w ramach usług outsourcingu HR w Polsce. Obsługujemy zarówno pojedyncze odejścia, jak i większe projekty restrukturyzacyjne – od dokumentacji zakończenia współpracy i zarządzania przekazaniem obowiązków po rozliczenie końcowe z płacami i exit interviews. Przy zwolnieniach przygotowujemy plan komunikacji, wspieramy menedżerów i prowadzimy programy outplacementu, które pomagają odchodzącym pracownikom szybciej znaleźć nową pracę."
  },
];
