import Link from "next/link";
import Image from "next/image";
import type { CaseStudyCard } from "@pomerico/content";
import { SectionHeader } from "./SectionHeader";
import { ArrowRightIcon } from "./ArrowRightIcon";

export interface CaseStudyGridProps {
  cards: CaseStudyCard[];
  heading?: string;
  subtitle?: string;
  viewLabel?: string;
  tagline?: string;
  exploreLabel?: string;
  /** Tag shown when a card has no industry */
  defaultTag?: string;
  /** Path of the case studies listing; cards link to `${basePath}/${slug}${pathSuffix}` */
  basePath?: string;
  /** "/" on sites with trailing-slash URLs (pomerico.pl) */
  pathSuffix?: string;
}

export function CaseStudyGrid({
  cards,
  heading = "Case Studies —\nReal Results for Our Clients",
  subtitle = "Strategic excellence across international markets.",
  viewLabel = "View Case Study",
  tagline = "High-precision solutions for the modern corporate landscape.",
  exploreLabel = "Explore All Insights",
  defaultTag = "CASE STUDY",
  basePath = "/case-studies",
  pathSuffix = "",
}: CaseStudyGridProps) {
  return (
    <section className="bg-gray-bg py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header row */}
        <SectionHeader heading={heading} subtitle={subtitle} />

        {/* Cards grid — masonry-like with varying sizes */}
        <div className="grid gap-6 sm:grid-cols-2">
          {cards.map((cs, i) => {
            const tag =
              cs.industry?.split("/")[0].trim().toUpperCase() ?? defaultTag;
            const isLarge = i === 0 || i === 3;
            // Last card alone in its row — keep column width, center it
            const isOrphan = cards.length % 2 === 1 && i === cards.length - 1;
            return (
              <Link
                key={cs.slug}
                href={`${basePath}/${cs.slug}${pathSuffix}`}
                className={`group flex flex-col justify-between rounded-lg border border-dark/5 bg-white p-8 transition-all hover:border-primary-blue/20 ${
                  isLarge ? "sm:row-span-1" : ""
                } ${
                  isOrphan ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)]" : ""
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-block shrink-0 rounded-full border border-dark/10 px-3 py-1 font-ui text-[10px] font-semibold uppercase tracking-wider text-dark/70">
                      {tag}
                    </span>
                    {cs.image && (
                      <Image
                        src={cs.image}
                        alt={cs.title}
                        width={260}
                        height={52}
                        className="h-10 w-auto max-w-[50%] shrink object-contain mix-blend-multiply sm:h-14"
                      />
                    )}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-primary-blue group-hover:underline">
                    {cs.title}
                  </h3>
                  {cs.summary && (
                    <p className="mt-4 text-sm leading-relaxed text-dark/70">
                      {cs.summary}
                    </p>
                  )}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-ui text-sm font-semibold uppercase tracking-wider text-primary-red">
                  {viewLabel}
                  <ArrowRightIcon />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start gap-6 border-t border-dark/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm italic text-dark/50">
            {tagline}
          </p>
          <Link
            href={`${basePath}${pathSuffix}`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary-blue px-8 py-3.5 font-ui text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-blue/90"
          >
            {exploreLabel}
            <ArrowRightIcon stroke="white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
