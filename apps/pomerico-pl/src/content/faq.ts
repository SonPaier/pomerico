import type { FAQItem } from "@pomerico/content";
import { faqItems as aiTransformationFaqItems } from "./services/ai-transformation";

export const faqHero = {
  heading: "Najczęściej zadawane pytania o outsourcing w Polsce",
  description:
    "Outsourcing, czyli outsourcing procesów biznesowych (BPO), polega na przekazaniu wybranych procesów do Pomerico – to my bierzemy pełną odpowiedzialność za ich realizację. Możesz powierzyć nam HR, płace, finanse, wsparcie IT, administrację, a nawet operacje sprzedażowe. Nasi klienci zyskują gotowe do działania zespoły i procesy bez konieczności budowania wewnętrznych działów.",
};

// Pierwsze 7 pytań z FAQ pomerico.com (pokazywane na stronie głównej).
// Pełna lista (strona /faq/): allFaqItems na końcu pliku.

export const faqItems: FAQItem[] = [
  {
    question: "Jakie modele współpracy są dostępne?",
    answer: `<p>W Pomerico oferujemy elastyczne modele współpracy dopasowane do skali Twojej działalności, rynku i etapu rozwoju. Możesz wybrać model, który daje Ci pełną kontrolę, albo taki, który całkowicie odciąża Twoje wewnętrzne zespoły.</p>
<p>Dostępne modele współpracy:</p>
<ul>
<li><strong>Outsourcing / BPO (Business Process Outsourcing)</strong> – przejmujemy całe procesy (HR, finanse, IT, back office) i prowadzimy je kompleksowo, z zespołem i menedżerem przypisanymi do Twojej firmy.</li>
<li><strong>Body leasing / staff augmentation</strong> – pracujesz bezpośrednio ze specjalistami przypisanymi do Twojej firmy, a Pomerico pozostaje ich formalnym pracodawcą i zajmuje się całą administracją.</li>
<li><strong>Employer of Record (EOR)</strong> – zatrudniamy pracowników w Twoim imieniu, zapewniając pełną zgodność z przepisami oraz obsługę płac, podatków i kadr (idealne rozwiązanie przy wejściu na rynek polski lub skalowaniu działalności za granicą).</li>
<li><strong>Rekrutacja w ramach outsourcingu</strong> – rekrutacja jest często wliczona i bezpłatna przy długoterminowej współpracy outsourcingowej.</li>
<li><strong>Doradztwo HR i biznesowe</strong> – strategiczne doradztwo w zakresie HR, struktury organizacyjnej, optymalizacji kosztów i skalowania działalności.</li>
</ul>
<p>Większość klientów łączy modele (np. EOR + BPO), aby osiągnąć maksymalną elastyczność i efektywność kosztową.</p>`,
  },
  {
    question: "Ile kosztuje outsourcing?",
    answer: `<p>Koszty zależą od zakresu i modelu współpracy. Oferujemy przejrzyste rozliczenia – zwykle stałą miesięczną opłatę za proces lub za pracownika, bez ukrytych kosztów.</p>
<p>Dzięki temu koszty są przewidywalne i łatwe do kontrolowania, a mogą być nawet o 33% niższe niż przy prowadzeniu procesów we własnym zakresie.</p>`,
  },
  {
    question: "Jakie modele rozliczeń mogę wybrać?",
    answer: `<p>Zaczynamy od konsultacji i audytu procesów, po których przygotowujemy dopasowaną ofertę i plan operacyjny. Dostępne modele:</p>
<ul>
<li><strong>EOR (Employer of Record)</strong> – formalnie zatrudniamy Twoich pracowników w Polsce</li>
<li><strong>PEO (Professional Employer Organization)</strong> – współzatrudnienie</li>
<li><strong>BPO (Business Process Outsourcing)</strong> – przejmujemy określone funkcje, takie jak HR, płace, finanse czy IT</li>
</ul>
<p>Każdy model jest elastyczny i dopasowany do struktury i celów Twojej firmy.</p>`,
  },
  {
    question: "Jak zapewniacie zgodność z przepisami i bezpieczeństwo danych?",
    answer:
      "Działamy zgodnie z rygorystycznymi standardami zgodności z przepisami, w tym z RODO, DORA oraz lokalnym prawem pracy i prawem podatkowym. Wszystkie procesy prowadzimy na podstawie umów NDA i SLA, stosując najwyższe standardy ochrony danych. Mamy na koncie zero kar za naruszenie przepisów i potwierdzone zaufanie międzynarodowych klientów z sektora finansowego i IT.",
  },
  {
    question: "Czym różni się outsourcing HR od PEO/HRO?",
    answer: `<ul>
<li><strong>Outsourcing HR:</strong> Pomerico w pełni przejmuje procesy HR (rekrutację, płace, administrację kadrową).</li>
<li><strong>PEO:</strong> Ty pozostajesz pracodawcą, a Pomerico zajmuje się administracją HR i zgodnością z przepisami.</li>
<li><strong>EOR:</strong> Pomerico staje się formalnym pracodawcą – idealne rozwiązanie przy wejściu na rynek.</li>
</ul>
<p>Pomagamy wybrać model dopasowany do Twoich potrzeb.</p>`,
  },
  {
    question: "Jak outsourcing wpływa na pracowników?",
    answer: `<p>Outsourcing nie stanowi zagrożenia dla pracowników – często wręcz zwiększa ich retencję.</p>
<p>Dzięki uporządkowanemu onboardingowi, przejrzystym procesom HR i programom rozwojowym rotacja w naszych zespołach outsourcingowych wynosi 0–7%, podczas gdy średnia rynkowa jest znacznie wyższa.</p>`,
  },
  {
    question: "Czy outsourcing może poprawić retencję talentów?",
    answer: `<p>Tak. Dzięki uporządkowanemu onboardingowi, jasnym ścieżkom kariery, systemom motywacyjnym i stałemu wsparciu HR nasze zespoły outsourcingowe konsekwentnie utrzymują niską rotację.</p>
<p>Właściwy dostawca powinien oferować doświadczenie, przejrzystość i udokumentowane wyniki. Ponad 2500 zrealizowanych projektów i 85% klientów współpracujących z nami długoterminowo sprawiają, że Pomerico jest strategicznym partnerem, a nie tylko dostawcą.</p>`,
  },
];

