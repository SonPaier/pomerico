import type { ServiceCard, IconListItem } from "@pomerico/content";

export const industriesListingHero = {
  heading: "Outsourcing i rekrutacja dla Twojej branży",
  description:
    "Pracujemy z firmami z wielu branż: budujemy wydajne zespoły, usprawniamy operacje i porządkujemy procesy. Od produkcji i logistyki po finanse i IT każde rozwiązanie dopasowujemy do firmy, tak żeby podnosiło efektywność, było zgodne z przepisami i wspierało zrównoważony rozwój. Dzięki naszemu doświadczeniu klienci pewnie rozwijają działalność, rozwiązują problemy operacyjne i osiągają mierzalne wyniki.",
  iconList: [
    { bold: "Wspieramy firmy przemysłowe", text: "i produkcyjne w budowaniu wydajnych zespołów" },
    { bold: "Usprawniamy operacje,", text: "żeby praca szła wydajniej, prościej i szybciej" },
    { bold: "Optymalizujemy procesy", text: "w logistyce, produkcji, finansach i HR" },
    { bold: "Zapewniamy zgodność", text: "z regulacjami branżowymi i standardami wewnętrznymi" },
    { bold: "Pomagamy rosnąć", text: "stabilnie i bez utraty wydajności" },
    { bold: "Dajemy dostęp do ekspertów", text: "– specjalistów z inżynierii, IT, finansów i zarządzania operacyjnego" },
  ] satisfies IconListItem[],
  trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
};

export const allIndustryCards: ServiceCard[] = [
  { icon: "/images/icon-gears-system-integration.png", heading: "Intralogistyka", description: "Budujemy wykwalifikowane zespoły utrzymania ruchu, operacji i inżynierii dla zautomatyzowanych magazynów, centrów dystrybucyjnych i obiektów łańcucha dostaw w całej Europie.", href: "/branze/intralogistyka/" },
  { icon: "/images/icon-person-growth-performance.png", heading: "Bankowość i ubezpieczenia", description: "Znajdujemy specjalistów ds. finansów, ryzyka i operacji, przygotowanych do pracy w środowisku regulowanym – dla banków, ubezpieczycieli i fintechów działających w Polsce i UE.", href: "/branze/bankowosc-i-ubezpieczenia/" },
  { icon: "/images/icon-wrench-reduced-turnover.png", heading: "Produkcja i przemysł", description: "Rekrutujemy kierowników produkcji, inżynierów jakości i specjalistów technicznych dla zakładów produkcyjnych, obiektów przemysłowych i linii produkcyjnych.", href: "/branze/produkcja/" },
  { icon: "/images/icon-puzzle-team-integration.png", heading: "Centra usług wspólnych / BPO", description: "Obsadzamy i prowadzimy centra usług wspólnych (SSC), huby outsourcingowe i operacje BPO. Zespoły finansów, HR i obsługi klienta powiększamy, gdy rosną potrzeby.", href: "/branze/centra-uslug-wspolnych-ssc/" },
];
