import fs from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import {
  CASE_STUDIES,
  COMMITMENTS,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  TRUST_PLATFORMS,
} from '../src/data/agencyData';
import {
  INDEXABLE_ROUTES,
  NOT_FOUND_SEO,
  PAGE_SEO,
  SITE_EMAIL,
  SITE_INSTAGRAM_URL,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_PHONE_DISPLAY,
  SITE_TAGLINE,
  SITE_WHATSAPP_URL,
  buildPageJsonLd,
  getCanonicalUrl,
  type RoutePath,
} from '../src/data/seoConfig';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

function renderSharedHeader(): string {
  return `
<header aria-label="Primary Navigation" class="border-b border-[#E5DFD3] bg-[#FAF7F2]">
  <div class="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8 lg:px-10">
    <a href="/" aria-label="Sherin Tech Lab — Home">
      <img src="/assets/sherin-logo-light.png" alt="Sherin Tech Lab logo" width="285" height="148" class="h-10 w-auto object-contain" />
    </a>
    <nav aria-label="Main navigation" class="flex flex-wrap items-center gap-4 text-sm font-medium text-[#5C5852]">
      <a href="/services">Services</a>
      <a href="/process">Our Process</a>
      <a href="/work">Our Work</a>
      <a href="/about">About Us</a>
      <a href="/faq">FAQ</a>
      <a href="/contact">Contact Us</a>
    </nav>
  </div>
</header>`;
}

function renderSharedFooter(): string {
  return `
<footer class="border-t border-[#E5DFD3] bg-[#FAF7F2] py-12 text-sm text-[#5C5852]">
  <div class="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
    <p class="font-semibold text-[#141311]">${escapeHtml(SITE_NAME)} — ${escapeHtml(SITE_TAGLINE)}</p>
    <p class="mt-2">Email: <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a> · WhatsApp: <a href="${escapeHtml(SITE_WHATSAPP_URL)}">${escapeHtml(SITE_PHONE_DISPLAY)}</a> · Instagram: <a href="${escapeHtml(SITE_INSTAGRAM_URL)}">@sherintechlab</a></p>
    <nav aria-label="Footer navigation" class="mt-4 flex flex-wrap gap-4">
      <a href="/">Home</a>
      <a href="/services">Services</a>
      <a href="/process">Our Process</a>
      <a href="/work">Our Work</a>
      <a href="/about">About Us</a>
      <a href="/faq">FAQ</a>
      <a href="/contact">Contact Us</a>
    </nav>
  </div>
</footer>`;
}

function renderBreadcrumbsHtml(route: RoutePath): string {
  const crumbs = PAGE_SEO[route].breadcrumbs;
  if (crumbs.length <= 1) return '';
  const items = crumbs
    .map((crumb, idx) =>
      idx === crumbs.length - 1
        ? `<li><span aria-current="page">${escapeHtml(crumb.name)}</span></li>`
        : `<li><a href="${escapeHtml(crumb.path)}">${escapeHtml(crumb.name)}</a> /</li>`,
    )
    .join('');
  return `<nav aria-label="Breadcrumb" class="mb-6 text-xs text-[#7E7970]"><ol class="flex flex-wrap gap-2">${items}</ol></nav>`;
}