// Pozostałe pytania – wyświetlane tylko na stronie /faq.
const moreFaqItems: FAQItem[] = [
  {
    question: "Jak wybrać właściwego dostawcę usług outsourcingowych?",
    answer:
      "Właściwy dostawca powinien oferować doświadczenie, przejrzystość i udokumentowane wyniki. Ponad 2500 zrealizowanych projektów i 85% klientów współpracujących z nami długoterminowo sprawiają, że Pomerico działa nie tylko jako dostawca, ale jako strategiczny partner. Otrzymujesz własnego project managera, regularne raporty i w razie potrzeby bezpośredni dostęp do naszego zarządu.",
  },
  {
    question: "Jakie wsparcie otrzymam?",
    answer:
      "Otrzymujesz własnego project managera, regularne raporty i w razie potrzeby bezpośredni dostęp do naszego zarządu. Zapewniamy też opiekę HR, monitorowanie zaangażowania pracowników i bieżącą optymalizację procesów.",
  },
  {
    question: "Czy outsourcing sprawdzi się w małych firmach?",
    answer:
      "Tak. Wspieramy zarówno szybko rozwijające się startupy, jak i ugruntowane przedsiębiorstwa. Możesz zacząć od jednego specjalisty lub jednej funkcji i z czasem zwiększać skalę.",
  },
  {
    question: "Czy znaczenie outsourcingu będzie rosło?",
    answer:
      "Tak. Ponieważ firmy szukają efektywności, zgodności z przepisami i elastyczności, outsourcing stale zyskuje na znaczeniu – zwłaszcza w obszarach HR, IT i finansów. Pomerico już dziś pomaga klientom przejść na skalowalne modele, przygotowane na przyszłość.",
  },
  {
    question: "Jak szybko można rozpocząć współpracę?",
    answer:
      "W zależności od modelu outsourcing może ruszyć w ciągu kilku dni lub tygodni. Na przykład dla jednego z klientów zbudowaliśmy 25-osobowy zespół operacyjny w zaledwie 3 miesiące – dwa razy szybciej, niż planowano.",
  },
  {
    question: "Czy mogę zacząć od jednego specjalisty i rozbudować zespół później?",
    answer:
      "Oczywiście. Wielu naszych klientów zaczyna od jednego stanowiska lub jednej funkcji, a następnie stopniowo rozbudowuje je w większe zespoły. Nasze modele są w pełni skalowalne.",
  },
  {
    question: "Jakie błędy najczęściej popełnia się przy outsourcingu?",
    answer:
      "Najczęstsze błędy to wybór niewłaściwego modelu, słaba komunikacja i brak jasno określonych KPI. W Pomerico zapobiegamy tym zagrożeniom: na starcie przeprowadzamy audyt, ustalamy przejrzyste KPI i zapewniamy stałego opiekuna klienta.",
  },
  {
    question: "Jak uniknąć błędów przy outsourcingu?",
    answer: `<p>Włączamy naszych specjalistów w kulturę Twojej firmy i otwarcie komunikujemy się z Twoimi zespołami.</p>
<p>Prowadzimy uporządkowany onboarding: shadowing, szkolenia, dopasowanie kulturowe i jasne linie raportowania.</p>
<p>Pomerico to nie tylko wykonawca – jesteśmy Twoim strategicznym doradcą. Łączymy outsourcing z doradztwem, pomagając optymalizować koszty, usprawniać procesy i dopasowywać HR oraz finanse do celów biznesowych.</p>`,
  },
];

/** Pełna lista pytań (strona /faq/) – kolejność jak na pomerico.com. */
export const allFaqItems: FAQItem[] = [...faqItems, ...moreFaqItems];

// FAQ na stronie głównej: pierwsze pytanie, przed pytaniami ogólnymi.
export const homepageAiFaqItem: FAQItem = {
  question: "Czy pomagacie firmom korzystać z AI?",
  answer:
    "Tak, w finansach, HR i rekrutacji. Analizujemy proces, uzgadniamy jeden sposób pracy i prowadzimy pilotaż AI w Twoich systemach. Sami też na co dzień korzystamy z narzędzi Claude i ChatGPT.",
};

// Kategoria „Transformacja AI” na /faq/: pierwsze 5 pytań z /uslugi/transformacja-ai/, w identycznym brzmieniu.
export const aiTransformationFaqCategory: FAQItem[] = aiTransformationFaqItems.slice(0, 5);
