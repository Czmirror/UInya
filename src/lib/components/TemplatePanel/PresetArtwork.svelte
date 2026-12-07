<!-- Draws preset previews from the editor placement ratios for shelves and static feature pages. -->
<script lang="ts">
  import { base } from '$app/paths';
  import { PRESET_TEXT_COLOR, type UIPreset } from '$lib/templates/presets';
  export let preset: UIPreset;
  // The placement coordinate space is 512px square; viewBox may crop it for a compact shelf card.
  export let viewBox = '0 0 512 512';
  export let className = 'h-36 w-full';
  export let label: string | undefined = undefined;
</script>

<svg class={className} {viewBox} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
  {#each preset.elements as element}
    {#if 'svgFile' in element}
      <image href="{base}{element.svgFile}" x={element.xRatio * 512} y={element.yRatio * 512}
        width={element.scaleRatio * 512} height={element.scaleRatio * element.aspectHeight * 512} preserveAspectRatio="xMinYMin meet" />
    {:else}
      <text x={element.xRatio * 512} y={element.yRatio * 512}
        fill={PRESET_TEXT_COLOR} font-size={element.scaleRatio * 512} font-weight="700"
        text-anchor="middle" dominant-baseline="central">{element.text}</text>
    {/if}
  {/each}
</svg>
