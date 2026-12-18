import type {
  BlogPostTemplateLabels,
  BreadcrumbsProps,
  CaseStudyGridProps,
  CaseStudyLayoutLabels,
  CTAFormLabels,
  CTASectionLabels,
  IndustryPageTemplateLabels,
  PageTemplateCommonLabels,
  ServiceComparisonCell,
  ServiceComparisonColumn,
  ServiceComparisonLabels,
  ServiceComparisonRow,
  ServicePageTemplateLabels,
  TestimonialCardLabels,
} from "@pomerico/ui";

// Polskie teksty wbudowane we wspólne komponenty z @pomerico/ui.
// Każdy komponent ma domyślne teksty angielskie (pomerico.com); na pomerico.pl
// przekazujemy poniższe obiekty, np.:
//   <ServicePageTemplate … labels={plServicePageLabels} siteUrl={plSiteUrl} />
//   <CaseStudyLayout … labels={plCaseStudyLayoutLabels} siteUrl={plSiteUrl} />
//   <BlogPostTemplate … labels={plBlogPostLabels} locale={plLocale} siteUrl={plSiteUrl} />
//   <CTASection submitAction={…} labels={plCtaSectionLabels} />
//   <CTAForm submitAction={…} labels={plCtaFormLabels} />
//   <Breadcrumbs items={…} siteUrl={plSiteUrl} ariaLabel={plBreadcrumbAria} />
//   <HeroSection data={…} trustImageAlt={plHeroTrustImageAlt} />
//   <TrustBadges alt={plTrustBadgesAlt} />
//   <ComparisonTable … notSureLabel={plComparisonNotSureLabel} />
//   <ServiceComparisonTable labels={plServiceComparisonLabels} />
//   <ImageCarousel images={…} ariaLabels={plImageCarouselAriaLabels} />
//   <TestimonialCarousel … {...plTestimonialCarouselProps} />
//   <ServiceCardGrid … linkLabel={plCardLinkLabel} />
//   <CaseStudyGrid cards={…} {...plCaseStudyGridLabels} />

export const plLocale = "pl-PL";
export const plSiteUrl = "https://pomerico.pl";

// ── Drobne, pojedyncze teksty ────────────────────────────

export const plBreadcrumbHome = "Strona główna";
export const plRelatedServicesHeading = "Powiązane usługi";
export const plBreadcrumbAria: NonNullable<BreadcrumbsProps["ariaLabel"]> = "Ścieżka nawigacji";
export const plHeroTrustImageAlt = "Stabilność zespołu, działamy od 2015 roku, zaufany partner biznesowy";
export const plTrustBadgesAlt = "Zaufany partner od 2015 roku – stabilność, partner biznesowy";
export const plComparisonNotSureLabel = "Nie wiesz, co wybrać?";
export const plCardLinkLabel = "Dowiedz się więcej";

export const plImageCarouselAriaLabels = {
  previous: "Poprzednie logo",
  next: "Następne logo",
};

/** Header `ariaLabels` (layout); `{label}` = nazwa pozycji menu */
export const plHeaderAriaLabels = {
  menuToggle: "Otwórz lub zamknij menu",
  mainNav: "Menu główne",
  mobileNav: "Menu mobilne",
  submenuToggle: "Rozwiń podmenu: {label}",
};

// ── Opinie klientów ──────────────────────────────────────

export const plTestimonialCardLabels: TestimonialCardLabels = {
  logoAlt: "Logo {company}",
  defaultCompany: "klienta",
};

/** Do rozwinięcia w <TestimonialCarousel … {...plTestimonialCarouselProps} /> */
export const plTestimonialCarouselProps = {
  heading: "Opinie liderów biznesu",
  ariaLabels: {
    previous: "Poprzednia opinia",
    next: "Następna opinia",
    goTo: "Przejdź do opinii",
  },
  cardLabels: plTestimonialCardLabels,
};

/** Nagłówek bloku z pojedynczą opinią (TestimonialBlock, case studies) */
export const plTestimonialBlockHeading = "Opinie liderów biznesu";

// ── Siatka case studies ──────────────────────────────────

