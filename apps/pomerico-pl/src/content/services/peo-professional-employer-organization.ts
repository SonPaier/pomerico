import type { ServicePageData, FAQItem } from "@pomerico/content";
import type { QuickComparisonProps } from "@pomerico/ui/QuickComparison";
import type { ComparisonTableProps } from "@pomerico/ui/ComparisonTable";
import { plComparisonNotSureLabel } from "@/content/ui-labels";

export const peoQuickComparison: QuickComparisonProps = {
  eyebrow: "Poznaj różnicę",
  title: "PEO czy EOR – w 30 sekund",
  columns: [
    {
      label: "PEO – Professional Employer Organization",
      accent: "red",
      points: [
        {
          icon: "",
          bold: "Model współzatrudnienia.",
          text: "Pomerico i Twoja firma dzielą rolę pracodawcy. Zachowujesz bardziej bezpośrednią kontrolę nad zasadami i procesami HR.",
        },
        {
          icon: "",
          bold: "Najlepiej sprawdza się, gdy masz",
          text: "– lub planujesz założyć – własną spółkę w Polsce. PEO uzupełnia Twoją strukturę, a nie ją zastępuje.",
        },
        {
          icon: "",
          bold: "Większe możliwości dopasowania.",
          text: "Ty kształtujesz zasady HR, benefity i procesy. Pomerico je administruje i zapewnia zgodność z przepisami.",
        },
      ],
    },
    {
      label: "EOR – Employer of Record",
      accent: "blue",
      points: [
        {
          icon: "",
          bold: "Model pełnego pracodawcy.",
          text: "Pomerico jest jedynym formalnym pracodawcą. Twoja firma nie ma w Polsce żadnych obowiązków pracodawcy.",
        },
        {
          icon: "",
          bold: "Spółka nigdy nie jest potrzebna.",
          text: "Zatrudniasz w Polsce lub w całej UE bez rejestrowania spółki, zakładania rachunku bankowego i formalności w KRS.",
        },
        {
          icon: "",
          bold: "Zero obowiązków w zakresie zgodności z przepisami.",
          text: "Wszystkie obowiązki prawne, płacowe i podatkowe spoczywają wyłącznie na Pomerico. Ty skupiasz się na pracy.",
        },
      ],
    },
  ],
  footerText: "Nadal nie wiesz, co pasuje do Twojej sytuacji?",
  footerLinkLabel: "Zobacz pełne porównanie",
  footerLinkHref: "#full-comparison",
};

