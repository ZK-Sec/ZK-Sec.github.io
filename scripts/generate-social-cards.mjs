import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { offers } from '../src/lib/offers.ts';

const directory = new URL('../public/social/', import.meta.url);
const logo = await readFile(new URL('../public/favicon.svg', import.meta.url), 'base64');
const browser = await chromium.launch();

try {
  await mkdir(directory, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html>
<html lang="en">
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    margin: 0;
    color: #f2f4fb;
    font: 20px/1.35 Arial, sans-serif;
    background:
      linear-gradient(90deg, rgba(184, 93, 228, .08) 1px, transparent 1px),
      linear-gradient(rgba(184, 93, 228, .08) 1px, transparent 1px),
      radial-gradient(ellipse at 92% 20%, #321a48, #111827 64%);
    background-size: 56px 56px, 56px 56px, auto;
  }
  main {
    height: 100%;
    padding: 68px 78px 70px;
    border-top: 8px solid #cc73f8;
    display: grid;
    grid-template-rows: auto 1fr auto;
  }
  header { display: flex; align-items: center; gap: 16px; font-size: 23px; font-weight: 700; }
  header img { width: 48px; height: 48px; }
  section { align-self: center; max-width: 930px; }
  h1 { margin: 14px 0 0; max-width: 18ch; font-size: 72px; line-height: 1.03; letter-spacing: -.035em; }
  .content-label { color: #e0a4ff; font-weight: 700; font-size: 19px; }
  footer { padding-top: 22px; border-top: 1px solid #514266; color: #c9c4d9; font-size: 25px; }
</style>
<main>
  <header><img src="data:image/svg+xml;base64,${logo}" alt="">Zero Knowledge Security</header>
  <section><div class="content-label"></div><h1></h1></section>
  <footer></footer>
</main>
</html>`);

  for (const { slug, title, trigger, result } of offers) {
    await page.evaluate(({ title, trigger, result }) => {
      document.querySelector('.content-label').textContent = trigger;
      document.querySelector('h1').textContent = title;
      document.querySelector('footer').textContent = result;
    }, { title, trigger, result });
    const fits = await page.evaluate(() => {
      const section = document.querySelector('section').getBoundingClientRect();
      const footer = document.querySelector('footer').getBoundingClientRect();
      return section.bottom + 16 <= footer.top && document.documentElement.scrollWidth <= 1200;
    });
    if (!fits) throw new Error(`The social card text does not fit: ${slug}`);
    await page.screenshot({
      path: fileURLToPath(new URL(`${slug}.jpg`, directory)),
      type: 'jpeg',
      quality: 87,
    });
  }
} finally {
  await browser.close();
}