/** Do rozwinięcia w <CaseStudyGrid cards={…} {...plCaseStudyGridLabels} /> */
export const plCaseStudyGridLabels: Omit<CaseStudyGridProps, "cards"> = {
  basePath: "/realizacje",
  pathSuffix: "/",
  heading: "Case studies –\nrealne wyniki naszych klientów",
  subtitle: "Strategiczna skuteczność na rynkach międzynarodowych.",
  viewLabel: "Zobacz case study",
  tagline: "Precyzyjne rozwiązania dla współczesnego biznesu.",
  exploreLabel: "Poznaj wszystkie realizacje",
  defaultTag: "CASE STUDY",
};

// ── Formularz kontaktowy i sekcja CTA ────────────────────

/** Tematy formularza; pierwszy to placeholder (actions/contact.ts go pomija) */
export const plFormTopics = [
  "Wybierz temat",
  "Szukam pracy",
  "Oferuję usługi",
  "Jestem klientem B2B – bezpłatna wycena i/lub konsultacja",
  "Transformacja AI",
  "Inne",
] as const;

export const plCtaFormLabels: CTAFormLabels = {
  heading: "Umów bezpłatną konsultację",
  subheading: "Bez zobowiązań · Odpowiedź w ciągu 24 h",
  nameLabel: "Imię i nazwisko",
  namePlaceholder: "Imię i nazwisko",
  emailLabel: "Adres e-mail",
  emailPlaceholder: "E-mail",
  phoneLabel: "Numer telefonu",
  phonePlaceholder: "Numer telefonu (+48)",
  topicLabel: "Temat",
  topics: plFormTopics,
  briefLabel: "Opis projektu",
  briefPlaceholder: "Opisz swoją sytuację – co chcesz osiągnąć?",
  uploadLabel: "Dołącz zapytanie ofertowe lub specyfikację",
  uploadHint: "PDF, DOC, XLS, PNG, JPG (maks. 10 MB / plik)",
  removeFile: "Usuń plik {name}",
  consentBefore: "Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z ",
  consentLink: "Polityką prywatności",
  consentAfter: ".",
  privacyHref: "/polityka-prywatnosci/",
  submit: "Wyślij wiadomość",
  submitting: "Wysyłanie…",
  successTitle: "Dziękujemy za kontakt!",
  successText: "Odezwiemy się w ciągu 24 godzin.",
  genericError: "Coś poszło nie tak. Spróbuj ponownie.",
  unexpectedError: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie później.",
};

export const plCtaSectionLabels: CTASectionLabels = {
  badgesImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  heading: "Tu zaczyna się Twój kolejny krok.",
  intro:
    "Chcesz usprawnić procesy, powiększyć zespół lub wejść na nowy rynek? Wystarczy jedna rozmowa, by sprawdzić, czy jesteśmy dla Ciebie właściwym partnerem outsourcingowym.",
  points: [
    {
      title: "Działamy jak Twój wewnętrzny zespół",
      desc: "Nie jesteśmy agencją. Bierzemy pełną odpowiedzialność za ludzi i procesy.",
    },
    {
      title: "Skaluj zespół, kiedy tego potrzebujesz",
      desc: "Zatrudniaj szybciej, elastyczniej i bez długoterminowych zobowiązań.",
    },
    {
      title: "Skuteczność potwierdzona liczbami",
      desc: "Ponad 2500 zrealizowanych projektów, 85% klientów współpracuje z nami długoterminowo.",
    },
  ],
  badgesAlt: "Stabilność zespołu, działamy od 2015 roku, zaufany partner biznesowy",
  form: plCtaFormLabels,
};

// ── Szablony stron usług i branż ─────────────────────────

const plPageTemplateCommonLabels: PageTemplateCommonLabels = {
  breadcrumbHome: plBreadcrumbHome,
  breadcrumbAria: plBreadcrumbAria,
  heroTrustImageAlt: plHeroTrustImageAlt,
  benefitsHeading: "Korzyści dla Twojej firmy",
  benefitsSubtitle: "Mierzalne efekty w każdym projekcie.",
  cardLinkLabel: plCardLinkLabel,
  processHeading: "Proces współpracy",
  faqPreheading: "Masz pytania?",
  faqHeading: "Najczęściej zadawane pytania",
  testimonials: plTestimonialCarouselProps,
  caseStudies: plCaseStudyGridLabels,
  cta: plCtaSectionLabels,
};

