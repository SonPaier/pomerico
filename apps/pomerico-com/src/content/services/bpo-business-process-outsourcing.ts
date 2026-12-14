import type { ServicePageData, FAQItem } from "@pomerico/content";

export const data: ServicePageData = {
  slug: "bpo-business-process-outsourcing",
  title: "BPO - Business Process Outsourcing",
  metaDescription:
    "BPO company in Gdańsk, Poland: we take over finance, HR, administration and back-office processes with a dedicated team. Fixed monthly fee, agreed KPIs.",
  hero: {
    heading: "BPO – Business Process Outsourcing in Poland",
    description:
      "<p>Pomerico's BPO service means taking full responsibility for selected operational processes within your company-such as HR, administration, finance, or IT support. With this solution, you gain ready-to-use results without the need to engage your own internal resources. Pomerico provides a dedicated team of specialists, professional management, and guarantees delivery of agreed KPIs. Pomerico is a BPO company based in Gdańsk, Poland, and runs these processes for international clients.</p><p>Where you agree, we use AI for repetitive steps in the processes we run for you. A person checks and approves every result.</p>",
    iconList: [
      { bold: "Reduced internal workload -", text: "Pomerico takes full responsibility for HR, finance, IT, and administrative processes, so your team can focus on strategic priorities." },
      { bold: "Faster operational outcomes -", text: "Dedicated teams and professional management deliver ready-to-use results quickly, without delays or operational bottlenecks." },
      { bold: "Reliable performance delivery -", text: "Agreed KPIs are met consistently, ensuring stable, predictable, and high-quality operational outcomes." },
    ],
    trustImage: "/images/pomerico-trusted-partner-badges.svg",
  },
  benefits: [
    { icon: "/images/icon-gears-operations-management.png", heading: "Operational Cost Optimization", description: "Through effective tax, legal, and operational solutions, we significantly reduce the cost of running your business. Partnering with Pomerico is an investment that pays off." },
    { icon: "/images/icon-folders-document-management.png", heading: "Complete Administrative Support", description: "Recruitment, HR, payroll, and benefits are fully managed by Pomerico, allowing you to focus on strategic areas." },
    { icon: "/images/icon-effectiveness-employee-growth.png", heading: "Scalability & Fast Deployment", description: "Ready-to-go teams of specialists can be deployed within days, depending on the service. This includes nearshoring in Poland solutions for international companies." },
    { icon: "/images/icon-checklist-compliance-audit.png", heading: "Dedicated Project Manager", description: "We provide an expert responsible for day-to-day communication, goal achievement, and performance reporting." },
  ],
  targetAudience: {
    heading: "Who is our BPO for?",
    description: "Our BPO solutions are designed for organizations that want to save time, reduce costs, and focus on what truly drives their business growth. We take over operations so your teams can concentrate on strategy, innovation, and scaling.",
    items: [
      { bold: "Companies that are growing dynamically -", text: "and need scalable operational support (e.g. HR, Finance, IT)." },
      { bold: "Companies that want to reduce employment costs -", text: "without compromising service quality." },
      { bold: "Companies that operate internationally -", text: "and need a trusted local partner in Poland who understands compliance, market specifics, and culture." },
      { bold: "Companies that have complex processes -", text: "that need automation, standardization, or fresh optimization." },
      { bold: "Companies that seek a partner, not a vendor -", text: "Someone who understands their goals and takes full responsibility for results." },
    ],
  },
  tagline: {
    heading: "Companies choose Pomerico BPO because we deliver measurable results - not promises.",
    description: "92% project success, 0-7% turnover, and full teams onboarded in less than 3 weeks-all with a transparent, fixed monthly fee and no hidden costs.",
  },
  process: {
    heading: "Cooperation Process",
    steps: [
      { number: "01.", heading: "Analysis & Diagnosis", description: "We start by understanding your organization. We analyze current processes, team capacity, costs, and operational challenges. Based on this, we identify which areas will bring the greatest ROI through outsourcing." },
      { number: "02.", heading: "Cooperation Design", description: "We build a tailored BPO model: defining scope, KPIs, team structure, and reporting tools. Every project has a dedicated Project Manager and Team Leader responsible for quality and communication." },
      { number: "03.", heading: "Implementation & Onboarding", description: "Within just a few weeks, we take over your operational processes. We handle recruitment, onboarding, compliance, HR and payroll administration, ensuring a seamless transition with no downtime or disruption. Your team starts performing - immediately." },
      { number: "04.", heading: "Reporting & Optimization", description: "We provide regular reports and strategic insights. Based on data, we continuously optimize processes, costs, and efficiency. This is how our cooperation turns into a long-term partnership, not a one-time service." },
    ],
  },
  details: {
    heading: "What do we do?",
    cards: [
      { icon: "/images/icon-person-growth-performance.png", heading: "Finance & Accounting", description: "Payroll and HR administration, Controlling and financial reporting, Invoicing and accounts management, Budgeting and cost optimization, Cash flow management, tax reporting, audit support, procurement processing" },
      { icon: "/images/icon-gears-system-integration.png", heading: "HR & Administration", description: "Recruitment and talent acquisition, HR and personnel management, Employee benefits administration, Onboarding and retention programs, Learning & development, performance management, HR analytics" },
      { icon: "/images/icon-wrench-maintenance-services.png", heading: "IT & Support", description: "Helpdesk and technical support, System maintenance and configuration, Application monitoring and issue resolution, User access and infrastructure management, IT security monitoring, software deployment, cloud services management" },
      { icon: "/images/icon-person-growth-performance.png", heading: "Marketing & Sales Support", description: "Market research and data analysis, CRM management and database updates, Campaign planning and coordination, Customer service and client communication, Social media management, content creation, lead generation" },
      { icon: "/images/icon-umbrella-cost-efficiency.png", heading: "Operations & Back-Office", description: "Order processing and workflow management, Logistics coordination, Vendor and supplier support, Document management and reporting" },
      { icon: "/images/icon-id-card-employer-of-record.png", heading: "Compliance & Risk Management", description: "Regulatory compliance support, Internal audit coordination, Risk reporting and process controls" },
    ],
  },
  testimonials: [
    {
      quote: "Pomerico Group excels in HR knowledge and organizational culture. Our experiences confirm that Pomerico Group is not only an expert but also a reliable partner who understands the challenges associated with organizational functioning. Their adeptness in identifying issues and crafting effective solutions ensures that collaborating with them is a guarantee of development. Despite not being a large company, they offer advantages through their flexibility, swift decision-making, and a genuine sense of care in working with you.",
      author: "Julia Kasparek-Guzik",
      role: "Director of Operations",
      company: "Datumo",
      companyLogo: "/images/datumo-logo-trimmed.webp",
    },
  ],
  caseStudySlugs: [
    "hedepys-seamless-launch-in-poland-with-pomerico",
    "60-hires-1600-applications-40000-people-reached",
    "comprehensive-hr-transformation-driving-growth",
    "recruiting-a-strategic-country-sales-manager-for-market-expansion",
  ],
};

