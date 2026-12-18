import type { ServiceCard, IconListItem } from "@pomerico/content";

export const industriesListingHero = {
  heading: "Outsourcing i rekrutacja według branż",
  description:
    "Pomerico współpracuje z firmami z różnych branż, budując wydajne zespoły, usprawniając operacje i optymalizując procesy. Od produkcji i logistyki po finanse i IT – oferujemy dopasowane rozwiązania, które zwiększają efektywność, zapewniają zgodność z przepisami i wspierają zrównoważony rozwój. Nasze doświadczenie pomaga firmom pewnie się skalować, rozwiązywać problemy operacyjne i osiągać mierzalne wyniki.",
  iconList: [
    { bold: "Wspieramy firmy przemysłowe", text: "i produkcyjne w budowaniu wydajnych zespołów" },
    { bold: "Usprawniamy operacje,", text: "aby zwiększyć efektywność, ograniczyć złożoność i przyspieszyć realizację projektów" },
    { bold: "Optymalizujemy procesy", text: "w logistyce, produkcji, finansach i HR" },
    { bold: "Zapewniamy zgodność", text: "z regulacjami branżowymi i standardami wewnętrznymi" },
    { bold: "Umożliwiamy skalowanie,", text: "aby Twoja działalność mogła stabilnie rosnąć bez utraty wydajności" },
    { bold: "Zapewniamy dostęp do ekspertów", text: "– specjalistów z zakresu inżynierii, IT, finansów i zarządzania operacyjnego" },
  ] satisfies IconListItem[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allIndustryCards: ServiceCard[] = [
  { icon: "/images/icon-gears-system-integration.png", heading: "Intralogistyka", description: "Budujemy wykwalifikowane zespoły utrzymania ruchu, operacji i inżynierii dla zautomatyzowanych magazynów, centrów dystrybucyjnych i obiektów łańcucha dostaw w całej Europie.", href: "/branze/intralogistyka/" },
  { icon: "/images/icon-person-growth-performance.png", heading: "Bankowość i ubezpieczenia", description: "Zapewniamy specjalistów ds. finansów, ryzyka i operacji przygotowanych do pracy zgodnie z regulacjami – dla banków, ubezpieczycieli i fintechów działających w Polsce i UE.", href: "/branze/bankowosc-i-ubezpieczenia/" },
  { icon: "/images/icon-wrench-reduced-turnover.png", heading: "Produkcja i przemysł", description: "Rekrutujemy kierowników produkcji, inżynierów jakości i specjalistów technicznych dla zakładów produkcyjnych, obiektów przemysłowych i linii produkcyjnych.", href: "/branze/produkcja/" },
  { icon: "/images/icon-puzzle-team-integration.png", heading: "Centra usług wspólnych / BPO", description: "Obsadzamy i prowadzimy centra usług wspólnych (SSC), huby outsourcingowe i operacje BPO, zapewniając skalowalne zespoły w obszarach finansów, HR i obsługi klienta.", href: "/branze/centra-uslug-wspolnych-ssc/" },
];
