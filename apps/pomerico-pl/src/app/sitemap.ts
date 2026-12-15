import type { MetadataRoute } from "next";
import type { NavItem, NavLink } from "@pomerico/content";
import {
  mainNav,
  footerCompanyLinks,
  footerServiceLinks,
  footerIndustryLinks,
} from "@/content/navigation";

const baseUrl = "https://pomerico.pl";

// Blog posts and case studies – Polish slugs (see src/lib/routes.ts); URLs end with "/". Dates are the English publication dates, "DD/MM/YYYY".
// TODO: once src/content/blog/listing.ts and src/content/case-studies/listing.ts exist in
// this app, build these lists from them instead.
const blogPosts: { slug: string; date: string }[] = [
  { slug: "ai-act-w-hr-i-rekrutacji", date: "23/11/2026" },
  { slug: "jawnosc-wynagrodzen", date: "18/11/2026" },
  { slug: "dokumentacja-procesow-accounts-payable", date: "27/10/2026" },
  { slug: "onboarding-w-dziale-accounts-payable", date: "21/10/2026" },
  { slug: "polskie-ssc-a-oczekiwania-skandynawow", date: "13/10/2026" },
  { slug: "rekrutacja-do-zespolu-accounts-payable", date: "08/10/2026" },
  { slug: "czego-oczekuje-manager-finansow-w-ssc", date: "06/10/2026" },
  { slug: "zatrudnienie-pracownika-w-polsce-firma-zagraniczna", date: "30/09/2026" },
  { slug: "accounts-payable-pod-presja", date: "03/06/2026" },
  { slug: "jak-skuteczniej-rekrutowac", date: "24/02/2026" },
  { slug: "dora-a-outsourcing-finansow", date: "24/02/2026" },
];

const caseStudies = [
  "hedepy",
  "transformacja-hr-datumo",
  "zespol-utrzymania-ruchu-magazyn",
  "sukcesja-lidera-sieci-serwisowej",
  "ekspert-kontroli-jakosci",
  "60-zatrudnien-1600-aplikacji",
  "country-sales-manager-kardex",
];

/** "DD/MM/YYYY" → Date; undefined (no <lastmod>) on a malformed or out-of-range date. */
function parsePostDate(date: string): Date | undefined {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date);
  if (!match) return undefined;
  const [day, month, year] = match.slice(1).map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const roundTrips =
    parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
  return roundTrips ? parsed : undefined;
}

type Entry = MetadataRoute.Sitemap[number];

/** Priority and change frequency by path, as on pomerico.com. */
function pageEntry(path: string): Entry {
  const url = path === "/" ? `${baseUrl}/` : `${baseUrl}${path}`;
  if (path === "/") return { url, changeFrequency: "weekly", priority: 1 };
  if (path === "/o-nas/" || path === "/uslugi/") return { url, changeFrequency: "monthly", priority: 0.9 };
  if (path === "/realizacje/") return { url, changeFrequency: "weekly", priority: 0.8 };
  if (path === "/branze/" || path === "/kontakt/") return { url, changeFrequency: "monthly", priority: 0.8 };
  if (path === "/blog/") return { url, changeFrequency: "weekly", priority: 0.6 };
  if (path === "/faq/") return { url, changeFrequency: "monthly", priority: 0.5 };
  if (path === "/polityka-prywatnosci/" || path === "/klauzula-informacyjna/")
    return { url, changeFrequency: "yearly", priority: 0.2 };
  return { url, changeFrequency: "monthly", priority: 0.7 }; // service and industry pages
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Every page linked from the header and footer (deduplicated, in menu order).
  const navLinks: (NavItem | NavLink)[] = [
    ...mainNav.flatMap((item) => ("children" in item && item.children ? [item, ...item.children] : [item])),
    ...footerCompanyLinks,
    ...footerServiceLinks,
    ...footerIndustryLinks,
  ];
  const paths = [...new Set(navLinks.map((link) => link.href))];

  return [
    ...paths.map(pageEntry),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: parsePostDate(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...caseStudies.map((slug) => ({
      url: `${baseUrl}/realizacje/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
