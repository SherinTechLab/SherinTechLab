export type ServiceCategory =
  | 'Premium High-Converting Websites'
  | 'AI Automation & Chatbots'
  | 'Custom Software'
  | 'Digital Ads & Performance Marketing';

export interface ServiceItem {
  id: string;
  index: string;
  category: ServiceCategory;
  title: string;
  description: string;
  capabilities: string[];
  colSpanClass: string;
  iconName: 'layout' | 'bot' | 'code' | 'megaphone';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  meta: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  kind: string;
  summary: string;
  metric: string;
  challenge: string;
  solution: string;
  stack: string[];
  outcomes: string[];
  service: ServiceCategory;
}

export interface CommitmentItem {
  title: string;
  description: string;
  iconName: 'check' | 'lock' | 'clock' | 'shield';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_PLATFORMS: string[] = [
  'React',
  'Next.js',
  'Node.js',
  'Shopify',
  'Supabase',
  'Stripe',
  'Flutter',
  'PostgreSQL',
  'AWS',
  'Figma',
  'OpenAI',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    index: '01',
    category: 'Premium High-Converting Websites',
    title: 'Premium High-Converting Websites',
    description:
      'UI/UX and full-stack web engineering built to load in under two seconds, convert mobile visitors, and give your team clean editorial control.',
    capabilities: ['UI/UX Architecture', 'React & Next.js', 'Shopify', 'Headless CMS'],
    colSpanClass: 'md:col-span-7',
    iconName: 'layout',
  },
  {
    id: 'ai-bots',
    index: '02',
    category: 'AI Automation & Chatbots',
    title: 'AI Automation & Chatbots',
    description:
      'WhatsApp bots, 24/7 customer support assistants, and automated lead qualification systems wired directly into your CRM to eliminate repetitive busywork.',
    capabilities: ['WhatsApp Bots', 'Support Agents', 'RAG Search', 'Lead Routing'],
    colSpanClass: 'md:col-span-5',
    iconName: 'bot',
  },
  {
    id: 'custom-software',
    index: '03',
    category: 'Custom Software',
    title: 'Custom Software',
    description:
      'Lightweight CRMs, internal operations dashboards, and client portals shaped around how your startup actually runs instead of forcing a rigid SaaS template.',
    capabilities: ['Lightweight CRMs', 'Ops Dashboards', 'Client Portals', 'REST & GraphQL APIs'],
    colSpanClass: 'md:col-span-5',
    iconName: 'code',
  },
  {
    id: 'digital-ads',
    index: '04',
    category: 'Digital Ads & Performance Marketing',
    title: 'Digital Ads & Performance Marketing',
    description:
      'Google, Meta, and LinkedIn acquisition campaigns paired with server-side attribution and dedicated landing pages so every dollar traces to real pipeline.',
    capabilities: ['Google Ads', 'Meta Ads', 'GA4 Attribution', 'Conversion Funnels'],
    colSpanClass: 'md:col-span-7',
    iconName: 'megaphone',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Free Audit',
    summary:
      'We inspect your current website, customer funnel, ad tracking, and manual workflows, then hand you a written breakdown of the highest-leverage bottleneck to fix first.',
    meta: '2–3 working days · Zero obligation',
  },
  {
    number: '02',
    title: 'Build & Automate',
    summary:
      'We design real screens with production copy, engineer your site, AI bots, or custom software in weekly staging sprints, and connect clean telemetry from day one.',
    meta: '2–6 weeks · Live Friday demos',
  },
  {
    number: '03',
    title: 'Scale & Optimize',
    summary:
      'We launch your paid acquisition funnels, hand over full repository and account ownership, and refine conversion rates with 30 days of included post-launch care.',
    meta: 'Launch week + 30 days of aftercare',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'northwind',
    client: 'Northwind Interiors',
    kind: 'E-commerce · Next.js + Shopify',
    summary:
      'A 900-SKU catalogue rebuilt as a headless storefront, with a room-visualiser that lets buyers preview fabric on their own furniture.',
    metric: '+38% Mobile Checkout Rate',
    challenge:
      'Their legacy theme took over 6 seconds to load on cellular connections, causing mobile shoppers to abandon before viewing product finishes.',
    solution:
      'Engineered a Next.js storefront backed by Shopify Storefront API, pre-rendered high-intent collection routes, and an interactive fabric-swatch preview tool.',
    stack: ['Next.js', 'Shopify Storefront API', 'Tailwind CSS', 'Vercel Edge'],
    outcomes: [
      '+38% mobile checkout completion within 60 days',
      'Sub-1.4s largest contentful paint across 900 SKUs',
      '42% reduction in pre-purchase sizing support tickets',
    ],
    service: 'Premium High-Converting Websites',
  },
  {
    id: 'kestrel',
    client: 'Kestrel Logistics',
    kind: 'Custom Software · React + PostgreSQL',
    summary:
      'Replaced eleven shared spreadsheets with one dispatch board. Drivers update status from their phones; the office sees it instantly.',
    metric: '14 hrs/week Saved',
    challenge:
      'Regional coordinators spent hours reconciling mismatched spreadsheets, leading to missed dock windows and manual invoice errors.',
    solution:
      'Built a lightweight custom CRM and live dispatch board with role-based permissions, mobile driver check-ins, and automated PDF manifest generation.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe Invoicing'],
    outcomes: [
      '14 hours per week saved per operations coordinator',
      '11 disconnected spreadsheets consolidated into one source of truth',
      'Zero missed manifest handoffs across 1,800+ monthly dispatches',
    ],
    service: 'Custom Software',
  },
  {
    id: 'verdant',
    client: 'Verdant Dental Group',
    kind: 'AI Automation · LLM + WhatsApp',
    summary:
      'An assistant that answers routine patient questions, books appointments into the practice system, and hands anything clinical to a human.',
    metric: '64% Inquiries Automated',
    challenge:
      'Front-desk staff were overwhelmed by after-hours WhatsApp messages asking about pricing, insurance, and slot availability, losing warm bookings overnight.',
    solution:
      'Deployed a guardrailed WhatsApp AI assistant connected to their booking calendar API, with instant escalation rules for clinical triage.',
    stack: ['WhatsApp Business API', 'OpenAI', 'Node.js', 'Calendar Sync'],
    outcomes: [
      '64% of routine patient inquiries resolved without human intervention',
      'Under 8-second median response time 24/7',
      '+29% increase in confirmed new-patient consultations in Q1',
    ],
    service: 'AI Automation & Chatbots',
  },
];

