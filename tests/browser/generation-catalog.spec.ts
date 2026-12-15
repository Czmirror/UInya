// Checks every current generator candidate against its real SVG and square placement bounds.
import { test, expect } from '@playwright/test';
import { generateRandomLayout, isGenerationPurpose } from '../../src/lib/templates/randomCatUi';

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


test('explicit purposes filter every theme and remakes retain the resolved purpose', () => {
  const paths = { face: '/parts/face/', button: '/button.svg', frame: '/frame.svg', icon: '/avatar.svg' };
  for (const theme of ['honey', 'peach', 'strawberry']) {
    for (const purpose of ['face', 'button', 'frame', 'icon'] as const) {
      for (const sample of [0, 0.5, 0.999999]) {
        const result = generateRandomLayout(theme, undefined, () => sample, purpose);
        expect(result.purpose).toBe(purpose);
        expect(result.themeId).toBe(theme);
        expect(result.parts[0].svgFile).toContain(paths[purpose]);
        const remake = generateRandomLayout(result.themeId, result.variantId, () => sample, result.purpose);
        expect(remake.purpose).toBe(purpose);
        expect(remake.variantId).not.toBe(result.variantId);
        if (purpose === 'face') expect(remake.themeId).toBe(theme);
        else expect(remake.themeId).not.toBe(theme);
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
