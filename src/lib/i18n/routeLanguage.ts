// Keeps server-rendered and client-navigated document languages consistent for localized routes.
/** Returns English for the /en route group and Japanese for all other routes. */
export function languageForRoute(routeId: string | null): 'ja' | 'en' {
  return routeId?.startsWith('/en/') ? 'en' : 'ja';
}
