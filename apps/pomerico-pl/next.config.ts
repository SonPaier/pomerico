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
      // Old WordPress pomerico.pl URLs → new pages (approved map: docs/seo-migracja/stare-adresy.csv).
      // Never remove these: external links and bookmarks to the old URLs live on for years.
      { source: "/oferta/oferta-dla-biznesu", destination: "/oferta/", permanent: true },
      { source: "/oferta/agencja-rekrutacyjna-it", destination: "/oferta/agencja-rekrutacyjna/", permanent: true },
      { source: "/oferta/zarzadzanie-sprzetem-it", destination: "/oferta/", permanent: true },
      { source: "/oferta/klient-indywidualny", destination: "/oferta/", permanent: true },
      { source: "/dolacz-do-nas", destination: "/kontakt/", permanent: true },
      { source: "/znajdz-prace", destination: "/kontakt/", permanent: true },
      { source: "/realizacje_home/hedepy", destination: "/realizacje/hedepy/", permanent: true },
      { source: "/realizacje_home/:slug*", destination: "/realizacje/", permanent: true },
      { source: "/category/:slug*", destination: "/blog/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // WordPress template test posts ("Lorem Ipsum", 2022, no traffic): answer 410 Gone.
      { source: "/dzien-dobry-:n(1|2|3|4)", destination: "/api/gone" },
    ];
  },
};

export default nextConfig;
