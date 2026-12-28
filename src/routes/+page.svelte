<!-- Connects the editor panels to the canvas and handles asset downloads. -->
<script lang="ts">
  import AnalyticsNotice from '$lib/components/AnalyticsNotice.svelte';
  import { record } from '$lib/analytics/ga';
  import TemplatePanel from '$lib/components/TemplatePanel/TemplatePanel.svelte';
  import type { GeneratedPurpose } from '$lib/templates/randomCatUi';
  import Toolbar from '$lib/components/Toolbar/Toolbar.svelte';
  import FabricCanvas from '$lib/components/Editor/FabricCanvas.svelte';
  import PropertiesPanel from '$lib/components/Editor/PropertiesPanel.svelte';
  import ExportPanel from '$lib/components/ExportPanel/ExportPanel.svelte';
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import type { CatTemplate, CatPart } from '$lib/types/ui';
  import type { UIPreset } from '$lib/templates/presets';
  import type { CatSilhouette } from '$lib/templates/catSilhouettes';
  import { locale, initLocale, setLocale, t } from '$lib/stores/i18n';
  import type { Locale } from '$lib/stores/i18n';
  import { DEFAULT_ARTBOARD_COLOR } from '$lib/stores/editorStore';
  import HeaderLogo from '$lib/components/HeaderLogo.svelte';

  let analyticsNotice: AnalyticsNotice;
  let fabricCanvas: FabricCanvas;
  let toolbar: Toolbar;
  let generationBusy = false;
  let canRegenerate = false;
  let lastGenerationPurpose: GeneratedPurpose | null = null;
  let backgroundColor = DEFAULT_ARTBOARD_COLOR;

  onMount(() => {
    initLocale();
  });

  function toggleLocale() {
    const next: Locale = $locale === 'ja' ? 'en' : 'ja';
    setLocale(next);
  }

  function handleTemplateSelect(e: CustomEvent<CatTemplate>) {
    fabricCanvas?.loadTemplate(e.detail);
  }

  function handlePartSelect(e: CustomEvent<CatPart>) {
    fabricCanvas?.loadPart(e.detail);
  }

  function handlePresetSelect(e: CustomEvent<UIPreset>) {
    fabricCanvas?.createPreset(e.detail);
  }

  function handleSilhouetteSelect(e: CustomEvent<CatSilhouette>) {
    fabricCanvas?.loadSilhouette(e.detail);
  }

  async function handleButtonStrip() {
    const result = await fabricCanvas.exportButtonStrip();
    if (typeof result === 'string') return result;
    downloadBlob(result, 'uinya-button-states.png');
  }

  function handleExportSvg() {
    if (!fabricCanvas) return;
    const svgStr = fabricCanvas.exportSvg();
    if (!svgStr) return;
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    downloadBlob(blob, 'uinya-export.svg');
    record('export_svg');
  }

  function handleExportPng() {
    if (!fabricCanvas) return;
    const dataUrl = fabricCanvas.exportPng();
    if (!dataUrl || dataUrl === 'data:,') return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'uinya-export.png';
    link.click();
    record('export_png');
  }

  function handleSaveCanvas() {
    if (!fabricCanvas) return;
    const ok = fabricCanvas.saveToLocalStorage();
    toolbar?.showToast(ok ? $t.saveSuccess : $t.saveFailed);
  }

  async function handleLoadCanvas() {
    if (!fabricCanvas) return;
    if (!fabricCanvas.hasSavedData()) {
      toolbar?.showToast($t.loadNoData);
      return;
    }
    const ok = await fabricCanvas.loadFromLocalStorage();
    toolbar?.showToast(ok ? $t.loadSuccess : $t.loadFailed);
  }

  function handleClearSave() {
    if (!fabricCanvas) return;
    const ok = fabricCanvas.clearLocalStorage();
    toolbar?.showToast(ok ? $t.clearSaveSuccess : $t.clearSaveFailed);
  }

  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
</script>

<svelte:head>
  <meta name="description" content="UInya（ユーイニャ）は、猫モチーフのゲームUI素材をブラウザーで作れる無料エディターです。肉球ボタンや猫耳フレームを組み合わせ、SVG・PNGで書き出せます。" />
  <title>UInya（ユーイニャ） | 猫モチーフのゲームUI素材エディター</title>
  <link rel="canonical" href="https://czmirror.github.io/UInya/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="UInya" />
  <meta property="og:title" content="UInya（ユーイニャ） | 猫モチーフのゲームUI素材エディター" />
  <meta property="og:description" content="肉球ボタンや猫耳フレームをブラウザーで編集して、SVG・PNGで書き出せる無料ツール。" />
  <meta property="og:url" content="https://czmirror.github.io/UInya/" />
</svelte:head>

