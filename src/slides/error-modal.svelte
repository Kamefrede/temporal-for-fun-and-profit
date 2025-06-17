<script lang="ts">
  let { errorMessage }: { errorMessage?: string } = $props();
</script>

{#if errorMessage}
  <div
    class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
  >
    <h3 class="font-bold text-lg mb-2">❌ Error</h3>
    <p>{errorMessage}</p>
    <button
      onclick={() => (errorMessage = "")}
      class="mt-2 text-sm underline hover:no-underline"
    >
      Dismiss
    </button>
  </div>
{/if}
