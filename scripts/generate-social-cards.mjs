import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { brand } from '../src/lib/identity.ts';
import { offers } from '../src/lib/offers.ts';
import { turkishOffers } from '../src/lib/turkish-offers.ts';
import { resources, sampleReport, turkishResourcePublications } from '../src/lib/resources.ts';

const directory = new URL('../public/social/', import.meta.url);
const logo = await readFile(new URL('../public/brand-mark.svg', import.meta.url), 'base64');
const hero = await readFile(new URL('../public/hero-security.svg', import.meta.url), 'base64');
const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url), 'base64');
const palette = await readFile(new URL('../src/brand.css', import.meta.url), 'utf8');
const browser = await chromium.launch();

try {
  await mkdir(directory, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><img src="data:image/svg+xml;base64,${favicon}" width="192" height="192" alt="">`);
  await page.locator('img').screenshot({
    path: fileURLToPath(new URL('../public/favicon.png', import.meta.url)),
    omitBackground: true,
  });

  // An ICO directory can point to PNG images at each favicon size.
  const iconSizes = [16, 32];
  const iconDirectory = Buffer.alloc(6 + 16 * iconSizes.length);
  iconDirectory.writeUInt16LE(1, 2);
  iconDirectory.writeUInt16LE(iconSizes.length, 4);
  const iconImages = [];
  let imageOffset = iconDirectory.length;
  for (const [index, size] of iconSizes.entries()) {
    const icon = page.locator('img');
    await icon.evaluate((image, dimension) => {
      image.width = dimension;
      image.height = dimension;
    }, size);
    const png = await icon.screenshot({ omitBackground: true });
    const entry = 6 + 16 * index;
    iconDirectory[entry] = size;
    iconDirectory[entry + 1] = size;
    iconDirectory.writeUInt16LE(1, entry + 4);
    iconDirectory.writeUInt16LE(32, entry + 6);
    iconDirectory.writeUInt32LE(png.length, entry + 8);
    iconDirectory.writeUInt32LE(imageOffset, entry + 12);
    iconImages.push(png);
    imageOffset += png.length;
  }
  await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([iconDirectory, ...iconImages]));

  await page.setContent(`<!doctype html>
<html lang="en">
<meta charset="UTF-8">
<style>
  ${palette}
  * { box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    margin: 0;
    color: var(--paper);
    font: 20px/1.35 Arial, sans-serif;
    background: var(--ink);
  }
  main {
    height: 100%;
    padding: 68px 78px 70px;
    position: relative; overflow: hidden;
    display: grid;
    grid-template-rows: auto 1fr auto;
  }
  header { display: flex; align-items: center; gap: 16px; font-size: 23px; font-weight: 700; }
  header img { width: 60px; height: auto; }
  section { align-self: center; max-width: 930px; }
  h1 { margin: 14px 0 0; max-width: 18ch; font-size: 72px; line-height: 1.03; letter-spacing: -.035em; }
  .content-label { color: var(--accent); font-weight: 700; font-size: 19px; }
  body.site-card main {
    color: var(--ink);
    background: var(--paper) url("data:image/svg+xml;base64,${hero}") right 32px top 65px / 510px auto no-repeat;
  }
  .site-card section { max-width: 555px; }
  .site-card h1 { font-size: 64px; }
  body:not(.site-card) main::before {
    content: "";
    position: absolute;
    top: 0;
    right: 3px;
    width: 196px;
    height: 400px;
    transform: skewX(-32deg);
    background: repeating-linear-gradient(90deg, #8093ad 0 1px, transparent 1px 14px);
    border-left: 24px solid #e76545;
  }
  body:not(.site-card) header img { filter: brightness(0) invert(1); }
  body:not(.site-card) .content-label { color: #ff977d; }
  body:not(.site-card) section { max-width: 860px; }
  footer { padding-top: 22px; border-top: 1px solid var(--rule); color: var(--raised); font-size: 25px; }
  .site-card footer { color: var(--text-muted); }
</style>
<main>
  <header><img src="data:image/svg+xml;base64,${logo}" alt="">${brand}</header>
  <section><div class="content-label"></div><h1></h1></section>
  <footer></footer>
</main>
</html>`);

  const cards = [
    {
      file: new URL('../public/og-image.jpg', import.meta.url),
      title: 'Product security for SaaS teams',
      trigger: 'INDEPENDENT SECURITY CONSULTING',
      result: 'Web, API, and AI application security reviews',
      siteCard: true,
    },
    {
      file: new URL('tr.jpg', directory),
      title: 'SaaS ürünleri için güvenlik incelemeleri',
      trigger: 'BAĞIMSIZ GÜVENLİK DANIŞMANLIĞI',
      result: 'Web, API ve AI uygulamaları için güvenlik incelemeleri',
      siteCard: true,
    },
    {
      file: new URL(`${turkishResourcePublications.sampleReport.path.split('/')[2]}.jpg`, directory),
      title: 'Örnek güvenlik raporu ve yönetici özeti',
      trigger: 'ÖRNEK RAPOR',
      result: 'Bir SaaS sürümü için teknik bulgu, düzeltme önceliği ve retest durumu',
      siteCard: false,
    },
    ...offers.flatMap(({ slug, title }) => {
      const offer = turkishOffers[slug];
      return [
        { file: new URL(`${offer.slug}.jpg`, directory), title, trigger: offer.trigger, result: offer.result, siteCard: false },
        {
          file: new URL(`${offer.guide.path.split('/')[2]}.jpg`, directory),
          title: offer.guide.label.replace(/ kapsam rehberi$/, ''), trigger: 'KAPSAM REHBERİ', result: offer.brief, siteCard: false,
        },
      ];
    }),
    ...offers.map(({ slug, title, trigger, result }) => ({
      file: new URL(`${slug}.jpg`, directory), title, trigger, result, siteCard: false,
    })),
    ...resources.map(({ slug, seoTitle, description }) => ({
      file: new URL(`${slug}.jpg`, directory),
      title: seoTitle,
      trigger: slug === sampleReport.slug ? 'SAMPLE REPORT' : 'BUYER GUIDE',
      result: description,
      siteCard: false,
    })),
  ];

  for (const { file, title, trigger, result, siteCard } of cards) {
    await page.evaluate(({ title, trigger, result, siteCard }) => {
      document.body.classList.toggle('site-card', siteCard);
      document.querySelector('.content-label').textContent = trigger;
      document.querySelector('h1').textContent = title;
      document.querySelector('footer').textContent = result;
    }, { title, trigger, result, siteCard });
    const fits = await page.evaluate(() => {
      const section = document.querySelector('section').getBoundingClientRect();
      const footer = document.querySelector('footer').getBoundingClientRect();
      return section.bottom + 16 <= footer.top && document.documentElement.scrollWidth <= 1200;
    });
    if (!fits) throw new Error(`The social card text does not fit: ${file.pathname}`);
    await page.screenshot({
      path: fileURLToPath(file),
      type: 'jpeg',
      quality: 87,
    });
  }
} finally {
  await browser.close();
}
