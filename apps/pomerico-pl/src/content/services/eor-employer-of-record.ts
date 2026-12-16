import type { ServicePageData, FAQItem } from "@pomerico/content";
import type { ComparisonTableProps } from "@pomerico/ui/ComparisonTable";
import { plComparisonNotSureLabel } from "@/content/ui-labels";

export const eorComparisonTable: ComparisonTableProps = {
  title: "Która opcja sprawdzi się\nprzy Twojej ekspansji?",
  subtitle: "EOR czy własna spółka",
  columns: [
    { name: "EOR z Pomerico", highlight: "good", badge: "Rekomendowane" },
    { name: "Własna spółka (sp. z o.o.)", highlight: "bad" },
  ],
  rows: [
    {
      label: "Koszt uruchomienia",
      values: [
        { text: "0 € opłaty wstępnej – bez inwestycji", type: "good" },
        { text: "1 500–5 000+ € – rejestracja, notariusz, obsługa prawna", type: "bad" },
      ],
    },
    {
      label: "Czas do pierwszego zatrudnienia",
      values: [
        { text: "1–3 tygodnie", type: "good" },
        { text: "2–4 miesiące (rejestracja, KRS, rachunek bankowy, NIP, REGON)", type: "bad" },
      ],
    },
    {
      label: "Obowiązki prawne i compliance",
      values: [
        { text: "W całości po stronie Pomerico – prawo pracy, podatki od wynagrodzeń, składki ZUS, RODO", type: "good" },
        { text: "Pełna odpowiedzialność Twojego zespołu – wymaga lokalnej wiedzy prawnej i księgowej", type: "bad" },
      ],
    },
    {
      label: "Bieżąca administracja",
      values: [
        { text: "Jedna faktura miesięcznie. Żadnej administracji kadrowej po Twojej stronie.", type: "good" },
        { text: "Comiesięczne płace, deklaracje ZUS, roczne sprawozdania finansowe, obowiązkowa księgowość", type: "bad" },
      ],
    },
    {
      label: "Elastyczność / wyjście",
      values: [
        { text: "Zespół zwiększasz lub zmniejszasz w kilka dni. Współpracę kończysz z 30‑dniowym wypowiedzeniem.", type: "good" },
        { text: "Likwidacja spółki: 3–12 miesięcy, zobowiązania prawne i finansowe pozostają", type: "bad" },
      ],
    },
    {
      label: "Ryzyko i odpowiedzialność",
      values: [
        { text: "Pomerico przejmuje odpowiedzialność pracodawcy. Ty zachowujesz kontrolę operacyjną.", type: "good" },
        { text: "Pełna odpowiedzialność pracodawcy – błędna kwalifikacja umów, nieprawidłowe deklaracje, kary nakładane na Twoją spółkę", type: "bad" },
      ],
    },
    {
      label: "Minimalna liczba pracowników",
      values: [
        { text: "Od 1 pracownika. Bez minimum.", type: "good" },
        { text: "Koszty założenia spółki rzadko się opłacają przy mniej niż 10–15 etatach", type: "bad" },
      ],
    },
    {
      label: "Najlepsze dla",
      values: [
        "Testowania rynku · Szybkiej ekspansji · 1–50 pracowników · Zatrudnienia projektowego · Ograniczenia ryzyka",
        "Długoterminowego zaangażowania · 50+ pracowników · Pełnej niezależności operacyjnej",
      ],
    },
  ],
  ctaLabel: "Umów bezpłatną konsultację →",
  ctaHref: "/kontakt/",
  footnote:
    "Uwaga: koszty i terminy uruchomienia są orientacyjne i mogą się różnić w zależności od struktury firmy, branży i konkretnych wymogów prawnych. Doradcy Pomerico ocenią, jak to wygląda w Twojej sytuacji.",
  notSureLabel: plComparisonNotSureLabel,
};