export const plServicePageLabels: ServicePageTemplateLabels = {
  servicesHref: "/uslugi/",
  ...plPageTemplateCommonLabels,
  breadcrumbServices: "Usługi",
  targetAudiencePreheading: "POMERICO GROUP",
  clutchBadgeAlt: "Zweryfikowany partner Clutch – Top HR Outsourcing Company, Polska 2023",
  relatedServicesHeading: plRelatedServicesHeading,
};

export const plIndustryPageLabels: IndustryPageTemplateLabels = {
  industriesHref: "/branze/",
  ...plPageTemplateCommonLabels,
  breadcrumbIndustries: "Branże",
  trustedBy: "Zaufali nam liderzy branży",
  servicesHeading: "Nasze usługi",
};

// ── Case study ───────────────────────────────────────────

export const plCaseStudyLayoutLabels: CaseStudyLayoutLabels = {
  caseStudiesHref: "/realizacje/",
  servicesHref: "/uslugi/",
  heroImageAlt: "Szklana fasada nowoczesnego biurowca na tle błękitnego nieba",
  clientSpotlight: "O kliencie",
  client: "Klient",
  industry: "Branża",
  projectGoal: "Cel projektu",
  challenge: "Wyzwanie",
  viewAllServices: "ZOBACZ WSZYSTKIE USŁUGI",
  approach: "Nasze podejście",
  results: "Wyniki i efekty",
  breadcrumbHome: plBreadcrumbHome,
  breadcrumbCaseStudies: "Case studies",
  breadcrumbAria: plBreadcrumbAria,
  testimonialHeading: plTestimonialBlockHeading,
  testimonialCardLabels: plTestimonialCardLabels,
  caseStudies: plCaseStudyGridLabels,
  cta: plCtaSectionLabels,
};

// ── Wpis na blogu ────────────────────────────────────────

export const plBlogPostLabels: BlogPostTemplateLabels = {
  blogHref: "/blog/",
  postPathPrefix: "/blog/",
  pathSuffix: "/",
  breadcrumbHome: plBreadcrumbHome,
  breadcrumbBlog: "Blog",
  breadcrumbAria: plBreadcrumbAria,
  writtenBy: "Autor",
  linkedin: "LinkedIn",
  authorsSeparator: " i ",
  moreArticles: "Więcej artykułów",
  readMore: "Czytaj dalej",
  publisherName: "Pomerico Group",
};

// ── Tabela porównawcza modeli współpracy (/uslugi/) ─────

const Y = (label = "Tak"): ServiceComparisonCell => ({ type: "yes", label });
const N = (label = "Nie"): ServiceComparisonCell => ({ type: "no", label });
const P = (label: string): ServiceComparisonCell => ({ type: "partial", label });
const T = (label: string): ServiceComparisonCell => ({ type: "txt", label });
const ALL_TAGS = ["employment", "outsourcing", "staffing", "advisory", "it"];
const row = (feature: string, cells: ServiceComparisonCell[]): ServiceComparisonRow => ({
  kind: "data",
  feature,
  tags: ALL_TAGS,
  cells,
});
const category = (label: string): ServiceComparisonRow => ({ kind: "category", label });