<div class="flex min-h-screen flex-col bg-editor-paper font-rounded lg:h-screen lg:overflow-hidden">
  <!-- ヘッダー -->
  <header class="flex shrink-0 flex-wrap items-center justify-between gap-x-5 gap-y-2 border-b border-editor-line bg-editor-panel px-4 py-2">
    <HeaderLogo />

    <div class="flex flex-wrap items-center gap-2 sm:gap-3">
      <!-- 言語切替 -->
      <button
        class="flex items-center gap-0.5 text-xs font-bold rounded-lg border border-editor-line overflow-hidden"
        on:click={toggleLocale}
      >
        <span class="px-2 py-1 transition-colors {$locale === 'ja' ? 'bg-cat-pink text-editor-ink' : 'text-editor-muted hover:text-editor-ink'}">JA</span>
        <span class="px-2 py-1 transition-colors {$locale === 'en' ? 'bg-cat-pink text-editor-ink' : 'text-editor-muted hover:text-editor-ink'}">EN</span>
      </button>

      <!-- エクスポートパネル -->
      <ExportPanel
      onExportSvg={handleExportSvg}
      onExportPng={handleExportPng}
    />
    </div>
  </header>
  <AnalyticsNotice bind:this={analyticsNotice} language={$locale} />

  <!-- ツールバー -->
  <Toolbar
    {generationBusy}
    {canRegenerate}
    {lastGenerationPurpose}
    bind:this={toolbar}
    on:addRect={() => fabricCanvas?.addRect()}
    on:addRoundedRect={() => fabricCanvas?.addRoundedRect()}
    on:addCircle={() => fabricCanvas?.addCircle()}
    on:addText={() => fabricCanvas?.addText()}
    on:addLine={() => fabricCanvas?.addLine()}
    on:addBezier={() => fabricCanvas?.addBezier()}
    on:deleteSelected={() => fabricCanvas?.deleteSelected()}
    on:clearAll={() => fabricCanvas?.clearAll()}
    on:undo={() => fabricCanvas?.undo()}
    on:redo={() => fabricCanvas?.redo()}
    on:groupSelected={() => fabricCanvas?.groupSelected()}
    on:ungroupSelected={() => fabricCanvas?.ungroupSelected()}
    on:bringToFront={() => fabricCanvas?.bringToFront()}
    on:bringForward={() => fabricCanvas?.bringForward()}
    on:sendBackwards={() => fabricCanvas?.sendBackwards()}
    on:sendToBack={() => fabricCanvas?.sendToBack()}
    on:flipX={() => fabricCanvas?.flipX()}
    on:flipY={() => fabricCanvas?.flipY()}
    on:randomCatUI={(e) => fabricCanvas?.generateRandomCatUI(e.detail)}
    on:shuffleCatUI={() => fabricCanvas?.shuffleCatUI()}
    on:saveCanvas={handleSaveCanvas}
    on:loadCanvas={handleLoadCanvas}
    on:clearSave={handleClearSave}
  />

  <!-- メインコンテンツ -->
  <div class="flex flex-1 flex-col lg:min-h-0 lg:flex-row lg:overflow-hidden">
    <!-- 左パネル: テンプレート -->
    <TemplatePanel {generationBusy} onExportStrip={handleButtonStrip} on:select={handleTemplateSelect} on:selectPart={handlePartSelect} on:selectPreset={handlePresetSelect} on:selectSilhouette={handleSilhouetteSelect} />

    <!-- 中央: キャンバスエディタ -->
    <FabricCanvas bind:this={fabricCanvas}
      on:assetSelect={(e) => record('asset_select', e.detail)}
      on:generated={(e) => record(e.detail.replace ? 'design_remake' : 'design_generate', e.detail.id)}
      on:backgroundChange={(e) => backgroundColor = e.detail}
      on:generationChange={(e) => { generationBusy = e.detail.busy; canRegenerate = e.detail.canRegenerate; lastGenerationPurpose = e.detail.purpose; }}
      on:generationError={() => toolbar?.showToast($t.generationFailed)} />

    <!-- 右パネル: プロパティ -->
    <PropertiesPanel {backgroundColor} on:bgColorChange={(e) => fabricCanvas?.setBackgroundColor(e.detail)} />
  </div>

  <!-- フッター -->
  <footer class="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-editor-line bg-editor-panel px-4 py-1.5 text-xs text-editor-muted">
    <img src="{base}/brand/sleeping-cat.png" alt="" class="h-6 w-auto shrink-0 border-r border-editor-line pr-3 object-contain" />
    <span>&copy; 2026 <a href="https://czmirror.github.io/portfolio/" target="_blank" rel="noopener noreferrer" class="text-editor-focus/70 hover:text-editor-focus transition-colors">Cz_mirror</a></span>
    <span>·</span>
    <span>MIT License</span>
    <span>·</span>
    <span class="text-editor-muted">Generated images are free to use, including commercial use.</span>
    <a href="{base}/{$locale === 'en' ? 'en/' : ''}christmas/" target="_blank" rel="noopener noreferrer" class="font-bold text-editor-focus underline underline-offset-2">{$locale === 'ja' ? '冬のねこ素材特集（別タブ）' : 'Winter cat collection (new tab)'}</a>
    <button class="font-bold text-editor-focus underline underline-offset-2" on:click={(event) => analyticsNotice.open(event.currentTarget)}>
      {$locale === 'ja' ? 'アクセス解析の設定' : 'Analytics settings'}
    </button>
    <details class="relative">
      <summary class="cursor-pointer text-editor-focus">UInyaについて</summary>
      <div class="absolute bottom-full right-0 z-50 mb-2 w-72 rounded-xl border border-editor-line bg-editor-panel p-4 shadow-lg">
        <h2 class="font-bold text-editor-ink">UInya（ユーイニャ）</h2>
        <p class="mt-2 leading-relaxed">猫モチーフのゲームUI素材を作れる無料のブラウザーエディターです。肉球ボタン、猫耳フレーム、しっぽゲージ、猫パーツやシルエットを組み合わせ、SVG・PNGで書き出せます。</p>
        <p class="mt-2 leading-relaxed">UnityやGodotなどのゲーム制作に使えます。編集と保存はブラウザー内で完結します。</p>
      </div>
    </details>
  </footer>
</div>
