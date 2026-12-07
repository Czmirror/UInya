// Sets the initial HTML language during static rendering; no requests or user data are stored.
import type { Handle } from '@sveltejs/kit';
import { languageForRoute } from '$lib/i18n/routeLanguage';

export const handle: Handle = ({ event, resolve }) => resolve(event, {
  transformPageChunk: ({ html }) => html.replace('<html lang="ja">', `<html lang="${languageForRoute(event.route.id)}">`),
});
