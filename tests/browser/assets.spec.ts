// Exercises shelf selection, persisted placement counts, and real SVG/PNG downloads.
import { test, expect, type Page, type Download, type Locator } from '@playwright/test';

const representatives = [
  ['顔', 'もも色の子猫', 'Peach Kitten'],
  ['胴体', 'ぽてっと抱っこ胴体', 'Cuddly Body'],
  ['毛柄・頬', 'もも色そばかす', 'Peach Freckles'],
  ['耳', 'もも色の折れ耳', 'Folded Peach Ear'],
  ['目', 'やさしいまつげ目', 'Gentle Lashes'],
  ['鼻', 'もも色ハート鼻', 'Peach Heart Nose'],
  ['口', 'ぺろっと小さな舌', 'Tiny Tongue'],
  ['肉球', 'ふわふわ前足セット', 'Soft Paw Pair'],
  ['しっぽ', 'ふんわり輪っかしっぽ', 'Soft Loop Tail'],
  ['ひげ', 'ぴんと上向きひげ', 'Upturned Whiskers'],
  ['表情', 'てれちゃう頬マーク', 'Shy Blush'],
  ['アクセント', 'もも色のふんわりマフラー', 'Cat Scarf']
] as const;

async function objectCount(page: Page) {
  await page.getByRole('button', { name: '保存', exact: true }).click();
  return page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
    return saved?.canvas.fabricJson.objects.length ?? 0;
  });
}

async function addPart(page: Page, name: string, expectedCount: number, shelf?: Locator) {
  const card = (shelf ?? page).getByRole('button', { name, exact: true });
  await expect(card).toBeVisible();
  const image = card.locator('img');
  await expect.poll(() => image.evaluate((img: HTMLImageElement) =>
    img.complete && img.naturalWidth > 0)).toBe(true);
  await card.click();
  await expect.poll(() => objectCount(page)).toBe(expectedCount);
}

async function downloadBytes(download: Download): Promise<Uint8Array> {
  const stream = await download.createReadStream();
  if (!stream) throw new Error('Download stream was unavailable');
  const bytes: number[] = [];
  for await (const chunk of stream) bytes.push(...(chunk as Uint8Array));
  return new Uint8Array(bytes);
}

async function checkDownloads(page: Page) {
  await page.getByRole('spinbutton', { name: '書き出し幅（px）' }).fill('511');
  await page.getByRole('spinbutton', { name: '書き出し高さ（px）' }).fill('129');
  const svgDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'SVG', exact: true }).click();
  const svg = new TextDecoder().decode(await downloadBytes(await svgDownload));
  const dimensions = await page.evaluate((source) => {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
    return {
      error: Boolean(doc.querySelector('parsererror')),
      width: doc.documentElement.getAttribute('width'),
      height: doc.documentElement.getAttribute('height'),
      shapes: doc.querySelectorAll('path,rect,ellipse,circle').length
    };
  }, svg);
  expect(dimensions.error).toBe(false);
  expect(dimensions.width).toBe('511');
  expect(dimensions.height).toBe('129');
  expect(dimensions.shapes).toBeGreaterThan(0);

  const pngDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'PNG', exact: true }).click();
  const png = await downloadBytes(await pngDownload);
  expect(Array.from(png.subarray(0, 8))).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = new DataView(png.buffer, png.byteOffset, png.byteLength);
  expect(header.getUint32(16)).toBe(511);
  expect(header.getUint32(20)).toBe(129);
  // A valid PNG header alone cannot distinguish artwork from a blank export.
  const hasInk = await page.evaluate(async bytes => {
    const bitmap = await createImageBitmap(new Blob([new Uint8Array(bytes)], { type: 'image/png' }));
    const ctx = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
    if (!ctx) throw new Error('Missing PNG verification canvas');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const pixels = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height).data;
    return pixels.some((value, index) => index % 4 === 3 && value > 0);
  }, Array.from(png));
  expect(hasInk).toBe(true);
  return svg;
}

test.beforeEach(async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', response => {
    if (new URL(response.url()).origin === new URL(baseURL ?? 'http://127.0.0.1:4187/').origin && response.status() >= 400) {
      errors.push(response.status() + ' ' + response.url());
    }
  });
  page.on('requestfailed', request => {
    errors.push('Request failed: ' + request.url());
  });
  // Fonts are external to the editor flow and should not make tests network-dependent.
  await page.route('https://fonts.googleapis.com/**', route =>
    route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await page.goto('./');
  await expect(page.locator('canvas.upper-canvas')).toBeVisible();
  await page.getByRole('button', { name: 'パーツ', exact: true }).click();
  // Register before test actions so errors are checked even when a later assertion fails.
  test.info().annotations.push({ type: 'base-path', description: '/UInya/' });
  browserErrors.set(page, errors);
});

const browserErrors = new WeakMap<Page, string[]>();
test.afterEach(async ({ page }) => {
  expect(browserErrors.get(page) ?? []).toEqual([]);
});

