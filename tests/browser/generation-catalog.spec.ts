// Checks every current generator candidate against its real SVG and square placement bounds.
import { test, expect } from '@playwright/test';
import { generateRandomLayout } from '../../src/lib/templates/randomCatUi';

test('all eighteen variations resolve to real shelf assets and fit the artboard', async ({ request }) => {
  const seen = new Set<string>();
  for (const theme of ['honey', 'peach', 'strawberry']) {
    for (let index = 0; index < 6; index++) {
      const random = () => (index + 0.5) / 6;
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
  expect(seen.size).toBe(18);
  expect(['honey', 'peach', 'strawberry']).toContain(generateRandomLayout('obsolete', undefined, () => 0).themeId);
});
