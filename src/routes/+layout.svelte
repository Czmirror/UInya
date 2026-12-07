<!-- Applies shared styles and updates document language after client-side navigation. -->
<script lang="ts">
  import '../app.css';
  import { afterNavigate } from '$app/navigation';
  import { languageForRoute } from '$lib/i18n/routeLanguage';

  afterNavigate(({ to }) => {
    document.documentElement.lang = languageForRoute(to?.route.id ?? null);
  });
</script>

<slot />
