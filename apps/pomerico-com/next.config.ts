import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    serverActions: {
      // Contact form accepts attachments (10 MB/file, 25 MB total in actions/contact.ts);
      // Next's default Server Action body limit is 1 MB and would reject them before validation.
      // Note: Vercel Functions still cap request bodies at 4.5 MB.
      bodySizeLimit: "26mb",
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pomerico.com",
      },
    ],
  },
  async redirects() {
    return [
      // Canonical host: www → apex (Vercel serves both hosts with 200 otherwise)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pomerico.com" }],
        destination: "https://pomerico.com/:path*",
        permanent: true,
      },
      // Service pages: flat → nested
      ...[
        "bpo-business-process-outsourcing",
        "finance-outsourcing-contracting",
        "peo-professional-employer-organization",
        "body-leasing-staff-augmentation",
        "hr-outsourcing-consulting",
        "eor-employer-of-record",
        "eor-on-site",
        "recruitment-services-rpo",
        "market-entry-in-poland",
        "business-consulting-tax-law",
        "nearshoring-in-poland",
      ].map((slug) => ({
        source: `/${slug}`,
        destination: `/services/${slug}`,
        permanent: true,
      })),

      // IT Contracting is switched off (Dec 2026), not deleted: the page files stay in the repo
      // as a draft. Temporary redirect so it can be brought back without fighting cached 301s.
      // To restore: remove these two entries, put the links back in navigation.ts, homepage.ts,
      // services/listing.ts, ServiceComparisonTable.tsx and the sitemap (see git history).
      ...["/it-contracting", "/services/it-contracting"].map((source) => ({
        source,
        destination: "/services/body-leasing-staff-augmentation",
        permanent: false,
      })),

      // Industry pages: flat → nested
      ...[
        "intralogistics",
        "banking-insurance",
        "information-technology",
        "manufacturing-industry",
        "shared-services-bpo",
      ].map((slug) => ({
        source: `/${slug}`,
        destination: `/industries/${slug}`,
        permanent: true,
      })),

      // Case study pages: flat → nested
      ...[
        "hedepys-seamless-launch-in-poland-with-pomerico",
        "comprehensive-hr-transformation-driving-growth",
        "recruiting-a-strategic-country-sales-manager-for-market-expansion",
        "60-hires-1600-applications-40000-people-reached",
        "how-we-secured-a-quality-control-expert-in-just-weeks",
        "building-a-multidisciplinary-maintenance-team-for-automated-warehousing",
        "cs-7-how-pomerico-ensured-a-successful-succession-and-hired-the-ideal-service-network-leader",
      ].map((slug) => ({
        source: `/${slug}`,
        destination: `/case-studies/${slug.replace("cs-7-", "")}`,
        permanent: true,
      })),

      // Blog posts: old slugs → new
      {
        source: "/7-factors",
        destination: "/blog/dora-vs-outsourcing",
        permanent: true,
      },
      {
        source: "/6-factors-thanks",
        destination: "/blog/how-to-hire-more-effectively",
        permanent: true,
      },
      {
        source: "/6-factors-2",
        destination: "/blog/how-to-hire-more-effectively",
        permanent: true,
      },
      // Duplicate blog posts → canonical
      ...["8-factors", "9-factors", "10-factors", "11-factors"].map((slug) => ({
        source: `/${slug}`,
        destination: "/blog/how-to-hire-more-effectively",
        permanent: true,
      })),

      // WP artifacts
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/single-industry-duplicated-ss",
        destination: "/case-studies",
        permanent: true,
      },
      { source: "/comments/feed", destination: "/blog", permanent: true },
      { source: "/feed", destination: "/blog", permanent: true },

      // Old WordPress URLs still reported as 404 in Search Console (export 4.12.2026)
      { source: "/offer", destination: "/services", permanent: true },
      { source: "/offer/hr-outsourcing-and-body-leasing", destination: "/services/hr-outsourcing-consulting", permanent: true },
      { source: "/offer/management-of-it-equipment", destination: "/services", permanent: true },
      { source: "/body-leasing-hr", destination: "/services/body-leasing-staff-augmentation", permanent: true },
      { source: "/for-job-seekers", destination: "/contact", permanent: true },
      { source: "/join-us", destination: "/contact", permanent: true },
      { source: "/contac", destination: "/contact", permanent: true },
      { source: "/our-projects", destination: "/case-studies", permanent: true },
      { source: "/realizacje_home", destination: "/case-studies", permanent: true },
      // Numbered case studies: /cs-3-<slug> → /case-studies/<slug>
      ...[
        "hedepys-seamless-launch-in-poland-with-pomerico",
        "comprehensive-hr-transformation-driving-growth",
        "recruiting-a-strategic-country-sales-manager-for-market-expansion",
        "60-hires-1600-applications-40000-people-reached",
        "how-we-secured-a-quality-control-expert-in-just-weeks",
        "building-a-multidisciplinary-maintenance-team-for-automated-warehousing",
        "how-pomerico-ensured-a-successful-succession-and-hired-the-ideal-service-network-leader",
      ].map((slug) => ({
        source: `/cs-:num(\\d+)-${slug}`,
        destination: `/case-studies/${slug}`,
        permanent: true,
      })),

      // Denmark pages: will move to pomerico.dk once that site exists. Until then a temporary
      // (non-permanent) redirect to BPO, so switching the target later is not blocked by caches.
      ...["outsourcing-denmark", "bpo-denmark", "nlt-denmark"].map((slug) => ({
        source: `/${slug}`,
        destination: "/services/bpo-business-process-outsourcing",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