// Kolejność kolumn: EOR | EOR + On Site | PEO | BPO | Outsourcing finansów | Outsourcing HR |
// Body leasing | RPO / rekrutacja | Nearshoring | Wejście na rynek | Doradztwo biznesowe | Kontraktowanie IT | Transformacja AI
const plServiceComparisonColumns: ServiceComparisonColumn[] = [
  { badge: "Zatrudnienie", name: "EOR", desc: "Employer of Record – Pomerico jest formalnym pracodawcą", href: "/uslugi/eor/", group: "employment" },
  { badge: "Zatrudnienie", name: "EOR + On Site", desc: "EOR ze stałym zarządzaniem i koordynacją na miejscu", href: "/uslugi/eor-on-site/", group: "employment" },
  { badge: "Zatrudnienie", name: "PEO", desc: "Professional Employer Organization – współzatrudnienie", href: "/uslugi/peo/", group: "employment" },
  { badge: "Outsourcing", name: "BPO", desc: "Outsourcing procesów biznesowych – pełna odpowiedzialność za proces", href: "/uslugi/bpo/", group: "outsourcing" },
  { badge: "Outsourcing", name: "Outsourcing finansów", desc: "Finanse i księgowość – wykwalifikowani specjaliści finansowi", href: "/uslugi/outsourcing-finansow-i-ksiegowosci/", group: "outsourcing" },
  { badge: "Outsourcing", name: "Outsourcing HR", desc: "Outsourcing i doradztwo HR – strategiczne wsparcie HR", href: "/oferta/hr-outsourcing/", group: "outsourcing" },
  { badge: "Kadry", name: "Body leasing", desc: "Staff augmentation – specjaliści wtedy, gdy ich potrzebujesz", href: "/uslugi/wynajem-specjalistow/", group: "staffing" },
  { badge: "Kadry", name: "RPO / rekrutacja", desc: "Outsourcing procesów rekrutacyjnych – pełny proces rekrutacji", href: "/oferta/agencja-rekrutacyjna/", group: "staffing" },
  { badge: "Kadry", name: "Nearshoring", desc: "Własne zespoły w Polsce, lokalizacja w UE, Twoja strefa czasowa", href: "/uslugi/nearshoring/", group: "staffing" },
  { badge: "Doradztwo", name: "Wejście na rynek", desc: "Wsparcie prawne, podatkowe i kadrowe przy starcie działalności w Polsce", href: "/uslugi/wejscie-na-rynek-polski/", group: "advisory" },
  { badge: "Doradztwo", name: "Doradztwo biznesowe", desc: "Podatki i prawo – doradztwo w zakresie polskich przepisów i zgodności z nimi", href: "/oferta/consulting-biznesowy/", group: "advisory" },
  { badge: "IT i technologie", name: "Kontraktowanie IT", desc: "Specjaliści IT do projektów i stałej pracy technologicznej", href: "/oferta/it-contracting/", group: "it" },
  { badge: "Doradztwo", name: "Transformacja AI", desc: "Doradztwo i pilotaż", href: "/uslugi/transformacja-ai/", group: "advisory" },
];

