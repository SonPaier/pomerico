import type { ServiceCard, Testimonial } from "@pomerico/content";
import { aiTransformationCard } from "./services/ai-transformation";

// ── Karty usług („W czym się specjalizujemy?”) ──────────

export const homepageServiceCards: ServiceCard[] = [
  {
    icon: "/images/icon-person-growth-performance.png",
    heading: "Outsourcing finansów i kontraktowanie",
    description: "Sprawniej działające finanse, szybsze efekty, zgodność z przepisami i rzetelne raportowanie.",
    href: "/uslugi/outsourcing-finansow-i-ksiegowosci/",
  },
  {
    icon: "/images/icon-handshake-partnership.png",
    heading: "Body leasing / staff augmentation",
    description: "Powiększasz zespół, kiedy potrzebujesz. Specjaliści szybko i bez długoterminowych zobowiązań.",
    href: "/uslugi/wynajem-specjalistow/",
  },
  aiTransformationCard,
  {
    icon: "/images/icon-id-card-employer-of-record.png",
    heading: "Employer of Record (EOR)",
    description: "Zatrudniasz za granicą zgodnie z lokalnymi przepisami i bez ryzyka. Płace i umowy bierzemy na siebie.",
    href: "/uslugi/eor/",
  },
  {
    icon: "/images/icon-globe-international-expansion.png",
    heading: "Outsourcing procesów biznesowych (BPO)",
    description: "Sprawniejsze procesy i niższe koszty operacyjne. Ty skupiasz się na swoim głównym biznesie.",
    href: "/uslugi/bpo/",
  },
  {
    icon: "/images/icon-recruitment-talent-search.png",
    heading: "Usługi rekrutacyjne / RPO",
    description: "Szybsza rekrutacja i dostęp do wykwalifikowanych kandydatów. Prowadzimy cały proces od A do Z.",
    href: "/oferta/agencja-rekrutacyjna/",
  },
  {
    icon: "/images/icon-shield-employer-compliance.png",
    heading: "Wejście na rynek polski",
    description: "Znamy polski rynek. Przygotujemy stronę prawną i kadrową, żeby start poszedł szybko.",
    href: "/uslugi/wejscie-na-rynek-polski/",
  },
  {
    icon: "/images/icon-hr-team-search.png",
    heading: "Outsourcing i doradztwo HR",
    description: "Wspieramy HR od rekrutacji, przez utrzymanie pracowników, po rozwój organizacji.",
    href: "/oferta/hr-outsourcing/",
  },
  {
    icon: "/images/icon-workflow-process-automation.png",
    heading: "Nearshoring w Polsce",
    description: "Budujesz zespół w Polsce: wykwalifikowani specjaliści, lokalizacja w UE i niższe koszty.",
    href: "/uslugi/nearshoring/",
  },
];

// ── „Dlaczego klienci zostają z nami na lata?” ──────────

export const whyPomericoCards: ServiceCard[] = [
  {
    icon: "/images/icon-effectiveness-employee-growth.png",
    heading: "Skuteczność",
    description: "92,4% projektów realizujemy na czas. W wielu zespołach rotacja wynosi 0%.",
  },
  {
    icon: "/images/icon-umbrella-cost-efficiency.png",
    heading: "Efektywność kosztowa",
    description: "Ograniczamy zbędne wydatki i koszty nietrafionych rekrutacji.",
  },
  {
    icon: "/images/icon-cost-reduction-optimization.png",
    heading: "Szybkość",
    description: "Pierwsi kandydaci w 48 godzin. Kompletny zespół w 2–4 tygodnie.",
  },
  {
    icon: "/images/icon-magnifier-quality-assurance.png",
    heading: "Gwarancja rezultatów",
    description: "Bierzemy tylko te projekty, które możemy zrobić naprawdę dobrze.",
  },
  {
    icon: "/images/icon-comprehensive-support-umbrella.png",
    heading: "Wszystko w jednym miejscu",
    description: "Rekrutacja, HR, finanse i doradztwo u jednego partnera.",
  },
  {
    icon: "/images/icon-shield-trusted-by-candidates.png",
    heading: "Zaufanie kandydatów",
    description: "93% kandydatów ocenia nasz proces rekrutacji jako profesjonalny i przejrzysty.",
  },
  {
    icon: "/images/icon-wrench-reduced-turnover.png",
    heading: "Niższa rotacja",
    description: "Dbamy o utrzymanie i zaangażowanie pracowników – stabilne zespoły to lepsze wyniki.",
  },
  {
    icon: "/images/icon-handshake-partnership-reliability.png",
    heading: "Partnerstwo i niezawodność",
    description: "Klienci zostają z nami na lata, bo jesteśmy uczciwi, elastyczni i w pełni zaangażowani.",
  },
];

// ── Opinie klientów ──────────────────────────────────────

export const homepageTestimonials: Testimonial[] = [
  {
    quote:
      "Pomerico Group wyróżnia się wiedzą z zakresu HR i kultury organizacyjnej. Ich umiejętność trafnego diagnozowania problemów i tworzenia skutecznych rozwiązań sprawia, że współpraca z nimi to gwarancja rozwoju.",
    author: "Julia Kasparek-Guzik",
    role: "Dyrektor operacyjna",
    company: "Datumo",
    companyLogo: "/images/datumo-logo-trimmed.webp",
  },
  {
    quote:
      "Rekrutacja przebiegła szybko, a jej efekty były więcej niż zadowalające. Jestem bardzo zadowolony ze współpracy i gorąco polecam Pomerico Group.",
    author: "Michał Nowak",
    role: "Regional Service Manager",
    company: "Vanderlande",
    companyLogo: "/images/vanderlande-logo-trimmed.webp",
  },
  {
    quote:
      "Pomerico wyróżnia się niezawodnością i efektywnością. Ich skuteczność w HR, marketingu i innych obszarach strategicznych zasługuje na uznanie. To najlepsza firma, z jaką miałem przyjemność współpracować w tej branży.",
    author: "Mikołaj Piec",
    role: "Właściciel",
    company: "Mera Automatic",
  },
  {
    quote:
      "Niejednokrotnie wykazali się lojalnością i realizowali zadania ponad nasze oczekiwania. To najbardziej rzetelna, skuteczna i godna zaufania firma.",
    author: "Michał Karpowicz",
    role: "COO",
    company: "Babord",
    companyLogo: "/images/babord-logo-trimmed.webp",
  },
];

// ── Mapa ─────────────────────────────────────────────────

export const mapImage = "/images/pomerico-zasieg-dzialania-mapa.webp";
