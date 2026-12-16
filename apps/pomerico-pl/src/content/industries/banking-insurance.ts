import type { IndustryPageData } from "@pomerico/content";

export const data: IndustryPageData = {
  slug: "banking-insurance",
  title: "Bankowość i ubezpieczenia",
  metaDescription:
    "Pomerico wspiera banki, ubezpieczycieli i fintechy w transformacji cyfrowej i rozwoju operacji – zespoły zgodne z regulacjami i nastawione na wyniki.",
  hero: {
    heading: "Bankowość i ubezpieczenia",
    description:
      "Łączymy zespoły finansowe, które pracują zgodnie z przepisami, z procesami wspieranymi przez AI i projektowanymi z myślą o DORA i AI Act. Mamy doświadczenie i know-how, których potrzebują instytucje finansowe działające pod ścisłym nadzorem regulacyjnym.",
    iconList: [
      { bold: "Sprawne operacje finansowe –", text: "Pomerico zarządza compliance, płacami i procesami HR, dzięki czemu banki i ubezpieczyciele mogą skupić się na swojej podstawowej działalności." },
      { bold: "Szybsza transformacja cyfrowa –", text: "szybko wprowadzamy do projektów wykwalifikowanych specjalistów, co przyspiesza prace w fintechu, bankowości i ubezpieczeniach." },
      { bold: "Pewna zgodność z regulacjami –", text: "przeszkolone, zgrane zespoły przestrzegają rygorystycznych przepisów finansowych i standardów operacyjnych." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Specjalistyczna rekrutacja ekspertów z sektora finansowego i ubezpieczeniowego, w tym na trudne do obsadzenia stanowiska, takie jak aktuariusze, analitycy ryzyka czy specjaliści ds. compliance." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing", description: "Specjaliści finansowi lub IT dostępni od zaraz, bez zatrudniania ich bezpośrednio. Sprawdza się przy projektach czasowych i wtedy, gdy zespół trzeba szybko powiększyć." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Pełne wsparcie prawne, podatkowe i kadrowe przy zatrudnianiu w Polsce: szybko i zgodnie z przepisami, z uwzględnieniem wymogów regulacyjnych i benefitów, jakich potrzebują międzynarodowe instytucje finansowe." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Pomagamy bankom i ubezpieczycielom wejść na rynek polski w modelu doradczym lub outsourcingowym. Jako Twój lokalny partner dbamy o zgodność z przepisami, efektywność operacyjną i szybkie uruchomienie zespołu." },
  ],
  benefits: [
    { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "Szybsza rekrutacja specjalistów finansowych", description: "Szybki dostęp do wysoko wykwalifikowanych kadr dla bankowości, fintechów i ubezpieczeń." },
    { icon: "/images/icon-target-bpo-outsourcing.png", heading: "Zgodność z regulacjami i zarządzanie ryzykiem", description: "Wszystkie procesy HR, płacowe i operacyjne zgodne z rygorystycznymi przepisami sektora finansowego." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Efektywność operacyjna i optymalizacja kosztów", description: "Usprawnione procesy i niższe koszty stałe przy zachowaniu wysokiej jakości usług." },
    { icon: "/images/icon-gears-operations-management.png", heading: "Stabilne, wydajne zespoły", description: "Niska rotacja, przeszkoleni pracownicy i sprawne wejście w zespół, dzięki czemu wyniki są powtarzalne." },
  ],
  tagline: {
    heading: "Firmy wybierają Pomerico BPO, bo pokazujemy mierzalne wyniki, a nie obietnice.",
    description: "92% skuteczności projektów, rotacja na poziomie 0–7% i kompletne zespoły wdrożone w mniej niż 3 tygodnie. Stała, przejrzysta opłata miesięczna, bez ukrytych kosztów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Najpierw poznajemy Twoje cele biznesowe, zakres projektu, strukturę zespołu, technologie, harmonogram i priorytety rekrutacyjne. Dostajesz czytelny plan: jakie role rekomendujemy, jakiej dostępności kandydatów się spodziewać, ile to będzie kosztować i w jakim modelu możemy współpracować (EOR, kontraktowanie, zatrudnienie na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Przygotowujemy plan pozyskania kandydatów na Twoje stanowiska. Określamy: wymagane kompetencje i poziom doświadczenia, wskaźniki sukcesu dla każdej roli, oczekiwania behawioralne i kulturowe, używane technologie i potrzeby projektu." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Razem wybieramy model, który pasuje do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez lokalnej spółki\nKontraktowanie / staff augmentation – maksymalna elastyczność\nRekrutacja stała (RPO) – budowa zespołu na lata\n\nWszystkie kwestie prawne, płacowe i compliance bierze na siebie Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Zajmujemy się wszystkimi formalnościami. Zespół nearshore zaczyna pracę i wchodzi w Twoje procesy, narzędzia, zespołowe rytuały i sposób komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i operacyjne", description: "Twój zespół robi swoją pracę, a my zajmujemy się całą resztą." },
      { number: "06.", heading: "Skalowanie zespołu", description: "Kiedy Twoja firma rośnie, szybko rozbudowujemy zespół nearshore: o jednego specjalistę, o cały zespół albo o kilka działów. Robimy to sprawnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group ma świetny zespół liderów i ludzi o kreatywnych talentach. To osobowości, które w naturalny sposób przyciągają innych, a zarząd firmy wyróżnia się w biznesie wyjątkowo etyczną postawą. Branża doradcza jest tu wyborem wynikającym z pasji do ludzi – i to widać.",
      author: "Marek Makarewicz",
      role: "Financial Modelling Associate",
      company: "London Stock Exchange Group",
    },
  ],
};
