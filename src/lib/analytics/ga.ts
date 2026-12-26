// Own the optional GA4 tag for the lifetime of a browser document.
// No tag is requested until a visitor opts in on a published route.
import { writable } from 'svelte/store';
import { assetParameters, publishedPage, sourceOrigin } from './policy';

const measurementId = 'G-HZ111ZCF7K';
const disableKey = `ga-disable-${measurementId}` as const;
const storageKey = 'uinya:analytics:v1';
const cookiePrefix = 'uinya';
// Stop waiting if a blocker or stalled network prevents the tag from starting.
const loadLimitMs = 10_000;

type Choice = 'allow' | 'deny' | null;
type TagWindow = Window & { dataLayer?: IArguments[]; [disableKey]?: boolean };
type Page = NonNullable<ReturnType<typeof publishedPage>>;

/** The banner reflects the last explicit choice, or null when no choice is available. */
export const choice = writable<Choice>(null);
let allowed = false;
let status: 'idle' | 'loading' | 'ready' | 'failed' = 'idle';
let current: Page | null = null;
let viewed: string | undefined;

function tag(..._args: unknown[]) {
  // gtag.js consumes an arguments object, not a plain array.
  (window as TagWindow).dataLayer?.push(arguments);
}

function settings(page: Page) {
  return {
    ...page, page_referrer: sourceOrigin(document.referrer), send_page_view: false,
    allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_prefix: cookiePrefix, cookie_path: '/UInya/', cookie_domain: 'none'
  };
}

function openPage() {
  if (!allowed || !current || status !== 'ready' || viewed === current.page_location) return;
  tag('set', settings(current));
  tag('event', 'page_view', { ...current, send_to: measurementId });
  viewed = current.page_location;
}

function loadTag(page: Page) {
  status = 'loading';
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  const timer = window.setTimeout(fail, loadLimitMs);
  function fail() {
    clearTimeout(timer);
    status = 'failed';
    script.onload = null;
    script.remove();
  }
  script.onerror = fail;
  script.onload = () => {
    clearTimeout(timer);
    try {
      status = 'ready';
      if (allowed) openPage();
    } catch {
      fail();
    }
  };
  (window as TagWindow).dataLayer ??= [];
  tag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'granted'
  });
  // Some Google tags start collecting while the script itself runs. Configure the
  // global defaults before 'js' so even that first hit cannot use the raw URL.
  const initial = settings(page);
  tag('set', initial);
  tag('js', new Date());
  tag('config', measurementId, initial);
  document.head.append(script);
}

function syncTag() {
  try {
    const next = publishedPage(new URL(window.location.href));
    // Revisiting the consent controls is not a new page view.
    if (current?.page_location !== next?.page_location) viewed = undefined;
    current = next;
    (window as TagWindow)[disableKey] = !allowed || !current;
    if (!allowed || !current) return;
    if (status === 'idle') loadTag(current);
    else openPage();
  } catch {
    status = 'failed';
  }
}

function apply(value: Choice) {
  allowed = value === 'allow';
  choice.set(value);
  syncTag();
  if (!allowed && current) {
    // Only remove cookies owned by this site on the shared Pages origin.
    try {
      for (const name of [cookiePrefix + '_ga', cookiePrefix + '_ga_' + measurementId.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/UInya/; Secure';
      }
    } catch {
      // Disabled storage must not block editing.
    }
  }
}

/** Restore only explicit choices. Also called for changes in another tab. */
export function restoreChoice(event?: StorageEvent) {
  if (event && event.key !== storageKey && event.key !== null) return;
  let value;
  try { value = localStorage.getItem(storageKey); } catch { value = null; }
  apply(value === 'allow' || value === 'deny' ? value : null);
}

/** A failed write must not leave a previous opt-in in effect after withdrawal. */
export function choose(value: 'allow' | 'deny') {
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    try { localStorage.removeItem(storageKey); } catch { /* Storage is disabled. */ }
  }
  apply(value);
}

/** Count one view per published route change, including in-app navigation. */
export function visit() {
  syncTag();
}

/** Report fixed actions only. Never forward display text, canvas data or file names. */
export function record(action: 'asset_select' | 'design_generate' | 'design_remake' | 'export_svg' | 'export_png', id?: string) {
  if (!allowed || status !== 'ready' || !current) return;
  try {
    if (publishedPage(new URL(location.href))?.page_location !== current.page_location) return;
    let fields = {};
    switch (action) {
      case 'asset_select':
      case 'design_generate':
      case 'design_remake': {
        const asset = id && assetParameters(id);
        if (!asset) return;
        fields = asset;
        break;
      }
      case 'export_svg':
      case 'export_png':
        break;
      default:
        return;
    }
    tag('event', action, { ...current, ...fields, send_to: measurementId });
  } catch {
    // An unavailable analytics service must never interrupt a canvas operation.
  }
}
