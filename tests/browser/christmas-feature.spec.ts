// Checks pre-rendered bilingual feature pages, metadata, previews, and editor navigation.
// Uses the built local /UInya/ site only; fonts are isolated from the network.
import { test, expect } from '@playwright/test';

const locales = [
  { language: 'ja', path: 'christmas/', heading: '冬の贈りものに、', cta: '無料エディタで作る' },
  { language: 'en', path: 'en/christmas/', heading: 'A little cat magic', cta: 'Create in the free editor' },
] as const;

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.googleapis.com/**', route => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
});

for (const locale of locales) {
  test(`${locale.language} feature is readable without JavaScript and has unique search metadata`, async ({ browser, request, baseURL }) => {
    const response = await request.get(locale.path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(`<html lang="${locale.language}">`);
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/name="description"/g)).toHaveLength(1);
    expect(html.match(/rel="canonical"/g)).toHaveLength(1);
    expect(html).toContain(`rel="canonical" href="https://czmirror.github.io/UInya/${locale.path}"`);
    expect(html).toContain('property="og:image" content="https://czmirror.github.io/UInya/brand/header-cat.png"');
    for (const lang of ['ja', 'en', 'x-default']) expect(html).toContain(`hreflang="${lang}"`);
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.route('https://fonts.googleapis.com/**', route => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    if (!baseURL) throw new Error('A browser baseURL is required');
    await page.goto(new URL(locale.path, baseURL).href);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(locale.heading);
    await expect(page.locator('#collection figure')).toHaveCount(16);
    await expect(page.locator('main ol li')).toHaveCount(3);
    await expect(page.locator('#license-title')).toBeVisible();
    expect(await page.getByRole('link', { name: locale.cta }).first().evaluate((link: HTMLAnchorElement) => link.href)).toBe(baseURL);
    await page.getByRole('link', { name: locale.language === 'ja' ? 'English' : '日本語', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale.language === 'ja' ? 'en' : 'ja');
    await context.close();
  });
}

test('localized navigation updates the document and retains editor storage', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('christmas/');
  await page.evaluate(() => localStorage.setItem('uinya-locale', 'ja'));
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(await page.evaluate(() => localStorage.getItem('uinya-locale'))).toBe('ja');
  await expect(page).toHaveTitle('16 Christmas & Winter Cat Assets | Free SVG & PNG Editor UInya');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://czmirror.github.io/UInya/en/christmas/');
  await page.getByRole('link', { name: 'Create in the free editor', exact: false }).first().click();
  await expect(page.locator('canvas.upper-canvas')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.getItem('uinya-locale'))).toBe('ja');
  await page.getByRole('button', { name: '矩形を追加', exact: true }).click();
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: '冬のねこ素材特集（別タブ）', exact: true }).click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/\/UInya\/christmas\/$/);
  await expect(page.getByRole('button', { name: '選択を削除', exact: true })).toBeEnabled();
  await popup.close();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  const englishPopupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Winter cat collection (new tab)', exact: true }).click();
  const englishPopup = await englishPopupPromise;
  await expect(englishPopup).toHaveURL(/\/UInya\/en\/christmas\/$/);
  await expect(englishPopup.locator('html')).toHaveAttribute('lang', 'en');
  expect(await page.evaluate(() => localStorage.getItem('uinya-locale'))).toBe('en');
  await expect(page.getByRole('button', { name: 'Add Rectangle', exact: true })).toBeVisible();
  await englishPopup.close();
  const sitemap = await request.get('sitemap.xml');
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(3);
  for (const path of ['', 'christmas/', 'en/christmas/']) expect(xml).toContain(`<loc>https://czmirror.github.io/UInya/${path}</loc>`);
  expect(errors).toEqual([]);
});

test('all previews render at desktop and mobile widths with visible keyboard focus', async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (new URL(response.url()).origin === new URL(baseURL ?? 'http://127.0.0.1:4187/').origin && response.status() >= 400) errors.push(response.url()); });
  for (const locale of locales) {
    await page.goto(locale.path);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.screenshot({ path: test.info().outputPath(`uinya-feature-${locale.language}-${width}.png`), fullPage: true });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.getByRole('link', { name: locale.cta }).first().focus();
      expect(await page.getByRole('link', { name: locale.cta }).first().evaluate(element => getComputedStyle(element).outlineStyle)).toBe('solid');
    }
  }
  expect(errors).toEqual([]);
});

test('failed preview images leave names and editor links usable', async ({ page }) => {
  await page.route('**/templates/**/*.svg', route => route.abort());
  await page.route('**/parts/**/*.svg', route => route.abort());
  await page.goto('christmas/');
  await expect(page.locator('#collection figure')).toHaveCount(16);
  await expect(page.getByText('ねこ耳のクリスマスリース', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: '無料エディタで作る' }).first()).toBeVisible();
  await expect(page.locator('main ol li')).toHaveCount(3);
});
