import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "business-consulting-tax-law",
  title: "Business Consulting / Tax & Law",
  metaDescription:
    "Navigate Polish regulations with confidence. We secure your legal, tax and operational compliance \u2013 so you can scale safely.",
  hero: {
    heading: "Business Consulting / Tax & Law in Poland",
    description:
      "<p><b>Navigate Polish regulations with confidence. We secure your legal, tax and operational compliance \u2013 so you can scale safely.</b></p><p>Pomerico provides comprehensive business, tax and legal consulting for companies operating in Poland or entering the Polish market.<br/>We combine legal expertise, operational consulting and HR/payroll compliance to ensure your business runs smoothly, safely and cost-effectively-no matter its size or stage of growth.<br/>Whether you need legal oversight, tax clarity, entity setup, operational guidance or regulatory risk management, our experts guide you through every step.</p>",
    iconList: [
      { bold: "Effortless compliance management -", text: "Pomerico takes care of all legal, tax, and operational matters, including HR/payroll compliance, so your team can focus on growing the business." },
      { bold: "Accelerated market entry -", text: "Our proven processes and expert consulting allow you to launch operations in Poland quickly and scale without delays, avoiding risks related to registration, taxes, and compliance." },
      { bold: "Guaranteed operational security -", text: "With comprehensive support and continuous expert guidance, your operations remain fully compliant, with no risk of sanctions or operational interruptions." },
    ],
    trustImage: "/images/pomerico-trusted-partner-badges.svg",
  },
  benefits: [
    { icon: "/images/icon-gears-process-optimization.png", heading: "Legal Advisory (Poland / EU)", description: "Employment contracts & documentation, labour law compliance, GDPR & data security, internal regulations & policies, dispute prevention & risk mitigation, legal frameworks: B2B / UoP / EOR / PEO." },
    { icon: "/images/icon-chart-growth-scalability.png", heading: "Business & Operational Consulting", description: "Market entry strategy & entity setup, process optimisation (HR, payroll, finance), compliance audits, operational risk assessment, onboarding & documentation workflows, restructuring and scaling support." },
    { icon: "/images/icon-folders-document-management.png", heading: "Tax & Payroll Advisory", description: "Payroll compliance & calculation models, taxes, ZUS, benefits & allowances, tax optimisation for employees & contractors, cross-border payroll support, cost simulations for hiring or entity setup." },
  ],
  targetAudience: {
    heading: "Recognise your situation?",
    description: "We work best with companies at a specific inflection point - where the cost of getting compliance wrong is higher than the cost of getting expert help.",
    items: [
      { bold: "Entering Poland", text: "Entity vs EOR, tax structure, first employment contracts, regulatory obligations - we map everything before you commit." },
      { bold: "Scaling fast", text: "We audit your current setup, fix compliance gaps and build the legal and HR framework that scales with you - not against you." },
      { bold: "Restructuring", text: "Requiring legal structure, HR frameworks, internal documentation and risk-free processes." },
    ],
  },
  tagline: {
    heading: "Not sure where to start? Tell us your situation.",
    description: "No forms. No commitment. Just a straight answer from someone who knows Polish compliance.",
  },
  process: {
    heading: "Cooperation Process",
    steps: [
      { number: "01.", heading: "Analysis & Diagnosis", description: "We analyse your business model, current risks, documentation, payroll structures and regulatory requirements. You receive a clear roadmap with priorities and recommendations." },
      { number: "02.", heading: "Advisory Model Setup", description: "Choose the right scope: ongoing legal & tax support, consulting blocks, project-based compliance work (audits, policies, transitions), support during market entry or restructuring." },
      { number: "03.", heading: "Documentation & Compliance Implementation", description: "We prepare or update: contracts, annexes, regulations, policies, GDPR documentation, payroll structures, HR administrative workflows, operational processes." },
      { number: "04.", heading: "Ongoing Support & Expert Guidance", description: "We monitor legal changes, manage compliance, advise on employment decisions and support daily operations." },
      { number: "05.", heading: "Scaling & Risk Management", description: "As your company grows, we update frameworks, documentation, tax models and HR processes to keep your organisation safe and efficient." },
    ],
  },
  details: {
    heading: "Three areas. Every compliance question covered.",
    subheading: "Whether you\u2019re entering Poland for the first time, scaling fast, or restructuring - we cover the legal, tax and operational complexity so your team doesn\u2019t have to.",
    cards: [
      { icon: "/images/icon-gears-process-optimization.png", heading: "Legal Advisory (Poland / EU)", description: "Not sure if your hiring model is legally compliant? We review your contracts, B2B structures and employment documentation - and flag risks before they become problems. Employment contracts & documentation, labour law compliance, GDPR & data security, internal regulations & policies, dispute prevention & risk mitigation, legal frameworks: B2B / UoP / EOR / PEO." },
      { icon: "/images/icon-chart-growth-scalability.png", heading: "Business & Operational Consulting", description: "Planning to open a Polish entity but not sure which legal form makes sense for your structure? We map the options, run the numbers and guide you through registration. Market entry strategy & entity setup, process optimisation (HR, payroll, finance), compliance audits, operational risk assessment, onboarding & documentation workflows, restructuring and scaling support." },
      { icon: "/images/icon-folders-document-management.png", heading: "Tax & Payroll Advisory", description: "Hiring specialists in Poland and wondering how to structure it cost-effectively? We run full cost simulations: UoP vs B2B vs EOR - with real numbers, not estimates. Payroll compliance & calculation models, taxes, ZUS, benefits & allowances, tax optimisation for employees & contractors, cross-border payroll support, cost simulations for hiring or entity setup." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group has a great team of leaders and people with creative talents. Personalities who naturally attract others to themselves, and the company\u2019s Management stands out in business as particularly ethical. The consulting industry in this case is a choice that stems from passion for people \u2013 which is evident here.",
      author: "Marek Makarewicz",
      role: "Financial Modeling Associate",
      company: "London Stock Exchange Group",
    },
  ],
  caseStudySlugs: [
    "hedepys-seamless-launch-in-poland-with-pomerico",
    "comprehensive-hr-transformation-driving-growth",
    "recruiting-a-strategic-country-sales-manager-for-market-expansion",
    "60-hires-1600-applications-40000-people-reached",
  ],
};

