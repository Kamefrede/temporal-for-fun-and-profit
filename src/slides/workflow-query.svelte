<script lang="ts">
  import type { Grid } from "../types/grid";

  let {
    shouldShowQuery: shouldShowGrid,
    errorMessage = $bindable(),
    grid = $bindable(),
  }: {
    shouldShowQuery: boolean;
    errorMessage?: string;
    grid?: Grid;
  } = $props();
</script>

{#if grid && shouldShowGrid}
  <div class="flex flex-col items-center w-7xl">
    <div
      class="bg-gray-900 rounded-xl p-4 shadow-2xl border border-gray-700 w-full max-w-2xl"
    >
      <!-- Compact header with stats -->
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-white">Game of Life</h2>
        <div class="flex gap-4 text-xs">
          <span class="text-green-400 font-mono">Gen: {grid.generation}</span>
          <span class="text-blue-400 font-mono">Pop: {grid.population}</span>
          <span class="text-purple-400 font-mono"
            >{grid.boardSize}×{grid.boardSize}</span
          >
        </div>
      </div>

      <!-- Full-width grid visualization -->
      <div class="flex justify-center">
        <div
          class="grid gap-0.5 bg-gray-800 p-2 rounded-lg aspect-square"
          style="grid-template-columns: repeat({grid.boardSize}, minmax(0, 1fr)); width: min(500px, 100%);"
        >
          {#each grid.board as row, j (j)}
            {#each row as cell, i (i)}
              <div
                class="aspect-square rounded-sm transition-all duration-200 ease-in-out {cell
                  ? 'bg-gradient-to-br from-green-400 to-emerald-500 shadow-sm shadow-green-400/30'
                  : 'bg-gray-700'}"
                style="animation: {cell ? 'pulse 2s infinite' : 'none'};"
              ></div>
            {/each}
          {/each}
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }
</style>
