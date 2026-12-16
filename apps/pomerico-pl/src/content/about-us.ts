export const aboutUsHero = {
  heading: "Twój partner w outsourcingu BPO i finansów w Gdańsku",
  description: `<p>Od 2015 roku Pomerico Group pomaga firmom się rozwijać, przede wszystkim <b>klientom międzynarodowym</b>. Zajmujemy się outsourcingiem w Polsce, <b>zarządzaniem zasobami ludzkimi</b> i <b>doradztwem biznesowym</b>.</p>
<p>Od lat pracujemy z międzynarodowymi organizacjami i dobrze znamy ich potrzeby. Przejmujemy ważne procesy biznesowe, żeby klienci mogli skupić się na celach strategicznych i rozwoju.</p>`,
  teamImage: "/images/pomerico-team-about-hero.webp",
};

// ── Zespół zarządzający ──────────────────────────────────

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export const managementTeam: TeamMember[] = [
  {
    name: "Sebastian Kunc",
    role: "General Manager",
    bio: "Prezes Zarządu, przedsiębiorca, manager i HR Business Partner z ponad 13-letnim doświadczeniem. Absolwent zarządzania na Uniwersytecie Gdańskim. Specjalizuje się w projektowaniu i wdrażaniu programów rekrutacyjnych i operacyjnych, łącząc doświadczenie trenera sprzedaży z kompetencjami doradztwa strategicznego. Współpracował z klientami z sektora finansowego, IT i technicznego. Jako mentor i trener pomaga managerom i zespołom rozwijać przywództwo i sprawność operacyjną.",
    image: "/images/sebastian-kunc-general-manager.webp",
    linkedin: "https://www.linkedin.com/in/sebastian-kunc/",
  },
  {
    name: "Rafał Tylkowski",
    role: "HR Project Manager",
    bio: "Ekspert HR z ponad 10-letnim doświadczeniem w zarządzaniu procesami rekrutacyjnymi, doradztwie zawodowym i HR Business Partneringu. Specjalizuje się w budowaniu kompletnych zespołów dla sektora technicznego i finansowego, a także w direct search i executive search – również na stanowiska seniorskie i sprzedażowe. Prowadził całą rekrutację i zbudował zespół dla pierwszego zautomatyzowanego magazynu H&M w Polsce. Rekrutował też na wysokie stanowiska w całej Europie.",
    image: "/images/rafal-tylkowski-hr-project-manager.webp",
    linkedin: "https://www.linkedin.com/in/rafa%C5%82-tylkowski-2b32b4a4/",
  },
  {
    name: "Wiktoria Wierzbicka",
    role: "Project & Operations Manager, psycholog",
    bio: "Doświadczona konsultantka i HR Business Partner, specjalizująca się w zarządzaniu projektami HR dla klientów międzynarodowych. Jako psycholog przeprowadza i analizuje oceny behawioralne, prowadzi procesy rekrutacyjne oraz opracowuje skuteczne strategie zarządzania zespołami i motywowania pracowników. Zajmuje się przede wszystkim rekrutacją międzynarodową w sektorze finansowym i IT. Współzarządza też bieżącą realizacją naszych projektów, w tym zespołem konsultantów.",
    image: "/images/wiktoria-wierzbicka-operations-manager.webp",
    linkedin: "https://www.linkedin.com/in/wiktoriawierzbicka/",
  },
  {
    name: "Joanna Włodarczyk",
    role: "Accounts Payable Manager",
    bio: "Doświadczona specjalistka ds. finansów z ponad dziewięcioletnim stażem w międzynarodowych centrach usług wspólnych (SSC), w obszarach Accounts Payable (rozrachunki z dostawcami) i Record-to-Report. Brała udział w transferach procesów, ich harmonizacji oraz tworzeniu nowych zespołów. Dba o dobre relacje w zespole Accounts Payable, wspiera współpracowników swoją wiedzą i wprowadza ich w nowe rozwiązania.",
    image: "/images/joanna-wlodarczyk-expert.webp",
    linkedin: "https://www.linkedin.com/in/joanna-w%C5%82odarczyk-4b257b164",
  },
  {
    name: "Igor Nalepka",
    role: "Tech Lead",
    bio: "Tech Lead i Full-stack Developer z doświadczeniem w projektowaniu, tworzeniu i utrzymaniu nowoczesnych systemów oprogramowania. Specjalizuje się w architekturze oprogramowania, rozwoju produktów IT i strategii technologicznej, łącząc praktyczną wiedzę inżynierską z umiejętnością realizacji projektów. Odpowiada za techniczny rozwój produktów, jakość oprogramowania oraz koordynację prac frontendowych i backendowych. Blisko współpracuje z Project Managerami i osobami po stronie biznesu, a ich wymagania zamienia w skalowalne i niezawodne systemy, zwłaszcza platformy CRM i sprzedażowe. Przy tworzeniu oprogramowania korzysta z narzędzi AI, żeby pracować wydajniej i lepiej.",
    image: "/images/igor-nalepka.webp",
  },
  {
    name: "Olga Zabieglik",
    role: "Legal Partner",
    bio: "Radca prawny z ponad 25-letnim doświadczeniem w doradztwie prawnym dla firm. Specjalizuje się w prawie handlowym, korporacyjnym i konsumenckim, ze szczególnym naciskiem na wspieranie firm w bieżącej działalności, negocjacjach umów i zarządzaniu ryzykiem prawnym. Ma bogate doświadczenie w pozyskiwaniu funduszy unijnych, zarządzaniu projektami oraz doradztwie w krajowych i międzynarodowych sprawach prawnych. Absolwentka Uniwersytetu Gdańskiego, ukończyła również polsko-francuskie studia podyplomowe Mastère Spécialisé z zarządzania finansami, łącząc wiedzę prawniczą z dobrym rozumieniem biznesu i finansów.",
    image: "/images/olga-zabieglik.webp",
  },
];

