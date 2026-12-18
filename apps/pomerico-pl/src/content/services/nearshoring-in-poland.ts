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
    "Nearshoring w Polsce: zbuduj zespoły finansowe, HR i back office w UE, blisko Twojej strefy czasowej – efektywnie kosztowo i bez operacyjnych komplikacji.",
  hero: {
    heading: "Nearshoring w Polsce",
    description:
      "<p><b>Zbuduj w Polsce wysokiej jakości, efektywne kosztowo zespoły – szybko, bezpiecznie i bez operacyjnych komplikacji.</b></p><p>Polska to jeden z czołowych kierunków nearshoringu w Europie: oferuje specjalistów na światowym poziomie, konkurencyjne koszty, dobrą znajomość angielskiego, zgodność ze standardami UE i wyjątkową rzetelność w biznesie.<br/>Pomerico pomaga międzynarodowym firmom budować i rozwijać zespoły nearshore w IT, finansach, operacjach, analizie danych, obsłudze klienta i inżynierii – bez tworzenia lokalnej infrastruktury.</p><p>Zapewniamy rekrutację, HR, płace, zgodność z przepisami, zatrudnienie w modelu EOR/PEO, kontraktowanie i pełne wsparcie operacyjne – Ty skupiasz się na realizacji, a my zajmujemy się całą resztą.</p>",
    iconList: [
      { bold: "Mniejsze obciążenie wewnętrzne –", text: "Pomerico prowadzi rekrutację, HR, płace, zgodność z przepisami i wsparcie operacyjne, więc możesz skupić się na podstawowej działalności bez obciążeń administracyjnych." },
      { bold: "Szybsze efekty operacyjne –", text: "Zespoły budujemy i wdrażamy w kilka tygodni, a nie miesięcy, co zapewnia natychmiastową produktywność i płynną integrację z Twoimi procesami." },
      { bold: "Niezawodne wyniki –", text: "Stabilne, wysoko zmotywowane zespoły z rotacją 0–7% gwarantują stałą jakość, efektywność i powodzenie projektów." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Dostęp do najlepszych specjalistów w UE", description: "Polska słynie z wysoko wykwalifikowanych kadr, świetnych uczelni i silnej kultury inżynierskiej. Zespoły nearshore zapewniają wysoką produktywność i jakość na poziomie zachodnich standardów." },
    { icon: "/images/icon-shield-employer-compliance.png", heading: "Niższe koszty – nawet o 40% w porównaniu z Europą Zachodnią", description: "Polscy specjaliści oferują kompetencje na światowym poziomie w bardzo konkurencyjnej cenie, dzięki czemu firmy optymalizują budżety, zwiększają efektywność operacyjną i szybciej osiągają wyniki biznesowe." },
    { icon: "/images/icon-workflow-process-automation.png", heading: "Pełna zgodność z prawem (prawo pracy UE i polskie)", description: "Prowadzimy wszystkie sprawy kadrowe i płacowe, umowy i zgodność z przepisami, dzięki czemu Twoja działalność jest w pełni zgodna ze standardami UE." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Różne modele zatrudnienia", description: "EOR, PEO, body leasing, kontraktowanie, rekrutacja na stałe. Wybierasz model, który pasuje do Twojej firmy, a resztą zajmujemy się my." },
    { icon: "/images/icon-brain-it-expertise.png", heading: "Bliskość, zbieżna strefa czasowa i sprawna komunikacja", description: "Godziny pracy w Polsce pokrywają się z godzinami na wszystkich rynkach europejskich, co zapewnia płynną współpracę i bliskość kulturową." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nearshoring w Polsce?",
    description: "Zbuduj w Polsce wysokiej jakości, efektywne kosztowo zespoły – szybko, bezpiecznie i bez operacyjnych komplikacji.",
    items: [
      { bold: "Firm rozbudowujących zespoły technologiczne, finansowe lub operacyjne –", text: "idealne rozwiązanie do skalowania bez ograniczeń wewnętrznej rekrutacji." },
      { bold: "Firm, które chcą jakości na poziomie UE w konkurencyjnej cenie –", text: "Polska jest znacznie bardziej efektywna kosztowo niż Europa Zachodnia, a przy tym oferuje wysokie standardy." },
      { bold: "Firm planujących długoterminowe projekty realizacyjne lub transformacyjne –", text: "stabilne zespoły z niską rotacją zapewniają przewidywalne rezultaty." },
      { bold: "Firm bez lokalnych zasobów HR, płacowych i prawnych –", text: "bierzemy na siebie wszystkie sprawy operacyjne, prawne i kadrowe." },
      { bold: "Firm uruchamiających nowe operacje (greenfield) w Polsce –", text: "zupełnie nowa lokalizacja, w której cały zespół trzeba jednocześnie zrekrutować, zatrudnić i wdrożyć." },
      { bold: "Firm międzynarodowych stopniowo wchodzących do Polski –", text: "zaczynasz od zespołu nearshore, a później przechodzisz na własną spółkę albo zostajesz przy pełnym outsourcingu." },
    ],
  },
  tagline: {
    heading: "Zbuduj w Polsce wydajne, efektywne kosztowo zespoły – szybko, bezpiecznie i bez operacyjnych komplikacji – i skup się na realizacji i rozwoju.",
    description: "Zyskaj dostęp do najlepszych specjalistów w Europie, obniż koszty ogólne i płynnie skaluj działalność dzięki naszemu kompleksowemu wsparciu.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Zaczynamy od poznania Twoich celów biznesowych, zakresu projektu, struktury zespołu, technologii, harmonogramu i priorytetów rekrutacyjnych. Otrzymujesz przejrzysty plan działania: proponowane stanowiska, przewidywaną dostępność kandydatów, koszty i modele współpracy (EOR, kontraktowanie, rekrutacja na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Pomerico przygotowuje plan pozyskania kandydatów dopasowany do Twoich stanowisk. Określamy: wymagane kompetencje i poziom doświadczenia, mierniki sukcesu dla każdej roli, oczekiwania behawioralne i kulturowe, stack technologiczny i potrzeby realizacyjne." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Wspólnie wybieramy strukturę dopasowaną do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez potrzeby zakładania spółki;\nkontraktowanie / staff augmentation – maksymalna elastyczność;\nrekrutacja na stałe – długoterminowe budowanie zespołu;\nmodel hybrydowy – połączenie kilku modeli, które daje najlepszą relację kosztów i stabilności. Wszystkie kwestie prawne, płacowe i związane ze zgodnością z przepisami prowadzi Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Koordynujemy wszystkie formalności. Zespół nearshore zaczyna pracować na pełnych obrotach i wchodzi w Twoje procesy, narzędzia, zwyczaje zespołowe i sposób komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i realizacyjne", description: "Twój zespół skupia się na pracy, a my na całej reszcie." },
      { number: "06.", heading: "Skalowanie zespołu nearshore", description: "Gdy Twoja działalność rośnie, szybko rozbudowujemy zespół nearshore – o jednego specjalistę, cały zespół albo kilka działów. Skalowanie przebiega sprawnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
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
    description: "Nie musisz myśleć o rekrutacji, podatkach ani formalnościach – wszystko robimy za Ciebie.\n\nWyobraź sobie, że wszystkie Twoje operacje są w jednym miejscu – bez stresu związanego z zatrudnieniem, umowami, płacami czy zgodnością z przepisami.\nZ Pomerico otrzymujesz kompleksową obsługę od początku do końca, dzięki której możesz w pełni skupić się na rozwoju firmy.",
    subsections: [
      {
        heading: "Twój stały partner na miejscu",
        description: "Otrzymujesz własnego Project Managera, który rozumie Twój biznes, szybko reaguje i zarządza całym Twoim zespołem w Polsce.\nZapewniamy pełne wsparcie kadrowe, płacowe i prawne oraz bezpośredni kontakt zawsze, gdy go potrzebujesz.\n\nDzięki dogłębnej znajomości lokalnych realiów optymalizujemy Twoje procesy i model zatrudnienia, aby Twoja działalność przebiegała płynniej i efektywniej.",
      },
    ],
  },
};

export const faqItems: FAQItem[] = [
  {
    question: "Dlaczego Polska to najlepsza lokalizacja nearshoringowa w Europie?",
    answer: "Polska oferuje duże zasoby wysoko wykwalifikowanych kadr, konkurencyjne koszty pracy oraz silne kompetencje w IT i finansach. Bliskość rynków nordyckich i unijnych (zaledwie godzina lotu z Gdańska do Kopenhagi) sprawia, że to idealna lokalizacja dla firm, które szukają efektywności, dopasowania kulturowego i szybkiej współpracy."
  },
  {
    question: "Jak Pomerico wspiera nearshoring w Polsce?",
    answer: "Oferujemy pełny pakiet: rekrutację, outsourcing IT, usługi kadrowo-płacowe, zgodność z przepisami i organizację biura. W ramach usług Employer of Record i BPO w Polsce Twój zespół jest zatrudniony legalnie, zgodnie z przepisami i gotowy do pracy od pierwszego dnia."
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
    answer: "Wystarczy, że przekażesz nam swoje potrzeby kadrowe. Przygotujemy dopasowany plan nearshoringu: stanowiska, koszty, harmonogram i najlepszy model współpracy."
  },
];