export const faqItems: FAQItem[] = [
  {
    question: "What is BPO in Poland and how does Pomerico deliver Business Process Outsourcing?",
    answer: "BPO means entrusting us with full responsibility for selected operational processes such as HR, finance, administration, or IT support. At Pomerico, we don't just \"take over tasks\" - we deliver ready-to-use, measurable results. With 2,500+ completed projects and 92% effectiveness, we guarantee efficiency, compliance, and transparency at every stage."
  },
  {
    question: "Which processes can I outsource to Pomerico?",
    answer: "Clients outsource payroll, HR, recruitment, finance controlling, IT Service Desk, and even full back-office operations. We provide dedicated project managers and clear KPIs (SLA, quality metrics) so you know exactly what you're getting. It's more than outsourcing - it's an extension of your business."
  },
  {
    question: "What benefits will my company gain from BPO?",
    answer: "Cost savings (up to 33% lower operational costs in client cases), higher productivity (up to 38% performance boost), and significantly reduced turnover (0-7% in outsourced teams). Most importantly, you gain a trusted partner that frees your leadership from administration and allows you to focus on growth."
  },
  {
    question: "Is BPO cost-effective for small companies and startups?",
    answer: "Yes. Outsourcing reduces fixed costs, eliminates the need to build internal HR/Finance departments, and with Pomerico you can start with just one employee - no minimum."
  },
  {
    question: "Is outsourcing legally safe and GDPR-compliant?",
    answer: "Yes. Pomerico ensures full compliance with labor law, taxes, social security, contracts, confidentiality and industry regulations (e.g., DORA, GDPR). Clients receive auditable processes and complete documentation."
  },
  {
    question: "How quickly can cooperation start?",
    answer: "Usually within 2-3 weeks, and even faster with pre-verified candidates. For larger teams, onboarding is typically 50% faster than internal hiring."
  },
  {
    question: "Can an outsourced team work fully remotely?",
    answer: "Yes, an outsourced team can work fully remotely. Pomerico specializes in building and managing remote teams across Europe, ensuring seamless communication, productivity, and integration with your internal processes. Our teams use secure collaboration tools, project management platforms, and regular reporting to maintain high performance and accountability, even when working off-site. Remote setups allow you to access top talent without geographic limitations, while we handle coordination, compliance, and operational support to ensure smooth project delivery."
  },
  {
    question: "Which industries most commonly use BPO in Poland?",
    answer: "BPO (Business Process Outsourcing) in Poland is widely used across multiple sectors due to the country's skilled workforce, competitive costs, and robust operational infrastructure. The industries most commonly leveraging BPO services include: Finance & Banking – accounting, payroll, compliance, and reporting processes. Insurance – policy administration, claims processing, and customer support. IT & Technology – software development, technical support, and IT operations. Manufacturing & Industry – supply chain management, HR, and administrative processes. Shared Services & SSC – back-office operations, procurement, and operational support. Polish BPO providers like Pomerico enable companies in these sectors to scale teams efficiently, optimize costs, and maintain high-quality service delivery."
  },
  {
    question: "Can I combine BPO with other services like PEO, Payroll or Recruitment?",
    answer: "Yes, many clients use a combined model. Pomerico acts as a one-stop partner for <a href=\"/services/hr-outsourcing-consulting\" class=\"font-semibold text-primary-blue underline\">HR</a>, payroll, legal, <a href=\"/services/recruitment-services-rpo\" class=\"font-semibold text-primary-blue underline\">recruitment</a> and operations."
  },
  {
    question: "Do you use AI in BPO delivery?",
    answer: "Only where it helps and where you approve it. AI takes over repetitive steps, and our team checks and approves every result."
  },
];