// ── Baner CTA ────────────────────────────────────────────

export const aboutCtaBanner = {
  heading:
    "Od rekrutacji po codzienną pracę: pomagamy rozwijać działalność w Polsce z doświadczonymi zespołami, uporządkowanymi procesami i gwarantowanymi wynikami.",
  description:
    "92% skuteczności w projektach, rotacja 0–7%, kompletne zespoły gotowe do pracy w mniej niż 3 tygodnie. Płacisz przejrzystą, stałą miesięczną opłatę bez ukrytych kosztów.",
};

// ── Opinie klientów (strona O nas) ───────────────────────

export const aboutTestimonials = [
  {
    quote:
      "Pomerico to nie tylko ekspert, ale też rzetelny partner, który rozumie wyzwania biznesowe.",
    author: "Julia Kasparek-Guzik",
    role: "Dyrektor operacyjna",
    company: "Datumo",
    companyLogo: "/images/datumo-logo-trimmed.webp",
  },
  {
    quote:
      "Jesteśmy pod wrażeniem wysokiej jakości usług i doskonałej komunikacji.",
    author: "Mikołaj Piec",
    role: "Właściciel",
    company: "Mera Automatic",
  },
  {
    quote:
      "Powierzając im projekty, czuję się spokojny, a to bardzo ważne w świecie pełnym wyzwań i niepewności.",
    author: "Michał Karpowicz",
    role: "COO",
    company: "Babord",
    companyLogo: "/images/babord-logo-trimmed.webp",
  },
  {
    quote:
      "Rekrutacja przebiegła szybko, a jej efekty były więcej niż zadowalające.",
    author: "Michał Nowak",
    role: "Regional Service Manager",
    company: "Vanderlande",
    companyLogo: "/images/vanderlande-logo-trimmed.webp",
  },
];

// ── Czym się zajmujemy ───────────────────────────────────

export const aboutUsWhatWeDo = {
  blocks: [
    {
      description: `<p><b>Zajmujemy się wszystkim, co wiąże się z budowaniem zespołów</b> i outsourcingiem w HR, administracji, finansach i IT: od rekrutacji i zatrudnienia, przez usprawnianie procesów i zarządzanie, po długofalowe utrzymanie pracowników i realizację biznesowych <b>KPI</b>.</p>
<p>Potrzebujesz kilku specjalistów albo całego działu z kilkudziesięcioma osobami? <b>Budujemy zespoły dopasowane do Twojej firmy, które dobrze odnajdują się</b> w jej kulturze i dają mierzalne efekty.</p>
<p><strong>Robimy więcej niż klasyczny outsourcing.</strong> Przemyślana rekrutacja, onboarding ustalany indywidualnie i stałe zarządzanie wynikami sprawiają, że zespoły realizują cele operacyjne i jednocześnie rozwijają się w Twojej firmie. Dzięki temu rotacja jest niższa, koszty pod kontrolą, a ludzie bardziej zaangażowani. Dostajesz stabilne, efektywne zespoły, które pomagają rozwijać biznes.</p>
<p>Pracujemy zarówno z lokalnymi startupami, jak i z międzynarodowymi korporacjami. Model współpracy dobieramy do potrzeb: body leasing, Employer of Record (EOR) albo pełny outsourcing procesów. Każda osoba w zespole realnie pracuje na Twoje cele, a efekty jej pracy da się zmierzyć.</p>
<p>Sami wykorzystujemy AI w pracy – w prospectingu, badaniach rynku i rekrutacji – a dziś pomagamy też innym firmom wdrażać ją w finansach, HR i rekrutacji.</p>`,
      image: "/images/pomerico-management-sebastian-kunc-rafal-tylkowski-studio.webp",
      imageAlt:
        "Rafał Tylkowski i Sebastian Kunc z Pomerico siedzący na stołkach w studiu fotograficznym",
    },
  ],
};
