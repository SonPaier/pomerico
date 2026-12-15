import type { BlogPostCard } from "@pomerico/content";

export type { BlogPostCard };

export const blogPosts: BlogPostCard[] = [
  {
    slug: "ai-act-in-hr-and-recruitment",
    title:
      "AI Act in HR and Recruitment: What Is Allowed Today and What Is Not",
    description:
      "AI Act in HR: emotion recognition is already prohibited, CV screening becomes high-risk from 2 December 2027, and the GDPR applies now. Where to start.",
    image: "/images/ai-act-in-hr-and-recruitment-featured.webp",
    date: "23/11/2026",
    author: "Sebastian Kunc & Olga Zabieglik",
    category: "HR Outsourcing, Recruitment, Compliance",
  },
  {
    slug: "pay-transparency-before-the-act-enters-into-force",
    title:
      "Pay transparency: the act is not here yet, but the obligations already are. What do you need to do before it enters into force?",
    description:
      "The Polish pay transparency act is not in force yet, but some obligations already apply. Where to start: job descriptions, job evaluation, pay grades.",
    image: "/images/pay-transparency-before-the-act-enters-into-force.webp",
    date: "18/11/2026",
    author: "Sebastian Kunc & Olga Zabieglik",
    category: "HR Outsourcing, Compliance, Management",
  },
  {
    slug: "accounts-payable-process-documentation",
    title:
      "Accounts Payable Process Documentation: Why a Good AP Procedure Is Worth Its Weight in Gold",
    description:
      "How to document Accounts Payable processes: write for first-timers, cover the exceptions, keep it short, organise supporting documents and stay SOX-ready.",
    image: "/images/accounts-payable-process-documentation.webp",
    date: "27/10/2026",
    author: "Joanna Włodarczyk",
    category: "Finance, Accounts Payable, Process Documentation",
  },
  {
    slug: "accounts-payable-onboarding-mistakes",
    title:
      "Accounts Payable Onboarding: 7 Mistakes to Avoid in a New Team Member's First Weeks",
    description:
      "The 7 most common Accounts Payable onboarding mistakes – and what works instead: a mentor, a day-by-day plan, an access checklist and weekly check-ins.",
    image: "/images/accounts-payable-onboarding-mistakes.webp",
    date: "21/10/2026",
    author: "Joanna Włodarczyk",
    category: "Finance, Accounts Payable, Onboarding",
  },
  {
    slug: "polish-sscs-and-scandinavian-expectations",
    title:
      "Polish SSCs and Scandinavian Expectations – Why Culture Matters More Than the EUR/PLN Exchange Rate",
    description:
      "Why culture, not the EUR/PLN exchange rate, decides whether Polish SSCs and Scandinavian companies build a lasting partnership - feedback, deadlines, initiative.",
    image: "/images/polish-sscs-and-scandinavian-expectations-featured.webp",
    date: "13/10/2026",
    author: "Wiktoria Wierzbicka",
    category: "Finance, BPO, Shared Services",
  },
  {
    slug: "recruiting-for-an-accounts-payable-team",
    title:
      "Recruitment in Accounts Payable",
    description:
      "What an Accounts Payable Manager really looks for when recruiting for an Accounts Payable team — accuracy, calm under month-end pressure, curiosity about numbers and integrity.",
    image: "/images/recruiting-for-an-accounts-payable-team.webp",
    date: "08/10/2026",
    author: "Joanna Włodarczyk",
    category: "Finance, Accounting, Recruitment, Management",
  },
  {
    slug: "what-an-ssc-finance-manager-really-wants-to-hear",
    title:
      "What an SSC Finance Manager Really Wants to Hear From an Outsourcing Partner (and What They Don’t)",
    description:
      "What SSC, BSC and GBS finance managers don't want to hear from outsourcing partners - and what really gets their attention: structure, low disruption, risk.",
    image: "/images/what-an-ssc-finance-manager-really-wants-to-hear.webp",
    date: "06/10/2026",
    author: "Wiktoria Wierzbicka",
    category: "Finance, BPO, Shared Services",
  },
  {
    slug: "hiring-in-poland",
    title:
      "Want to Hire Someone in Poland? Here's What You Need to Do Before You Sign the Contract",
    description:
      "Subsidiary, branch, direct employment or EOR? What a foreign company must know about ZUS, payroll, taxes and the B2B trap before hiring someone in Poland.",
    image: "/images/hiring-in-poland.webp",
    date: "30/09/2026",
    author: "Wiktoria Wierzbicka & Sebastian Kunc",
    category: "HR Outsourcing, EOR, Compliance",
  },
  {
    slug: "accounts-payable-under-pressure",
    title:
      "Accounts Payable Under Pressure: A Leader's Perspective on Operational Resilience in Finance",
    description:
      "How AP leaders manage operational resilience — from team capacity challenges to BPO, nearshoring and finance outsourcing in Poland.",
    image: "/images/accounts-payable-under-pressure.webp",
    date: "03/06/2026",
    author: "Joanna Włodarczyk",
    category: "Finance, BPO, Accounting, Management",
  },
  {
    slug: "how-to-hire-more-effectively",
    title: "How to Hire More Effectively",
    description:
      "Practical strategies for more effective hiring – from defining roles and sourcing candidates to onboarding and retention. Expert HR advice from Pomerico Group.",
    image: "/images/pomerico-hero-background.webp",
    date: "24/02/2026",
    author: "Sebastian Kunc",
    category: "Recruitment & HR",
  },
  {
    slug: "dora-vs-outsourcing",
    title:
      "DORA and Financial Outsourcing: What You Really Need to Know Before Signing Your Next Contract",
    description:
      "DORA doesn't end financial outsourcing — it changes the conditions. A practical guide for CFOs and COOs on contracts, risks and safe BPO in the regulated world.",
    image: "/images/dora-compliance-outsourcing-article.webp",
    date: "24/02/2026",
    author: "Wiktoria Wierzbicka",
    category: "Compliance & Regulations",
  },
];

/** Words of a post's category line, e.g. "Finance, BPO, Shared Services" -> finance, bpo, shared, services. */
function categoryWords(category: string | undefined): Set<string> {
  return new Set((category ?? "").toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 1 && w !== "and"));
}

/** The `count` posts sharing the most category words with `slug` (newest first on ties) for "More Articles". */
export function relatedBlogPosts(slug: string, count = 4): BlogPostCard[] {
  const current = blogPosts.find((p) => p.slug === slug);
  const words = categoryWords(current?.category);
  return blogPosts
    .filter((p) => p.slug !== slug)
    .map((p, index) => ({ p, index, score: [...categoryWords(p.category)].filter((w) => words.has(w)).length }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count)
    .map(({ p }) => p);
}
