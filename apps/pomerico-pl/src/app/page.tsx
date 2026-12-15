import type { Metadata } from "next";
import { plAlternates } from "@/lib/routes";
import Link from "next/link";
import Image from "next/image";
import { CounterSection } from "@pomerico/ui/client";
import { ImageCarousel } from "@pomerico/ui/client";
import { TestimonialCarousel } from "@pomerico/ui/client";
import { Accordion } from "@pomerico/ui/client";
import { ArrowRightIcon, heroFadeMaskStyle } from "@pomerico/ui";
import { ServiceCardGrid } from "@pomerico/ui";
import { CaseStudyGrid } from "@pomerico/ui";
import { SectionHeader } from "@pomerico/ui";
import { faqItems, homepageAiFaqItem } from "@/content/faq";
import { counters, clientLogos } from "@/content/shared";
import {
  homepageServiceCards,
  whyPomericoCards,
  homepageTestimonials,
  mapImage,
} from "@/content/homepage";
import { homepageCaseStudyCards } from "@/content/case-studies";
import { plImageCarouselAriaLabels, plTestimonialCarouselProps } from "@/content/ui-labels";

// Title, description, H1 and the H2 sections below come from the migration plan (task #11136):
// the six phrases ranking today (BPO / outsourcing / agencja HR / agencja rekrutacyjna / RPO + Gdańsk)
// must stay in the title, description and H2s of the homepage.
const TITLE = "BPO, outsourcing i agencja rekrutacyjna Gdańsk | Pomerico";
const DESCRIPTION =
  "Pomerico z Gdańska: BPO, outsourcing finansów i HR, agencja HR i rekrutacyjna, RPO. Zespoły finansowe, specjaliści i automatyzacja procesów.";