const plServiceComparisonRows: ServiceComparisonRow[] = [
  category("Zatrudnienie i kwestie prawne"),
  row("Bez konieczności zakładania spółki", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), N("Niewymagane"), Y(), P("Wspieramy"), P("Tylko doradztwo"), Y(), T("–")]),
  row("Pomerico jest formalnym pracodawcą", [Y("Tak – w pełni"), Y("Tak – w pełni"), P("Wspólnie"), Y(), Y(), P("Opcjonalnie"), Y(), N(), Y(), N(), N(), Y(), T("–")]),
  row("Klient zachowuje status pracodawcy", [N(), N(), Y(), N(), N(), P("Opcjonalnie"), N(), Y(), N(), Y("Tak – po uruchomieniu"), Y(), N(), T("–")]),
  row("Pełna zgodność z prawem UE i polskim", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), P("Częściowo"), Y(), Y("Tak – kluczowy obszar"), Y("Tak – kluczowy obszar"), Y(), T("–")]),

  category("HR i płace"),
  row("Płace obsługiwane przez Pomerico", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), N(), Y(), N(), N(), Y(), T("–")]),
  row("Administracja HR (umowy, urlopy, benefity)", [Y("Pełna"), Y("Pełna"), Y("Pełna"), Y("Pełna"), Y("Pełna"), Y("Kluczowa usługa"), Y("Pełna"), N(), Y("Pełna"), P("Tylko na starcie"), N(), Y("Pełna"), T("–")]),
  row("Stały HR Business Partner", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), P("Na życzenie"), Y(), P("Na życzenie"), N(), Y(), T("–")]),
  row("Kierownik / koordynator na miejscu", [N(), Y("Tak – kluczowa cecha"), N(), P("Opcjonalnie"), N(), P("Opcjonalnie"), N(), N(), Y(), N(), N(), N(), T("–")]),

  category("Talenty i rekrutacja"),
  row("Rekrutacja w cenie (bez dodatkowych opłat)", [Y("Tak – bezpłatnie"), Y("Tak – bezpłatnie"), Y("Tak – bezpłatnie"), Y("Tak – bezpłatnie"), Y("Tak – bezpłatnie"), P("W pakiecie"), Y("Tak – bezpłatnie"), Y("Kluczowa usługa"), Y("Tak – bezpłatnie"), P("Opcjonalnie"), N(), Y("Tak – bezpłatnie"), T("–")]),
  row("Direct search / dostęp do ukrytego rynku", [Y(), Y(), Y(), P("Wybiórczo"), Y(), Y(), Y(), Y(), Y(), N(), N(), Y(), T("–")]),
  row("Onboarding prowadzony przez Pomerico", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), N(), Y(), N(), N(), Y(), T("–")]),

  category("Elastyczność i skala"),
  row("Minimalna skala współpracy", [T("1 osoba"), T("1 osoba"), T("1 osoba"), T("1 proces"), T("1 osoba"), T("1 funkcja"), T("1 osoba"), T("1 stanowisko"), T("1 zespół"), T("1 projekt"), T("1 projekt"), T("1 osoba"), T("–")]),
  row("Typowy czas uruchomienia", [T("1–3 tygodnie"), T("2–4 tygodnie"), T("1–3 tygodnie"), T("2–4 tygodnie"), T("1–2 tygodnie"), T("1–2 tygodnie"), T("Kilka dni"), T("2–6 tygodni"), T("4–8 tygodni"), T("4–12 tygodni"), T("1–2 tygodnie"), T("Kilka dni – 1 tydzień"), T("–")]),
  row("Skalowanie bez długoterminowych zobowiązań", [Y(), Y(), Y(), P("Umiarkowane"), Y(), Y(), Y("Wysoka elastyczność"), P("W ramach projektu"), Y(), N("Jednorazowo"), P("W ramach zlecenia"), Y("Wysoka elastyczność"), T("–")]),
  row("Praca zdalna / hybrydowa / stacjonarna", [Y("Wszystkie modele"), Y("Wszystkie modele"), Y("Wszystkie modele"), Y("Wszystkie modele"), Y("Wszystkie modele"), Y("Wszystkie modele"), Y("Wszystkie modele"), P("Decyduje klient"), Y("Wszystkie modele"), P("Preferowana stacjonarna"), P("Zdalna / hybrydowa"), Y("Wszystkie modele"), T("–")]),

  category("Rozliczenia i koszty"),
  row("Stała miesięczna faktura (przewidywalny koszt)", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), P("Za projekt"), Y(), P("Za projekt"), P("Za zlecenie"), Y(), T("–")]),
  row("Oszczędności względem Europy Zachodniej", [T("Do 40%"), T("Do 40%"), T("Do 40%"), T("30–50%"), T("30–45%"), T("30–40%"), T("Do 40%"), T("Zmienne"), T("Do 50%"), T("Nie dotyczy"), T("Nie dotyczy"), T("Do 50%"), T("–")]),
  row("Brak ukrytych kosztów administracji i compliance", [Y(), Y(), Y(), Y(), Y(), Y(), Y(), N(), Y(), P("Stały zakres"), P("Stały zakres"), Y(), T("–")]),

  category("Zarządzanie procesami"),
  row("Pełna odpowiedzialność Pomerico za proces", [N(), N(), N(), Y(), Y(), Y(), N(), P("Proces rekrutacji"), P("Zarządzanie zespołem"), Y("Tak – uruchomienie"), P("Doradztwo"), N(), T("–")]),
  row("Klient zarządza bieżącymi zadaniami i celami", [Y(), Y(), Y(), N("Nie – Pomerico"), P("Wspólnie"), P("Wspólnie"), Y(), Y(), Y(), Y(), Y(), Y(), T("–")]),
  row("Raportowanie KPI / SLA w cenie", [P("Co miesiąc"), Y("Pełne KPI/SLA"), P("Co miesiąc"), Y("Pełne KPI/SLA"), Y("Pełne KPI/SLA"), Y("Pełne KPI/SLA"), P("Co miesiąc"), P("W ramach projektu"), P("Co miesiąc"), P("Według kamieni milowych"), P("W ramach zlecenia"), P("W ramach projektu"), T("–")]),

  category("Doradztwo i wejście na rynek"),
  row("Wsparcie przy zakładaniu i rejestracji spółki", [N(), N(), N(), N(), N(), N(), N(), N(), N(), Y("Tak – kluczowe"), P("Doradztwo"), N(), T("–")]),
  row("Doradztwo podatkowe i prawne (polskie przepisy)", [P("Compliance"), P("Compliance"), P("Compliance"), N(), P("Prawo finansowe"), P("Prawo pracy"), N(), N(), N(), Y("Tak – kluczowe"), Y("Tak – kluczowe"), N(), T("–")]),
  row("Doradztwo strategiczne i rozwojowe", [N(), N(), N(), N(), N(), P("Strategia HR"), N(), N(), N(), Y("Tak – kluczowe"), Y("Tak – kluczowe"), N(), T("–")]),
];