test('all twelve categories place parts and export at the requested dimensions', async ({ page }) => {
  for (const [index, [category, ja, en]] of representatives.entries()) {
    await page.getByRole('button', { name: category, exact: true }).click();
    await addPart(page, ja, index + 1);
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    await expect(page.getByRole('button', { name: en, exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  }
  await checkDownloads(page);
});

test('Christmas accessories can be placed and exported', async ({ page }) => {
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  await addPart(page, 'ねこのサンタ帽', 1);
  await addPart(page, '肉球のプレゼント箱', 2);
  await checkDownloads(page);
});

test('Christmas collection spans all four shelves', async ({ page }) => {
  await page.getByRole('button', { name: 'テンプレート', exact: true }).click();
  const template = page.getByRole('button', { name: 'ねこ耳のクリスマスリース', exact: true }).first();
  await expect.poll(() => template.locator('img').evaluate((img: HTMLImageElement) =>
    img.complete && img.naturalWidth > 0)).toBe(true);
  await template.click();
  await expect.poll(() => objectCount(page)).toBe(1);

  await page.getByRole('button', { name: 'パーツ', exact: true }).click();
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  await addPart(page, 'ひいらぎリボン', 2);

  await page.getByRole('button', { name: 'シルエット', exact: true }).click();
  await page.getByRole('button', { name: 'クラシック', exact: true }).click();
  await addPart(page, 'サンタ帽のおすわり猫', 3);

  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  await page.getByRole('button', { name: /^クリスマスのごあいさつ/ }).click();
  await expect.poll(() => objectCount(page)).toBe(6);
  await test.info().attach('Christmas assets on canvas', {
    body: await page.screenshot(), contentType: 'image/png'
  });
  await checkDownloads(page);
});

test('search metadata and editor content are present in the initial HTML', async ({ request, page }) => {
  const response = await request.get('./');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('<h1');
  expect(html).toContain('UInya（ユーイニャ）');
  expect(html).toContain('猫モチーフのゲームUI素材');
  expect(html).toContain('rel="canonical" href="https://czmirror.github.io/UInya/"');
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain('<loc>https://czmirror.github.io/UInya/</loc>');
  await page.getByText('UInyaについて', { exact: true }).click();
  await expect(page.getByText('UInya（ユーイニャ）', { exact: true })).toBeVisible();
});

test('winter expansion adds twelve designs with Japanese and English labels', async ({ page }) => {
  const winterParts = [
    ['おさかなのくつした', 'Fish Stocking'],
    ['ねこのジンジャークッキー', 'Gingerbread Cat'],
    ['ねこのスノードーム', 'Cat Snow Globe'],
    ['肉球のキャンディケーン', 'Paw Candy Cane'],
    ['ひいらぎのふたつ鈴', 'Holly Bells'],
    ['ねこのお星さま飾り', 'Cat Star Ornament'],
    ['ねこ耳のクリスマスツリー', 'Cat Christmas Tree'],
    ['肉球のあったかミトン', 'Cozy Paw Mittens'],
  ];
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  for (const [index, [ja, en]] of winterParts.entries()) {
    await addPart(page, ja, index + 1);
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    await expect(page.getByRole('button', { name: en, exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  }
  await page.getByRole('button', { name: 'テンプレート', exact: true }).click();
  await addPart(page, '贈りものねこボタン', 9);
  await addPart(page, '冬ねこのポストカード', 10);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Holiday Gift Cat Button', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Winter Cat Postcard', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();

  await page.getByRole('button', { name: 'シルエット', exact: true }).click();
  await page.getByRole('button', { name: 'クラシック', exact: true }).click();
  await addPart(page, 'プレゼントからひょっこり猫', 11);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Gift Box Peeking Cat', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();

  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  await page.getByRole('button', { name: /^冬のプレゼント通知/ }).click();
  await expect.poll(() => objectCount(page)).toBe(14);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Winter Gift Notice/ })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await checkDownloads(page);
});

test('cozy winter cafe designs work across four shelves', async ({ page }) => {
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  for (const [index, [ja, en]] of [
    ['ねこ耳のココアマグ', 'Cat Cocoa Mug'],
    ['ねこ耳のニット帽', 'Cat Knit Hat'],
    ['肉球の雪の結晶', 'Paw Snowflake'],
  ].entries()) {
    await addPart(page, ja, index + 1);
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    await expect(page.getByRole('button', { name: en, exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  }
  await page.getByRole('button', { name: 'テンプレート', exact: true }).click();
  await addPart(page, 'ほっとココアのねこボタン', 4);
  await page.getByRole('button', { name: 'シルエット', exact: true }).click();
  await page.getByRole('button', { name: 'クラシック', exact: true }).click();
  await addPart(page, 'ココアを抱っこする猫', 5);
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  await page.getByRole('button', { name: /^冬ねこの休憩メニュー/ }).click();
  await expect.poll(() => objectCount(page)).toBe(8);
  await test.info().attach('Winter cafe canvas', { body: await page.screenshot(), contentType: 'image/png' });
  await checkDownloads(page);
});

test('the trail quest has four localized shelf designs and exports its editable layout', async ({ page }) => {
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  await addPart(page, 'ねこ耳の探検コンパス', 1);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Cat-Ear Trail Compass', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();

  await page.getByRole('button', { name: 'テンプレート', exact: true }).click();
  await addPart(page, 'ねこ足あとのクエスト手帳', 2);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Cat Trail Journal', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();

  await page.getByRole('button', { name: 'シルエット', exact: true }).click();
  await page.getByRole('button', { name: 'クラシック', exact: true }).click();
  await addPart(page, '地図を読む猫', 3);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Map-Reading Cat', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();

  await page.getByRole('button', { name: '全消去', exact: true }).click();
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const quest = page.getByRole('button', { name: /^足あと探しのクエスト/ });
  await expect(quest).toHaveAccessibleName(/編集できる見出し・進捗/);
  await quest.click();
  await expect.poll(() => objectCount(page)).toBe(3);

  const savedObjects = () => page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
    return saved.canvas.fabricJson.objects.map(({ type, text }: { type: string; text?: string }) => ({ type, text }));
  });
  expect(await savedObjects()).toEqual([
    { type: 'group' },
    { type: 'i-text', text: '足あと探し' },
    { type: 'i-text', text: '2 / 5' },
  ]);
  // The preset places progress at 57.5% across and 55.2% down the canvas.
  const canvas = page.locator('canvas.upper-canvas');
  const { width, height } = await canvas.evaluate(element => {
    const bounds = element.getBoundingClientRect();
    return { width: bounds.width, height: bounds.height };
  });
  await canvas.dblclick({ position: { x: width * 0.575, y: height * 0.552 } });
  await expect(page.locator('textarea[data-fabric-hiddentextarea]')).toBeFocused();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.insertText('3 / 5');
  await page.keyboard.press('Escape');
  await expect.poll(async () => {
    await objectCount(page);
    return savedObjects();
  }).toContainEqual({ type: 'i-text', text: '3 / 5' });

  await test.info().attach('Trail quest editor canvas', {
    body: await page.locator('canvas.lower-canvas').screenshot(), contentType: 'image/png'
  });

  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Pawprint Trail Quest/ }))
    .toHaveAccessibleName(/editable title and progress counter/);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  const svg = await checkDownloads(page);
  expect(svg).toContain('足あと探し');
  expect(svg).toContain('3 / 5');
});

test('quest shelf previews and toolbar hints fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 830 });
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const quest = page.getByRole('button', { name: /^足あと探しのクエスト/ });
  const previews = page.locator('aside button > svg:has(image)');
  expect(await previews.count()).toBeGreaterThan(1);
  await expect(quest.locator('svg image')).toBeVisible();
  const image = await quest.locator('svg image').boundingBox();
  expect(image?.width).toBeGreaterThan(110);
  const bakery = page.getByRole('button', { name: /^ねこパン屋の値札/ }).locator('svg image');
  await expect(bakery).toHaveCount(2);
  expect((await bakery.first().boundingBox())?.width).toBeGreaterThan(110);
  const cropped = await previews.evaluateAll(items => items.flatMap(svg => {
    const card = svg.getBoundingClientRect();
    return [...svg.querySelectorAll('image, text')].filter(child => {
      const box = child.getBoundingClientRect();
      return box.left < card.left - 1 || box.right > card.right + 1 ||
        box.top < card.top - 1 || box.bottom > card.bottom + 1;
    }).map(child => child.getAttribute('href') ?? child.textContent);
  }));
  expect(cropped).toEqual([]);
  for (const language of ['ja', 'en']) {
    if (language === 'en') await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    const add = page.getByRole('button', { name: language === 'ja' ? '別の案を追加' : 'Add another design', exact: true });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    await page.getByRole('combobox', { name: language === 'ja' ? '追加する素材' : 'Artwork to add' }).focus();
    await page.keyboard.press('Tab');
    await expect(add).toBeFocused();
    const hint = add.locator('#generation-add-help');
    await expect(hint).toBeInViewport({ ratio: 1 });
    const redo = page.getByRole('button', { name: language === 'ja' ? 'やり直す' : 'Redo', exact: true });
    await redo.hover();
    await expect(hint).toBeVisible();
    await expect(redo.locator('.tooltip')).toBeHidden();
    await add.press('Shift+Tab');
    await expect(redo.locator('.tooltip')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  }
});

test('generation clearly adds or replaces a colored design and survives undo', async ({ page }) => {
  const add = page.getByRole('button', { name: '別の案を追加', exact: true });
  const remake = page.getByRole('button', { name: '直前の案を作り直す', exact: true });
  await expect(remake).toBeDisabled();
  await expect(add).toHaveAccessibleDescription(/今ある素材を残して/);
  await expect(page.getByText('用途の選択は次の追加に適用します。作り直しは直前の案の用途を保ちます。', { exact: true })).toBeVisible();
  const artworkResponse = page.waitForResponse(response => response.request().resourceType() === 'fetch' && response.url().endsWith('.svg'));
  await add.click();
  const source = await (await artworkResponse).text();
  await expect.poll(() => objectCount(page)).toBe(1);
  await expect(remake).toBeEnabled();
  await test.info().attach('Shelf-backed generated cat', { body: await page.screenshot(), contentType: 'image/png' });
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null').canvas);
  const first = await saved();
  expect(first.backgroundColor.toUpperCase()).toBe('#FFF9E6');
  const fills = JSON.stringify(first.fabricJson.objects[0]);
  for (const color of new Set(source.match(/#[0-9a-f]{6}/gi))) expect(fills.toLowerCase()).toContain(color.toLowerCase());
  expect(new Set(fills.match(/#[0-9a-f]{6}/gi)).size).toBeGreaterThanOrEqual(2);

  await page.getByRole('button', { name: '矩形を追加', exact: true }).click();
  await expect.poll(() => objectCount(page)).toBe(2);
  const before = await saved();
  await remake.click();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(2);
  const after = await saved();
  expect(after.fabricJson.objects.map((object: { type: string }) => object.type))
    .toEqual(before.fabricJson.objects.map((object: { type: string }) => object.type));
  expect(after.fabricJson.objects.find((object: { type: string }) => object.type === 'rect'))
    .toEqual(before.fabricJson.objects.find((object: { type: string }) => object.type === 'rect'));
  expect(after.fabricJson.objects.find((object: { type: string }) => object.type === 'group'))
    .not.toEqual(before.fabricJson.objects.find((object: { type: string }) => object.type === 'group'));
  await page.getByRole('button', { name: '元に戻す', exact: true }).click();
  await expect.poll(async () => { await objectCount(page); return (await saved()).fabricJson; }).toEqual(before.fabricJson);
  await page.getByRole('button', { name: 'やり直す', exact: true }).click();
  await expect.poll(async () => { await objectCount(page); return (await saved()).fabricJson; }).toEqual(after.fabricJson);
  await page.getByRole('button', { name: '全消去', exact: true }).click();
  await expect(remake).toBeDisabled();
  await page.getByRole('button', { name: '元に戻す', exact: true }).click();
  await expect(remake).toBeEnabled();
  await remake.click();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(2);
  await add.click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await remake.click();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(3);
  await checkDownloads(page);
});

test('failed generation preserves the last design and background', async ({ page }) => {
  const add = page.getByRole('button', { name: '別の案を追加', exact: true });
  const remake = page.getByRole('button', { name: '直前の案を作り直す', exact: true });
  await add.click();
  await expect.poll(() => objectCount(page)).toBe(1);
  const previous = await page.evaluate(() => JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null').canvas);
  // A malformed successful response exercises parsing failure without suppressing console errors.
  await page.route('**/*.svg', route => route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }));
  await remake.click();
  await expect(page.getByText('素材を読み込めませんでした。元の案は残っています。', { exact: true })).toBeVisible();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(1);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null').canvas)).toEqual(previous);
});

test('clear cancels an in-flight generation and releases its controls', async ({ page }) => {
  let release = () => {};
  let observed = () => {};
  const gate = new Promise<void>(resolve => { release = resolve; });
  const requestSeen = new Promise<void>(resolve => { observed = resolve; });
  await page.route('**/*.svg', async route => {
    if (route.request().resourceType() !== 'fetch') { await route.continue(); return; }
    const response = await route.fetch();
    observed();
    await gate;
    await route.fulfill({ response });
  });
  const add = page.getByRole('button', { name: '別の案を追加', exact: true });
  await add.click();
  await requestSeen;
  await expect(add).toBeDisabled();
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  await expect(page.getByRole('button', { name: /^冬ねこの休憩メニュー/ })).toBeDisabled();
  await page.getByRole('button', { name: '全消去', exact: true }).click();
  release();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(0);
  await page.unroute('**/*.svg');
  await add.click();
  await expect.poll(() => objectCount(page)).toBe(1);
});


for (const [purpose, path] of [
  ['face', /\/parts\/face\//], ['button', /(?:\/|-)button\.svg$/],
  ['frame', /(?:\/|-)frame\.svg$/], ['icon', /(?:\/avatar|-icon)\.svg$/], ['auto', /\.svg$/],
] as const) {
  test(`purpose ${purpose} selects matching artwork and keeps it on remake`, async ({ page }) => {
    const choice = page.getByRole('combobox', { name: '追加する素材', exact: true });
    await choice.selectOption(purpose);
    const generated = page.waitForResponse(response => response.request().resourceType() === 'fetch' && response.url().endsWith('.svg'));
    await page.getByRole('button', { name: '別の案を追加', exact: true }).click();
    const first = await generated;
    expect(first.url()).toMatch(path);
    await expect.poll(() => objectCount(page)).toBe(1);
    const target = page.getByText(/^作り直す対象:/);
    const purposeLabel = await target.innerText();
    // The selector controls additions, so changing it must not retarget a remake.
    await choice.selectOption(purpose === 'icon' ? 'face' : 'icon');
    const remade = page.waitForResponse(response => response.request().resourceType() === 'fetch' && response.url().endsWith('.svg'));
    await page.getByRole('button', { name: '直前の案を作り直す', exact: true }).click();
    const next = await remade;
    const autoPath = first.url().includes('/parts/face/') ? /\/parts\/face\//
      : /(?:\/|-)button\.svg$/.test(first.url()) ? /(?:\/|-)button\.svg$/
      : /(?:\/|-)frame\.svg$/.test(first.url()) ? /(?:\/|-)frame\.svg$/
      : /(?:\/avatar|-icon)\.svg$/;
    expect(next.url()).toMatch(purpose === 'auto' ? autoPath : path);
    expect(next.url()).not.toBe(first.url());
    await expect.poll(() => objectCount(page)).toBe(1);
    await expect(target).toHaveText(purposeLabel);
  });
}

test('purpose follows undo and redo while preserving earlier and manual artwork', async ({ page }) => {
  const choice = page.getByRole('combobox', { name: '追加する素材', exact: true });
  const add = page.getByRole('button', { name: '別の案を追加', exact: true });
  const remake = page.getByRole('button', { name: '直前の案を作り直す', exact: true });
  await page.getByRole('button', { name: '矩形を追加', exact: true }).click();
  await choice.selectOption('face');
  await add.click();
  await expect.poll(() => objectCount(page)).toBe(2);
  const savedObjects = () => page.evaluate(() => JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null').canvas.fabricJson.objects);
  const earlier = await savedObjects();
  await choice.selectOption('button');
  await add.click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await expect(page.getByText('作り直す対象: ボタン', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: '元に戻す', exact: true }).click();
  await expect(page.getByText('作り直す対象: 猫の顔', { exact: true })).toBeVisible();
  await expect.poll(() => objectCount(page)).toBe(2);
  await page.getByRole('button', { name: 'やり直す', exact: true }).click();
  await expect(page.getByText('作り直す対象: ボタン', { exact: true })).toBeVisible();
  await choice.selectOption('icon');
  await remake.click();
  await expect(add).toBeEnabled();
  await expect.poll(() => objectCount(page)).toBe(3);
  expect((await savedObjects()).slice(0, 2)).toEqual(earlier);
  await checkDownloads(page);
  // A save/load remains compatible and, as before, treats loaded designs as manual.
  await page.getByRole('button', { name: '読み込み', exact: true }).click();
  await expect(remake).toBeDisabled();
  await expect(choice).toHaveValue('icon');
  await expect.poll(() => objectCount(page)).toBe(3);
});

test.describe('mobile generation purposes', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
for (const language of ['ja', 'en'] as const) {
  test(`purpose selector is usable on a narrow touch screen in ${language}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    if (language === 'en') await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    const choice = page.getByRole('combobox', { name: language === 'ja' ? '追加する素材' : 'Artwork to add', exact: true });
    await choice.scrollIntoViewIfNeeded();
    await expect(choice.locator('option')).toHaveText(language === 'ja'
      ? ['おまかせ', '猫の顔', 'ボタン', 'フレーム', 'アイコン']
      : ['Surprise me', 'Cat face', 'Button', 'Frame', 'Icon']);
    await choice.selectOption('icon');
    await choice.focus();
    await expect(choice).toBeFocused();
    const add = page.getByRole('button', { name: language === 'ja' ? '別の案を追加' : 'Add another design', exact: true });
    const remake = page.getByRole('button', { name: language === 'ja' ? '直前の案を作り直す' : 'Remake last design', exact: true });
    for (const control of [choice, add, remake]) {
      const bounds = await control.boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.height).toBeGreaterThanOrEqual(44);
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(390);
    }
    await add.tap();
    await expect(remake).toBeEnabled();
    await expect(page.getByText(language === 'ja' ? '作り直す対象: アイコン' : 'Remake target: Icon', { exact: true })).toBeVisible();
    await remake.tap();
    await expect(add).toBeEnabled();
    await page.getByRole('button', { name: 'JA EN', exact: true }).click();
    await expect(page.getByRole('combobox', { name: language === 'ja' ? 'Artwork to add' : '追加する素材', exact: true })).toHaveValue('icon');
    await test.info().attach(`Purpose controls ${language} at 390px`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}

});


for (const [collection, designs] of [
  ['はちみつ', [
    ['のぞき三毛ねこボタン', 'Peeking Calico Button'],
    ['はちみつねこのメモフレーム', 'Honey Keepsake Frame'],
    ['ねこ鈴バッジ', 'Cat Bell Badge'],
  ]],
  ['もも', [
    ['ウインクももねこボタン', 'Winking Peach Button'],
    ['ももねこのハートフレーム', 'Peach Heart Frame'],
    ['ハート肉球バッジ', 'Heart Paw Badge'],
  ]],
  ['いちご', [
    ['ごきげんいちごねこボタン', 'Playful Strawberry Button'],
    ['いちごねこのリボンフレーム', 'Strawberry Ribbon Frame'],
    ['ねこおさかなバッジ', 'Cat Fish Badge'],
  ]],
] as const) {
  test(`additional ${collection} designs render, place, retain history and export`, async ({ page }) => {
    await page.getByRole('button', { name: 'テンプレート', exact: true }).click();
    await page.getByRole('button', { name: collection, exact: true }).click();
    for (const [index, [ja, en]] of designs.entries()) {
      await addPart(page, ja, index + 1, page.getByRole('complementary'));
      await page.getByRole('button', { name: 'JA EN', exact: true }).click();
      await expect(page.getByRole('complementary').getByRole('button', { name: en, exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'JA EN', exact: true }).click();
      await checkDownloads(page);
    }
    await page.getByRole('button', { name: '元に戻す', exact: true }).click();
    await expect.poll(() => objectCount(page)).toBe(2);
    await page.getByRole('button', { name: 'やり直す', exact: true }).click();
    await expect.poll(() => objectCount(page)).toBe(3);
    await page.getByRole('button', { name: '読み込み', exact: true }).click();
    await expect.poll(() => objectCount(page)).toBe(3);
  });
}

test('category changes reveal the first part and update the count', async ({ page }) => {
  const images = page.locator('img[src*="/parts/"]');
  const total = await images.count();
  await images.last().scrollIntoViewIfNeeded();
  await expect(images.first()).not.toBeInViewport();
  const face = page.getByRole('button', { name: '顔', exact: true });
  await face.press('Enter');
  await expect(face).toBeFocused();
  await expect(images.first()).toBeInViewport({ ratio: 1 });
  expect(await images.count()).toBeLessThan(total);
  await expect(page.getByRole('heading', { name: /パーツ/ })).toContainText('(' + await images.count() + ')');
  await images.last().scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'すべて', exact: true }).click();
  await expect(images.first()).toBeInViewport({ ratio: 1 });
  await expect(images).toHaveCount(total);
});

test('adventure items have bilingual names and export together', async ({ page }) => {
  const items = [
    ['肉球の金貨', 'Golden Paw Coin'],
    ['ねこ耳の鍵', 'Cat-Ear Key'],
    ['三毛ねこの宝箱', 'Calico Treasure Chest'],
    ['ねこの回復薬', 'Kitty Healing Potion']
  ];
  await page.getByRole('button', { name: 'アクセント', exact: true }).click();
  for (const [index, [ja]] of items.entries()) await addPart(page, ja, index + 1);
  await checkDownloads(page);
  await page.getByRole('button', { name: 'JA EN', exact: true }).click();
  for (const [, en] of items) {
    await expect(page.getByRole('button', { name: en, exact: true })).toBeVisible();
  }
});

test('shelf filters reset only on changes and keep the first row accessible', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const shelf = page.getByRole('complementary').first();
  const button = (name: string) => shelf.getByRole('button', { name, exact: true });
  const images = shelf.locator('img[src*="/templates/"], img[src*="/silhouettes/"]');
  const scrollToEnd = async () => {
    await images.last().scrollIntoViewIfNeeded();
    await expect(images.first()).not.toBeInViewport();
  };
  const checkTop = async () => {
    await expect(images.first()).toBeInViewport({ ratio: 1 });
    await expect(shelf.getByRole('heading')).toContainText('(' + await images.count() + ')');
  };
  await button('テンプレート').click();
  await scrollToEnd();
  await button('おすすめ').click();
  await expect(images.first()).not.toBeInViewport();
  await button('はちみつ').press('Enter');
  await expect(button('はちみつ')).toBeFocused();
  await checkTop();
  await scrollToEnd();
  await button('ボタン').click();
  await checkTop();
  await button('シルエット').click();
  await button('クラシック').click();
  await scrollToEnd();
  await button('ころん猫').click();
  await checkTop();
});

test('adventure shelf gauges and kittens place and export with bilingual labels', async ({ page }) => {
  const shelf = page.getByRole('complementary').first();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  for (const [index, [tab, ja, en]] of [
    ['テンプレート', '勇者ねこの体力ゲージ', 'Hero Cat Health Bar'],
    ['テンプレート', '肉球コインカウンター', 'Paw Coin Counter'],
    ['シルエット', '王冠の子猫', 'Royal Kitten'],
    ['シルエット', '魔法使いの子猫', 'Wizard Kitten']
  ].entries()) {
    await shelf.getByRole('button', { name: tab, exact: true }).click();
    await addPart(page, ja, index + 1, shelf);
    await language.click();
    await expect(shelf.getByRole('button', { name: en, exact: true })).toBeVisible();
    await language.click();
  }
  await checkDownloads(page);
});

async function checkShelfDesigns(page: Page, designs: [string, string, string][]) {
  const shelf = page.getByRole('complementary').first();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await shelf.getByRole('button', { name: 'アクセント', exact: true }).click();
  for (const [tab, ja, en] of designs) {
    await shelf.getByRole('button', { name: tab, exact: true }).click();
    await addPart(page, ja, 1, shelf);
    await language.click();
    await expect(shelf.getByRole('button', { name: en, exact: true })).toBeVisible();
    await language.click();

    // Test each in isolation so another asset or the SVG background cannot mask a missing shape.
    const svg = await checkDownloads(page);
    expect(svg, ja).toContain('<path ');
    if (tab === 'シルエット') {
      const shape = await page.evaluate(() => {
        const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
        const { type, fillRule } = saved.canvas.fabricJson.objects[0];
        return { type, fillRule };
      });
      expect(shape).toEqual({ type: 'path', fillRule: 'evenodd' });
    }
    await page.getByRole('button', { name: '全消去', exact: true }).click();
  }
}

test('starlight and refreshed designs place from bilingual shelves and export', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', '星あつめの小びん', 'Stardust Bottle'],
    ['パーツ', '流れ星のヘアピン', 'Shooting Star Hair Clip'],
    ['パーツ', '星', 'Star'],
    ['パーツ', '月', 'Moon'],
    ['テンプレート', '三日月ねこのセーブ枠', 'Moon Kitten Save Frame'],
    ['テンプレート', '肉球のごほうびカード', 'Paw Reward Card'],
    ['シルエット', '星を抱く子猫', 'Star-Hugging Kitten'],
    ['シルエット', '丸まって眠る', 'Curled-up Kitten']
  ]);
});

test('star post artwork and updated mail designs have bilingual names and export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', '羽つきの星便り', 'Winged Star Letter'],
    ['パーツ', '星ねこの郵便帽', 'Star Post Cap'],
    ['パーツ', 'おさかな切手', 'Fish Postage Stamp'],
    ['パーツ', '肉球の封ろう', 'Paw Wax Seal'],
    ['パーツ', 'ハート', 'Heart'],
    ['テンプレート', '星ねこの受信箱ボタン', 'Star Cat Inbox Button'],
    ['テンプレート', 'ねこ封筒カード', 'Cat Envelope Card'],
    ['シルエット', 'お届け子猫', 'Courier Kitten'],
    ['シルエット', '香箱座り', 'Loaf Kitten']
  ]);
});

async function editPresetLabel(page: Page, xRatio: number, yRatio: number, text: string) {
  const canvas = page.locator('canvas.upper-canvas');
  const bounds = await canvas.boundingBox();
  if (!bounds) throw new Error('Missing editor canvas');
  await canvas.dblclick({ position: { x: bounds.width * xRatio, y: bounds.height * yRatio } });
  await expect(page.locator('textarea[data-fabric-hiddentextarea]')).toBeFocused();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.insertText(text);
  await page.keyboard.press('Escape');
}

test('star post unread count edits independently and the mail notice keeps its message', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Star Post Inbox/ }))
    .toHaveAccessibleName(/editable label and unread count/);
  await expect(page.getByRole('button', { name: /^Mail Notice/ })).toBeVisible();
  await language.click();
  const inbox = page.getByRole('button', { name: /^星ねこ郵便の受信箱/ });
  await expect(inbox).toHaveAccessibleName(/見出しと未読数を編集/);
  await expect(inbox.locator('svg text')).toHaveText(['受信箱', '3']);
  await inbox.click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await editPresetLabel(page, 0.794, 0.518, '12');
  const edited = await checkDownloads(page);
  const labels = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
    return [...doc.querySelectorAll('tspan')].map(node => node.textContent);
  }, edited);
  expect(labels).toEqual(['受信箱', '12']);

  await page.getByRole('button', { name: '全消去', exact: true }).click();
  await page.getByRole('button', { name: /^お手紙通知/ }).click();
  await expect.poll(() => objectCount(page)).toBe(2);
  expect(await checkDownloads(page)).toContain('お手紙が届いたよ');
});

test('starlight save labels edit independently and the reward notice still exports', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Starlight Save Slot/ }))
    .toHaveAccessibleName(/editable slot number and location/);
  await expect(page.getByRole('button', { name: /^Reward Notice/ })).toBeVisible();
  await language.click();
  const slot = page.getByRole('button', { name: /^星空のセーブスロット/ });
  await expect(slot).toHaveAccessibleName(/編集できるセーブ番号・地名/);
  await expect(slot.locator('svg text')).toHaveText(['セーブ 01', '星降る丘']);
  await slot.click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await editPresetLabel(page, 0.62, 0.467, 'セーブ 02');
  const edited = await checkDownloads(page);
  expect(edited).toContain('セーブ 02');
  expect(edited).toContain('星降る丘');

  await page.getByRole('button', { name: '全消去', exact: true }).click();
  await page.getByRole('button', { name: /^ごほうび通知/ }).click();
  await expect.poll(() => objectCount(page)).toBe(3);
  const reward = await checkDownloads(page);
  expect(reward).toContain('ごほうび！');
  expect(reward).toContain('+100');
});

test('bakery and refreshed cafe artwork have bilingual names and export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', 'バターのせねこ食パン', 'Buttered Cat Toast'],
    ['パーツ', 'いちごジャムの小びん', 'Strawberry Jam Jar'],
    ['パーツ', 'パン職人の帽子', 'Baker’s Hat'],
    ['パーツ', 'ねこ耳のココアマグ', 'Cat Cocoa Mug'],
    ['パーツ', 'ねこのティーカップ', 'Tea Cup'],
    ['パーツ', 'はちみつ色のエプロン', 'Honey Apron'],
    ['テンプレート', 'はちみつベーカリーの商品カード', 'Honey Bakery Card'],
    ['テンプレート', 'ほっとココアのねこボタン', 'Cozy Cocoa Button'],
    ['シルエット', 'バゲットを抱く子猫', 'Baguette Kitten'],
    ['シルエット', 'ひょっこり', 'Peeking Kitten']
  ]);
});

test('bakery price tag has a movable product and an independently editable price', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Kitten Bakery Price Tag/ }))
    .toHaveAccessibleName(/Move the toast or edit the item name and price/);
  await expect(page.getByRole('button', { name: /^Winter Cat Cafe Menu/ })).toBeVisible();
  await language.click();
  const tag = page.getByRole('button', { name: /^ねこパン屋の値札/ });
  await expect(tag).toHaveAccessibleName(/商品名と価格も編集/);
  await expect(tag.locator('svg text')).toHaveText(['ねこ食パン', '120 G']);
  await tag.click();
  await expect.poll(() => objectCount(page)).toBe(4);

  const positions = () => page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
    return saved.canvas.fabricJson.objects.map(({ left, top }: { left: number; top: number }) => [left, top]);
  });
  const before = await positions();
  const bounds = await page.locator('canvas.upper-canvas').boundingBox();
  if (!bounds) throw new Error('Missing editor canvas');
  const x = bounds.x + bounds.width * 0.29;
  const y = bounds.y + bounds.height * 0.562;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 24, { steps: 5 });
  await page.mouse.up();
  await expect.poll(() => objectCount(page)).toBe(4);
  const after = await positions();
  expect(after[1][1]).toBeLessThan(before[1][1]);
  expect([after[0], after[2], after[3]]).toEqual([before[0], before[2], before[3]]);

  await editPresetLabel(page, 0.635, 0.629, '250 G');
  const edited = await checkDownloads(page);
  expect(edited).toContain('ねこ食パン');
  expect(edited).toContain('250 G');
  expect(edited).not.toContain('120 G');

  await page.getByRole('button', { name: '全消去', exact: true }).click();
  await page.getByRole('button', { name: /^冬ねこの休憩メニュー/ }).click();
  await expect.poll(() => objectCount(page)).toBe(3);
  const cafe = await checkDownloads(page);
  expect(cafe).toContain('冬ねこカフェ');
  expect(cafe).toContain('ひとやすみ');
});

test('fishing artwork and refreshed fish have bilingual names and export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', 'おひさま金魚', 'Sunny Goldfish'],
    ['パーツ', 'ねこ耳の浮き', 'Cat Ear Bobber'],
    ['パーツ', 'おさかなのおもちゃ', 'Fish Toy'],
    ['パーツ', 'おさかなクッション', 'Fish Cushion'],
    ['テンプレート', 'ねこの釣果カード', 'Kitten Catch Card'],
    ['シルエット', '大漁こねこ', 'Lucky Angler Kitten']
  ]);
});

test('fishing record keeps the fish name when editing the length', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Kitten Catch Record/ }))
    .toHaveAccessibleName(/Edit the fish name and length/);
  await language.click();
  const record = page.getByRole('button', { name: /^ねこの釣果記録/ });
  await expect(record.locator('svg image')).toHaveCount(2);
  await expect(record.locator('svg text')).toHaveText(['おひさま金魚', '18 cm']);
  await record.click();
  await expect.poll(() => objectCount(page)).toBe(4);
  await editPresetLabel(page, 0.638, 0.575, '32 cm');
  const svg = await checkDownloads(page);
  expect(svg).toContain('おひさま金魚');
  expect(svg).toContain('32 cm');
  expect(svg).not.toContain('18 cm');
});

test('shrine artwork and both bells have bilingual names and export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', '福を呼ぶねこだるま', 'Lucky Daruma Cat'],
    ['パーツ', '肉球のお守り', 'Paw Amulet'],
    ['パーツ', '鈴つき首輪', 'Bell Collar'],
    ['パーツ', 'はちみつ鈴', 'Honey Bell'],
    ['テンプレート', '梅結びの絵馬', 'Plum Blossom Ema'],
    ['シルエット', '福を招く子猫', 'Beckoning Kitten']
  ]);
});

test('shrine fortune changes independently of the title and daruma', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Lucky Cat Fortune/ }))
    .toHaveAccessibleName(/Edit the title and fortune/);
  await language.click();
  const fortune = page.getByRole('button', { name: /^招き猫のおみくじ/ });
  await expect(fortune.locator('svg image')).toHaveCount(2);
  await expect(fortune.locator('svg text')).toHaveText(['今日の運勢', '大吉']);
  await fortune.click();
  await expect.poll(() => objectCount(page)).toBe(4);
  await editPresetLabel(page, 0.641, 0.578, '中吉');
  await expect.poll(() => objectCount(page)).toBe(4);
  const svg = await checkDownloads(page);
  expect(svg).toContain('今日の運勢');
  expect(svg).toContain('中吉');
  expect(svg).not.toContain('大吉');
});

test('daily reward art and refreshed prizes have bilingual names and export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', 'ねこ耳の福袋', 'Kitty Lucky Bag'],
    ['パーツ', 'いちご色の宝石', 'Strawberry Gem'],
    ['パーツ', '肉球の交換券', 'Paw Exchange Ticket'],
    ['パーツ', '肉球の金貨', 'Golden Paw Coin'],
    ['パーツ', '肉球のプレゼント箱', 'Paw Gift Box'],
    ['テンプレート', 'ねこの三連報酬枠', 'Triple Reward Frame'],
    ['シルエット', '贈りものを抱く子猫', 'Gift-Hugging Kitten']
  ]);
});

test('daily reward quantities and login day edit independently', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  await language.click();
  await expect(page.getByRole('button', { name: /^Kitty Login Bonus/ }))
    .toHaveAccessibleName(/Edit the day and each reward quantity/);
  await language.click();
  const bonus = page.getByRole('button', { name: /^ねこのログインボーナス/ });
  await expect(bonus.locator('svg image')).toHaveCount(4);
  await expect(bonus.locator('svg text')).toHaveText(['ログイン 7日目', '×100', '×5', '×1']);
  await bonus.click();
  await expect.poll(() => objectCount(page)).toBe(8);
  await editPresetLabel(page, 0.5, 0.6455, '×25');
  await expect.poll(() => objectCount(page)).toBe(8);
  const savedLabels = await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
    return saved.canvas.fabricJson.objects.flatMap((item: { text?: string }) => item.text ?? []);
  });
  expect(savedLabels).toEqual(['ログイン 7日目', '×100', '×25', '×1']);

  await editPresetLabel(page, 0.506, 0.321, 'ログイン 8日目');
  await expect.poll(() => objectCount(page)).toBe(8);
  const svg = await checkDownloads(page);
  const labels = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
    return [...doc.querySelectorAll('tspan')].map(node => node.textContent);
  }, svg);
  expect(labels).toEqual(['ログイン 8日目', '×100', '×25', '×1']);
});

test('reward status icons, frame and refreshed accents export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', '受取済みチェック', 'Claimed Check'],
    ['パーツ', '未解放の錠前', 'Locked Padlock'],
    ['パーツ', 'NEWリボン', 'NEW Ribbon'],
    ['パーツ', 'レア度・星1', 'One-Star Rarity'],
    ['パーツ', 'レア度・星2', 'Two-Star Rarity'],
    ['パーツ', 'レア度・星3', 'Three-Star Rarity'],
    ['パーツ', 'ねこ耳の鍵', 'Cat-Ear Key'],
    ['パーツ', 'きらきら', 'Sparkle'],
    ['テンプレート', 'ねこの状態ラベル枠', 'Kitten Status Frame'],
    ['シルエット', 'チェックを抱く子猫', 'Checkmark Kitten']
  ]);
});

test('reward status labels retain the badge when edited and exported', async ({ page }) => {
  await page.getByRole('button', { name: '用途別UI', exact: true }).click();
  const language = page.getByRole('button', { name: 'JA EN', exact: true });
  for (const [ja, en, badge, original, replacement] of [
    ['受取済み', 'Claimed', 'claimed', '受取済み', '取得済'],
    ['未解放', 'Locked', 'locked', '未解放', 'Lv.10'],
    ['NEW', 'NEW', 'sparkle', 'NEW', '新着'],
    ['レア度', 'Rarity', 'rank-3', 'SSR', 'UR']
  ]) {
    await language.click();
    await expect(page.getByRole('button', { name: new RegExp('^' + en + ' Label') })).toBeVisible();
    await language.click();
    const tag = page.getByRole('button', { name: new RegExp('^' + ja + 'ラベル') });
    await expect(tag.locator('svg image').nth(1)).toHaveAttribute('href', new RegExp('accent-' + badge + '[.]svg$'));
    await expect(tag.locator('svg text')).toHaveText(original);
    await tag.click();
    await expect.poll(() => objectCount(page)).toBe(3);
    const savedArtwork = () => page.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem('uinya:canvas:v1') ?? 'null');
      return saved.canvas.fabricJson.objects.slice(0, 2);
    });
    const before = await savedArtwork();
    await editPresetLabel(page, 0.539, 0.5, replacement);
    await expect.poll(() => objectCount(page)).toBe(3);
    expect(await savedArtwork()).toEqual(before);
    const svg = await checkDownloads(page);
    expect(svg).toContain(replacement);
    expect(svg).not.toContain(original);
    await page.getByRole('button', { name: '全消去', exact: true }).click();
  }
});

test('action button parts, frames, kitten and refreshed accents export individually', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['テンプレート', 'ねこボタン（通常）', 'Action Button (normal)'],
    ['テンプレート', 'ねこボタン（押下）', 'Action Button (pressed)'],
    ['テンプレート', 'ねこボタン（無効）', 'Action Button (disabled)'],
    ['パーツ', '受取トレイ', 'Claim Tray'],
    ['パーツ', '一括受取トレイ', 'Claim All Tray'],
    ['パーツ', 'お買い物かご', 'Shopping Basket'],
    ['パーツ', '肉球の盾', 'Paw Shield'],
    ['シルエット', 'ボタンを押す子猫', 'Button Tap Kitten'],
    ['パーツ', 'おさかなボタン', 'Fish-shaped Button'],
    ['パーツ', '肉球ポケット', 'Paw Pocket']
  ]);
});

for (const [state, file, english] of [
  ['通常', 'normal', 'Normal'],
  ['押下', 'pressed', 'Pressed'],
  ['無効', 'disabled', 'Disabled']
]) {
  test('action button placement and editing in ' + file + ' state', async ({ page }) => {
    const button = (name: string) => page.getByRole('button', { name, exact: true });
    await button('用途別UI').click();
    await button(state).click();
    await expect(button(state)).toHaveAttribute('aria-pressed', 'true');
    await button('JA EN').click();
    const claimAll = button('Claim All · ' + english);
    await expect(claimAll.locator('svg text')).toHaveText('Claim All');
    await claimAll.press('Enter');
    await button('JA EN').click();
    await expect.poll(() => objectCount(page)).toBe(3);
    const objects = () => page.evaluate(() =>
      JSON.parse(localStorage.getItem('uinya:canvas:v1')!).canvas.fabricJson.objects);
    expect((await objects())[2].text).toBe('Claim All');
    await button('全消去').click();
    for (const label of ['受け取る', '一括受取', '購入', '装備']) {
      const card = button(label + ' · ' + state);
      await expect(card.locator('svg image').first()).toHaveAttribute('href', new RegExp('action-' + file + '[.]svg$'));
      await card.click();
      await expect.poll(() => objectCount(page)).toBe(3);
      const before = await objects();
      expect(before[2].text).toBe(label);
      const offset = state === '押下' ? 0.018 : 0;
      expect(before[0].top).toBeCloseTo(512 * 0.35, 1);
      expect(before[1].top).toBeCloseTo(512 * (0.404 + offset), 1);
      expect(before[2].top).toBeCloseTo(512 * (0.485 + offset), 1);
      for (const next of ['通常', '押下', '無効'].filter(value => value !== state)) {
        await button(next).click();
        await expect(button(next)).toHaveAttribute('aria-pressed', 'true');
        expect(await objectCount(page)).toBe(3);
        expect(await objects()).toEqual(before);
        await button(state).click();
      }
      if (label === '受け取る') await editPresetLabel(page, 0.533, 0.485 + offset, '確認');
      expect(await checkDownloads(page)).toContain(label === '受け取る' ? '確認' : label);
      await button('全消去').click();
    }
  });
}

test('button strip adventure assets export from bilingual shelves', async ({ page }) => {
  await checkShelfDesigns(page, [
    ['パーツ', '冒険の旗', 'Adventure Flag'],
    ['パーツ', 'ねこ耳のおでかけバッグ', 'Cat Outing Bag'],
    ['パーツ', '葉っぱのブローチ', 'Leaf Brooch'],
    ['テンプレート', 'ねこの道しるべ', 'Cat Trail Signpost'],
    ['シルエット', '旗を持つ子猫', 'Flag-Carrying Kitten']
  ]);
});

async function buttonStrip(page: Page) {
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /^3状態PNG/ }).press('Enter');
  const file = await download;
  expect(file.suggestedFilename()).toBe('uinya-button-states.png');
  return downloadBytes(file);
}

test('button strip keeps edited lettering and offsets from every source state', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('用途別UI').click();
  for (const state of ['通常', '押下', '無効']) {
    await button(state).click();
    await button('出発 · ' + state).click();
    await expect.poll(() => objectCount(page)).toBe(3);
    const original = await buttonStrip(page);
    await editPresetLabel(page, 0.533, state === '押下' ? 0.503 : 0.485, 'GO!');
    const snapshot = async () => {
      expect(await objectCount(page)).toBe(3);
      return page.evaluate(() => JSON.parse(localStorage.getItem('uinya:canvas:v1')!).canvas);
    };
    const before = await snapshot();
    const edited = await buttonStrip(page);
    expect(await snapshot()).toEqual(before);
    const cells = await page.evaluate(async ([a, b]) => {
      const bitmap = (bytes: number[]) => createImageBitmap(new Blob([new Uint8Array(bytes)]));
      const [first, second] = await Promise.all([bitmap(a), bitmap(b)]);
      const ctx = new OffscreenCanvas(second.width, second.height).getContext('2d')!;
      const pixels = (im: ImageBitmap) => {
        ctx.clearRect(0, 0, im.width, im.height);
        ctx.drawImage(im, 0, 0);
        return ctx.getImageData(0, 0, im.width, im.height).data;
      };
      const old = pixels(first);
      const now = pixels(second);
      const stats = [0, 560, 1120].map(left => {
        const at = (x: number, y: number) => (y * second.width + left + x) * 4;
        let changed = 0;
        let top = 200;
        for (let y = 0; y < 200; y++) {
          for (let x = 190; x < 415; x++) {
            if (old[at(x, y)] !== now[at(x, y)]) changed++;
            if (now[at(x, y)] < 110 && now[at(x, y) + 3] && y > 40 && y < 150) top = Math.min(top, y);
          }
        }
        return { changed, top, alpha: now[at(0, 0) + 3], face: now[at(200, 80)] };
      });
      return { size: [second.width, second.height], stats };
    }, [Array.from(original), Array.from(edited)]);
    expect(cells.size).toEqual([1680, 200]);
    expect(cells.stats.map(s => s.alpha)).toEqual([0, 0, 0]);
    expect(cells.stats.map(s => s.face)).toEqual([255, 255, 235]);
    expect(cells.stats.every(s => s.changed > 100)).toBe(true);
    const [normal, pressed, disabled] = cells.stats;
    expect(pressed.top - normal.top).toBe(12);
    expect(disabled.top).toBe(normal.top);
    expect(Math.abs(normal.top - 72)).toBeLessThan(10);
    await button('全消去').click();
  }
});

test('button strip handles missing, ambiguous and restored buttons and retries failed frames', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('用途別UI').click();
  const strip = page.getByRole('button', { name: /^3状態PNG/ });
  const help = page.locator('#strip-help');
  await strip.click();
  await expect(help).toContainText('追加してください');
  await button('装備 · 通常').click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await button('全消去').click();
  await button('読み込み').click();
  await expect.poll(() => objectCount(page)).toBe(3);
  const original = await buttonStrip(page);
  // The shelf may already have cached the frame. Fail decoding once, independent of HTTP caching.
  await page.evaluate(() => {
    const decode = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = function () {
      HTMLImageElement.prototype.decode = decode;
      return Promise.reject(new Error('Broken frame'));
    };
  });
  await strip.click();
  await expect(help).toContainText('もう一度');
  expect(await buttonStrip(page)).toEqual(original);
  await button('購入 · 通常').click();
  await expect.poll(() => objectCount(page)).toBe(6);
  await strip.click();
  await expect(help).toContainText('どれか1つ');
  const canvas = page.locator('canvas.upper-canvas');
  const box = (await canvas.boundingBox())!;
  await canvas.click({ position: { x: box.width * 0.533, y: box.height * 0.485 } });
  expect(await buttonStrip(page)).not.toEqual(original);
  await page.keyboard.press('Delete');
  await expect.poll(() => objectCount(page)).toBe(5);
  await button('元に戻す').click();
  await expect.poll(() => objectCount(page)).toBe(6);
  await canvas.click({ position: { x: box.width * 0.533, y: box.height * 0.485 } });
  await buttonStrip(page);
});

test('button strip ignores editor viewport when a restored button is offscreen', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('用途別UI').click();
  await button('出発 · 通常').click();
  await expect.poll(() => objectCount(page)).toBe(3);
  await button('全消去').click();
  await button('読み込み').click();
  await expect.poll(() => objectCount(page)).toBe(3);
  const original = await buttonStrip(page);
  await page.evaluate(() => {
    const key = 'uinya:canvas:v1';
    const saved = JSON.parse(localStorage.getItem(key)!);
    for (const object of saved.canvas.fabricJson.objects) object.left += 1024;
    localStorage.setItem(key, JSON.stringify(saved));
  });
  await button('全消去').click();
  await button('読み込み').click();
  await expect.poll(() => objectCount(page)).toBe(3);
  expect(await buttonStrip(page)).toEqual(original);
});
