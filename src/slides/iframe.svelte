<script lang="ts">
  let { src, showIFrame }: { src?: string; showIFrame: boolean } = $props();
</script>

{#if src && showIFrame}
  <iframe
    title="Temporal.io UI"
    {src}
    style="width: 80vw !important; height: 75% !important;"
  ></iframe>
{/if}
