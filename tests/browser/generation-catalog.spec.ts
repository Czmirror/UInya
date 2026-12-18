// Checks every current generator candidate against its real SVG and square placement bounds.
import { test, expect } from '@playwright/test';
import { generateRandomLayout, isGenerationPurpose } from '../../src/lib/templates/randomCatUi';

test('all twenty-seven variations resolve to real shelf assets and fit the artboard', async ({ request }) => {
  const seen = new Set<string>();
  for (const theme of ['honey', 'peach', 'strawberry']) {
    for (let index = 0; index < 9; index++) {
      const random = () => (index + 0.5) / 9;
      const result = generateRandomLayout(theme, undefined, random);
      expect(result.themeId).toBe(theme);
      seen.add(result.variantId);
      expect(result.parts).toHaveLength(1);
      for (const part of result.parts) {
        const response = await request.get(`.${part.svgFile}`);
        expect(response.status()).toBe(200);
        const svg = await response.text();
        const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
        expect(viewBox).not.toBeNull();
        const width = Number(viewBox![1]);
        const height = Number(viewBox![2]);
        expect(part.x).toBeGreaterThanOrEqual(0);
        expect(part.y).toBeGreaterThanOrEqual(0);
        expect(part.x + part.scale).toBeLessThanOrEqual(1);
        expect(part.y + part.scale * height / width).toBeLessThanOrEqual(1);
      }
      expect(generateRandomLayout(theme, result.variantId, random).variantId).not.toBe(result.variantId);
    }
  }
  expect(seen.size).toBe(27);
  expect(['honey', 'peach', 'strawberry']).toContain(generateRandomLayout('obsolete', undefined, () => 0).themeId);
});


test('explicit purposes filter every theme and remakes retain the resolved purpose', () => {
  const paths = { face: /\/parts\/face\//, button: /(?:\/|-)button\.svg$/, frame: /(?:\/|-)frame\.svg$/, icon: /(?:\/avatar|-icon)\.svg$/ };
  for (const theme of ['honey', 'peach', 'strawberry']) {
    for (const purpose of ['face', 'button', 'frame', 'icon'] as const) {
      for (const sample of [0, 0.5, 0.999999]) {
        const result = generateRandomLayout(theme, undefined, () => sample, purpose);
        expect(result.purpose).toBe(purpose);
        expect(result.themeId).toBe(theme);
        expect(result.parts[0].svgFile).toMatch(paths[purpose]);
        const remake = generateRandomLayout(result.themeId, result.variantId, () => sample, result.purpose);
        expect(remake.purpose).toBe(purpose);
        expect(remake.variantId).not.toBe(result.variantId);
        expect(remake.themeId).toBe(theme);
      }
    }
  }
});

test('unknown purposes are rejected before selecting artwork', () => {
  expect(isGenerationPurpose('auto')).toBe(true);
  for (const value of ['', null, [], {}, 'gauge', 'constructor']) {
    expect(isGenerationPurpose(value)).toBe(false);
    expect(() => Reflect.apply(generateRandomLayout, undefined, [undefined, undefined, Math.random, value])).toThrow(RangeError);
  }
});


test('additional SVGs are self-contained and frames keep a transparent center', async ({ request, page }) => {
  for (const theme of ['honey', 'peach', 'strawberry']) {
    for (const file of ['peek-button', 'keepsake-frame', 'charm-icon']) {
      const response = await request.get(`./templates/collections/${theme}/${file}.svg`);
      expect(response.status()).toBe(200);
      const source = await response.text();
      const rendered = await page.evaluate(async (svg) => {
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
        const forbidden = doc.querySelector('parsererror,script,foreignObject,image,use,text,style');
        const unsafeAttribute = Array.from(doc.querySelectorAll('*')).some(element =>
          Array.from(element.attributes).some(attribute =>
            /^on/i.test(attribute.name) || /href/i.test(attribute.name) || /url\s*\(/i.test(attribute.value)));
        const image = new Image();
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(image, 0, 0);
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        return {
          unsafe: Boolean(forbidden) || unsafeAttribute,
          paintedPixels: pixels.filter((value, index) => index % 4 === 3 && value > 0).length,
          centerAlpha: ctx.getImageData(160, 130, 1, 1).data[3],
        };
      }, source);
      expect(rendered.unsafe).toBe(false);
      expect(rendered.paintedPixels).toBeGreaterThan(1000);
      if (file === 'keepsake-frame') expect(rendered.centerAlpha).toBe(0);
    }
  }
});
