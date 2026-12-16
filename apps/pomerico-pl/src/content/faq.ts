import type { FAQItem } from "@pomerico/content";
import { faqItems as aiTransformationFaqItems } from "./services/ai-transformation";

export const faqHero = {
  heading: "Najczęściej zadawane pytania o outsourcing w Polsce",
  description:
    "W outsourcingu procesów biznesowych (BPO) przekazujesz wybrane procesy do Pomerico, a my bierzemy pełną odpowiedzialność za ich prowadzenie. Możesz powierzyć nam HR, płace, finanse, wsparcie IT, administrację, a nawet operacje sprzedażowe. Dostajesz gotowe zespoły i procesy bez budowania własnych działów.",
};

// Pierwsze 7 pytań z FAQ pomerico.com (pokazywane na stronie głównej).
// Pełna lista (strona /faq/): allFaqItems na końcu pliku.

export const faqItems: FAQItem[] = [
  {
    question: "Jakie modele współpracy są dostępne?",
    answer: `<p>Model współpracy dobieramy do wielkości firmy, rynku i etapu rozwoju. Możesz zachować pełną kontrolę albo całkowicie odciążyć własne zespoły.</p>
<p>Dostępne modele współpracy:</p>
<ul>
<li><strong>Outsourcing / BPO (Business Process Outsourcing)</strong> – przejmujemy całe procesy (HR, finanse, IT, back office) i prowadzimy je od początku do końca, ze stałym zespołem i managerem przypisanym do Twojej firmy.</li>
<li><strong>Body leasing / staff augmentation</strong> – pracujesz bezpośrednio ze specjalistami przypisanymi do Twojej firmy, a Pomerico jest ich formalnym pracodawcą i zajmuje się całą administracją.</li>
<li><strong>Employer of Record (EOR)</strong> – zatrudniamy pracowników w Twoim imieniu, w pełni zgodnie z przepisami, i zajmujemy się płacami, podatkami i kadrami (sprawdza się przy wejściu na rynek polski lub rozwoju za granicą).</li>
<li><strong>Rekrutacja w ramach outsourcingu</strong> – rekrutacja jest często wliczona i bezpłatna przy długoterminowej współpracy outsourcingowej.</li>
<li><strong>Doradztwo HR i biznesowe</strong> – strategiczne doradztwo dotyczące HR, struktury organizacyjnej, obniżania kosztów i wzrostu firmy.</li>
</ul>
<p>Większość klientów łączy modele (np. EOR + BPO), żeby mieć jak największą elastyczność i jak najniższe koszty.</p>`,
  },
  {
    question: "Ile kosztuje outsourcing?",
    answer: `<p>Koszty zależą od zakresu i modelu współpracy. Oferujemy przejrzyste rozliczenia – zwykle stałą miesięczną opłatę za proces lub za pracownika, bez ukrytych kosztów.</p>
<p>Koszty są przewidywalne i pod kontrolą, a mogą być nawet o 33% niższe niż przy prowadzeniu procesów we własnym zakresie.</p>`,
  },
  {
    question: "Jakie modele rozliczeń mogę wybrać?",
    answer: `<p>Zaczynamy od konsultacji i audytu procesów, po których przygotowujemy dopasowaną ofertę i plan operacyjny. Dostępne modele:</p>
<ul>
<li><strong>EOR (Employer of Record)</strong> – formalnie zatrudniamy Twoich pracowników w Polsce</li>
<li><strong>PEO (Professional Employer Organization)</strong> – współzatrudnienie</li>
<li><strong>BPO (Business Process Outsourcing)</strong> – przejmujemy określone funkcje, takie jak HR, płace, finanse czy IT</li>
</ul>
<p>Każdy model dopasowujemy do struktury i celów Twojej firmy.</p>`,
  },
  {
    question: "Jak zapewniacie zgodność z przepisami i bezpieczeństwo danych?",
    answer:
      "Przestrzegamy rygorystycznych standardów compliance, w tym RODO, DORA oraz lokalnego prawa pracy i prawa podatkowego. Wszystkie procesy prowadzimy na podstawie umów NDA i SLA i stosujemy najwyższe standardy ochrony danych. Nie otrzymaliśmy dotąd żadnej kary za naruszenie przepisów, a zaufali nam międzynarodowi klienci z branży finansowej i IT.",
  },
  {
    question: "Czym różni się outsourcing HR od PEO/HRO?",
    answer: `<ul>
<li><strong>Outsourcing HR:</strong> Pomerico w pełni przejmuje procesy HR (rekrutację, płace, administrację kadrową).</li>
<li><strong>PEO:</strong> Ty pozostajesz pracodawcą, a Pomerico zajmuje się administracją HR i zgodnością z przepisami.</li>
<li><strong>EOR:</strong> Pomerico staje się formalnym pracodawcą – idealne rozwiązanie przy wejściu na rynek.</li>
</ul>
<p>Pomożemy Ci wybrać model, który najlepiej pasuje do Twojej sytuacji.</p>`,
  },
  {
    question: "Jak outsourcing wpływa na pracowników?",
    answer: `<p>Outsourcing nie jest zagrożeniem dla pracowników. Często sprawia wręcz, że zostają w firmie dłużej.</p>
<p>Dzięki uporządkowanemu onboardingowi, przejrzystym procesom HR i programom rozwojowym rotacja w naszych zespołach outsourcingowych wynosi 0–7%, znacznie poniżej średniej rynkowej.</p>`,
  },
  {
    question: "Czy outsourcing może poprawić retencję talentów?",
    answer: `<p>Tak. Dzięki uporządkowanemu onboardingowi, jasnym ścieżkom kariery, systemom motywacyjnym i stałemu wsparciu HR rotacja w naszych zespołach outsourcingowych jest stale niska.</p>
<p>Właściwy dostawca powinien oferować doświadczenie, przejrzystość i udokumentowane wyniki. Ponad 2500 zrealizowanych projektów i 85% klientów współpracujących z nami długoterminowo sprawiają, że Pomerico jest strategicznym partnerem, a nie tylko dostawcą.</p>`,
  },
];

