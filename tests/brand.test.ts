import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const css = readFileSync('src/brand.css', 'utf8');
const colors = Object.fromEntries([...css.matchAll(/--([a-z-]+): (#[a-f0-9]{6});/g)]
  .map(([, name, value]) => [name, value]));

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}

test('brand colors stay legible on paper, buttons and report panels', () => {
  function check(foreground: string, background: string, minimum = 4.5) {
    const a = luminance(colors[foreground]);
    const b = luminance(colors[background]);
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    expect(ratio, foreground + ' on ' + background).toBeGreaterThanOrEqual(minimum);
  }

  for (const surface of ['surface', 'paper', 'band', 'raised']) {
    for (const text of ['ink', 'text-muted', 'signal', 'signal-muted', 'positive', 'negative', 'accent-hover']) {
      check(text, surface);
    }
    check('field-edge', surface, 3);
  }
  for (const button of ['ink', 'signal', 'accent']) check('paper', button);
});

test('the browser chrome and standalone marks use the site palette', () => {
  const layout = readFileSync('src/layouts/Site.astro', 'utf8');
  expect(layout).toContain(`name="theme-color" content="${colors.paper}"`);
  for (const mark of ['favicon', 'brand-mark', 'hero-security', 'hero-security-finding', 'hero-security-retest']) {
    const svg = readFileSync(`public/${mark}.svg`, 'utf8');
    expect(svg).toContain(mark.startsWith('hero-') ? colors.signal : colors.ink);
    expect(svg).toContain(colors.accent);
  }
});
