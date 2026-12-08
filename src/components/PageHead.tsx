import { useEffect } from 'react';
import { FAQS } from '../data/agencyData';
import {
  NOT_FOUND_SEO,
  PAGE_SEO,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  buildPageJsonLd,
  getCanonicalUrl,
  isKnownRoute,
  normalizePathname,
} from '../data/seoConfig';

interface PageHeadProps {
  pathname: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(data: Record<string, unknown> | null) {
  const existing = document.getElementById('stl-jsonld');
  if (!data) {
    existing?.remove();
    return;
  }
  const script =
    existing instanceof HTMLScriptElement ? existing : document.createElement('script');
  script.id = 'stl-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function PageHead({ pathname }: PageHeadProps) {
  useEffect(() => {
    const normalized = normalizePathname(pathname);

    if (isKnownRoute(normalized)) {
      const meta = PAGE_SEO[normalized];
      const canonical = getCanonicalUrl(normalized);

      document.title = meta.title;
      setMetaTag('name', 'description', meta.description);
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
      setCanonicalLink(canonical);

      setMetaTag('property', 'og:type', 'website');
      setMetaTag('property', 'og:site_name', SITE_NAME);
      setMetaTag('property', 'og:locale', 'en_US');
      setMetaTag('property', 'og:url', canonical);
      setMetaTag('property', 'og:title', meta.ogTitle);
      setMetaTag('property', 'og:description', meta.ogDescription);
      setMetaTag('property', 'og:image', SITE_OG_IMAGE_URL);
      setMetaTag('property', 'og:image:width', '1200');
      setMetaTag('property', 'og:image:height', '630');
      setMetaTag('property', 'og:image:alt', 'Sherin Tech Lab — Your Fractional Tech & Growth Department');

      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', meta.ogTitle);
      setMetaTag('name', 'twitter:description', meta.ogDescription);
      setMetaTag('name', 'twitter:image', SITE_OG_IMAGE_URL);
      setMetaTag('name', 'twitter:image:alt', 'Sherin Tech Lab — Digital Engineering & Growth Systems');

      setJsonLd(buildPageJsonLd(normalized, FAQS));
      return;
    }

    document.title = NOT_FOUND_SEO.title;
    setMetaTag('name', 'description', NOT_FOUND_SEO.description);
    setMetaTag('name', 'robots', 'noindex, follow');
    setCanonicalLink(null);
    setJsonLd(null);
  }, [pathname]);

  return null;
}