// Kontraktowanie IT usunięte z .pl 2026-12-15 (strona skasowana, tak jak na .com). Kolumna została w danych,
// bo wiersze tabeli mają po jednej komórce na kolumnę; ten filtr ją pomija.

const HIDDEN_COLUMN_HREFS = ["/oferta/it-contracting/"];
const hiddenColumnIndices = plServiceComparisonColumns
  .map((col, i) => (HIDDEN_COLUMN_HREFS.includes(col.href) ? i : -1))
  .filter((i) => i >= 0);
/** Drops the hidden columns' entries from any per-column list (columns, row cells, "best for" texts). */
const visibleColumns = <T,>(items: T[]): T[] => items.filter((_, i) => !hiddenColumnIndices.includes(i));

export const plServiceComparisonLabels: ServiceComparisonLabels = {
  heading: "Który model współpracy\njest dla Ciebie?",
  subtitle:
    "Porównaj nasze modele zatrudnienia i outsourcingu i wybierz ten, który najlepiej pasuje do celów Twojej firmy.",
  filters: [
    { label: "Wszystkie usługi", value: "all" },
    { label: "Modele zatrudnienia", value: "employment" },
    { label: "Outsourcing", value: "outsourcing" },
    { label: "Talenty i kadry", value: "staffing" },
    { label: "Doradztwo i wejście na rynek", value: "advisory" },
    // "IT i technologie" usunięte razem z Kontraktowaniem IT (2026-12-15)
  ],
  columns: visibleColumns(plServiceComparisonColumns),
  rows: plServiceComparisonRows.map((r) => (r.kind === "data" ? { ...r, cells: visibleColumns(r.cells) } : r)),
  bestFor: visibleColumns([
    "Firmy międzynarodowe zatrudniające w Polsce bez zakładania spółki. Szybkie wejście na rynek.",
    "Firmy, które potrzebują EOR oraz aktywnej obecności na miejscu, koordynacji i bieżącego zarządzania zespołem w Polsce.",
    "Firmy, które chcą przekazać administrację HR, zachowując status pracodawcy i pełną kontrolę operacyjną.",
    "Organizacje outsourcujące całe działy: HR, finanse, IT, back office, marketing.",
    "Firmy, które potrzebują rzetelnych specjalistów finansowych pracujących w ich obecnych procesach, w pełni zgodnie z przepisami.",
    "Rozwijające się firmy, które potrzebują strategicznego wsparcia HR – od rekrutacji, przez utrzymanie pracowników, po rozwój organizacji.",
    "Zespoły, które szybko potrzebują konkretnych specjalistów – IT, finanse, HR, operacje – krótko- lub długoterminowo.",
    "Firmy, które chcą zatrudniać na stałe i potrzebują partnera prowadzącego cały proces rekrutacji.",
    "Firmy, które wykorzystują wykwalifikowaną kadrę w Polsce i lokalizację w UE, by budować zespoły zdalne w opłacalny sposób.",
    "Zagraniczne firmy uruchamiające działalność w Polsce – od założenia spółki po zatrudnienie pierwszego lokalnego zespołu.",
    "Międzynarodowe firmy, które potrzebują wsparcia w zakresie polskiego prawa podatkowego, zgodności z przepisami i strategii biznesowej.",
    "Firmy potrzebujące doświadczonych programistów, inżynierów lub tech leadów do projektów lub stałej pracy IT.",
    "–",
  ]),
  learnMoreLink: "Dowiedz się więcej",
  bestForLabel: "Dla kogo",
  notSureLabel: plComparisonNotSureLabel,
  learnMoreButton: "Dowiedz się więcej",
  legendYes: "Tak / w pełni w cenie",
  legendPartial: "Częściowo / na życzenie",
  legendNo: "Nie / nie dotyczy",
};