export const peoComparisonTable: ComparisonTableProps = {
  title: "PEO czy EOR – wszystkie szczegóły",
  subtitle: "Pełne porównanie",
  columns: [
    {
      name: "PEO",
      tagline: "Professional Employer Organization – model współzatrudnienia",
      highlight: "good",
    },
    {
      name: "EOR",
      tagline: "Employer of Record – model pełnego pracodawcy",
    },
  ],
  rows: [
    // Kwestie prawne i struktura
    { category: "Kwestie prawne i struktura", label: "", values: [] },
    {
      label: "Formalny pracodawca",
      values: [
        "Wspólnie – Pomerico i Twoja firma",
        { text: "✓ Wyłącznie Pomerico – nie masz w Polsce statusu pracodawcy", type: "good" },
      ],
    },
    {
      label: "Wymagana własna spółka w Polsce",
      values: [
        "Zalecana – model najlepiej działa obok Twojej spółki",
        { text: "✓ Niewymagana – możesz działać całkowicie bez niej", type: "good" },
      ],
    },
    {
      label: "Umowy o pracę",
      values: [
        "Zawierane w ramach umowy o współzatrudnieniu – obowiązują Twoje polityki",
        "Zawierane wyłącznie przez Pomerico – standardowe umowy zgodne z przepisami",
      ],
    },
    {
      label: "Odpowiedzialność prawna",
      values: [
        "Dzielona między Twoją firmę a Pomerico",
        { text: "W całości po stronie Pomerico", type: "good" },
      ],
    },
    // Bieżące operacje
    { category: "Bieżące operacje", label: "", values: [] },
    {
      label: "Płace i ZUS",
      values: [
        { text: "✓ W całości obsługiwane przez Pomerico", type: "good" },
        { text: "✓ W całości obsługiwane przez Pomerico", type: "good" },
      ],
    },
    {
      label: "Kontrola nad polityką HR",
      values: [
        { text: "✓ Ty ustalasz zasady – Pomerico je administruje", type: "good" },
        "Standardowe ramy Pomerico – ograniczone możliwości dopasowania",
      ],
    },
    {
      label: "Benefity i dodatki",
      values: [
        { text: "Pełne możliwości dopasowania – Ty projektujesz pakiet", type: "good" },
        "Pakiet standardowy – dopasowanie możliwe na życzenie",
      ],
    },
    {
      label: "RODO i zgodność z przepisami",
      values: [
        { text: "✓ Po stronie Pomerico", type: "good" },
        { text: "✓ Po stronie Pomerico", type: "good" },
      ],
    },
    // Kwestie handlowe i finansowe
    { category: "Kwestie handlowe i finansowe", label: "", values: [] },
    {
      label: "Koszt uruchomienia",
      values: [
        { text: "0 € dodatkowych opłat – bez kosztów na start", type: "good" },
        { text: "0 € dodatkowych opłat – bez kosztów na start", type: "good" },
      ],
    },
    {
      label: "Czas do pierwszego zatrudnienia",
      values: [
        { text: "1–3 tygodnie", type: "good" },
        { text: "1–3 tygodnie", type: "good" },
      ],
    },
    {
      label: "Rozliczenie miesięczne",
      values: [
        "Jedna faktura – wszystko w cenie",
        "Jedna faktura – wszystko w cenie",
      ],
    },
    {
      label: "Koszt a własna spółka",
      values: [
        "Niższe koszty administracyjne – bez potrzeby wewnętrznego zespołu HR",
        { text: "Żadnych kosztów spółki – największe oszczędności", type: "good" },
      ],
    },
    // Kiedy wybrać
    { category: "Kiedy wybrać", label: "", values: [] },
    {
      label: "Najlepsze dla",
      values: [
        "Firm z polską spółką (lub planujących ją założyć), które chcą zlecić administrację HR, zachowując kontrolę nad kulturą i politykami",
        "Firm wchodzących do Polski bez spółki – lub takich, które nie chcą mieć żadnych obowiązków pracodawcy nigdzie w UE",
      ],
    },
    {
      label: "Optymalna wielkość zespołu",
      values: [
        "10–500+ pracowników",
        { text: "1–100 pracowników – dowolna skala", type: "good" },
      ],
    },
    {
      label: "Elastyczność / wyjście",
      values: [
        "Uporządkowany offboarding – zgodny z obowiązkami Twojej spółki",
        { text: "30‑dniowe wypowiedzenie – bez spółki do likwidacji", type: "good" },
      ],
    },
    {
      label: "Droga do własnej spółki",
      values: [
        { text: "✓ Już jesteś na tej drodze – PEO wspiera przejście", type: "good" },
        { text: "✓ Sprawne przekazanie, gdy będziesz gotowy założyć spółkę", type: "good" },
      ],
    },
  ],
  ctaLabel: "Porozmawiaj z nami – bezpłatna konsultacja →",
  ctaHref: "/kontakt/",
  ctaSecondaryLabel: "Dowiedz się więcej o EOR →",
  ctaSecondaryHref: "/uslugi/eor/",
  footnote:
    "Nadal masz wątpliwości? W praktyce większość firm, które dopiero wchodzą do Polski, zaczyna od EOR ze względu na szybkość i prostotę, a po założeniu własnej spółki przechodzi na PEO. Pomerico wspiera oba etapy – i przejście między nimi.",
  notSureLabel: plComparisonNotSureLabel,
};

