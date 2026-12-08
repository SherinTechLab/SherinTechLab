export const SITE_URL = 'https://sherintech.cv';
export const SITE_NAME = 'Sherin Tech Lab';
export const SITE_TAGLINE = 'Your Fractional Tech & Growth Department';
export const SITE_EMAIL = 'info.sherintechlab@gmail.com';
export const SITE_PHONE = '+91-9472401306';
export const SITE_PHONE_DISPLAY = '+91 94724 01306';
export const SITE_WHATSAPP_URL =
  'https://wa.me/919472401306?text=Hi%20Sherin%20Tech%20Lab%2C%20I%27d%20like%20to%20discuss%20a%20project.';
export const SITE_INSTAGRAM_URL = 'https://www.instagram.com/sherintechlab/';
export const SITE_LOGO_URL = `${SITE_URL}/assets/sherin-logo-light.png`;
export const SITE_OG_IMAGE_URL = `${SITE_URL}/assets/og-sherin-tech-lab.png`;
export const SITE_LASTMOD = '2026-12-08';

export type RoutePath =
  | '/'
  | '/services'
  | '/process'
  | '/work'
  | '/about'
  | '/faq'
  | '/contact';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoMeta {
  path: RoutePath;
  navLabel: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  h1: string;
  breadcrumbs: BreadcrumbItem[];
  priority: string;
  changefreq: string;
}

