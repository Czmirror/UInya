<!-- Applies shared styles and updates document language after client-side navigation. -->
<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { restoreChoice, visit } from '$lib/analytics/ga';
  import { afterNavigate } from '$app/navigation';
  import { languageForRoute } from '$lib/i18n/routeLanguage';

  onMount(() => {
    restoreChoice();
    window.addEventListener('storage', restoreChoice);
    return () => window.removeEventListener('storage', restoreChoice);
  });

  afterNavigate(({ to }) => {
    visit();
    document.documentElement.lang = languageForRoute(to?.route.id ?? null);
  });
</script>

<slot />
