// Restrict analytics to published routes and catalog IDs. No DOM or network access.
import { templateCollections } from '../templates/cat';
import { catParts } from '../templates/catParts';
import { uiPresets } from '../templates/presets';
import { catSilhouettes, roundCatSilhouettes } from '../templates/catSilhouettes';

const pages = new Map([
  ['/UInya/', 'UInya Editor'],
  ['/UInya/christmas/', 'UInya Winter JA'],
  ['/UInya/en/christmas/', 'UInya Winter EN']
]);

const assetIds = new Set([
  ...Object.values(templateCollections).flat(), ...catParts, ...uiPresets,
  ...catSilhouettes, ...roundCatSilhouettes
].map(asset => asset.id));

/** Only canonical paths and fixed labels may reach the tag, never query strings or fragments. */
export function publishedPage(url: URL) {
  const title = pages.get(url.pathname);
  if (url.origin !== 'https://czmirror.github.io' || !title) return null;
  return { page_location: url.origin + url.pathname, page_title: title };
}

/** Reduce known acquisition sources to fixed origins. Drop other referrers entirely. */
export function sourceOrigin(referrer: string) {
  try {
    const { hostname } = new URL(referrer);
    if (['google.com', 'www.google.com', 'www.google.co.jp'].includes(hostname)) return 'https://www.google.com/';
    if (['x.com', 'twitter.com', 't.co'].includes(hostname)) return 'https://t.co/';
    if (hostname === 'github.com') return 'https://github.com/';
  } catch {
    // Direct visits have no referrer.
  }
  return '';
}

/** Unknown values and additional fields must never enter the tag's queue. */
export function assetParameters(id: string) {
  return assetIds.has(id) ? { asset_id: id } : null;
}
