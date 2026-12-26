<!-- Displays the static bilingual winter collection using the same SVG assets as the editor. -->
<script lang="ts">
  import AnalyticsNotice from '$lib/components/AnalyticsNotice.svelte';
  import { base } from '$app/paths';
  import { winterAssets, featureCopy, type FeatureLanguage } from '$lib/content/christmasFeature';
  import PresetArtwork from '$lib/components/TemplatePanel/PresetArtwork.svelte';
  let analyticsNotice: AnalyticsNotice;
  export let language: FeatureLanguage;
  $: copy = featureCopy[language];
  $: canonical = `https://czmirror.github.io/UInya/${language === 'en' ? 'en/' : ''}christmas/`;
</script>

<svelte:head>
  <title>{copy.title}</title>
  <meta name="description" content={copy.description} />
  <link rel="canonical" href={canonical} />
  <link rel="alternate" hreflang="ja" href="https://czmirror.github.io/UInya/christmas/" />
  <link rel="alternate" hreflang="en" href="https://czmirror.github.io/UInya/en/christmas/" />
  <link rel="alternate" hreflang="x-default" href="https://czmirror.github.io/UInya/christmas/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="UInya" />
  <meta property="og:title" content={copy.title} />
  <meta property="og:description" content={copy.description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content="https://czmirror.github.io/UInya/brand/header-cat.png" />
  <meta property="og:image:width" content="226" />
  <meta property="og:image:height" content="120" />
  <meta property="og:image:alt" content={language === 'ja' ? 'UInyaの三毛猫と糸巻き' : 'UInya calico cat and thread spool'} />
</svelte:head>

<div class="min-h-screen bg-editor-paper text-editor-ink font-rounded" lang={language}>
  <a href="#content" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-editor-panel focus:p-4">{copy.skip}</a>
  <header class="border-b border-editor-line bg-editor-panel">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
      <a class="flex items-center gap-3 text-2xl font-extrabold text-editor-focus" href="{base}/" aria-label="UInya — {copy.editor}">
        <img src="{base}/brand/header-cat.png" width="72" height="44" alt="" class="h-11 w-auto" />UInya
      </a>
      <nav aria-label={copy.language} class="flex gap-4 text-sm font-bold">
        <a href="{base}/christmas/" lang="ja" hreflang="ja" aria-current={language === 'ja' ? 'page' : undefined}>日本語</a>
        <span aria-hidden="true" class="text-editor-line">/</span>
        <a href="{base}/en/christmas/" lang="en" hreflang="en" aria-current={language === 'en' ? 'page' : undefined}>English</a>
      </nav>
    </div>
  </header>
  <AnalyticsNotice bind:this={analyticsNotice} language={language} />
  <main id="content" class="mx-auto max-w-6xl px-6">
    <section class="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20" aria-labelledby="feature-title">
      <div>
        <p class="mb-4 text-xs font-extrabold tracking-[0.2em] text-editor-focus">{copy.eyebrow}</p>
        <h1 id="feature-title" class="whitespace-pre-line text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{copy.heading}</h1>
        <p class="mt-6 max-w-lg text-base leading-8 text-editor-muted">{copy.intro}</p>
        <ul class="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-editor-muted">
          {#each copy.badges as badge}<li>{badge}</li>{/each}
        </ul>
        <div class="mt-8 flex flex-wrap items-center gap-5">
          <a class="rounded-xl bg-editor-focus px-6 py-4 text-sm font-bold text-white" href="{base}/">{copy.cta} <span aria-hidden="true">↗</span></a>
          <a class="text-sm font-bold underline underline-offset-4" href="#collection">{copy.browse} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div class="relative rounded-[2rem] border border-editor-line bg-editor-card p-8 sm:p-12" role="img" aria-label={copy.previewLabel}>
        <img src="{base}/templates/frames/cat-christmas-wreath.svg" width="320" height="320" alt="" class="mx-auto aspect-square w-full max-w-xs" />
        <img src="{base}/parts/accents/accent-cat-star-ornament.svg" width="84" height="84" alt="" class="absolute right-3 top-5 w-16 sm:w-20" />
        <img src="{base}/parts/accents/accent-gingerbread-cat.svg" width="100" height="100" alt="" class="absolute bottom-4 left-4 w-20 sm:w-24" />
      </div>
    </section>

    <section id="collection" class="border-t border-editor-line py-14" aria-labelledby="collection-title">
      <h2 id="collection-title" class="text-3xl font-extrabold">{copy.collectionTitle}</h2>
      <p class="mt-4 max-w-3xl leading-7 text-editor-muted">{copy.collectionIntro}</p>
      <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {#each winterAssets as asset (asset.id)}
          <figure class="flex min-w-0 flex-col rounded-2xl border border-editor-line bg-editor-panel p-4">
            {#if asset.preset}
              <PresetArtwork preset={asset.preset} label={language === 'ja' ? asset.nameJa : asset.name} />
            {:else}
              <img src="{base}{asset.svgFile}" alt={language === 'ja' ? asset.nameJa : asset.name} width="160" height="144" loading="lazy" class="h-36 w-full object-contain" />
            {/if}
            <figcaption class="mt-4 flex flex-1 flex-col gap-2">
              <span class="break-words text-sm font-bold leading-6">{language === 'ja' ? asset.nameJa : asset.name}</span>
              <span class="mt-auto text-xs leading-5 text-editor-muted">{copy.shelves[asset.shelf]}</span>
            </figcaption>
          </figure>
        {/each}
      </div>
    </section>

    <section class="border-t border-editor-line py-14" aria-labelledby="examples-title">
      <h2 id="examples-title" class="text-3xl font-extrabold">{copy.examplesTitle}</h2>
      <div class="mt-8 grid gap-8 md:grid-cols-2">
        {#each copy.examples as example, index}
          <article>
            <div class="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-editor-card p-6">
              <img src="{base}{index === 0 ? '/templates/frames/cat-winter-postcard.svg' : '/templates/frames/cat-christmas-wreath.svg'}" width="400" height="300" alt="" class="h-full w-full object-contain" />
              <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 px-12 text-center">
                <p class="max-w-[80%] text-xs font-extrabold sm:text-lg">{example.preview}</p>
                <p class="max-w-[80%] text-xs font-bold sm:text-sm">{example.label}</p>
              </div>
            </div>
            <h3 class="mt-5 text-xl font-extrabold">{example.title}</h3>
            <p class="mt-3 leading-7 text-editor-muted">{example.text}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="border-t border-editor-line py-14" aria-labelledby="steps-title">
      <h2 id="steps-title" class="text-3xl font-extrabold">{copy.stepsTitle}</h2>
      <ol class="mt-8 grid gap-8 md:grid-cols-3">
        {#each copy.steps as step, index}
          <li>
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cat-peach font-extrabold" aria-hidden="true">{index + 1}</span>
            <h3 class="mt-4 text-xl font-extrabold">{step.title}</h3>
            <p class="mt-3 leading-7 text-editor-muted">{step.text}</p>
          </li>
        {/each}
      </ol>
      <p class="mt-8 rounded-xl border border-editor-line p-5 text-sm leading-7 text-editor-muted">{copy.formats}</p>
    </section>

    <section class="rounded-2xl border border-editor-line bg-editor-panel p-6 sm:p-10" aria-labelledby="license-title">
      <h2 id="license-title" class="text-2xl font-extrabold">{copy.licenseTitle}</h2>
      <p class="mt-4 max-w-4xl leading-8 text-editor-muted">{copy.license}</p>
      <p class="mt-3 leading-7 text-editor-muted">{copy.ownContent}</p>
      <a class="mt-4 inline-block font-bold text-editor-focus underline underline-offset-4" href="https://github.com/Czmirror/UInya/blob/main/LICENSE">{copy.licenseLink}</a>
    </section>
    <section class="py-16 text-center">
      <h2 class="text-2xl font-extrabold sm:text-3xl">{copy.finalTitle}</h2>
      <p class="mx-auto mt-4 max-w-2xl leading-7 text-editor-muted">{copy.finalText}</p>
      <a class="mt-7 inline-block rounded-xl bg-editor-focus px-6 py-4 text-sm font-bold text-white" href="{base}/">{copy.cta} <span aria-hidden="true">↗</span></a>
    </section>
  </main>
  <footer class="border-t border-editor-line bg-editor-panel px-6 py-6">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 text-sm text-editor-muted">
      <a href="{base}/" class="flex items-center gap-3 font-bold"><img src="{base}/brand/sleeping-cat.png" width="60" height="40" alt="" class="h-10 w-auto" />UInya · {copy.footer}</a>
      <button class="font-bold text-editor-focus underline underline-offset-2" on:click={(event) => analyticsNotice.open(event.currentTarget)}>
        {language === 'ja' ? 'アクセス解析の設定' : 'Analytics settings'}
      </button>
      <a href="https://github.com/Czmirror/UInya/blob/main/LICENSE" class="underline underline-offset-4">© 2026 Cz_mirror · MIT License</a>
    </div>
  </footer>
</div>
