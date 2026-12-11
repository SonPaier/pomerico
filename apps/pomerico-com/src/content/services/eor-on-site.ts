import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "eor-on-site",
  title: "EOR + On-Site",
  metaDescription:
    "Hire and manage on-site teams in Poland without a local entity. Pomerico's EOR on-site service handles payroll, compliance, and HR admin. Get a quote now.",
  hero: {
    heading: "EOR + On-Site in Poland",
    description:
      "<p><b>Hire and manage onsite teams in Poland – without opening a local entity.</b></p><p>With EoR + Onsite, Pomerico enables international companies to legally employ and manage physical, on-location teams in Poland – <b>without creating a branch, subsidiary or legal structure.</b></p><p>We become the official employer, handle all compliance, payroll, HR and documentation, while you manage the work of your onsite staff directly at your chosen location.</p><p>This model is ideal for companies that need physical presence – operations, warehouses, production, R&amp;D, field specialists, local teams – but want to avoid legal, tax and HR complexity.</p>",
    iconList: [
      { bold: "Simplified workforce management -", text: "Pomerico acts as the official employer, handling payroll, HR, and compliance while you manage onsite staff directly." },
      { bold: "Rapid team deployment -", text: "Build and scale physical teams in Poland quickly without setting up a local branch or legal entity." },
      { bold: "Reliable operations & compliance -", text: "All legal, tax, and HR responsibilities are managed to ensure smooth, compliant onsite operations." },
    ],
    trustImage: "/images/pomerico-trusted-partner-badges.svg",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Role Definition & Onsite Requirements", description: "We collect details about your needs and requirements. You receive a clear roadmap of costs, compliance steps and onboarding timelines." },
    { icon: "/images/icon-folders-document-management.png", heading: "Recruitment or Employee Transfer", description: "Recruitment by Pomerico (free for EOR clients), Transfer of your selected employee into our EOR structure. Candidates undergo behavioural verification, skills evaluation and culture-fit assessment before being presented to you." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Legal Employment & Compliance Setup", description: "Pomerico becomes the official employer and takes responsibility for contracts & onboarding documentation, payroll & taxes, H&S compliance, benefits & insurance, sick leave & vacation management, GDPR and data security, onsite HR care." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Onsite Work Begins", description: "Your employee works physically at your chosen location. You manage daily tasks, schedules and output; we manage everything related to employment, HR and payroll." },
    { icon: "/images/icon-folders-document-management.png", heading: "Monthly Reporting & Transparent Costs", description: "You receive: one consolidated monthly invoice, payroll breakdown, HR reports and attendance tracking, compliance updates and contract monitoring." },
    { icon: "/images/icon-puzzle-team-integration.png", heading: "Scale Your Onsite Team Anytime", description: "Whether you need 5, 20 or 50 onsite employees, scaling is simple: no legal setup, no payroll overhead, no compliance risk." },
  ],
  targetAudience: {
    heading: "Who Is EOR + Onsite For?",
    description: "For companies requiring a physical presence in Poland-without building a legal or HR infrastructure.",
    items: [
      { bold: "Global companies entering the Polish market -", text: "Operate onsite immediately while delaying or avoiding the need to establish a local entity." },
      { bold: "Businesses managing production, operations or warehouse teams -", text: "Perfect for manufacturing, logistics, automotive, industrial, service or maintenance teams." },
      { bold: "Companies needing onsite technical specialists -", text: "SAP, automation, engineering, IT field teams, R&D support, hardware technicians and more." },
      { bold: "Organizations scaling local teams for new markets or pilots -", text: "Test operations, build first teams or run physical pilots without legal and HR risk." },
      { bold: "Companies wanting predictable costs & zero compliance risk -", text: "We handle labour law, taxes, payroll, HR and safety compliance - you focus on operations." },
      { bold: "Firms that need fast hiring & onsite deployment -", text: "We deliver specialists and launch teams within 1-3 weeks thanks to established infrastructure." },
    ],
  },
  tagline: {
    heading: "Your EOR partner in Poland",
    description: "Flexible on-site and remote teams, fully compliant, with minimal administrative burden.",
  },
  process: {
    heading: "Cooperation Process",
    steps: [
      { number: "01.", heading: "Onsite Needs & Job Scoping", description: "We analyse location, working model, required equipment, compliance and skills needed for onsite work." },
      { number: "02.", heading: "Recruitment or Employee Transfer", description: "We source, verify and match candidates using Direct Search and behavioural profiling, or transfer your existing employee into our EOR structure." },
      { number: "03.", heading: "Employment Setup & H&S Compliance", description: "Pomerico handles all employment formalities, contract creation, payroll registration, occupational health requirements and documentation." },
      { number: "04.", heading: "Onsite Work Begins", description: "Employees work directly at your chosen location; you manage tasks, we handle HR, payroll and compliance." },
      { number: "05.", heading: "Monthly Reporting & Operational Transparency", description: "You receive a consolidated invoice, payroll summary, compliance reports and HR insights." },
      { number: "06.", heading: "Scale Your Onsite Operations Any Time", description: "Grow or reduce headcount without legal, payroll or administrative complications." },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico stands out for their reliability and efficiency thanks to which I know I can fully trust them in cooperation. Their effectiveness in HR, marketing and other strategic areas deserves recognition and is the reason for the impressive quality of their services. They're the best company that I've ever had the pleasure to work with in the sector. Highly recommended.",
      author: "Mikołaj Piec",
      role: "Owner",
      company: "Mera Automatic",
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
    question: "How is EOR + On-Site different from regular EOR?",
    answer: "It combines the legal simplicity of <a href=\"/services/eor-employer-of-record\" class=\"font-semibold text-primary-blue underline\">EoR</a> with a physical office and team presence in Poland. You get employees legally hired by Pomerico but working daily on-site in a dedicated office - just like your own branch, but without the overhead."
  },
  {
    question: "Can Pomerico set up and manage office operations?",
    answer: "Yes, we handle HR, payroll, compliance, and even office management, so you have a turnkey Polish branch ready to go. Some clients scaled to 25+ employees within 3 months this way."
  },
  {
    question: "Why is EoR + On-Site valuable for Nordic and EU companies?",
    answer: "Because Poland is only an hour's flight away from Copenhagen or Stockholm, making it a cost-effective <a href=\"/services/nearshoring-in-poland\" class=\"font-semibold text-primary-blue underline\">nearshore hub</a>. With Pomerico, you gain local execution with international standards."
  },
  {
    question: "Can EOR support temporary, seasonal or project-based onsite hiring?",
    answer: "Absolutely, the EOR model works for long-term, short-term, pilot, seasonal or project-based onsite teams, depending on your operational needs."
  },
  {
    question: "Can I integrate EOR onsite employees with my internal teams?",
    answer: "Yes, onsite workers operate under your daily management and work alongside internal teams exactly as regular employees, while Pomerico handles HR and employment matters in the background."
  },
  {
    question: "Can Pomerico provide managers or supervisors for onsite teams?",
    answer: "Yes, we can supply onsite Team Leaders, Supervisors or Coordinators who operate under your leadership but remain legally employed by Pomerico."
  },
  {
    question: "What days are working days in Poland?",
    answer: "The standard workweek in Poland consists of 5 days – from Monday to Friday. With Pomerico's EOR model, we adapt the work schedule to your business needs – alternative models (e.g. shift work or project-based work) are also possible, always in full compliance with local labor law."
  },
  {
    question: "What are the public holidays in Poland?",
    answer: "Poland has official public holidays during which employees typically do not work. In the EOR model: Pomerico ensures full compliance with the local holiday calendar, we include holidays in payroll and workforce planning, and we help optimize team availability (e.g. for international projects)."
  },
  {
    question: "How many hours per week do people work in Poland?",
    answer: "The standard working time in Poland is 40 hours per week (8 hours per day). With EOR: we ensure full compliance with the labor code, we manage overtime, leave, and sick days (L4), and we optimize labor costs and team efficiency."
  },
  {
    question: "How many hours per month do people work in Poland?",
    answer: "The number of working hours per month depends on the calendar (working days + holidays), but on average it is approximately 160–168 hours per month. With Pomerico: we accurately calculate working time, we account for local regulations and holidays, and we provide clear reporting for your company. You stay in control without operational burden."
  },
  {
    question: "What public holidays are observed in Poland?",
    answer: "Poland has several public holidays throughout the year (e.g. New Year's Day, Easter, Labour Day, Christmas). In practice, this means periodic decreases in team availability and the need for forward planning of projects. At Pomerico: we help you plan team capacity in advance, we propose solutions (e.g. rotations, backups), and we ensure business continuity."
  },
];