function renderRouteBodyHtml(route: RoutePath): string {
  const servicesHtml = SERVICES.map(
    (s) => `
      <article class="rounded-2xl border border-[#E5DFD3] bg-white p-6">
        <h3 class="text-lg font-semibold text-[#141311]">${escapeHtml(s.title)}</h3>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(s.description)}</p>
        <p class="mt-3 text-xs text-[#7E7970]">${escapeHtml(s.capabilities.join(' · '))}</p>
      </article>`,
  ).join('');

  const processHtml = PROCESS_STEPS.map(
    (step) => `
      <article class="border-t border-[#E5DFD3] py-6">
        <h3 class="text-lg font-semibold text-[#141311]">${escapeHtml(step.number)}. ${escapeHtml(step.title)}</h3>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(step.summary)}</p>
        <p class="mt-2 text-xs text-[#7E7970]">${escapeHtml(step.meta)}</p>
      </article>`,
  ).join('');

  const workHtml = CASE_STUDIES.map(
    (study) => `
      <article class="border-b border-[#E5DFD3] py-6">
        <h3 class="text-lg font-semibold text-[#141311]">${escapeHtml(study.client)} — ${escapeHtml(study.kind)}</h3>
        <p class="mt-1 text-xs font-semibold text-[#9A681C]">${escapeHtml(study.metric)}</p>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(study.summary)}</p>
        <p class="mt-2 text-sm text-[#5C5852]"><strong>Challenge:</strong> ${escapeHtml(study.challenge)}</p>
        <p class="mt-1 text-sm text-[#5C5852]"><strong>Solution:</strong> ${escapeHtml(study.solution)}</p>
        <p class="mt-2 text-xs text-[#7E7970]">Stack: ${escapeHtml(study.stack.join(' · '))}</p>
      </article>`,
  ).join('');

  const commitmentsHtml = COMMITMENTS.map(
    (c) => `
      <div>
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(c.title)}</h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(c.description)}</p>
      </div>`,
  ).join('');

  const faqsHtml = FAQS.map(
    (f) => `
      <div class="border-t border-[#E5DFD3] py-5">
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(f.question)}</h3>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(f.answer)}</p>
      </div>`,
  ).join('');

  switch (route) {
    case '/':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  <section class="text-center">
    <p class="text-xs font-medium text-[#7E7970]">Sherin Tech Lab · Your Fractional Tech &amp; Growth Department</p>
    <h1 class="mt-4 text-4xl font-medium text-[#141311]">Where Intelligence Meets Innovation</h1>
    <p class="mx-auto mt-4 max-w-[54ch] text-base text-[#5C5852]">We build high-converting websites, AI bots, and ad systems that turn low-reach startups into market leaders.</p>
    <p class="mt-6"><a href="/contact">Book a Discovery Call</a> · <a href="/work">See Our Work</a></p>
  </section>
  <section aria-label="Services" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Four things we do exceptionally well.</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">${servicesHtml}</div>
    <p class="mt-4"><a href="/services">Explore all digital engineering &amp; AI automation services</a></p>
  </section>
  <section aria-label="Our Process" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">A process built to remove surprises.</h2>
    <div class="mt-4">${processHtml}</div>
    <p class="mt-4"><a href="/process">Learn more about our 3-stage delivery process</a></p>
  </section>
  <section aria-label="Selected Work" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Work that had to hold up in production.</h2>
    <div class="mt-4">${workHtml}</div>
  </section>
  <section aria-label="Commitments" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">How we work, in four commitments.</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
  <section aria-label="Frequently Asked Questions" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Questions worth asking.</h2>
    <div class="mt-4">${faqsHtml}</div>
  </section>
  <section aria-label="Contact Sherin Tech Lab" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Tell us what is slowing you down.</h2>
    <p class="mt-2 text-sm text-[#5C5852]">Email <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a> or message us on WhatsApp at ${escapeHtml(SITE_PHONE_DISPLAY)} for a written scope and fixed quote within one working day.</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/services':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/services')}
  <h1 class="text-4xl font-medium text-[#141311]">Digital Engineering &amp; Business Growth Services</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">As your fractional tech and growth department, Sherin Tech Lab builds custom websites (₹6,000–₹25,000), AI chatbots and WhatsApp automation (₹12,000–₹40,000), custom software, and performance advertising systems for startups and small-to-medium businesses.</p>
  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">Four core engineering &amp; growth capabilities</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">${servicesHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/process':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/process')}
  <h1 class="text-4xl font-medium text-[#141311]">A Process Built to Remove Surprises</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">From your initial free audit to automated production launch, Sherin Tech Lab delivers on fixed scope, weekly live staging demos, and 30 days of included post-launch care.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Three Delivery Stages</h2>
    <div class="mt-4">${processHtml}</div>
  </section>
  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">Backed by our four commitments</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/work':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/work')}
  <h1 class="text-4xl font-medium text-[#141311]">Production Engineering Work &amp; Technical Case Studies</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Inspect how Sherin Tech Lab engineers high-speed headless storefronts, custom internal operations software, and guardrailed WhatsApp AI automation systems.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Selected Builds</h2>
    <div class="mt-4">${workHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/about':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/about')}
  <h1 class="text-4xl font-medium text-[#141311]">Your Fractional Tech &amp; Growth Department</h1>
  <p class="mt-4 max-w-[62ch] text-base text-[#5C5852]">Sherin Tech Lab is a digital engineering and growth services company helping early-stage startups and small-to-medium businesses build custom websites, AI chatbots, WhatsApp automation, custom software, and measurable acquisition systems.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Why clients work with Sherin Tech Lab</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Technology Stack</h2>
    <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(TRUST_PLATFORMS.join(' · '))}</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/faq':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/faq')}
  <h1 class="text-4xl font-medium text-[#141311]">Frequently Asked Questions</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Clear answers on website development pricing in INR, AI automation and custom software costs, timelines, WhatsApp &amp; CRM integrations, and post-launch care.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Questions worth asking</h2>
    <div class="mt-4">${faqsHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/contact':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/contact')}
  <h1 class="text-4xl font-medium text-[#141311]">Tell Us What Is Slowing You Down</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Contact Sherin Tech Lab for a free technical audit, written project scope, and fixed-price quote within one working day.</p>
  <section class="mt-8 space-y-2 text-sm text-[#5C5852]">
    <h2 class="text-xl font-medium text-[#141311]">Direct Contact Channels</h2>
    <p>Email: <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a></p>
    <p>WhatsApp: <a href="${escapeHtml(SITE_WHATSAPP_URL)}">${escapeHtml(SITE_PHONE_DISPLAY)}</a></p>
    <p>Instagram: <a href="${escapeHtml(SITE_INSTAGRAM_URL)}">@sherintechlab</a></p>
  </section>
