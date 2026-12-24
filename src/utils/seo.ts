import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../data/site';
import { profile } from '../data/profile';
import type { Project, Publication, TechnicalNote } from '../types/portfolio';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data?: Record<string, unknown> | Array<Record<string, unknown>>) {
  const id = 'structured-data-jsonld';
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applySeo(config: SeoConfig) {
  const canonical = `${SITE_URL}${config.path === '/' ? '/' : config.path}`;
  document.title = config.title;
  setMeta('name', 'description', config.description);
  setMeta('property', 'og:type', config.type ?? 'website');
  setMeta('property', 'og:title', config.title);
  setMeta('property', 'og:description', config.description);
  setMeta('property', 'og:url', canonical);
  setMeta('name', 'twitter:title', config.title);
  setMeta('name', 'twitter:description', config.description);
  setCanonical(canonical);
  setJsonLd(config.jsonLd);
}

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: `${SITE_URL}/`,
    email: `mailto:${profile.email}`,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: profile.institution,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressCountry: 'IN',
      },
    },
    sameAs: [profile.githubUrl, 'https://www.linkedin.com/in/rohit-p-91026530a/'],
    knowsAbout: profile.researchInterests,
    description: SITE_DESCRIPTION,
  };
}

export function buildProjectJsonLd(project: Project): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projects/${project.slug}`,
    datePublished: `${project.year}`,
    author: {
      '@type': 'Person',
      name: SITE_NAME,
    },
    keywords: project.technology.join(', '),
    ...(project.doi ? { identifier: `https://doi.org/${project.doi}` } : {}),
  };
}

export function buildPublicationJsonLd(pub: Publication): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: pub.title,
    author: pub.authors.map((name) => ({ '@type': 'Person', name })),
    datePublished: pub.publishedDate ?? `${pub.year}`,
    isPartOf: {
      '@type': 'Periodical',
      name: pub.venue,
    },
    ...(pub.doi ? { sameAs: `https://doi.org/${pub.doi}`, identifier: pub.doi } : {}),
    ...(pub.abstract ? { abstract: pub.abstract } : {}),
  };
}

export function buildNoteJsonLd(note: TechnicalNote): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: note.title,
    description: note.summary,
    url: `${SITE_URL}/notes/${note.slug}`,
    author: {
      '@type': 'Person',
      name: SITE_NAME,
    },
  };
}
