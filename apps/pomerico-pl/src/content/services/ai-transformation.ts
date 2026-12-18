import type { FAQItem, ServiceCard, ServicePageData } from "@pomerico/content";

// Polska wersja /services/ai-transformation z pomerico.com.

export const path = "/uslugi/transformacja-ai";

export const metaTitle = "Transformacja AI w finansach, HR i rekrutacji | Pomerico";
export const metaDescription =
  "Usługi transformacji AI i wdrażania AI dla zespołów finansów, HR i rekrutacji: przeglądamy i standaryzujemy procesy, a potem prowadzimy pilotaż AI w Twoich systemach.";

const linkClass = "font-semibold text-primary-blue underline";

export const data: ServicePageData = {
  slug: "ai-transformation",
  title: "Transformacja AI",
  metaDescription,
  hero: {
    heading: "Transformacja AI",
    description:
      "<p><b>Ogranicz powtarzalną pracę. Włącz AI w to, jak Twoje zespoły już pracują.</b></p><p>Pomerico świadczy usługi transformacji AI i wspiera wdrażanie AI w zespołach finansów, HR i rekrutacji w firmach międzynarodowych i centrach usług wspólnych (SSC). Mapujemy i standaryzujemy procesy, wskazujemy kroki, w których AI może przejąć powtarzalną pracę, i prowadzimy pilotaże AI w Twoich systemach.</p><p>Znamy te procesy od środka: Pomerico prowadzi prace finansowe, kadrowe i rekrutacyjne dla klientów międzynarodowych, a nasz zespół na co dzień korzysta z narzędzi AI, takich jak Claude i ChatGPT. Gdy praca wykracza poza kompetencje techniczne Twojego zespołu, możemy też zapewnić inżynierów AI.</p>",
    iconList: [
      { bold: "Zoptymalizowane procesy –", text: "Pomerico mapuje i standaryzuje procesy finansowe, HR i rekrutacyjne przed jakąkolwiek automatyzacją, dzięki czemu AI działa według jednego, uzgodnionego sposobu pracy." },
      { bold: "Szybsza praca rutynowa –", text: "AI przejmuje powtarzalne kroki, a Twój zespół ma więcej czasu na wyjątki i jakość." },
      { bold: "Rzetelne i zgodne z przepisami korzystanie z AI –", text: "AI wdrażamy zgodnie z zasadami IT Twojej firmy, z uwzględnieniem RODO i unijnego AI Act, a każdą decyzję dotyczącą ludzi podejmuje człowiek." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefitsSubtitle: "Co się zmienia, gdy AI staje się częścią procesu.",
  benefits: [
    {
      icon: "/images/icon-cost-reduction-optimization.png",
      heading: "Mniej czasu na powtarzalne zadania",
      description:
        "AI przejmuje rutynowe zadania, a Twój zespół ma więcej czasu na wyjątki i jakość.",
    },
    {
      icon: "/images/icon-folders-document-management.png",
      heading: "Spisany proces",
      description:
        "Zanim zaczniemy pracę z AI, opisujemy proces i uzgadniamy go z Twoim zespołem. Nowe osoby i osoby przejmujące obowiązki pracują potem według tego samego opisu.",
    },
    {
      icon: "/images/icon-shield-compliance-protection.png",
      heading: "Zgodnie z zasadami centrali i IT",
      description:
        "Twoje dane zostają w Twoim środowisku, a RODO i AI Act bierzemy pod uwagę od samego początku.",
    },
    {
      icon: "/images/icon-puzzle-team-integration.png",
      heading: "Dodatkowe ręce do pracy na czas zmiany",
      description:
        "Jeśli w czasie zmian proces potrzebuje więcej osób, możemy zapewnić zespół w modelu body leasingu lub BPO.",
      descriptionHtml:
        'Jeśli w czasie zmian proces potrzebuje więcej osób, możemy zapewnić zespół w modelu <a href="/uslugi/wynajem-specjalistow/">body leasingu</a> lub <a href="/uslugi/bpo/">BPO</a>.',
    },
  ],
  services: {
    heading: "Co oferujemy: doradztwo w zakresie transformacji AI i pilotaże",
    cards: [
      {
        icon: "/images/icon-checklist-compliance-audit.png",
        heading: "Ocena gotowości na AI",
        description:
          "Analizujemy jeden proces lub zespół: jak przebiega praca, jakie systemy i dane są w niej wykorzystywane i gdzie AI może pomóc już dziś.",
      },
      {
        icon: "/images/icon-workflow-process-automation.png",
        heading: "Mapowanie i standaryzacja procesów",
        description:
          "Opisujemy krok po kroku, jak naprawdę przebiega praca, wskazujemy, gdzie ucieka czas, i uzgadniamy jeden sposób działania: szablony, zasady, ścieżki akceptacji i jasny podział odpowiedzialności.",
      },
      {
        icon: "/images/icon-chart-growth-scalability.png",
        heading: "Zastosowania AI i business case",
        description:
          "Dla każdego pomysłu szacujemy możliwą oszczędność czasu, ryzyko i nakład pracy, żeby łatwiej było zdecydować, od czego zacząć.",
      },
      {
        icon: "/images/icon-gears-system-integration.png",
        heading: "Pilotaż AI w Twoich systemach",
        description:
          "Wdrażamy asystentów AI lub automatyzacje dla jednego procesu w środowisku Twojej firmy, a potem porównujemy wynik z tym, jak proces działał wcześniej.",
      },
      {
        icon: "/images/icon-brain-it-expertise.png",
        heading: "Inżynierowie AI do Twojego projektu",
        description:
          "Gdy projekt wymaga kompetencji technicznych, których nie ma Twój zespół, rekrutujemy do niego inżynierów AI.",
      },
    ],
  },
  targetAudience: {
    heading: "Dla kogo jest transformacja AI?",
    description: "",
    items: [
      { bold: "Firmy z zespołami finansowymi lub centrami usług wspólnych –", text: "AP, AR, record-to-report, controlling i raportowanie przy dużej liczbie transakcji." },
      { bold: "Firmy z mocno obciążonymi zespołami HR i rekrutacji –", text: "onboarding, dokumentacja HR, powtarzające się pytania pracowników i administracja rekrutacji." },
      { bold: "Firmy, które mają już narzędzia AI –", text: "ale ich zespoły wciąż wykonują większość codziennej pracy tak samo jak wcześniej." },
      { bold: "Firmy działające według zasad ustalonych przez centralę –", text: "każde nowe narzędzie i każdy pilotaż muszą zatwierdzić dział IT i compliance grupy. Pracujemy w Twoim obecnym środowisku, więc łatwiej uzyskać tę zgodę." },
      { bold: "Firmy, które chcą rosnąć bez dokładania pracy ręcznej –", text: "i wolą odciążyć zespół, zamiast zatrudniać nowe osoby do powtarzalnych zadań." },
    ],
  },
  tagline: {
    preheading: "AI Act",
    heading: "AI w HR i rekrutacji: co dziś wolno",
    description:
      "Systemy AI służące do selekcji lub oceny kandydatów należą do kategorii wysokiego ryzyka, a zasadnicze wymogi wobec nich mają być stosowane od 2 grudnia 2027 r. RODO obowiązuje już teraz. Co to oznacza dla zespołów HR, wyjaśniają Legal Partner i CEO Pomerico.",
    cta: { label: "Przeczytaj artykuł", href: "/blog/ai-act-w-hr-i-rekrutacji/" },
  },
  process: {
    heading: "Proces współpracy",
    intro:
      "Narzędzie AI powtarza taki proces, jaki dostanie. Jeśli faktury przychodzą w pięciu formatach, akceptacje zależą od tego, kto ma dyżur, a nikt nie spisał kolejnych kroków, narzędzie po prostu szybciej powieli te problemy. Dlatego każdy projekt zaczynamy od procesu.",
    link: {
      label: "Czytaj więcej: dokumentacja procesów Accounts Payable",
      href: "/blog/dokumentacja-procesow-accounts-payable/",
    },
    steps: [
      { number: "01.", heading: "Pierwsza rozmowa", description: "Twoje cele, proces, który chcesz zmienić, i ograniczenia. Bezpłatnie." },
      { number: "02.", heading: "Ocena gotowości na AI", description: "Analizujemy proces, systemy i dane oraz rekomendujemy pierwszy pilotaż." },
      { number: "03.", heading: "Standaryzacja procesu", description: "Przed jakąkolwiek automatyzacją uzgadniamy jeden sposób pracy." },
      { number: "04.", heading: "Pilotaż na jednym procesie", description: "Prowadzony w Twoich systemach; wyniki porównujemy z tym, jak proces działał wcześniej. Czas trwania ustalamy z Tobą." },
      { number: "05.", heading: "Wdrożenie i przekazanie", description: "Rozszerzamy to, co się sprawdziło, przygotowujemy dokumentację i przekazujemy rozwiązanie Twojemu zespołowi." },
    ],
  },
  details: {
    heading: "Gdzie AI pomaga najpierw",
    subtitle: "Od tych obszarów warto zacząć wdrażanie AI w back office.",
    cards: [
      {
        icon: "/images/icon-checklist-task-management.png",
        heading: "Finanse i księgowość",
        description:
          "Przyjmowanie i dekretacja faktur, uzgodnienia, raportowanie, checklisty zamknięcia miesiąca i dokumentacja procesów.",
      },
      {
        icon: "/images/icon-id-card-employee-documentation.png",
        heading: "Operacje HR",
        description: "Onboarding, HR helpdesk, dokumentacja, polityki i regulaminy.",
      },
      {
        icon: "/images/icon-recruitment-talent-search.png",
        heading: "Rekrutacja",
        description:
          "Sourcing, ogłoszenia o pracę, komunikacja z kandydatami – decyzje o zatrudnieniu podejmują ludzie.",
      },
    ],
  },
};

export const faqItems: FAQItem[] = [
  {
    question: "Czym jest transformacja AI i jak prowadzi ją Pomerico?",
    answer:
      "Transformacja AI to taka zmiana procesów biznesowych, w której AI przejmuje powtarzalną pracę i wspiera decyzje, a kontrolę zachowują ludzie. W Pomerico zaczynamy od opisania procesu i zmierzenia, gdzie ucieka czas, uzgadniamy jeden sposób pracy, a potem prowadzimy pilotaż AI w Twoich systemach.",
  },
  {
    question: "Co obejmuje ocena gotowości na AI i ile kosztuje?",
    answer:
      "Analizujemy jeden proces lub zespół: jak przebiega praca, jakie systemy i dane są w niej wykorzystywane i gdzie AI może pomóc. Otrzymujesz opis procesu, listę zastosowań AI z szacowanym nakładem pracy i korzyściami oraz rekomendację pierwszego pilotażu. Zakres i cenę ustalamy po pierwszej rozmowie.",
  },
  {
    question: "Czy przed wdrożeniem AI trzeba opisać procesy?",
    answer:
      "Tak. Bez spisanego procesu i punktu odniesienia nie da się ocenić, które kroki warto automatyzować, ani pokazać, co zmienił pilotaż.",
  },
  {
    question: "Z jakich narzędzi AI korzystacie?",
    answer:
      "W naszej własnej pracy korzystamy z Claude i ChatGPT. W projektach u klientów zaczynamy od narzędzi, z których już korzystasz, a nowe dobieramy razem z Twoim działem IT.",
  },
  {
    question: "Czy pracujecie z SAP?",
    answer:
      "Tak. Nasi konsultanci finansowi pracują z SAP FI/CO i S/4HANA, również przy projektach migracji i przenoszeniu procesów do centrów usług wspólnych.",
  },
  {
    question: "Jak dbacie o bezpieczeństwo danych?",
    answer:
      "Pracujemy w Twoich systemach i zgodnie z Twoimi politykami bezpieczeństwa, przestrzegamy RODO, a każdą decyzję dotyczącą ludzi podejmuje człowiek.",
  },
  {
    question: "Czy AI w rekrutacji jest dozwolona w świetle AI Act?",
    answer: `Tak, pod pewnymi warunkami. Systemy służące do selekcji lub oceny kandydatów należą do kategorii wysokiego ryzyka, a zasadnicze wymogi wobec nich mają być stosowane od 2 grudnia 2027 r. Więcej w naszym artykule <a href="/blog/ai-act-w-hr-i-rekrutacji/" class="${linkClass}">AI Act w HR i rekrutacji</a>.`,
  },
  {
    question: "Czy AI zastąpi nasz zespół?",
    answer:
      "Naszym celem jest odciążenie Twojego zespołu. Ludzie poświęcają mniej czasu na powtarzalne kroki, a więcej na wyjątki i jakość. Decyzje dotyczące ludzi nadal podejmują ludzie.",
  },
  {
    question: "Jak mierzycie efekty?",
    answer:
      "Przed pilotażem mierzymy, jak działa proces: wolumeny, czas obsługi, błędy i poprawki. Po pilotażu porównujemy te same wskaźniki, więc widać, co się zmieniło.",
  },
  {
    question: "Czy możecie zapewnić inżynierów AI do naszego projektu?",
    answer:
      "Tak. Znajdujemy inżynierów z kompetencjami, których wymaga Twój projekt. Czas trwania zlecenia ustalamy z Tobą.",
  },
];

/** Karta używana na stronie głównej i na liście usług (/uslugi/). */
export const aiTransformationCard: ServiceCard = {
  icon: "/images/icon-workflow-process-automation.png",
  heading: "Transformacja AI",
  description:
    "Przegląd procesów przed automatyzacją, pilotaże AI w Twoich systemach, decyzje w rękach ludzi.",
  href: `${path}/`,
};