</main>
${renderSharedFooter()}`;
  }
}

function renderNotFoundBodyHtml(): string {
  return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[680px] px-5 py-24 text-center">
  <p class="text-xs font-semibold uppercase text-[#9A681C]">Error 404</p>
  <h1 class="mt-3 text-4xl font-medium text-[#141311]">This page could not be found.</h1>
  <p class="mt-4 text-base text-[#5C5852]">The link may have moved or been mistyped. Explore Sherin Tech Lab's main pages below.</p>
  <nav aria-label="Helpful links" class="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium text-[#5C5852]">
    <a href="/">Home</a>
    <a href="/services">Services</a>
    <a href="/process">Our Process</a>
    <a href="/work">Our Work</a>
    <a href="/about">About Us</a>
    <a href="/faq">FAQ</a>
    <a href="/contact">Contact Us</a>
  </nav>
</main>
${renderSharedFooter()}`;
}

function injectHeadMetadata(
  baseHtml: string,
  options: {
    title: string;
    description: string;
    robots: string;
    canonicalUrl: string | null;
    ogTitle?: string;
    ogDescription?: string;
    jsonLd?: Record<string, unknown> | null;
    rootHtml: string;
  },
): string {
  let html = baseHtml;

  // Strip existing managed SEO tags so each route gets clean, deduplicated head tags
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta\s+name="description"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="robots"[^>]*>/gi, '');
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '');
  html = html.replace(/<script\s+id="stl-jsonld"[^>]*>[\s\S]*?<\/script>/gi, '');

  const headTags = [
    `<title>${escapeHtml(options.title)}</title>`,
    `<meta name="description" content="${escapeHtml(options.description)}" />`,
    `<meta name="robots" content="${escapeHtml(options.robots)}" />`,
    options.canonicalUrl
      ? `<link rel="canonical" href="${escapeHtml(options.canonicalUrl)}" />`
      : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    options.canonicalUrl
      ? `<meta property="og:url" content="${escapeHtml(options.canonicalUrl)}" />`
      : '',
    `<meta property="og:title" content="${escapeHtml(options.ogTitle ?? options.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(options.ogDescription ?? options.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(SITE_OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Sherin Tech Lab — Your Fractional Tech &amp; Growth Department" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(options.ogTitle ?? options.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(options.ogDescription ?? options.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(SITE_OG_IMAGE_URL)}" />`,
    `<meta name="twitter:image:alt" content="Sherin Tech Lab — Digital Engineering &amp; Growth Systems" />`,
    options.jsonLd
      ? `<script id="stl-jsonld" type="application/ld+json">${escapeJsonLd(options.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${options.rootHtml}</div>`);
  return html;
}

export function seoStaticPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'sherin-seo-static-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    async closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexHtmlPath = path.join(distRoot, 'index.html');
      const baseHtml = await fs.readFile(indexHtmlPath, 'utf8');

      for (const route of INDEXABLE_ROUTES) {
        const meta = PAGE_SEO[route];
        const canonicalUrl = getCanonicalUrl(route);
        const jsonLd = buildPageJsonLd(route, FAQS);
        const rendered = injectHeadMetadata(baseHtml, {
          title: meta.title,
          description: meta.description,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1',
          canonicalUrl,
          ogTitle: meta.ogTitle,
          ogDescription: meta.ogDescription,
          jsonLd,
          rootHtml: renderRouteBodyHtml(route),
        });

        if (route === '/') {
          await fs.writeFile(indexHtmlPath, rendered, 'utf8');
        } else {
          const targetDir = path.join(distRoot, route.slice(1));
          await fs.mkdir(targetDir, { recursive: true });
          await fs.writeFile(path.join(targetDir, 'index.html'), rendered, 'utf8');
        }
      }

      const notFoundHtml = injectHeadMetadata(baseHtml, {
        title: NOT_FOUND_SEO.title,
        description: NOT_FOUND_SEO.description,
        robots: 'noindex, follow',
        canonicalUrl: null,
        jsonLd: null,
        rootHtml: renderNotFoundBodyHtml(),
      });
      await fs.writeFile(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');
    },
  };
}
