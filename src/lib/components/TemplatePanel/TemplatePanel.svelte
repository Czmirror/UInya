<!-- Presents the asset library and dispatches the chosen template or part to the editor. -->
<script lang="ts">
  import { createEventDispatcher, tick } from 'svelte';
  import { templateCollections, templateCollectionIds, templateCategories } from '$lib/templates/cat';
  import { actionPresets, actionStates, standardPresets, type ActionState } from '$lib/templates/presets';
  import type { CatTemplate, CatPart, TemplateCategory } from '$lib/types/ui';
  import type { UIPreset } from '$lib/templates/presets';
  import type { CatSilhouette } from '$lib/templates/catSilhouettes';
  import { base } from '$app/paths';
  import type { TemplateCollection } from '$lib/templates/cat';
  import { locale, t } from '$lib/stores/i18n';
  import CatPartsPanel from './CatPartsPanel.svelte';
  import PresetArtwork from './PresetArtwork.svelte';
  import SilhouettePanel from './SilhouettePanel.svelte';

  import type { StripError } from '../Editor/buttonStrip';

  export let generationBusy = false;
  export let onExportStrip: () => Promise<StripError | undefined>;
  let stripHelp: HTMLDivElement | undefined;
  let exporting = false;
  let stripError: StripError | undefined;

  async function exportStrip() {
    if (exporting || generationBusy) return;
    exporting = true;
    stripError = undefined;
    try {
      stripError = await onExportStrip();
    } catch {
      stripError = 'stripFailed';
    } finally {
      exporting = false;
    }
    if (stripError) {
      await tick();
      stripHelp?.scrollIntoView({ block: 'nearest' });
    }
  }

  const dispatch = createEventDispatcher<{ select: CatTemplate; selectPart: CatPart; selectPreset: UIPreset; selectSilhouette: CatSilhouette }>();

  let activeTab: 'templates' | 'parts' | 'presets' | 'silhouettes' = 'templates';
  let activeCollection: TemplateCollection = 'featured';
  let actionState: ActionState = 'normal';
  $: buttons = actionPresets(actionState, $locale);
  let activeCategory: TemplateCategory | 'all' = 'all';

  $: dict = $t;
  $: templates = templateCollections[activeCollection];
  $: filtered = activeCategory === 'all'
    ? templates
    : templates.filter((template) => template.category === activeCategory);

  function selectTemplate(template: CatTemplate) {
    dispatch('select', template);
  }

  function setCategory(id: string) {
    activeCategory = id as TemplateCategory | 'all';
  }

  // Labels sit inside the artwork. Fit every SVG, including movable items above the frame.
  function shelfViewBox(preset: UIPreset): string {
    const images = preset.elements.filter(element => 'svgFile' in element);
    if (images.length === 0) return '0 0 512 512';
    const padding = 16;
    const left = Math.min(...images.map(image => image.xRatio));
    const top = Math.min(...images.map(image => image.yRatio));
    const right = Math.max(...images.map(image => image.xRatio + image.scaleRatio));
    const bottom = Math.max(...images.map(image => image.yRatio + image.scaleRatio * image.aspectHeight));
    return [
      left * 512 - padding, top * 512 - padding,
      (right - left) * 512 + 2 * padding, (bottom - top) * 512 + 2 * padding
    ].join(' ');
  }

  function lookup(d: Record<string, string>, key: string, fallback: string): string {
    return d[key] ?? fallback;
  }
</script>

