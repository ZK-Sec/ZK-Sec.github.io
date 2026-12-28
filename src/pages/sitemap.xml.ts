import type { APIRoute } from 'astro';
import { founder } from '../lib/identity';
import { offers } from '../lib/offers';
import { aiGuideLanguageAlternates, checklistUpdate, resources, sampleReport, turkishResourcePublications, webGuide } from '../lib/resources';
import { services } from '../lib/services';
import { turkishOffers, turkishOfferPath } from '../lib/turkish-offers';

// Record significant published changes to these pages, independently of build dates.
const contentUpdates: Record<string, string> = {
  '/engagements/': '2026-12-28',
  '/tr/hizmetler/': '2026-12-28',
  '/services/security-training/': '2026-12-28',
  [`/resources/${webGuide.slug}/`]: webGuide.updatedOn.slice(0, 10),
  [aiGuideLanguageAlternates.en]: checklistUpdate.slice(0, 10),
  [`/resources/${sampleReport.slug}/`]: sampleReport.updatedOn.slice(0, 10),
  '/resources/security-fix-verification-checklist/': checklistUpdate.slice(0, 10),
  '/resources/customer-security-review-evidence/': '2026-12-13',
  '/resources/external-attack-surface-management-checklist/': '2026-12-13',
  '/resources/secure-development-workshop-scoping/': '2026-12-13',
  '/resources/cloud-security-review-checklist/': checklistUpdate.slice(0, 10),
  '/tools/': '2026-12-13',
  '/tr/araclar/': '2026-12-13',
  '/services/': '2026-12-13',
  '/resources/': '2026-12-13',
  '/': '2026-12-13',
  '/about/': '2026-12-13',
  [founder.languageAlternates.en]: '2026-12-13',
  [founder.languageAlternates.tr]: '2026-12-13',
  '/contact/': '2026-12-13',
  '/engagements/application-security-review/': '2026-12-13',
  '/engagements/ai-security-review/': '2026-12-13',
  [turkishOfferPath(turkishOffers['application-security-review'])]: '2026-12-13',
  [turkishOfferPath(turkishOffers['ai-security-review'])]: '2026-12-13',
  '/engagement-process/': '2026-12-28',
  '/privacy/': '2026-12-13',
  '/tr/': '2026-12-13',
  '/tr/calisma-sureci/': '2026-12-13',
  '/tr/hakkimizda/': '2026-12-13',
  '/tr/iletisim/': '2026-12-13',
  [turkishOfferPath(turkishOffers['external-attack-surface-management'])]: '2026-12-13',
  [turkishOfferPath(turkishOffers['secure-development-workshop'])]: '2026-12-13',
};

export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/', '/tr/', '/engagements/', '/tr/hizmetler/', '/tools/', '/tr/araclar/', '/tr/hakkimizda/', '/tr/iletisim/', '/tr/calisma-sureci/', '/services/', '/about/', '/contact/', '/privacy/', '/resources/', '/engagement-process/',
    ...Object.values(founder.languageAlternates),
    ...services.map(({ slug }) => `/services/${slug}/`),
    ...offers.map(({ slug }) => `/engagements/${slug}/`),
    ...Object.values(turkishOffers).map(turkishOfferPath),
  ];
  const urls = [
    ...paths.map((path) => {
      const location = new URL(path, site);
      const updatedOn = contentUpdates[path];
      return `<url><loc>${location}</loc>${updatedOn ? `<lastmod>${updatedOn}</lastmod>` : ''}</url>`;
    }),
    ...Object.values(turkishResourcePublications).map(({ path, updatedOn }) =>
      `<url><loc>${new URL(path, site)}</loc><lastmod>${updatedOn.slice(0, 10)}</lastmod></url>`,
    ),
    ...resources.map(({ slug, publishedOn }) => {
      const path = `/resources/${slug}/`;
      const location = new URL(path, site);
      return `<url><loc>${location}</loc><lastmod>${contentUpdates[path] ?? publishedOn.slice(0, 10)}</lastmod></url>`;
    }),
  ].join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