/** One H2 per protected phrase, each linking to its service page. */
const PHRASE_SECTIONS = [
  {
    heading: "Outsourcing procesów biznesowych (BPO) w Gdańsku",
    text: "Przejmujemy wybrane procesy operacyjne – finanse, HR i administrację – i prowadzimy je z dedykowanym zespołem oraz uzgodnionymi KPI. Ty dostajesz gotowe rezultaty.",
    linkLabel: "BPO – outsourcing procesów biznesowych",
    href: "/uslugi/bpo/",
  },
  {
    heading: "Outsourcing finansów i księgowości",
    text: "Zespoły finansowe i księgowe, które przejmują rozrachunki, zamknięcie miesiąca, raportowanie i płace – z dbałością o zgodność z przepisami.",
    linkLabel: "Outsourcing finansów i księgowości",
    href: "/uslugi/outsourcing-finansow-i-ksiegowosci/",
  },
  {
    heading: "Agencja HR i outsourcing HR",
    text: "Strategiczne wsparcie HR – od rekrutacji, przez utrzymanie pracowników, po rozwój organizacji: audyty HR, matryce kompetencji i interim HR management.",
    linkLabel: "Outsourcing i doradztwo HR",
    href: "/oferta/hr-outsourcing/",
  },
  {
    heading: "Agencja rekrutacyjna i RPO",
    text: "Rekrutacja end-to-end prowadzona przez doświadczonych specjalistów: od sourcingu i selekcji po zatrudnienie, także Direct Search i Executive Search. Decyzję o kandydacie zawsze podejmuje człowiek.",
    linkLabel: "Agencja rekrutacyjna i RPO",
    href: "/oferta/agencja-rekrutacyjna/",
  },
  {
    heading: "Centra usług wspólnych (SSC)",
    text: "Obsadzamy i wspieramy centra usług wspólnych zespołami finansów, HR i obsługi klienta.",
    linkLabel: "Centra usług wspólnych (SSC)",
    href: "/branze/centra-uslug-wspolnych-ssc/",
  },
  {
    heading: "Transformacja AI",
    text: "Ocena gotowości na AI, mapowanie procesów i pilotaże w finansach, HR i rekrutacji. Korzystamy z AI w projektach dla klientów, za ich zgodą.",
    linkLabel: "Transformacja AI",
    href: "/uslugi/transformacja-ai/",
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: plAlternates("/"),
  openGraph: { title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[72vh] items-center overflow-hidden">
        <div className="absolute inset-0" style={heroFadeMaskStyle()}>
          <Image
            src="/images/pomerico-hero-background.webp"
            alt="Zespół biznesowy podczas spotkania przy stole konferencyjnym z laptopami i dokumentami w jasnym biurze"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary-blue/90" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 pb-44">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              <span className="inline-block h-5 w-1 rounded bg-primary-red" />
              Strategiczna doskonałość w BPO
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white lg:text-6xl">
              Partner BPO i outsourcingu z Gdańska: finanse, HR i rekrutacja
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              Z Gdańska dostarczamy precyzyjnie dopracowane rozwiązania w zakresie
              outsourcingu finansów i procesów biznesowych (BPO). Łączymy globalną
              skalę z lokalną, polską wiedzą ekspercką dla wiodących przedsiębiorstw
              na świecie.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/kontakt/#book-consultation"
                className="inline-flex items-center gap-2 rounded bg-primary-red px-8 py-4 font-ui text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-red/90"
              >
                Umów konsultację
              </Link>
              <Link
                href="/uslugi/"
                className="inline-flex items-center gap-2 rounded border border-white px-8 py-4 font-ui text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
              >
                Nasze kompetencje
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Logotypy klientów */}
      <section id="client-logos" className="py-10 scroll-mt-4">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-6 text-center font-ui text-xs font-semibold uppercase tracking-[0.2em] text-dark/60">
            Zaufali nam światowi liderzy branż
          </h2>
          <ImageCarousel images={clientLogos} ariaLabels={plImageCarouselAriaLabels} />
        </div>
      </section>

      {/* W czym się specjalizujemy */}
      <section className="bg-gray-bg py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            heading="W czym się specjalizujemy?"
            subtitle="Kompleksowe rozwiązania outsourcingowe na każdą potrzebę biznesową."
          />
          <ServiceCardGrid cards={homepageServiceCards} linkLabel="Dowiedz się więcej" />
          <div className="mt-10 text-center">
            <Link
              href="/uslugi/"
              className="inline-flex items-center gap-2 rounded border border-primary-blue px-8 py-3 font-ui text-sm font-semibold uppercase tracking-wider text-primary-blue transition-colors hover:bg-primary-blue hover:text-white"
            >
              Zobacz wszystkie usługi
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Usługi Pomerico w Gdańsku – sekcje H2 z chronionymi frazami (plan migracji) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center font-ui text-xs font-semibold uppercase tracking-[0.2em] text-primary-red">
            Pomerico w Gdańsku
          </p>
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PHRASE_SECTIONS.map((s) => (
              <div key={s.href}>
                <h2 className="font-heading text-xl font-bold text-primary-blue">{s.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">{s.text}</p>
                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center gap-2 font-ui text-sm font-semibold text-primary-blue hover:underline"
                >
                  {s.linkLabel}
                  <ArrowRightIcon />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opinie */}
      <TestimonialCarousel
        testimonials={homepageTestimonials}
        {...plTestimonialCarouselProps}
      />

      {/* Liczniki */}
      <section className="bg-primary-blue py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold">
                Zaufanie na całym świecie
              </h2>
              <CounterSection items={counters} variant="dark" decimalSeparator="," />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/images/pomerico-client-logos-banner.png"
                alt="Logotypy klientów Pomerico, m.in. Winora, Thai Union, Sonac i Kardex"
                width={1024}
                height={296}
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) calc(50vw - 40px), calc(100vw - 48px)"
                className="max-w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Image
            src={mapImage}
            alt="Mapa świata z krajami, w których działa Pomerico: Ameryka Północna, Europa, Indie, Azja Południowo-Wschodnia i Australia"
            width={960}
            height={480}
            sizes="(min-width: 1248px) 960px, calc(80vw - 40px)"
            className="mx-auto max-w-[80%]"
          />
        </div>
      </section>

      {/* Dlaczego klienci zostają z nami */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-primary-red">
              Wyjątkowe kompetencje
            </p>
            <h2 className="font-heading mt-4 text-3xl font-bold text-primary-blue lg:text-5xl">
              Dlaczego większość klientów zostaje z nami na lata?
            </h2>
            <p className="mt-4 text-base text-dark/70">
              Tworzymy operacyjny fundament, dzięki któremu globalne
              przedsiębiorstwa skalują się bez przeszkód – łącząc doskonałość
              techniczną ze strategicznym myśleniem.
            </p>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {whyPomericoCards.map((card, i) => (
              <div key={i}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/5">
                  <Image
                    src={card.icon}
                    alt={card.heading}
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <h3 className="font-heading text-base font-bold text-dark">
                  {card.heading}
                  <span className="ml-1 inline-block h-2 w-2 rounded-full bg-primary-red" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dark/70">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <CaseStudyGrid
        cards={homepageCaseStudyCards}
        heading={"Case studies –\nrealne wyniki naszych klientów"}
        subtitle="Strategiczna doskonałość na rynkach międzynarodowych."
        viewLabel="Zobacz case study"
        tagline="Precyzyjne rozwiązania dla nowoczesnego biznesu."
        exploreLabel="Zobacz wszystkie realizacje"
        basePath="/realizacje"
        pathSuffix="/"
        defaultTag="CASE STUDY"
      />

      {/* FAQ */}
      <section className="relative overflow-hidden py-20 bg-gray-bg">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(54, 85, 158, 0.015) 40px,
              rgba(54, 85, 158, 0.015) 41px
            )`,
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-primary-red">
              Masz pytania?
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-dark lg:text-4xl">
              Najczęściej zadawane pytania
            </h2>
          </div>
          <Accordion items={[homepageAiFaqItem, ...faqItems]} defaultOpen={0} />
          <div className="mt-8 text-center">
            <Link
              href="/faq/"
              className="inline-flex items-center gap-2 font-ui text-sm font-semibold text-primary-blue hover:underline"
            >
              Zobacz wszystkie pytania
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
