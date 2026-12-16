import type { IndustryPageData } from "@pomerico/content";
import { aiInYourBackOffice } from "./shared-sections";

export const data: IndustryPageData = {
  slug: "manufacturing-industry",
  title: "Produkcja i przemysł",
  metaDescription:
    "Pomerico wspiera firmy produkcyjne i przemysłowe w budowie stabilnych, wydajnych zespołów oraz w optymalizacji procesów HR, płacowych i back office.",
  hero: {
    heading: "Produkcja i przemysł",
    description:
      "<p>Od 2015 roku pomagamy firmom produkcyjnym i przemysłowym budować stabilne, wydajne zespoły. Ufają nam międzynarodowi liderzy branży: zatrudniamy dla nich inżynierów i techników, a także usprawniamy ich procesy HR, płacowe i back office.</p>",
    iconList: [
      { bold: "Sprawne zarządzanie kadrami –", text: "Pomerico przejmuje rekrutację, HR, płace i procesy back office, dzięki czemu Twoje zespoły mogą skupić się na produkcji i operacjach." },
      { bold: "Szybsza realizacja projektów –", text: "szybko wprowadzamy inżynierów, techników i personel operacyjny, żeby produkcja szła zgodnie z planem, bez opóźnień." },
      { bold: "Niezawodność operacyjna –", text: "przeszkolone, zgrane i monitorowane zespoły pracują wydajnie i zgodnie ze standardami branżowymi." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  servicesHeading: "Nasze usługi dla produkcji i przemysłu",
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutujemy specjalistów, których nie znajdziesz na portalach z ogłoszeniami. Direct search i Assessment Center dopasowane do wymagań produkcji. Bardzo szybko rozbudowujemy zespoły projektowe." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing / staff augmentation", description: "Eksperci przypisani do projektów produkcyjnych, automatyzacji i logistyki wewnętrznej. Zakres wsparcia dopasowujemy do zapotrzebowania i harmonogramu produkcji." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Zatrudniasz pracowników zgodnie z prawem, bez zakładania spółki w Polsce. Zajmujemy się sprawami prawnymi, kadrowymi, płacowymi i regulacyjnymi, także w zespołach międzynarodowych." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Pomagamy firmom produkcyjnym i przemysłowym wejść na rynek polski w modelu doradczym lub outsourcingowym. Jako Twój lokalny partner dbamy o zgodność z przepisami, usprawniamy operacje i przyspieszamy uruchomienie zespołu. Od założenia spółki po HR, płace i procesy operacyjne: bierzemy to na siebie, a Ty skupiasz się na produkcji i rozwoju na rynku." },
    { icon: "/images/icon-magnifier-security-verification.png", heading: "BPO – outsourcing procesów biznesowych", description: "Outsourcing procesów administracyjnych i operacyjnych: HR, księgowość, raportowanie, controlling. Przejmujemy back office, żeby zespoły produkcyjne mogły skupić się na swojej podstawowej pracy." },
    { icon: "/images/icon-globe-international-expansion.png", heading: "Rozwiązania IT i cyfrowe", description: "Specjaliści IT wspierający automatyzację, systemy ERP, Big Data i analitykę produkcji. DevOps i wsparcie technologiczne w projektach cyfryzacji fabryk." },
  ],
  benefits: [
    { icon: "/images/icon-shield-trusted-by-candidates.png", heading: "Krótszy time-to-market", description: "Szybko powiększasz zespoły o specjalistów, którzy od razu wchodzą w Twoje procesy, i ograniczasz opóźnienia w projektach oraz przy uruchamianiu operacji." },
    { icon: "/images/icon-wrench-technical-support.png", heading: "Efektywność kosztowa", description: "Niższe koszty operacyjne i kadrowe dzięki outsourcingowi, elastycznemu zatrudnieniu i usprawnionym procesom, bez obniżania jakości." },
    { icon: "/images/icon-handshake-partnership.png", heading: "Niezawodność operacyjna", description: "Stabilne, przeszkolone zespoły pracujące zgodnie z przepisami to powtarzalna jakość pracy, minimalna rotacja i przewidywalne wyniki." },
    { icon: "/images/icon-strategy-market-entry.png", heading: "Elastyczność i skalowalność", description: "Na bieżąco zmieniasz wielkość zespołu, kompetencje i zakres prac, gdy zmienia się rynek albo potrzeby projektów." },
  ],
  extraSections: [aiInYourBackOffice],
  tagline: {
    heading: "Budujemy stabilne zespoły, które szybko dają mierzalne wyniki.",
    description: "Rotacja na poziomie 0–7%, zespoły wdrożone w kilka tygodni, przejrzyste koszty.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Najpierw poznajemy Twoje cele biznesowe, zakres projektu, strukturę zespołu, technologie, harmonogram i priorytety rekrutacyjne. Dostajesz czytelny plan: jakie role rekomendujemy, jakiej dostępności kandydatów się spodziewać, ile to będzie kosztować i w jakim modelu możemy współpracować (EOR, kontraktowanie, zatrudnienie na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Przygotowujemy plan pozyskania kandydatów na Twoje stanowiska. Określamy: wymagane kompetencje i poziom doświadczenia, wskaźniki sukcesu dla każdej roli, oczekiwania behawioralne i kulturowe, używane technologie i potrzeby projektu." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Razem wybieramy model, który pasuje do Twojej strategii: EOR – najszybsze zatrudnienie, bez lokalnej spółki; kontraktowanie / staff augmentation – maksymalna elastyczność; rekrutacja stała – budowa zespołu na lata; model hybrydowy – połączenie modeli, które godzi koszt ze stabilnością. Wszystkie kwestie prawne, płacowe i compliance bierze na siebie Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Zajmujemy się wszystkimi formalnościami. Zespół nearshore zaczyna pracę i wchodzi w Twoje procesy, narzędzia, zespołowe rytuały i sposób komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i operacyjne", description: "Twój zespół robi swoją pracę, a my zajmujemy się całą resztą." },
      { number: "06.", heading: "Skalowanie zespołu", description: "Kiedy Twoja firma rośnie, szybko rozbudowujemy zespół nearshore: o jednego specjalistę, o cały zespół albo o kilka działów. Robimy to sprawnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
    ],
  },
  testimonials: [
    {
      quote: "Niejednokrotnie wykazali się lojalnością i realizowali zadania ponad nasze oczekiwania, podejmując decyzje korzystne dla pracodawcy, a niekoniecznie we własnym interesie. Na podstawie naszych doświadczeń mogę z pełnym przekonaniem potwierdzić, że to najbardziej rzetelna, skuteczna i godna zaufania firma.",
      author: "Michał Karpowicz",
      role: "COO",
      company: "Babord VAP",
      companyLogo: "/images/babord-logo-trimmed.webp",
    },
  ],
  trustedLogos: [
    { src: "/images/sonac-logo.png", alt: "Logo Sonac" },
    { src: "/images/mmr-group-logo.png", alt: "Logo MMR Group" },
    { src: "/images/babord-logo.png", alt: "Logo Babord" },
  ],
};