export const data: ServicePageData = {
  slug: "eor-employer-of-record",
  title: "EOR – Employer of Record",
  metaDescription:
    "Employer of Record w Polsce: zatrudniaj bez polskiej spółki. Pomerico odpowiada za umowy, płace i compliance. Outsourcing zatrudnienia od 1 pracownika.",
  hero: {
    heading: "EOR – Employer of Record w Polsce",
    description:
      "<p><b>Zatrudniaj w Polsce i Europie – bez zakładania spółki. Zaufały nam firmy z Danii, Niemiec, Holandii i całej UE.</b></p><p>Pomerico zostaje formalnym pracodawcą Twoich pracowników, czyli <b>Employer of Record</b> (EOR). Dzięki temu szybko i legalnie zatrudnisz ludzi w Polsce lub w innym kraju UE bez zakładania lokalnej spółki.</p><p>Masz dostęp do najlepszych specjalistów, a my w Twoim imieniu przejmujemy wszystkie obowiązki prawne, kadrowe, płacowe i compliance.</p><p>Ty zajmujesz się pracą zespołu, my całą resztą: od umów o pracę po miesięczne płace i zgodność z przepisami.</p>",
    iconList: [
      { bold: "Sprawne zatrudnianie –", text: "Sprawy prawne, kadry, płace i compliance bierze na siebie Pomerico, więc zatrudniasz szybko i bez zakładania lokalnej spółki." },
      { bold: "Szybki onboarding i start pracy –", text: "Najlepsi specjaliści z Polski i Europy zaczynają pracę po krótkich przygotowaniach, a my wspieramy Cię na każdym etapie." },
      { bold: "Bezpiecznie i zgodnie z przepisami –", text: "Przejmujemy wszystkie obowiązki związane z zatrudnieniem, płacami i przepisami, więc współpraca przebiega bez zakłóceń i bez ryzyka." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-person-growth-performance.png", heading: "Poznajemy Twoje potrzeby rekrutacyjne", description: "Zbieramy informacje o stanowisku, poziomie doświadczenia, zakresie obowiązków, oczekiwanym wynagrodzeniu i wymogach formalnych. Od razu wiesz, ile to potrwa i ile będzie kosztować." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Zero ryzyka niezgodności z przepisami", description: "Rekrutacja prowadzona przez Pomerico (bezpłatna dla klientów EOR) lub przeniesienie wybranego przez Ciebie pracownika do naszej struktury EOR. Jakość gwarantujemy przez ocenę behawioralną, weryfikację umiejętności technicznych i sprawdzenie dopasowania kulturowego." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Formalności zatrudnienia i dokumentacja", description: "Pomerico zostaje formalnym pracodawcą i odpowiada za: umowy o pracę, dokumentację kadrową, płace i podatki, benefity i ubezpieczenia, compliance, onboarding i formalności prawne." },
    { icon: "/images/icon-wrench-maintenance-services.png", heading: "Codzienną pracą zarządzasz Ty", description: "Ty wyznaczasz pracownikowi bieżące zadania, cele i oceniasz wyniki. My zajmujemy się HR, umowami, płacami i bieżącą obsługą zatrudnienia." },
    { icon: "/images/icon-gears-system-integration.png", heading: "Raportowanie i przejrzyste płace", description: "Co miesiąc otrzymujesz: jedną zbiorczą fakturę, zestawienia płac, informacje HR i dane o satysfakcji pracowników oraz monitoring compliance i umów." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Zespół powiększasz, kiedy chcesz", description: "Zatrudnisz 1 albo 50 osób – szybko i bez komplikacji prawnych." },
  ],
  targetAudience: {
    heading: "Dla kogo jest EOR?",
    description: "Dla firm, które potrzebują zatrudniać specjalistów w Polsce lub Europie – bez kosztów i ryzyka zakładania spółki.",
    items: [
      { bold: "Firm międzynarodowych wchodzących do Polski / UE –", text: "Gdy potrzebujesz lokalnej obecności bez zakładania oddziału czy spółki zależnej." },
      { bold: "Organizacji zatrudniających zespoły zdalne za granicą –", text: "Z EOR zatrudnianie za granicą jest proste, bezpieczne i zgodne z prawem." },
      { bold: "Firm potrzebujących szybkiego dostępu do polskich specjalistów –", text: "Rekrutujemy ekspertów z IT, finansów, HR, operacji, analizy danych, obsługi klienta i innych obszarów." },
      { bold: "Firm szukających efektywnych kosztowo modeli zatrudnienia –", text: "Koszty pracy w Polsce i sprawna obsługa dają mierzalne oszczędności." },
      { bold: "Firm, które chcą uniknąć złożoności kadrowej, płacowej i prawnej –", text: "Wszystko to bierzemy na siebie, a Ty skupiasz się na bieżącej pracy firmy." },
      { bold: "Firm budujących zespoły do projektów krótko- i długoterminowych –", text: "EOR sprawdza się przy elastycznym rozwoju zespołu, pilotażach, ekspansji regionalnej i zatrudnieniu projektowym." },
      { bold: "Liderów, którzy chcą przewidywalnych kosztów i zerowego ryzyka compliance –", text: "Unikasz ryzyka prawnego, błędnej kwalifikacji umów i obciążeń administracyjnych." },
    ],
  },
  tagline: {
    heading: "Od zatrudnienia do pierwszych wyników",
    description: "Średnio po 2,5 tygodnia pierwszy pracownik zaczyna pracę. Umowy, płace i compliance są po stronie Pomerico, a Twój zespół skupia się na wynikach.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Określenie zakresu i umowa", description: "Analizujemy Twoje plany rekrutacyjne, wymogi formalne i oczekiwania. Dostajesz jasną ofertę z harmonogramem i rozpisanymi kosztami." },
      { number: "02.", heading: "Rekrutacja lub przeniesienie pracownika", description: "Rekrutujemy dla Ciebie specjalistów (bezpłatnie) lub przenosimy wybranego przez Ciebie kandydata do naszej struktury EOR. Każdy kandydat przechodzi weryfikację behawioralną i kompetencyjną." },
      { number: "03.", heading: "Formalne zatrudnienie", description: "Pomerico zostaje formalnym pracodawcą i przejmuje: umowy o pracę, podatki i ubezpieczenia społeczne, dokumentację, benefity, zgodność z przepisami, onboarding i opiekę HR." },
      { number: "04.", heading: "Start pracy – Ty zarządzasz, my wspieramy", description: "Pracownik pracuje bezpośrednio z Twoim zespołem. My zajmujemy się sprawami HR, płacami, administracją, ewidencją urlopów i compliance." },
      { number: "05.", heading: "Miesięczne raporty i fakturowanie", description: "Otrzymujesz jedną fakturę miesięcznie i pełną dokumentację płacową." },
      { number: "06.", heading: "Rozbudowa zespołu bez formalności", description: "Nowe stanowiska lub rynki dodajesz wtedy, kiedy ich potrzebujesz – bez zakładania kolejnych spółek i budowania własnego działu HR, płac czy prawnego." },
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
    question: "Czym jest Employer of Record i dlaczego warto wybrać Pomerico?",
    answer: "EOR pozwala zatrudniać pracowników w Polsce bez zakładania lokalnej spółki. Pomerico zostaje formalnym pracodawcą zatrudnionych specjalistów w Polsce lub UE i zajmuje się umowami, płacami, podatkami, benefitami i compliance, a Ty zarządzasz bieżącą pracą. Mamy ponad 10 lat doświadczenia, a 85% klientów zostaje z nami – dlatego jesteśmy jednym z najbardziej zaufanych dostawców EOR w Polsce."
  },
  {
    question: "Kiedy EOR jest lepszym wyborem niż założenie spółki?",
    answer: "<p>EOR (Employer of Record) pozwala szybko zatrudnić pracowników w nowym kraju bez zakładania podmiotu prawnego. Najlepiej sprawdza się, gdy:</p><ul><li>chcesz przetestować nowy rynek, zanim zdecydujesz się na własną spółkę,</li><li>chcesz mieć mniej pracy administracyjnej, prawnej i związanej z compliance,</li><li>chcesz szybko wdrożyć pracowników w pełnej zgodności z lokalnym prawem pracy,</li><li>potrzebujesz elastyczności przy krótkich projektach lub zespołach zdalnych.</li></ul><p>Ty skupiasz się na operacjach i rozwoju, a dostawca EOR zajmuje się umowami o pracę, płacami, podatkami i zgodnością z przepisami.</p>"
  },
  {
    question: "Jakich efektów biznesowych mogę oczekiwać od EOR?",
    answer: "Klienci oszczędzają czas, ograniczają ryzyko i od razu mogą działać na polskim rynku. Pomogliśmy na przykład obsadzić ważne stanowiska menedżerskie w 2,5 tygodnia, po miesiącach nieudanych prób własnej rekrutacji. Przejmujemy płace, compliance, a nawet administrację biura, więc dostajesz gotowy polski oddział „pod klucz”. Niektórzy klienci w ten sposób zwiększyli zespół do ponad 25 osób w ciągu 3 miesięcy."
  },
  {
    question: "Dlaczego EOR to najlepsza opcja dla firm zagranicznych?",
    answer: "Bo od razu możesz legalnie działać w Polsce, w pełnej zgodności z przepisami i bez obciążeń administracyjnych. Możesz szybko sprawdzić rynek i rozwinąć tu biznes ze sprawdzonym partnerem, który zbudował setki zespołów dla globalnych organizacji."
  },
  {
    question: "Czy EOR jest bezpieczny prawnie i zgodny z przepisami UE i polskimi?",
    answer: "Tak. Pomerico dba o pełną zgodność z polskim prawem pracy, regulacjami UE, RODO, wymogami podatkowymi i standardami branżowymi, a odpowiedzialność pracodawcy przejmuje od klienta."
  },
  {
    question: "Czy potrzebuję spółki w Polsce, aby zatrudniać przez EOR?",
    answer: "Nie – właśnie ten problem rozwiązuje EOR. Pomerico jest zarejestrowanym pracodawcą, dzięki czemu działasz lokalnie bez zakładania oddziału czy spółki zależnej."
  },
  {
    question: "Czy Pomerico może bezpośrednio rekrutować dla nas pracowników?",
    answer: "Tak. Rekrutacja jest wliczona w usługę i bezpłatna dla klientów EOR – korzystamy z direct search, profilowania behawioralnego i zaawansowanych narzędzi sourcingowych, aby znaleźć specjalistów niedostępnych na portalach z ogłoszeniami."
  },
  {
    question: "Czy EOR obsługuje pracę zdalną, hybrydową i stacjonarną?",
    answer: "Tak, obsługujemy wszystkie trzy modele. Zespoły międzynarodowe najczęściej pracują głównie zdalnie."
  },
  {
    question: "Za co odpowiada Pomerico jako formalny pracodawca?",
    answer: "<p>Zajmujemy się:</p><ul><li>umowami o pracę,</li><li>płacami i podatkami,</li><li>benefitami, ubezpieczeniami i ewidencją urlopów,</li><li>wsparciem HR i zgodnością z prawem,</li><li>dokumentacją onboardingową,</li><li>bieżącą opieką nad pracownikami.</li></ul><p><strong>Ty zarządzasz wyłącznie codziennymi zadaniami i wynikami.</strong></p>"
  },
  {
    question: "Jak EOR wpływa na naszą sprawozdawczość finansową?",
    answer: "<p>Korzystanie z EOR co do zasady wpływa na sprawozdawczość finansową, ponieważ pracownicy są formalnie zatrudnieni przez dostawcę EOR. Oznacza to, że:</p><ul><li>płace, benefity i koszty zatrudnienia są rozliczane przez EOR,</li><li>firma może – zależnie od standardów rachunkowości – ujmować te koszty jako koszty usług, a nie bezpośrednie koszty zatrudnienia,</li><li>obowiązki takie jak składki na ubezpieczenia społeczne i podatki realizuje dostawca EOR, co upraszcza compliance i raportowanie,</li><li>firma zachowuje kontrolę nad budżetami, wskaźnikami efektywności i planowaniem zatrudnienia, nie będąc formalnym pracodawcą.</li></ul><p>EOR zapewnia zgodność z przepisami, a wewnętrzna sprawozdawczość pozostaje przejrzysta i zgodna z regulacjami finansowymi.</p>"
  },
];
