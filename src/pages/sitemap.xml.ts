import type { APIRoute } from 'astro';
import { offers } from '../lib/offers';
import { resources } from '../lib/resources';
import { services } from '../lib/services';
import { turkishOffers, turkishOfferPath } from '../lib/turkish-offers';

export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/', '/tr/', '/tr/hakkimizda/', '/tr/iletisim/', '/tr/calisma-sureci/', '/services/', '/about/', '/contact/', '/privacy/', '/resources/', '/engagement-process/',
    ...services.map(({ slug }) => `/services/${slug}/`),
    ...offers.map(({ slug }) => `/engagements/${slug}/`),
    ...Object.values(turkishOffers).map(turkishOfferPath),
  ];
  const urls = [
    ...paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`),
    `<url><loc>${new URL('/tr/web-api-guvenlik-incelemesi/', site)}</loc><lastmod>2026-12-11</lastmod></url>`,
    `<url><loc>${new URL('/tr/yapay-zeka-guvenlik-incelemesi/', site)}</loc><lastmod>2026-12-11</lastmod></url>`,
    `<url><loc>${new URL('/tr/ornek-guvenlik-inceleme-raporu/', site)}</loc><lastmod>2026-12-11</lastmod></url>`,
    ...resources.map(({ slug, publishedOn }) => {
      const location = new URL(`/resources/${slug}/`, site);
      return `<url><loc>${location}</loc><lastmod>${publishedOn.slice(0, 10)}</lastmod></url>`;
    }),
  ].join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
