import type { Metadata } from "next";
import { plAlternates } from "@/lib/routes";
import { withOgImage, blogPostOgImage } from "@/lib/og-image";
import { recruitingForAnAccountsPayableTeam } from "@/content/blog/recruiting-for-an-accounts-payable-team";
import { blogPosts } from "@/content/blog/listing";
import { plBlogPostLabels, plLocale, plSiteUrl } from "@/content/ui-labels";
import { BlogPostTemplate } from "@pomerico/ui";

const SLUG = "rekrutacja-do-zespolu-accounts-payable";
const TITLE = "Rekrutacja do zespołu Accounts Payable | Pomerico";
const DESCRIPTION =
  "Czego naprawdę szuka Accounts Payable Manager, rekrutując do zespołu Accounts Payable – dokładności, spokoju pod presją zamknięcia miesiąca, ciekawości liczb i uczciwości.";

export const metadata: Metadata = withOgImage({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: plAlternates("/blog/rekrutacja-do-zespolu-accounts-payable"),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
  },
}, blogPostOgImage(recruitingForAnAccountsPayableTeam));

export default function RecruitingForAnAccountsPayableTeamPage() {
  return (
    <BlogPostTemplate
      post={recruitingForAnAccountsPayableTeam}
      slug={SLUG}
      // Kategoria z listy wpisów (listing.ts), żeby była spójna z kartami na /blog.
      category={blogPosts.find((p) => p.slug === SLUG)?.category ?? "Finanse, Księgowość, Rekrutacja, Zarządzanie"}
      relatedPosts={blogPosts.filter((p) => p.slug !== SLUG)}
      labels={plBlogPostLabels}
      locale={plLocale}
      siteUrl={plSiteUrl}
    />
  );
}
