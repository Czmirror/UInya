// Test GA4 policy and the built UI with all Google tag traffic intercepted.
// Even the production-origin cases serve local files and never contact GA4.
import { expect, test, type Page } from '@playwright/test';
import { assetParameters, publishedPage, sourceOrigin } from '../../src/lib/analytics/policy';

const origin = 'https://czmirror.github.io';
const site = origin + '/UInya/';
const errors = new WeakMap<Page, string[]>();

test('only published paths, fixed sources and catalog IDs are eligible', () => {
  for (const url of ['http://czmirror.github.io/UInya/', origin + '.example/UInya/', origin + '/UInya2/',
    site + 'private/', 'http://127.0.0.1:4187/UInya/']) expect(publishedPage(new URL(url))).toBeNull();
  expect(publishedPage(new URL(site + '?secret=private#hidden'))).toEqual({ page_location: site, page_title: 'UInya Editor' });
  expect(sourceOrigin('https://t.co/example?private')).toBe('https://t.co/');
  expect(sourceOrigin('https://www.google.com/search?q=private')).toBe('https://www.google.com/');
  expect(sourceOrigin('https://x.com.invalid/')).toBe('');
  expect(sourceOrigin('')).toBe('');
  expect(assetParameters('accent-paw-coin')).toEqual({ asset_id: 'accent-paw-coin' });
  for (const id of ['', 'unknown', 'private'.repeat(1000), '__proto__']) expect(assetParameters(id)).toBeNull();
});

test.beforeEach(async ({ page }) => {
  const failures: string[] = [];
  errors.set(page, failures);
  page.on('pageerror', e => failures.push(e.message));
  page.on('console', message => {
    if (message.type() !== 'error') return;
    // The two fault cases deliberately fail the tag request.
    if (message.location().url.startsWith('https://www.googletagmanager.com/') &&
      message.text().startsWith('Failed to load resource')) return;
    failures.push(message.text());
  });
  await page.route('https://fonts.googleapis.com/**', route => route.fulfill({ contentType: 'text/css', body: '' }));
});

test.afterEach(({ page }) => { expect(errors.get(page)).toEqual([]); });

async function isolate(page: Page, baseURL: string | undefined, fault = '') {
  if (!baseURL) throw new Error('Missing preview URL');
  let requests = 0;
  await page.route(origin + '/**', async route => {
    const url = new URL(route.request().url());
    if (!url.pathname.startsWith('/UInya/')) return route.abort();
    const file = url.pathname.slice('/UInya/'.length);
    await route.fulfill({ path: 'build/' + file + (file.endsWith('/') || !file ? 'index.html' : '') });
  });
  await page.route('https://www.googletagmanager.com/**', async route => {
    requests++;
    if (fault === 'offline') return route.abort();
    if (fault === 'slow') return;
    await route.fulfill({ status: fault === 'server' ? 500 : 200, contentType: 'application/javascript', body: '' });
  });
  return () => requests;
}

function button(page: Page, name: string) {
  return page.getByRole('button', { name, exact: true });
}

function events(page: Page) {
  return page.evaluate(() => {
    const queue: IArguments[] = Reflect.get(window, 'dataLayer') ?? [];
    return queue.filter(args => args[0] === 'event').map(args => String(args[1]));
  });
}

test('local approval never loads the production tag', async ({ page, baseURL }) => {
  const count = await isolate(page, baseURL);
  await page.goto('./');
  await button(page, '許可する').click();
  await page.reload();
  await expect(page.locator('canvas.upper-canvas')).toBeVisible();
  expect(count()).toBe(0);
  expect(await events(page)).toEqual([]);
});

test('consent gates views, artwork and downloads, including withdrawal', async ({ page, baseURL }) => {
  const count = await isolate(page, baseURL);
  await page.goto(site + '?q=private#private');
  await expect(page.locator('canvas.upper-canvas')).toBeVisible();
  await test.info().attach('Desktop', { body: await page.screenshot({ path: test.info().outputPath('notice.png') }), contentType: 'image/png' });
  await button(page, '許可しない').click();
  await page.reload();
  await expect(page.locator('canvas.upper-canvas')).toBeVisible();
  await expect(button(page, '許可する')).toHaveCount(0);
  expect(count()).toBe(0);
  await button(page, 'アクセス解析の設定').press('Enter');
  await button(page, '許可する').click();
  await expect.poll(() => events(page)).toEqual(['page_view']);
  await button(page, '勇者ねこの体力ゲージ').first().click();
  await button(page, '別の案を追加').click();
  await button(page, '直前の案を作り直す').click();
  await expect.poll(() => events(page)).toEqual(['page_view', 'asset_select', 'design_generate', 'design_remake']);
  for (const name of ['SVG', 'PNG']) {
    await Promise.all([page.waitForEvent('download'), button(page, name).click()]);
  }
  const commands = await page.evaluate(() => JSON.stringify(Reflect.get(window, 'dataLayer')));
  const startup = await page.evaluate(() => {
    const queue: IArguments[] = Reflect.get(window, 'dataLayer');
    return queue.map(args => args[0]);
  });
  expect(startup.slice(0, 4)).toEqual(['consent', 'set', 'js', 'config']);
  expect(JSON.parse(commands)[1][1]).toMatchObject({
    send_page_view: false, page_location: site, page_referrer: '', cookie_path: '/UInya/', cookie_prefix: 'uinya'
  });
  expect(commands).toContain('hero-cat-health');
  expect(commands).not.toContain('private');
  const expected = ['page_view', 'asset_select', 'design_generate', 'design_remake', 'export_svg', 'export_png'];
  expect(await events(page)).toEqual(expected);
  await button(page, 'アクセス解析の設定').click();
  await button(page, '許可しない').click();
  await Promise.all([page.waitForEvent('download'), button(page, 'SVG').click()]);
  expect(await events(page)).toEqual(expected);
  await button(page, 'アクセス解析の設定').click();
  await button(page, '許可する').click();
  expect(await events(page)).toEqual(expected);
  expect(count()).toBe(1);
});

test('narrow bilingual pages count navigation once and allow a change of mind', async ({ page, baseURL }) => {
  const count = await isolate(page, baseURL);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(site + 'en/christmas/');
  await expect(button(page, 'Allow')).toBeVisible();
  await test.info().attach('Mobile', { body: await page.screenshot({ path: test.info().outputPath('notice.png') }), contentType: 'image/png' });
  await button(page, 'Allow').click();
  await expect.poll(() => events(page)).toEqual(['page_view']);
  await page.getByRole('link', { name: '日本語', exact: true }).click();
  await expect.poll(() => events(page)).toEqual(['page_view', 'page_view']);
  await button(page, 'アクセス解析の設定').click();
  await button(page, '許可しない').click();
  expect(count()).toBe(1);
});

for (const fault of ['offline', 'server', 'slow']) {
  test('editor remains usable when tag is ' + fault, async ({ page, baseURL }) => {
    const count = await isolate(page, baseURL, fault);
    await page.goto(site);
    await expect(page.locator('canvas.upper-canvas')).toBeVisible();
    if (fault === 'slow') await page.clock.install();
    await button(page, '許可する').click();
    await expect.poll(count).toBe(1);
    if (fault === 'slow') await page.clock.fastForward(11_000);
    await button(page, '矩形を追加').click();
    await Promise.all([page.waitForEvent('download'), button(page, 'SVG').click()]);
    expect(await events(page)).toEqual([]);
  });
}