export const COMMITMENTS: CommitmentItem[] = [
  {
    title: 'Fixed price, fixed scope',
    description:
      'The quote you approve is the invoice you receive. New ideas get their own clear written estimate before work begins.',
    iconName: 'check',
  },
  {
    title: 'You own everything',
    description:
      'Repositories, domains, ad accounts, and Figma files are registered in your startup name and handed over cleanly.',
    iconName: 'lock',
  },
  {
    title: 'Direct engineer access',
    description:
      'A reply within one working day directly from the engineers shipping your product—never a game of agency telephone.',
    iconName: 'clock',
  },
  {
    title: 'Thirty days of aftercare',
    description:
      'Any bug from our build is resolved free for a full month after launch. No ticket queue and no forced retainer.',
    iconName: 'shield',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How much does a project usually cost?',
    answer:
      'High-converting marketing sites typically range between ₹6,000 and ₹25,000. AI automation workflows and custom software typically range between ₹12,000 and ₹40,000 depending on integrations. After your free audit, you receive one fixed, itemised quote with zero hourly billing surprises.',
  },
  {
    question: 'How long until we launch?',
    answer:
      'Most websites and landing page ad funnels ship in 3 to 5 weeks. AI chatbots and custom CRMs typically take 4 to 8 weeks. Every timeline is agreed in writing before kickoff, backed by weekly staging demos.',
  },
  {
    question: 'Do you work with early-stage startups outside India?',
    answer:
      'Yes. Roughly half of our partners are early-stage founders in the US, UK, UAE, and Europe. We maintain at least four hours of live workday overlap for sprint reviews and keep asynchronous Loom and Slack updates crisp.',
  },
  {
    question: 'Can you integrate AI bots with our existing WhatsApp or CRM?',
    answer:
      'Yes. We connect WhatsApp Business API, HubSpot, Pipedrive, Notion, Google Calendar, or custom PostgreSQL backends with strict guardrails so the bot only answers from verified company knowledge and escalates edge cases to your team.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every build includes 30 days of free post-launch bug fixes and recorded walkthrough videos for your team. Afterward, you can run everything independently or opt into a monthly growth & optimization sprint.',
  },
];

export const PREFERRED_SLOTS: string[] = [
  'Tomorrow · Morning (10:00 – 13:00)',
  'Tomorrow · Afternoon (14:00 – 18:00)',
  'This Week · Flexible Weekday',
  'Next Week · Morning Slot',
];
