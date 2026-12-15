import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // URLs end with "/" like on the old WordPress pomerico.pl (/o-nas/, /kontakt/…),
  // so indexed addresses stay identical after the migration. /o-nas → /o-nas/ (308).
  trailingSlash: true,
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
    // 90 is used by blog images (BlogPostTemplate), see the image standard in AGENTS.md.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // Canonical host: www → apex
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pomerico.pl" }],
        destination: "https://pomerico.pl/:path*",
        permanent: true,
      },
      // Old WordPress pomerico.pl URLs → new pages, as in the migration prompt and plan (task #11136)
      // and docs/seo-migracja/stare-adresy.csv. Each goes straight to its final page: no chains,
      // nothing to the homepage. Never remove these: external links and bookmarks live on for years.
      { source: "/oferta", destination: "/uslugi/", permanent: true },
      { source: "/oferta/oferta-dla-biznesu", destination: "/uslugi/", permanent: true },
      { source: "/oferta/agencja-rekrutacyjna-it", destination: "/oferta/agencja-rekrutacyjna/", permanent: true },
      // TODO: the plan keeps /oferta/zarzadzanie-sprzetem-it/ as its own page (IT equipment handling
      // as part of BPO). Until its Polish text is approved, it points to the BPO page.
      { source: "/oferta/zarzadzanie-sprzetem-it", destination: "/uslugi/bpo/", permanent: true },
      { source: "/oferta/klient-indywidualny", destination: "/o-nas/", permanent: true },
      { source: "/dolacz-do-nas", destination: "/o-nas/", permanent: true },
      { source: "/znajdz-prace", destination: "/o-nas/", permanent: true },
      { source: "/realizacje_home/hedepy", destination: "/realizacje/hedepy/", permanent: true },
      // Z Wieży Dentysta, Joong Won, Schafer: no such case study on the new site, so the list page.
      { source: "/realizacje_home/:slug*", destination: "/realizacje/", permanent: true },
      // WordPress leftovers: feeds, its sitemaps and ?p=<id> post links.
      { source: "/feed/:path*", destination: "/blog/", permanent: true },
      { source: "/comments/feed/:path*", destination: "/blog/", permanent: true },
      { source: "/sitemap.rss", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/:type(post|page|category)-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/", has: [{ type: "query", key: "p" }], destination: "/blog/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Answer 410 Gone (removed on purpose): WordPress template test posts ("Lorem Ipsum", 2022,
      // no traffic) and the three empty blog categories.
      { source: "/dzien-dobry-:n(1|2|3|4)", destination: "/api/gone" },
      { source: "/category/:slug*", destination: "/api/gone" },
    ];
  },
};

export default nextConfig;
