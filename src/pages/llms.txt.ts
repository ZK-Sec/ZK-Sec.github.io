import type { APIRoute } from 'astro';
import { brand, employeeCount, founder, legalName, positioning } from '../lib/identity';
import { offers } from '../lib/offers';
import { exposureGuideLanguageAlternates, resources, workshopGuideLanguageAlternates } from '../lib/resources';
import { services, threatServices } from '../lib/services';
import { turkishOffers, turkishOfferPath } from '../lib/turkish-offers';

export const GET: APIRoute = ({ site }) => {
  const link = (title: string, path: string, description: string) =>
    `- [${title}](${new URL(path, site).href}): ${description}`;

  const content = [
    `# ${brand}`,
    `> ${positioning.description}`,
    positioning.focus,
    `${brand} was founded by ${founder.name}. Teams agree on scope, deliverables, access, and evidence handling before work begins.`,
    `${brand} operates as ${legalName}, a company registered in Istanbul, Türkiye, serving clients worldwide. Company employee count: ${employeeCount}.`,
    'Markdown versions: use the text/markdown alternate link on each HTML page. The canonical HTML is the primary source.',
    'Full public text: ' + new URL('/llms-full.txt', site).href,
    'Machine-readable catalogs: ' + ['company','services','resources','reports'].map(name=>new URL('/'+name+'.json',site).href).join(' · '),
    'The sample reports contain fictional scenarios. For current fees, scope and verification terms request a written proposal.',
    '## About and procurement',
    [
      link('About Zero Knowledge Security', '/about/', 'Founder background and public disclosure acknowledgments.'),
      link('Zero Knowledge Security hakkında', '/tr/hakkimizda/', 'Founder background and public disclosure acknowledgments in Turkish.'),
      link(founder.name + ' – Founder Profile', founder.languageAlternates.en, 'Application security research and academic citations.'),
      link(founder.name + ' – Kurucu profili', founder.languageAlternates.tr, 'Uygulama güvenliği araştırmaları ve akademik atıflar.'),
      link('Compare engagements', '/engagements/', 'Inputs and deliverables for four product security services.'),
      link('Hizmet karşılaştırması', '/tr/hizmetler/', 'Teklif hazırlığı ve hizmet çıktıları.'),
      link('Service catalog', '/services/', 'Overview of defined engagements and consulting services.'),
      link('Türkçe siber güvenlik danışmanlığı', '/tr/', 'Turkish-language overview of independent web, API, and AI security reviews for SaaS teams worldwide.'),
      link('Türkçe iletişim', '/tr/iletisim/', 'Submit a Turkish-language project inquiry.'),
      link('Engagement process', '/engagement-process/', 'Scoping, access, evidence handling, delivery, and follow-up.'),
      link('Türkçe çalışma süreci', '/tr/calisma-sureci/', 'Scoping, procurement, access, deliverables, and verification in Turkish.'),
      link('Contact', '/contact/', 'Share the systems in scope and your target date.'),
    ].join('\n'),
    '## Defined engagements',
    offers.map(({ slug, title, description }) => link(title, `/engagements/${slug}/`, description)).join('\n'),
    '## Türkçe hizmet kapsamı',
    offers.map(({ slug, title }) => {
      const offer = turkishOffers[slug];
      return link(title, turkishOfferPath(offer), offer.description);
    }).join('\n'),
    '## Buyer guides and sample report',
    [
      link('Security buyer tools', '/tools/', 'Prepare an RFP, compare quotes and review vendor or AI release readiness.'),
      link('Güvenlik satın alma araçları', '/tr/araclar/', 'Kapsam planı, teklif talebi ve satın alma listeleri.'),
      link('Web ve API güvenlik incelemesi kapsam rehberi', '/tr/web-api-guvenlik-incelemesi/', 'Turkish buyer guide to scope, reporting, and verification for web and API reviews.'),
      link('Yapay zekâ güvenlik incelemesi kapsam rehberi', '/tr/yapay-zeka-guvenlik-incelemesi/', 'Turkish guide to scoping RAG, agent permissions, approvals, and SaaS release evidence.'),
      link('Dış saldırı yüzeyi yönetimi kapsam rehberi', exposureGuideLanguageAlternates.tr, 'Turkish guide to asset ownership, exposure baselines, and monitoring scope.'),
      link('Güvenli yazılım geliştirme atölyesi kapsam rehberi', workshopGuideLanguageAlternates.tr, 'Turkish guide to workshop goals, participants, and follow-up checks.'),
      link('Örnek güvenlik raporu ve yönetici özeti', '/tr/ornek-guvenlik-inceleme-raporu/', 'Illustrative SaaS release security review report in Turkish.'),
      ...resources.map(({ slug, title, description }) => link(title, `/resources/${slug}/`, description)),
    ].join('\n'),
    '## Complementary threat intelligence and monitoring',
    threatServices.map(({ slug, title, description }) => link(title, `/services/${slug}/`, description)).join('\n'),
    '## Other consulting services',
    services.filter((service) => !threatServices.includes(service))
      .map(({ slug, title, description }) => link(title, `/services/${slug}/`, description)).join('\n'),
  ].join('\n\n');

  return new Response(`${content}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
