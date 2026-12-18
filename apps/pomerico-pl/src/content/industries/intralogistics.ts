import type { IndustryPageData } from "@pomerico/content";
import { aiInYourBackOffice } from "./shared-sections";

export const data: IndustryPageData = {
  slug: "intralogistics",
  title: "Intralogistyka",
  metaDescription:
    "Pomerico wspiera firmy intralogistyczne w rozwoju i skalowaniu operacji dzięki zoptymalizowanym zespołom magazynowym, szybkiemu wdrożeniu i pełnej zgodności z przepisami.",
  hero: {
    heading: "Intralogistyka",
    description:
      "<p>Od <b>2015 roku</b> wspieramy firmy intralogistyczne w rozwoju i skalowaniu działalności. Dzięki bogatemu doświadczeniu i <b>unikalnemu know-how</b> jesteśmy <b>solidnym partnerem outsourcingowym dla liderów rynku</b>.</p><p>Mamy udokumentowane osiągnięcia w intralogistyce – odpowiadaliśmy m.in. za rekrutację i budowę zespołów dla pierwszego w pełni zautomatyzowanego magazynu <b>H&M</b> w Polsce.</p>",
    iconList: [
      { bold: "Zoptymalizowane operacje magazynowe –", text: "Pomerico zarządza rekrutacją, HR i wsparciem operacyjnym, zapewniając płynne i wydajne procesy intralogistyczne." },
      { bold: "Szybkie uruchamianie zespołów –", text: "szybko buduj i skaluj zespoły do projektów z zakresu logistyki, fulfillmentu i automatyzacji – bez opóźnień operacyjnych." },
      { bold: "Niezawodne wyniki i zgodność z przepisami –", text: "zespoły są w pełni przeszkolone, zintegrowane i pracują zgodnie ze standardami operacyjnymi, co zapewnia powtarzalne i bezpieczne rezultaty." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  services: [
    { icon: "/images/icon-gears-recruitment-process.png", heading: "Outsourcing procesów rekrutacyjnych (RPO)", description: "Rekrutacja specjalistów i menedżerów, w tym trudno dostępnych profili technicznych." },
    { icon: "/images/icon-folders-document-management.png", heading: "Body leasing", description: "Elastycznie pozyskaj specjalistów, których aktualnie potrzebujesz – np. inżynierów PLC, kontrolerów finansowych czy handlowców – bez bezpośredniego zatrudniania." },
    { icon: "/images/icon-person-growth-performance.png", heading: "EOR / PEO", description: "Pełne wsparcie prawne, podatkowe i kadrowe, które umożliwia szybkie i zgodne z przepisami zatrudnianie w Polsce bez zakładania lokalnej spółki." },
    { icon: "/images/icon-checklist-regulatory-compliance.png", heading: "Wejście na rynek", description: "Pomagamy firmom wejść na rynek polski w modelu doradczym lub outsourcingowym. Działamy jako Twój lokalny partner w Polsce." },
  ],
  extraSections: [aiInYourBackOffice],
  tagline: {
    heading: "Firmy z branży intralogistycznej wybierają Pomerico, bo budujemy wydajne, stabilne zespoły – a nie tylko obsadzamy stanowiska.",
    description: "Zapewniamy specjalistów gotowych do pracy w ciągu kilku tygodni, ograniczamy rotację i dbamy o płynną integrację – a wszystko za przejrzyste, stałe opłaty, bez ukrytych kosztów.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Analiza potrzeb i strategia nearshoringu", description: "Zaczynamy od poznania Twoich celów biznesowych, zakresu projektu, struktury zespołu, technologii, harmonogramu i priorytetów rekrutacyjnych. Otrzymujesz przejrzystą mapę drogową z rekomendowanymi rolami, przewidywaną dostępnością, kosztami i modelami współpracy (EOR, kontraktowanie, zatrudnienie na stałe, model hybrydowy)." },
      { number: "02.", heading: "Projektowanie współpracy", description: "Pomerico przygotowuje plan pozyskania kandydatów dopasowany do Twoich stanowisk. Określamy:\n\nwymagane kompetencje i poziom doświadczenia,\nwskaźniki sukcesu dla każdej roli,\noczekiwania behawioralne i kulturowe,\nstos technologiczny i potrzeby związane z realizacją." },
      { number: "03.", heading: "Wybór modelu zatrudnienia", description: "Razem wybieramy strukturę dopasowaną do Twojej strategii:\n\nEOR – najszybsze zatrudnienie, bez potrzeby zakładania lokalnej spółki\nKontraktowanie / staff augmentation – maksymalna elastyczność\nRekrutacja stała / RPO – długoterminowe budowanie zespołu\nModel hybrydowy – połączenie modeli dla optymalnych kosztów i stabilności.\n\nWszystkie kwestie prawne, płacowe i związane ze zgodnością z przepisami obsługuje Pomerico." },
      { number: "04.", heading: "Onboarding i integracja operacyjna", description: "Koordynujemy wszystkie formalności. Twój zespół nearshore zaczyna w pełni działać i wpisuje się w Twoje procesy, narzędzia, rytuały zespołowe i styl komunikacji." },
      { number: "05.", heading: "Bieżące wsparcie HR, płacowe i realizacyjne", description: "Twój zespół skupia się na realizacji – my zajmujemy się całą resztą." },
      { number: "06.", heading: "Skalowanie Twojego zespołu nearshore", description: "Wraz z rozwojem Twojej działalności Pomerico szybko rozbudowuje Twój zespół nearshore – niezależnie od tego, czy potrzebujesz jednego dodatkowego specjalisty, całego zespołu, czy rozbudowy wielu działów. Skalowanie przebiega płynnie, zgodnie z przepisami i z pełnym wsparciem operacyjnym." },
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
