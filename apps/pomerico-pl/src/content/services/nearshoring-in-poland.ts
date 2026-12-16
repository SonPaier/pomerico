import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData & {
  whatWeHandle: {
    heading: string;
    superheading?: string;
    description: string;
    subsections: { heading: string; description: string }[];
  };
} = {
  slug: "nearshoring-in-poland",
  title: "Nearshoring w Polsce",
  metaDescription:
    "Nearshoring w Polsce: zespoły finansowe, HR i back office w UE, w podobnej strefie czasowej. Niższe koszty i bez operacyjnych komplikacji.",
  hero: {
    heading: "Nearshoring w Polsce",
    description:
      "<p><b>Zbuduj w Polsce mocny zespół w rozsądnych kosztach – szybko, bezpiecznie i bez operacyjnych komplikacji.</b></p><p>Polska to jeden z głównych kierunków nearshoringu w Europie: są tu świetni specjaliści, konkurencyjne koszty, dobra znajomość angielskiego, unijne standardy prawne i rzetelność w biznesie.<br/>Pomerico pomaga międzynarodowym firmom budować i rozwijać zespoły nearshore w IT, finansach, operacjach, analizie danych, obsłudze klienta i inżynierii – bez tworzenia lokalnej infrastruktury.</p><p>Zajmujemy się rekrutacją, HR, płacami, zgodnością z przepisami, zatrudnieniem w modelu EOR/PEO, kontraktowaniem i całą obsługą operacyjną. Ty skupiasz się na pracy, my na reszcie.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie zespołu –", text: "Pomerico prowadzi rekrutację, HR, płace, compliance i wsparcie operacyjne, więc możesz skupić się na swojej podstawowej działalności, bez administracji." },
      { bold: "Szybsze efekty operacyjne –", text: "Zespoły budujemy i wdrażamy w kilka tygodni, a nie miesięcy. Od razu zaczynają pracę i sprawnie włączają się w Twoje procesy." },
      { bold: "Przewidywalna jakość –", text: "Stabilne, zmotywowane zespoły z rotacją 0–7% to stała jakość, efektywność i udane projekty." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Dostęp do najlepszych specjalistów w UE", description: "Polska słynie z wysoko wykwalifikowanych kadr, świetnych uczelni i silnej kultury inżynierskiej. Zespoły nearshore pracują wydajnie i na poziomie zachodnich standardów." },
    { icon: "/images/icon-shield-employer-compliance.png", heading: "Niższe koszty – nawet o 40% w porównaniu z Europą Zachodnią", description: "Polscy specjaliści mają kompetencje na światowym poziomie, a kosztują wyraźnie mniej. Dzięki temu lepiej wykorzystujesz budżet, pracujesz wydajniej i szybciej osiągasz cele biznesowe." },
    { icon: "/images/icon-workflow-process-automation.png", heading: "Pełna zgodność z prawem (prawo pracy UE i polskie)", description: "Prowadzimy wszystkie sprawy kadrowe i płacowe, umowy i compliance, więc Twoja działalność jest w pełni zgodna ze standardami UE." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Różne modele zatrudnienia", description: "EOR, PEO, body leasing, kontraktowanie, rekrutacja na stałe. Wybierasz model, który pasuje do Twojej firmy, a resztą zajmujemy się my." },
    { icon: "/images/icon-brain-it-expertise.png", heading: "Bliskość, podobna strefa czasowa i łatwa komunikacja", description: "Godziny pracy w Polsce pokrywają się z godzinami na wszystkich rynkach europejskich, więc współpraca idzie sprawnie, a różnice kulturowe są niewielkie." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nearshoring w Polsce?",
    description: "Dla firm, które chcą zbudować w Polsce mocny zespół w rozsądnych kosztach – szybko, bezpiecznie i bez operacyjnych komplikacji.",
    items: [
      { bold: "Firm rozbudowujących zespoły technologiczne, finansowe lub operacyjne –", text: "rozwijasz zespół bez ograniczeń, jakie stawia własna rekrutacja." },
      { bold: "Firm, które chcą jakości na poziomie UE w konkurencyjnej cenie –", text: "w Polsce zatrudnisz znacznie taniej niż w Europie Zachodniej, przy tych samych wysokich standardach." },
      { bold: "Firm planujących długoterminowe projekty realizacyjne lub transformacyjne –", text: "stabilne zespoły z niską rotacją dają przewidywalne wyniki." },
      { bold: "Firm bez lokalnych zasobów HR, płacowych i prawnych –", text: "bierzemy na siebie wszystkie sprawy operacyjne, prawne i kadrowe." },
      { bold: "Firm uruchamiających nowe operacje (greenfield) w Polsce –", text: "zupełnie nowa lokalizacja, w której cały zespół trzeba jednocześnie zrekrutować, zatrudnić i wdrożyć." },
      { bold: "Firm międzynarodowych stopniowo wchodzących do Polski –", text: "zaczynasz od zespołu nearshore, a później przechodzisz na własną spółkę albo zostajesz przy pełnym outsourcingu." },
    ],
  },
  tagline: {
    heading: "Zbudujemy w Polsce wydajny zespół w rozsądnych kosztach – szybko i bezpiecznie. Ty skupiasz się na pracy i rozwoju firmy.",
    description: "Masz dostęp do najlepszych specjalistów w Europie, obniżasz koszty ogólne i bez przeszkód rozwijasz działalność, bo całą resztą zajmujemy się my.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Zaczynamy od poznania Twoich celów biznesowych, zakresu projektu, struktury zespołu, technologii, harmonogramu i priorytetów rekrutacyjnych. Dostajesz jasny plan: proponowane stanowiska, przewidywaną dostępność kandydatów, koszty i modele współpracy (EOR, kontraktowanie, rekrutacja na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Przygotowujemy plan rekrutacji pod Twoje stanowiska. Ustalamy: wymagane kompetencje i poziom doświadczenia, mierniki sukcesu dla każdej roli, oczekiwania behawioralne i kulturowe, stack technologiczny i potrzeby projektu." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Wspólnie wybieramy strukturę dopasowaną do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez potrzeby zakładania spółki;\nkontraktowanie / staff augmentation – maksymalna elastyczność;\nrekrutacja na stałe – długoterminowe budowanie zespołu;\nmodel hybrydowy – połączenie kilku modeli, które daje najlepszą relację kosztów i stabilności. Wszystkie kwestie prawne, płacowe i compliance prowadzi Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Koordynujemy wszystkie formalności. Zespół nearshore zaczyna pracować na pełnych obrotach i wchodzi w Twoje procesy, narzędzia, zwyczaje zespołowe i sposób komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i realizacyjne", description: "Twój zespół skupia się na pracy, a my na całej reszcie." },
      { number: "06.", heading: "Skalowanie zespołu nearshore", description: "Gdy Twoja działalność rośnie, szybko rozbudowujemy zespół nearshore – o jednego specjalistę, cały zespół albo kilka działów. Wszystko odbywa się sprawnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
    ],
  },
  details: {
    heading: "Jak to działa?",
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
      quote: "Niejednokrotnie wykazali się lojalnością i realizowali zadania ponad nasze oczekiwania, podejmując decyzje korzystne dla pracodawcy, a niekoniecznie we własnym interesie. Zanim zaczęliśmy współpracę z Pomerico, współpracowaliśmy z wieloma innymi agencjami. Na podstawie naszych doświadczeń mogę z pełnym przekonaniem potwierdzić, że to najbardziej rzetelna, skuteczna i godna zaufania firma.",
      author: "Michał Karpowicz",
      role: "COO",
      company: "Babord VAP",
      companyLogo: "/images/babord-logo-trimmed.webp",
    },
  ],
  caseStudySlugs: [
    "hedepy",
    "transformacja-hr-datumo",
    "country-sales-manager-kardex",
    "60-zatrudnien-1600-aplikacji",
  ],
  whatWeHandle: {
    superheading: "Zbuduj zespół nearshore. Resztą zajmiemy się my.",
    heading: "Czym się dla Ciebie zajmujemy?",
    description: "Nie musisz myśleć o rekrutacji, podatkach ani formalnościach – wszystko robimy za Ciebie.\n\nWszystkie sprawy masz w jednym miejscu, bez stresu związanego z zatrudnieniem, umowami, płacami czy compliance.\nPomerico prowadzi cały proces od początku do końca, a Ty możesz w pełni skupić się na rozwoju firmy.",
    subsections: [
      {
        heading: "Twój partner na miejscu",
        description: "Dostajesz własnego Project Managera, który rozumie Twój biznes, szybko reaguje i zarządza całym Twoim zespołem w Polsce.\nZajmujemy się sprawami kadrowymi, płacowymi i prawnymi, a kontakt z nami masz zawsze, kiedy go potrzebujesz.\n\nDobrze znamy polskie realia, więc usprawniamy Twoje procesy i model zatrudnienia, żeby wszystko działało sprawniej.",
      },
    ],
  },
};

export const faqItems: FAQItem[] = [
  {
    question: "Dlaczego Polska to najlepsza lokalizacja nearshoringowa w Europie?",
    answer: "Polska oferuje duże zasoby wysoko wykwalifikowanych kadr, konkurencyjne koszty pracy oraz silne kompetencje w IT i finansach. Bliskość rynków nordyckich i unijnych (zaledwie godzina lotu z Gdańska do Kopenhagi) sprawia, że Polska świetnie się sprawdza w firmach, które szukają efektywności, podobnej kultury pracy i sprawnej współpracy."
  },
  {
    question: "Jak Pomerico wspiera nearshoring w Polsce?",
    answer: "Oferujemy pełny pakiet: rekrutację, outsourcing IT, usługi kadrowo-płacowe, compliance i organizację biura. W ramach usług Employer of Record i BPO w Polsce Twój zespół jest zatrudniony legalnie, zgodnie z przepisami i gotowy do pracy od pierwszego dnia."
  },
  {
    question: "Jakich korzyści biznesowych mogę się spodziewać z nearshoringu z Pomerico?",
    answer: "<ul><li>Szybsze wprowadzanie produktów na rynek</li><li>Do 30–40% oszczędności w porównaniu z Europą Zachodnią</li><li>Zespoły pracujące tylko dla Ciebie, z niską rotacją (0–7%)</li><li>Pełna zgodność z przepisami UE i lokalnymi</li></ul>"
  },
  {
    question: "Czy muszę założyć spółkę, aby rozpocząć nearshoring w Polsce?",
    answer: "Nie. Pomerico może zatrudnić Twój zespół w modelu EOR/PEO, dzięki czemu możesz działać od razu, bez zakładania spółki."
  },
  {
    question: "Z jakich modeli zatrudnienia mogę korzystać w ramach nearshoringu w Polsce?",
    answer: "EOR, PEO, kontraktowanie, body leasing, staff augmentation, rekrutacja na stałe lub modele hybrydowe."
  },
  {
    question: "Jakie korzyści kosztowe daje nearshoring do Polski?",
    answer: "Możesz liczyć na obniżenie kosztów nawet o 30–40% w porównaniu z Europą Zachodnią, przy zachowaniu wysokiej jakości projektów i zgodności z przepisami UE."
  },
  {
    question: "Czy nearshoring obejmuje zespoły hybrydowe lub stacjonarne?",
    answer: "Tak – zespoły nearshore mogą pracować zdalnie, hybrydowo lub stacjonarnie, w zależności od Twoich potrzeb operacyjnych."
  },
  {
    question: "Jak rozpocząć nearshoring z Pomerico?",
    answer: "Wystarczy, że przekażesz nam swoje potrzeby kadrowe. Przygotujemy plan nearshoringu dla Twojej firmy: stanowiska, koszty, harmonogram i najlepszy model współpracy."
  },
];