// Pozostałe pytania – wyświetlane tylko na stronie /faq.
const moreFaqItems: FAQItem[] = [
  {
    question: "Jak wybrać właściwego dostawcę usług outsourcingowych?",
    answer:
      "Właściwy dostawca powinien oferować doświadczenie, przejrzystość i udokumentowane wyniki. Ponad 2500 zrealizowanych projektów i 85% klientów współpracujących z nami długoterminowo sprawiają, że Pomerico jest nie tylko dostawcą, ale strategicznym partnerem. Masz swojego project managera, regularne raporty i w razie potrzeby bezpośredni kontakt z naszym zarządem.",
  },
  {
    question: "Jakie wsparcie otrzymam?",
    answer:
      "Masz swojego project managera, regularne raporty i w razie potrzeby bezpośredni kontakt z naszym zarządem. Do tego dochodzi opieka HR, sprawdzanie zaangażowania pracowników i stałe usprawnianie procesów.",
  },
  {
    question: "Czy outsourcing sprawdzi się w małej firmie?",
    answer:
      "Tak. Wspieramy zarówno szybko rosnące startupy, jak i duże, ugruntowane przedsiębiorstwa. Możesz zacząć od jednego specjalisty lub jednej funkcji i stopniowo zwiększać skalę.",
  },
  {
    question: "Czy znaczenie outsourcingu będzie rosło?",
    answer:
      "Tak. Firmy szukają efektywności, zgodności z przepisami i elastyczności, dlatego outsourcing zyskuje na znaczeniu – zwłaszcza w obszarach HR, IT i finansów. Pomerico już dziś pomaga klientom przejść na modele, które łatwo rozbudować i które sprawdzą się w przyszłości.",
  },
  {
    question: "Jak szybko można rozpocząć współpracę?",
    answer:
      "W zależności od modelu outsourcing może ruszyć w ciągu kilku dni lub tygodni. Przykładowo, dla jednego z klientów zbudowaliśmy 25-osobowy zespół operacyjny w zaledwie 3 miesiące – dwa razy szybciej, niż zakładał plan.",
  },
  {
    question: "Czy mogę zacząć od jednego specjalisty i rozbudować zespół później?",
    answer:
      "Oczywiście. Wielu naszych klientów zaczyna od jednego stanowiska lub jednej funkcji, a następnie stopniowo rozbudowuje zespół. Nasze modele są w pełni skalowalne.",
  },
  {
    question: "Jakie błędy najczęściej popełnia się przy outsourcingu?",
    answer:
      "Najczęstsze błędy to wybór niewłaściwego modelu, słaba komunikacja i brak jasno określonych KPI. W Pomerico ograniczamy to ryzyko: zaczynamy od audytu, ustalamy przejrzyste KPI, a każdy klient ma stałego opiekuna.",
  },
  {
    question: "Jak uniknąć błędów przy outsourcingu?",
    answer: `<p>Wprowadzamy naszych specjalistów w kulturę Twojej firmy i otwarcie rozmawiamy z Twoimi zespołami.</p>
<p>Prowadzimy uporządkowany onboarding: shadowing, szkolenia, dopasowanie kulturowe i jasne linie raportowania.</p>
<p>Nie jesteśmy tylko wykonawcą, ale też doradcą. Łączymy outsourcing z doradztwem: pomagamy obniżać koszty, usprawniać procesy i dopasować HR i finanse do celów biznesowych.</p>`,
  },
];

/** Pełna lista pytań (strona /faq/) – kolejność jak na pomerico.com. */
export const allFaqItems: FAQItem[] = [...faqItems, ...moreFaqItems];

// FAQ na stronie głównej: pierwsze pytanie, przed pytaniami ogólnymi.
export const homepageAiFaqItem: FAQItem = {
  question: "Czy pomagacie firmom korzystać z AI?",
  answer:
    "Tak, w finansach, HR i rekrutacji. Przeglądamy proces, uzgadniamy jeden sposób pracy i prowadzimy pilotaż AI w Twoich systemach. Sami też na co dzień korzystamy z narzędzi Claude i ChatGPT.",
};

// Kategoria „Transformacja AI” na /faq/: pierwsze 5 pytań z /uslugi/transformacja-ai/, w identycznym brzmieniu.
export const aiTransformationFaqCategory: FAQItem[] = aiTransformationFaqItems.slice(0, 5);