export const faqItems: FAQItem[] = [
  {
    question: "What is Business Consulting at Pomerico?",
    answer: "Strategic support in sales, marketing, restructuring, and scaling. Practical solutions tested in 2,500+ projects."
  },
  {
    question: "How does it impact profitability?",
    answer: "Help with cutting operational costs, optimizing structures, and designing effective sales and marketing strategies. Clients often achieve double-digit cost reductions and productivity gains."
  },
  {
    question: "Why is Pomerico a better partner than large consultancies?",
    answer: "Agile, flexible, and cost-efficient. Unlike corporations, adapts to your reality—delivering predictable, measurable results without inflated overhead."
  },
  {
    question: "Do I need a legal entity to hire employees in Poland?",
    answer: "No, Pomerico enables compliant hiring through <a href=\"/services/eor-employer-of-record\" class=\"font-semibold text-primary-blue underline\">EOR</a>/<a href=\"/services/peo-professional-employer-organization\" class=\"font-semibold text-primary-blue underline\">PEO</a>, letting you operate immediately while they manage legal employment responsibilities."
  },
  {
    question: "Can Pomerico support my company with labour law and contracts?",
    answer: "Yes, they prepare contracts, update policies, ensure labour law compliance and help prevent disputes or legal risk."
  },
  {
    question: "Do you offer tax and payroll consulting for global companies?",
    answer: "Yes, including ZUS, benefits, allowances, payroll calculations, tax optimization and cross-border employment structures."
  },
  {
    question: "How do you help with market entry into Poland?",
    answer: "Support hiring, legal structures, tax frameworks, operational processes, workspace setup, and EOR/PEO models for fast entry."
  },
  {
    question: "Can you audit our current HR, payroll or legal processes?",
    answer: "Yes, full compliance audits with clear recommendations and implementation support."
  },
  {
    question: "Do you offer long-term or ongoing advisory support?",
    answer: "Absolutely, many clients use ongoing consulting to stay compliant as they grow."
  },
];