<aside class="flex max-h-[24rem] w-full shrink-0 flex-col overflow-hidden border-b border-editor-line bg-editor-panel lg:h-full lg:max-h-none lg:w-[29%] lg:max-w-sm lg:border-b-0 lg:border-r">
  <!-- タブ切替 (横スクロール対応) -->
  <div class="flex border-b border-editor-line shrink-0 overflow-x-auto scrollbar-hide">
    <button
      class="shrink-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] font-bold transition-colors
        {activeTab === 'templates' ? 'text-editor-focus border-b-2 border-editor-focus' : 'text-editor-muted hover:text-editor-ink'}"
      aria-pressed={activeTab === 'templates'}
      on:click={() => (activeTab = 'templates')}
    >
      {dict.templates}
    </button>
    <button
      class="shrink-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] font-bold transition-colors
        {activeTab === 'parts' ? 'text-editor-muted border-b-2 border-editor-focus' : 'text-editor-muted hover:text-editor-ink'}"
      aria-pressed={activeTab === 'parts'}
      on:click={() => (activeTab = 'parts')}
    >
      {dict.parts}
    </button>
    <button
      class="shrink-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] font-bold transition-colors
        {activeTab === 'presets' ? 'text-editor-ink border-b-2 border-editor-focus' : 'text-editor-muted hover:text-editor-ink'}"
      aria-pressed={activeTab === 'presets'}
      on:click={() => (activeTab = 'presets')}
    >
      {dict.presetUi}
    </button>
    <button
      class="shrink-0 flex-1 whitespace-nowrap px-1.5 py-2 text-[11px] font-bold transition-colors
        {activeTab === 'silhouettes' ? 'text-editor-focus border-b-2 border-editor-focus' : 'text-editor-muted hover:text-editor-ink'}"
      aria-pressed={activeTab === 'silhouettes'}
      on:click={() => (activeTab = 'silhouettes')}
    >
      {dict.silhouettes}
    </button>
  </div>

  <!-- min-h-0 enables flex children to shrink below their content height, allowing overflow-y-auto to work -->
  <div class="flex flex-col flex-1 min-h-0">
  {#if activeTab === 'silhouettes'}
    <SilhouettePanel on:selectSilhouette />
  {:else if activeTab === 'presets'}
    <div class="p-2 lg:p-4 border-b border-editor-line">
      <h2 class="text-editor-ink font-bold text-sm uppercase tracking-wider">
        {dict.presetHeader}
      </h2>
      <p class="text-editor-muted text-xs mt-1">{dict.presetDesc}</p>
    </div>
    <div class="grid flex-1 auto-rows-max grid-cols-2 gap-2 overflow-y-auto p-3 lg:gap-2.5">
      <div class="col-span-full">
        <h3 class="mb-2 text-xs font-bold text-editor-ink">{dict.actionButtons}</h3>
        <div class="flex gap-1" role="group" aria-label={dict.actionButtons}>
          {#each actionStates as state}
            <button
              class="min-h-9 flex-1 rounded-lg border border-editor-line text-xs font-bold
                {actionState === state ? 'bg-cat-peach text-editor-ink underline underline-offset-2' : 'bg-editor-paper text-editor-muted hover:bg-editor-card'}"
              aria-pressed={actionState === state}
              on:click={() => (actionState = state)}
            >{dict[state]}</button>
          {/each}
        </div>
      </div>
      {#each buttons as preset (preset.id)}
        <button
          class="min-w-0 rounded-xl border border-editor-line bg-editor-paper py-0.5 lg:py-1 shadow-sm hover:border-editor-focus disabled:opacity-40"
          aria-label={preset.label + ' · ' + dict[actionState]}
          disabled={generationBusy}
          on:click={() => { stripError = undefined; dispatch('selectPreset', preset); }}
        >
          <PresetArtwork {preset} viewBox={shelfViewBox(preset)} className="block h-12 w-full lg:h-16" />
        </button>
      {/each}
      <button
        class="flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-editor-line bg-cat-peach px-1 py-2 text-xs font-bold text-editor-ink shadow-sm focus-visible:outline-offset-[-3px] disabled:opacity-50"
        disabled={generationBusy || exporting}
        aria-describedby="strip-help"
        on:click={exportStrip}
      >
        <span class="flex items-center gap-1">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
          </svg>
          {exporting ? dict.stripBusy : dict.stripExport}
        </span>
        <span class="font-normal">560×200 × 3</span>
      </button>
      <div bind:this={stripHelp} id="strip-help" class="col-span-full border-b border-editor-line pb-3 text-xs leading-relaxed text-editor-ink">
        <p>{dict.stripHelp}</p>
        <p role="status" class="font-bold text-red-800">{stripError ? dict[stripError] : ''}</p>
      </div>
      {#each standardPresets as preset (preset.id)}
        <button
          class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-editor-line bg-editor-panel
            text-center shadow-sm transition-colors hover:border-editor-focus focus-visible:outline-offset-[-3px]"
          disabled={generationBusy}
          class:opacity-40={generationBusy}
          class:cursor-not-allowed={generationBusy}
          on:click={() => dispatch('selectPreset', preset)}
        >
          <PresetArtwork {preset} viewBox={shelfViewBox(preset)} className="block h-24 w-full shrink-0 bg-gradient-to-b from-editor-paper to-editor-panel" />
          <div class="w-full px-2 pb-3 pt-1 text-balance">
            <p class="break-words text-[13px] font-semibold leading-snug text-editor-ink">{lookup(dict, `preset.${preset.id}`, preset.id)}</p>
            <p class="text-editor-muted text-xs mt-1 leading-tight">{lookup(dict, `presetDesc.${preset.id}`, '')}</p>
          </div>
        </button>
      {/each}
    </div>
  {:else if activeTab === 'parts'}
    <CatPartsPanel on:selectPart />
  {:else}
  <div class="p-4 border-b border-editor-line">
    <div class="mb-3 flex items-center gap-2.5">
      <img src="{base}/brand/shelf-cat.png" alt="" class="h-10 w-auto shrink-0 object-contain" />
      <h2 class="shrink-0 text-lg font-extrabold text-editor-ink sm:text-[22px]">{dict.templateHeader} ({filtered.length})</h2>
      <span class="h-px flex-1 bg-editor-line" aria-hidden="true"></span>
    </div>
    <div class="mb-3 flex flex-wrap gap-1" role="group" aria-label={dict.templateCollections}>
      {#each templateCollectionIds as collection}
        <button
          class="rounded-md border border-editor-line px-2 py-1 text-xs font-bold
            {activeCollection === collection ? 'bg-cat-peach text-editor-ink underline underline-offset-2' : 'bg-editor-paper text-editor-muted hover:bg-editor-card'}"
          aria-pressed={activeCollection === collection}
          on:click={() => (activeCollection = collection)}
        >
          {dict[`collection.${collection}`]}
        </button>
      {/each}
    </div>
    <!-- カテゴリフィルター -->
    <div class="flex flex-wrap gap-1">
      <button
        class="rounded-full px-1.5 py-1 text-[11px] font-semibold transition-colors
          {activeCategory === 'all' ? 'bg-editor-focus text-white underline underline-offset-2' : 'bg-editor-paper text-editor-muted hover:bg-editor-stage'}"
        aria-pressed={activeCategory === 'all'}
        on:click={() => (activeCategory = 'all')}
      >
        {dict.all}
      </button>
      {#each templateCategories as cat}
        <button
          class="rounded-full px-1.5 py-1 text-[11px] font-semibold transition-colors
            {activeCategory === cat.id ? 'bg-editor-focus text-white underline underline-offset-2' : 'bg-editor-paper text-editor-muted hover:bg-editor-stage'}"
          aria-pressed={activeCategory === cat.id}
          on:click={() => setCategory(cat.id)}
        >
          {lookup(dict, `tpl.${cat.id}`, cat.id)}
        </button>
      {/each}
    </div>
  </div>

  {#key activeCollection + '/' + activeCategory}
  <div class="grid flex-1 auto-rows-max grid-cols-2 content-start gap-2.5 overflow-y-auto p-3 sm:grid-cols-3 lg:grid-cols-2">
    {#each filtered as template (template.id)}
      <button
        class="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-editor-line bg-gradient-to-b from-editor-paper to-editor-panel shadow-sm
          text-center transition-colors hover:border-editor-focus focus:border-editor-focus focus-visible:outline-offset-[-3px]"
        title={lookup(dict, `tplDesc.${template.id}`, template.description) || undefined}
        on:click={() => selectTemplate(template)}
      >
        <!-- SVGサムネイル -->
        <div class="flex h-20 w-full items-center justify-center overflow-hidden px-2">
          <img
            src="{base}{template.thumbnail}"
            alt=""
            class="max-h-full max-w-full object-contain motion-safe:group-hover:scale-105 motion-safe:transition-transform"
          />
        </div>
        <div class="w-full px-2 pb-3">
          <p class="break-words text-[13px] font-semibold leading-snug text-editor-ink">{lookup(dict, `tpl.${template.id}`, $locale === 'ja' ? template.nameJa : template.name)}</p>
        </div>
      </button>
    {/each}

    {#if filtered.length === 0}
      <div class="col-span-full py-8 text-center text-sm text-editor-muted">
        {dict.noTemplates}
      </div>
    {/if}
  </div>
  {/key}
  {/if}
  </div>
</aside>
