<!-- Offers a bilingual, non-blocking analytics choice below the header.
     The footer can reopen it without resetting the current artwork. -->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { choice, choose } from '$lib/analytics/ga';

  export let language: 'ja' | 'en';
  let mounted = false;
  let editing = false;
  let notice: HTMLElement;
  let trigger: HTMLButtonElement | undefined;
  $: ja = language === 'ja';

  onMount(() => { mounted = true; });

  /** Move keyboard focus from the footer to the settings and return it after selection. */
  export async function open(button: HTMLButtonElement) {
    trigger = button;
    editing = true;
    await tick();
    notice?.focus();
  }

  function select(value: 'allow' | 'deny') {
    choose(value);
    editing = false;
    trigger?.focus();
    trigger = undefined;
  }
</script>

{#if mounted && (!$choice || editing)}
  <section bind:this={notice} tabindex="-1" lang={language} aria-label={ja ? 'アクセス解析' : 'Analytics'}
    class="shrink-0 border-b border-editor-line bg-editor-paper px-4 py-2 text-sm text-editor-ink">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2">
      <div class="min-w-0 flex-auto leading-relaxed md:flex-1">
        <strong>{ja ? 'アクセス解析' : 'Analytics'}</strong>
        {#if $choice}
          <strong>({$choice === 'allow' ? (ja ? '許可中' : 'On') : (ja ? '停止中' : 'Off')})</strong>
        {/if}
        {#if ja}
          改善のため、許可するとGoogle アナリティクスにCookie識別子、端末情報、閲覧ページ、流入元の分類、素材ID、生成・書き出し操作を送ります。作品や入力文字は送りません。ページ下部から変更できます。
        {:else}
          Help improve UInya by letting Google Analytics collect cookie IDs, device details, pages, referral categories, catalog IDs, generation and export actions. Your artwork and text stay private. Change this in the footer anytime.
        {/if}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer"
          class="font-bold text-editor-focus underline underline-offset-2">{ja ? 'Googleのデータ利用 ↗' : 'How Google uses data ↗'}</a>
      </div>
      <div class="flex flex-wrap gap-2">
        <button class="min-h-11 rounded-xl border border-editor-line bg-editor-panel px-4 font-bold active:bg-editor-card"
          on:click={() => select('deny')}>{ja ? '許可しない' : 'Decline'}</button>
        <button class="min-h-11 rounded-xl border border-editor-line bg-editor-panel px-4 font-bold active:bg-editor-card"
          on:click={() => select('allow')}>{ja ? '許可する' : 'Allow'}</button>
      </div>
    </div>
  </section>
{/if}