export const data: ServicePageData = {
  slug: "peo-professional-employer-organization",
  title: "PEO – Professional Employer Organization",
  metaDescription:
    "PEO w Polsce: zatrudniaj legalnie i zachowaj kontrolę nad codzienną pracą. Pomerico zajmuje się administracją HR, płacami i zgodnością z przepisami. Bezpiecznie skaluj zespół.",
  hero: {
    heading: "PEO – Professional Employer Organization w Polsce",
    description:
      "<p><b>Zatrudniaj globalnie. Legalnie. Z mniejszym ryzykiem. I bez komplikacji.</b></p><p>Jako Twój partner PEO w Polsce Pomerico przejmuje wszystkie obowiązki związane z zatrudnieniem – płace, administrację kadrową, podatki, zgodność z przepisami, onboarding i dokumentację pracowniczą. <b>Ty zarządzasz pracą i celami. My zajmujemy się całą resztą.</b></p><p>To najszybszy i najbezpieczniejszy sposób na zatrudnienie pracowników w Polsce lub zdalnie na innych rynkach – <b>bez zakładania spółki i bez zmagania się z lokalną biurokracją czy ryzykiem niezgodności z przepisami.</b></p>",
    iconList: [
      { bold: "Bezproblemowe zatrudnianie na całym świecie –", text: "Pomerico zajmuje się płacami, administracją HR, podatkami, zgodnością z przepisami i onboardingiem, a Ty skupiasz się na zarządzaniu pracą i celami." },
      { bold: "Szybkie budowanie zespołu –", text: "Zatrudniaj pracowników w Polsce lub zdalnie w całej Europie – szybko i bez zakładania lokalnej spółki." },
      { bold: "Niezawodna zgodność z przepisami i obsługa –", text: "Wszystkie obowiązki związane z zatrudnieniem, płacami i przepisami prowadzimy profesjonalnie, aby działalność przebiegała sprawnie i bez ryzyka." },
    ],
    trustImage: "/images/pomerico-zaufany-partner-od-2015.webp",
  },
  benefits: [
    { icon: "/images/icon-gears-system-integration.png", heading: "Pełna zgodność prawna i podatkowa", description: "Zatrudniamy pracowników w Twoim imieniu i bierzemy pełną odpowiedzialność za umowy o pracę, płace, podatki, benefity, zwolnienia lekarskie, urlopy, onboarding i ochronę danych. To eliminuje ryzyko prawne i problemy ze zgodnością z przepisami." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Zero administracji", description: "Zajmujemy się wszystkim, co dotyczy zatrudnienia – płacami, umowami, rekrutacją i benefitami – a Ty możesz w pełni zająć się rozwojem firmy." },
    { icon: "/images/icon-folders-document-management.png", heading: "Zatrudnianie bez zakładania lokalnej spółki", description: "Wchodzisz na rynek bez kosztów i złożoności związanych z zakładaniem spółki. Skalujesz zespół w kilka tygodni, a nie miesięcy." },
    { icon: "/images/icon-person-growth-performance.png", heading: "Dostęp do specjalistów niedostępnych na otwartym rynku", description: "Zaczynaliśmy jako agencja rekrutacyjna – dlatego znajdujemy specjalistów, których nie pokaże Ci żaden portal z ogłoszeniami: direct search, kampanie sourcingowe, assessmenty, testy behawioralne." },
    { icon: "/images/icon-checklist-task-management.png", heading: "Kompleksowe usługi HR", description: "Płace, umowy, benefity, wsparcie prawne, onboarding, integracja – wszystkim zajmuje się Pomerico. Otrzymujesz jedną fakturę miesięcznie i pełną przejrzystość." },
  ],
  targetAudience: {
    heading: "Dla kogo jest nasze PEO?",
    description: "Idealny model dla globalnych firm, które chcą zatrudniać szybko, bezpiecznie i efektywnie kosztowo.",
    items: [
      { bold: "Chcesz zatrudniać w Polsce, ale nie jesteś gotowy na założenie spółki.", text: "Wchodzisz do Polski lub Europy Środkowej i szybko potrzebujesz lokalnych pracowników. Założenie sp. z o.o. trwa 2–4 miesiące i wiąże się ze stałymi obowiązkami prawnymi, podatkowymi i księgowymi, na które nie jesteś jeszcze gotowy. W modelu PEO Pomerico zostaje formalnym pracodawcą – Ty zachowujesz pełną kontrolę nad pracą, celami i bieżącym zarządzaniem. Pierwsze zatrudnienie w 1–3 tygodnie." },
      { bold: "Szybko rośniesz, a administracja HR Cię spowalnia.", text: "Zatrudniasz 5, 10, 20 osób, a Twój wewnętrzny zespół HR – albo Ty jako CEO – tonie w umowach, terminach płacowych, deklaracjach ZUS i dokumentach onboardingowych. W modelu PEO cała obsługa zatrudnienia przechodzi na nas: umowy, płace, benefity, zgodność z przepisami i dokumentacja. Otrzymujesz jedną fakturę miesięcznie i zero administracji. Twój zespół skupia się na realizacji zadań, a nie na biurokracji kadrowej." },
      { bold: "Potrzebujesz wykwalifikowanych specjalistów o 40–60% taniej niż na rynku macierzystym.", text: "Twój zespół w Danii, Niemczech czy Holandii jest drogi i trudny do skalowania. Polska oferuje ten sam poziom kompetencji – inżynierów, specjalistów finansowych, menedżerów operacyjnych – przy znacznie niższym całkowitym koszcie zatrudnienia. PEO daje Ci bezpośredni dostęp do polskich specjalistów bez kosztów lokalnej spółki, zespołu HR i infrastruktury do obsługi zgodności z przepisami. My zajmujemy się wszystkim. Ty zyskujesz ludzi i oszczędności." },
      { bold: "Masz polską spółkę, ale administracja HR wciąż pochłania Twój czas.", text: "Działasz już w Polsce, ale płace, umowy, deklaracje ZUS i zgodność z przepisami obsługujesz wewnętrznie, kosztem, który się nie opłaca. W modelu PEO możesz przekazać obsługę zatrudnienia Pomerico, nawet jeśli masz własną spółkę – zachowujesz strukturę prawną, a pozbywasz się obciążeń administracyjnych." },
    ],
  },
  tagline: {
    heading: "Zachowaj kontrolę nad zespołem. Zgodność z przepisami zostaw nam.",
    description: "Pomerico zajmuje się płacami, zgodnością z przepisami i administracją HR, dzięki czemu możesz zatrudniać i wdrażać pracowników w Polsce i całej Europie bez zakładania lokalnej spółki.",
  },
  process: {
    heading: "Proces współpracy",
    steps: [
      { number: "01.", heading: "Rozpoznanie i analiza potrzeb", description: "Zaczynamy od poznania Twojej organizacji. Analizujemy obecne procesy, możliwości zespołu, koszty i wyzwania operacyjne. Na tej podstawie wskazujemy obszary, w których outsourcing przyniesie największy zwrot z inwestycji (ROI)." },
      { number: "02.", heading: "Rekrutacja lub przeniesienie pracowników", description: "Ty wybierasz model. Rekrutacja – wyszukujemy i weryfikujemy kandydatów (bezpłatnie dla klientów PEO/EOR). Przeniesienie pracowników – Twoi obecni pracownicy formalnie przechodzą do Pomerico jako pracodawcy. Gwarantujemy co najmniej dwóch dobrze dopasowanych kandydatów na każde stanowisko (jeśli rekrutacja wchodzi w zakres usługi)." },
      { number: "03.", heading: "Formalności prawne i dokumentacja", description: "Pomerico przygotowuje umowy o pracę, parametry płacowe, klauzule poufności, ścieżki onboardingu i dokumentację dotyczącą zgodności z przepisami. Unikasz całej lokalnej biurokracji – w pełni bierzemy ją na siebie." },
      { number: "04.", heading: "Onboarding i rozpoczęcie zatrudnienia", description: "Zajmujemy się zgłoszeniem do systemu płacowego, uruchomieniem benefitów, wdrożeniem, administracją HR i zgodnością z lokalnymi przepisami. Nowy pracownik przechodzi sprawny onboarding z pomocą naszego zespołu HR." },
      { number: "05.", heading: "Codzienną pracą zarządzasz Ty", description: "Ty przydzielasz zadania, cele i obowiązki. My zarządzamy zatrudnieniem, motywacją, opieką HR, monitorowaniem dopasowania kulturowego, zwolnieniami lekarskimi, dokumentacją i bieżącym wsparciem." },
      { number: "06.", heading: "Stałe wsparcie i skalowanie", description: "Monitorujemy motywację, zaangażowanie i efektywność, dzięki czemu rotacja jest wyjątkowo niska. Skalowanie z 1 do 50 pracowników jest możliwe w kilka tygodni, w dowolnym momencie." },
    ],
  },
  testimonials: [
    {
      quote: "Pracowałem jako konsultant i mam o tej firmie wiele dobrego do powiedzenia. Podejście do pracowników było bardzo profesjonalne, a atmosfera w firmie – przyjazna i bardzo dobra. Duży nacisk kładziony jest na rozwój zawodowy, ale też osobisty. Menedżer Sebastian zawsze był pozytywnie nastawiony i zawsze znajdował czas, by pomóc albo porozmawiać o tym, co możemy robić lepiej i efektywniej.",
      author: "Olaf Langowski",
      role: "Konsultant",
    },
  ],
  caseStudySlugs: [
    "hedepy",
    "transformacja-hr-datumo",
    "country-sales-manager-kardex",
    "60-zatrudnien-1600-aplikacji",
  ],
};

export const faqItems: FAQItem[] = [
  {
    question: "Jak działa PEO w Pomerico?",
    answer: "<p>W modelu PEO pozostajesz formalnym pracodawcą, a my zajmujemy się HR, płacami, benefitami i zgodnością z przepisami. To idealne rozwiązanie, jeśli chcesz odciążyć się od administracji, zachowując pełną kontrolę menedżerską.</p>"
  },
  {
    question: "Jakie korzyści daje PEO w porównaniu z budową własnego działu HR?",
    answer: "<p>Zyskujesz dostęp do sprawdzonych systemów HR, dobrych praktyk i know-how w zakresie zgodności z przepisami – bez czasu i kosztów potrzebnych na budowę wewnętrznych struktur.</p>"
  },
  {
    question: "Dlaczego Pomerico to zaufany partner PEO?",
    answer: "<p>Bo nie tylko zarządzamy procesami – działamy jak część Twojego zespołu HR, wnosząc ponad 2500 udanych projektów i dziesięcioletnie doświadczenie w wielu branżach.</p>"
  },
];
