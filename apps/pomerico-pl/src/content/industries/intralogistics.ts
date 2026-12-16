import type { IndustryPageData } from "@pomerico/content";
import { aiInYourBackOffice } from "./shared-sections";

export const data: IndustryPageData = {
  slug: "intralogistics",
  title: "Intralogistyka",
  metaDescription:
    "Pomerico wspiera firmy intralogistyczne w rozwoju i skalowaniu operacji: zespoły magazynowe, szybkie wdrożenie i pełna zgodność z przepisami.",
  hero: {
    heading: "Intralogistyka",
    description:
      "<p>Od <b>2015 roku</b> pomagamy firmom intralogistycznym rozwijać i skalować działalność. Mamy doświadczenie i <b>know-how</b>, dzięki którym <b>współpracują z nami liderzy rynku</b>.</p><p>Mamy na koncie konkretne projekty w intralogistyce, m.in. rekrutację i budowę zespołów dla pierwszego w pełni zautomatyzowanego magazynu <b>H&M</b> w Polsce.</p>",
    iconList: [
      { bold: "Sprawne operacje magazynowe –", text: "Pomerico przejmuje rekrutację, HR i wsparcie operacyjne, a Twoje procesy intralogistyczne działają sprawnie i bez zakłóceń." },
      { bold: "Szybkie uruchamianie zespołów –", text: "budujemy i skalujemy zespoły do projektów logistycznych, fulfillmentu i automatyzacji – bez przestojów operacyjnych." },
      { bold: "Niezawodność i zgodność z przepisami –", text: "przeszkolone, zgrane zespoły pracują zgodnie ze standardami operacyjnymi, więc wyniki są stabilne, a praca bezpieczna." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutacja specjalistów i menedżerów, w tym trudno dostępnych profili technicznych." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing", description: "Specjaliści, np. inżynierowie PLC, kontrolerzy finansowi czy handlowcy, dostępni wtedy, gdy ich potrzebujesz, bez zatrudniania ich bezpośrednio." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Pełne wsparcie prawne, podatkowe i kadrowe, które pozwala szybko i zgodnie z przepisami zatrudniać w Polsce bez zakładania lokalnej spółki." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Pomagamy firmom wejść na rynek polski w modelu doradczym lub outsourcingowym. Jesteśmy Twoim lokalnym partnerem w Polsce." },
  ],
  extraSections: [aiInYourBackOffice],
  tagline: {
    heading: "Firmy intralogistyczne wybierają Pomerico, bo budujemy stabilne, wydajne zespoły, a nie tylko obsadzamy stanowiska.",
    description: "W ciągu kilku tygodni wprowadzamy specjalistów gotowych do pracy, ograniczamy rotację i dbamy o sprawne wdrożenie. Opłaty są stałe i przejrzyste, bez ukrytych kosztów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Najpierw poznajemy Twoje cele biznesowe, zakres projektu, strukturę zespołu, technologie, harmonogram i priorytety rekrutacyjne. Dostajesz czytelny plan: jakie role rekomendujemy, jakiej dostępności kandydatów się spodziewać, ile to będzie kosztować i w jakim modelu możemy współpracować (EOR, kontraktowanie, zatrudnienie na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Przygotowujemy plan pozyskania kandydatów na Twoje stanowiska. Określamy:\n\nwymagane kompetencje i poziom doświadczenia,\nwskaźniki sukcesu dla każdej roli,\noczekiwania behawioralne i kulturowe,\nużywane technologie i potrzeby projektu." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Razem wybieramy model, który pasuje do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez lokalnej spółki\nKontraktowanie / staff augmentation – maksymalna elastyczność\nRekrutacja stała / RPO – budowa zespołu na lata\nModel hybrydowy – połączenie modeli, które godzi koszt ze stabilnością.\n\nWszystkie kwestie prawne, płacowe i compliance bierze na siebie Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Zajmujemy się wszystkimi formalnościami. Zespół nearshore zaczyna pracę i wchodzi w Twoje procesy, narzędzia, zespołowe rytuały i sposób komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i operacyjne", description: "Twój zespół robi swoją pracę, a my zajmujemy się całą resztą." },
      { number: "06.", heading: "Skalowanie zespołu", description: "Kiedy Twoja firma rośnie, szybko rozbudowujemy zespół nearshore: o jednego specjalistę, o cały zespół albo o kilka działów. Robimy to sprawnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
    ],
  },
  testimonials: [
    {
      quote: "W codziennej pracy ważne jest dla mnie dotrzymywanie zobowiązań i ustaleń – i dokładnie tak wygląda współpraca z Pomerico Group. Proces przebiegł dokładnie tak, jak został przedstawiony na etapie oferty, z dużą koncentracją na moich oczekiwaniach i niestandardowym podejściem do samej realizacji. Wysoka jakość usługi, przejawiająca się rzetelnością, skutecznością i niezawodnością w doborze personelu, sprawia, że odpowiedzialny wybór Pomerico Group jako partnera okazał się trafną i opłacalną decyzją. Gorąco polecam.",
      author: "Tadeusz Kęsik",
      role: "Head of CSS Department",
      company: "SSI Schäfer",
      companyLogo: "/images/ssi-schaefer-logo-trimmed.webp",
    },
  ],
  trustedLogos: [
    { src: "/images/vanderlande-logo.png", alt: "Logo Vanderlande" },
    { src: "/images/ssi-schaefer-logo.png", alt: "Logo SSI Schäfer" },
    { src: "/images/kardex-logo.png", alt: "Logo Kardex" },
  ],
};