export const PAGE_SEO: Record<RoutePath, PageSeoMeta> = {
  '/': {
    path: '/',
    navLabel: 'Home',
    title: 'Sherin Tech Lab — Digital Engineering & Growth Systems',
    description:
      'Your fractional tech and growth department. Sherin Tech Lab builds custom websites, AI chatbots, WhatsApp automation, and growth systems for startups.',
    ogTitle: 'Sherin Tech Lab — Your Fractional Tech & Growth Department',
    ogDescription:
      'Custom website development, AI automation, WhatsApp chatbots, custom software, and performance ad systems built to scale startups and SMBs.',
    h1: 'Where Intelligence Meets Innovation',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/services': {
    path: '/services',
    navLabel: 'Services',
    title: 'Web Development, AI Chatbots & Automation | Sherin Tech Lab',
    description:
      'Explore Sherin Tech Lab services: custom website development, AI chatbots, WhatsApp automation, custom software, and performance growth systems.',
    ogTitle: 'Digital Engineering & AI Automation Services | Sherin Tech Lab',
    ogDescription:
      'Custom websites, guardrailed AI chatbots, WhatsApp automation, internal software, and measurable ad funnels engineered for startups and SMBs.',
    h1: 'Digital Engineering & Business Growth Services',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/process': {
    path: '/process',
    navLabel: 'Our Process',
    title: 'Our Process — Free Audit, Build & Scale | Sherin Tech Lab',
    description:
      'See how Sherin Tech Lab ships websites, AI automation, and custom software in three clear stages: Free Audit, Build & Automate, and Scale & Optimize.',
    ogTitle: 'How Sherin Tech Lab Builds & Scales Digital Systems',
    ogDescription:
      'Fixed-scope quotes, weekly staging demos, full code ownership, and 30 days of included post-launch engineering care.',
    h1: 'A Process Built to Remove Surprises',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Process', path: '/process' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/work': {
    path: '/work',
    navLabel: 'Our Work',
    title: 'Our Work — Case Studies & Builds | Sherin Tech Lab',
    description:
      'Inspect websites, custom dispatch software, and WhatsApp AI automation engineered by Sherin Tech Lab, including technical stacks and architecture.',
    ogTitle: 'Selected Engineering Work & Case Studies | Sherin Tech Lab',
    ogDescription:
      'Review real architecture choices across headless e-commerce storefronts, custom operations software, and 24/7 WhatsApp AI assistants.',
    h1: 'Production Engineering Work & Technical Case Studies',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/work' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/about': {
    path: '/about',
    navLabel: 'About Us',
    title: 'About Us — Fractional Tech & Growth | Sherin Tech Lab',
    description:
      'Learn about Sherin Tech Lab, a digital engineering and growth partner helping startups and SMBs ship modern websites, AI workflows, and ad systems.',
    ogTitle: 'About Sherin Tech Lab — Fractional Tech & Growth Engineering',
    ogDescription:
      'Fixed-price engineering, direct access to builders, 100% client ownership, and 30 days of post-launch aftercare for ambitious startups and SMBs.',
    h1: 'Your Fractional Tech & Growth Department',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/faq': {
    path: '/faq',
    navLabel: 'FAQ',
    title: 'FAQ — Pricing, Timelines & AI Bots | Sherin Tech Lab',
    description:
      'Answers on Sherin Tech Lab website pricing (₹6,000–₹25,000), AI automation costs (₹12,000–₹40,000), delivery timelines, and WhatsApp integrations.',
    ogTitle: 'Frequently Asked Questions | Sherin Tech Lab',
    ogDescription:
      'Clear answers on project pricing in INR, delivery timelines, WhatsApp & CRM AI integrations, international startup collaboration, and post-launch care.',
    h1: 'Frequently Asked Questions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/contact': {
    path: '/contact',
    navLabel: 'Contact Us',
    title: 'Contact Us — Book a Free Audit | Sherin Tech Lab',
    description:
      'Contact Sherin Tech Lab for a free website, AI automation, or growth audit. Submit a project brief, email our engineers, or message us on WhatsApp.',
    ogTitle: 'Contact Sherin Tech Lab — Request a Free Technical Audit',
    ogDescription:
      'Share your website, automation, or growth bottleneck and receive a written scope, realistic timeline, and fixed-price quote within one working day.',
    h1: 'Tell Us What Is Slowing You Down',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found (404) | Sherin Tech Lab',
  description:
    'The page you are looking for could not be found on Sherin Tech Lab. Explore our services, process, selected work, FAQ, or contact our team.',
  h1: 'Page Not Found',
};

export const INDEXABLE_ROUTES: RoutePath[] = [
  '/',
  '/services',
  '/process',
  '/work',
  '/about',
  '/faq',
  '/contact',
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function isKnownRoute(pathname: string): pathname is RoutePath {
  return (INDEXABLE_ROUTES as string[]).includes(normalizePathname(pathname));
}

export function getCanonicalUrl(path: string): string {
  const normalized = normalizePathname(path);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: SITE_LOGO_URL,
      width: 285,
      height: 148,
    },
    image: SITE_OG_IMAGE_URL,
    description:
      'Sherin Tech Lab is a digital engineering and growth services company acting as a fractional tech and growth department for startups and small-to-medium businesses.',
    slogan: SITE_TAGLINE,
    email: SITE_EMAIL,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE_EMAIL,
        telephone: SITE_PHONE,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: [SITE_INSTAGRAM_URL],
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: PAGE_SEO['/'].description,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildServiceCatalogSchema() {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/services#catalog`,
    serviceType: 'Digital Engineering, Web Development & AI Automation',
    name: 'Sherin Tech Lab Digital Engineering & Growth Services',
    url: `${SITE_URL}/services`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    description:
      'End-to-end website development, AI chatbots, WhatsApp automation, custom business software, and performance advertising systems for startups and SMBs.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Sherin Tech Lab Core Capabilities',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Premium High-Converting Websites',
            description:
              'Custom UI/UX architecture and full-stack web engineering with React, Next.js, Shopify, and Headless CMS built for speed and mobile conversion.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Automation & Chatbots',
            description:
              'Guardrailed WhatsApp Business API bots, 24/7 customer support assistants, RAG search, and automated CRM lead qualification workflows.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Software',
            description:
              'Lightweight CRMs, internal operations dashboards, client portals, and REST & GraphQL APIs tailored to startup and SMB workflows.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Ads & Performance Marketing',
            description:
              'Google, Meta, and LinkedIn acquisition campaigns paired with server-side GA4 attribution and dedicated conversion landing pages.',
          },
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildPageJsonLd(
  path: RoutePath,
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const meta = PAGE_SEO[path];
  const graph: Record<string, unknown>[] = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    {
      '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage',
      '@id': `${getCanonicalUrl(path)}#webpage`,
      url: getCanonicalUrl(path),
      name: meta.title,
      description: meta.description,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      about: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en',
    },
  ];

  if (meta.breadcrumbs.length > 1) {
    graph.push(buildBreadcrumbSchema(meta.breadcrumbs));
  }

  if (path === '/' || path === '/services') {
    graph.push(buildServiceCatalogSchema());
  }

  if (path === '/' || path === '/faq') {
    graph.push(buildFaqSchema(faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
