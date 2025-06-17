<script lang="ts">
  import type { MouseEventHandler } from "svelte/elements";

  type ButtonVariant = "launch" | "signal" | "update" | "toggle";

  let {
    buttonText,
    buttonCallback,
    showButton,
    variant,
  }: {
    variant: ButtonVariant;
    showButton: boolean;
    buttonText: string;
    buttonCallback: MouseEventHandler<HTMLButtonElement>;
  } = $props();

  let buttonStyle = $derived.by(() => {
    if (variant === "launch") {
      return "bg-red-700 hover:bg-red-800 text-white font-extrabold text-lg tracking-wide py-4 px-8 rounded-full shadow-lg shadow-red-500/50 transition-all duration-300 animate-pulse border-4 border-red-900";
    }

    if (variant === "signal") {
      return "bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold text-lg tracking-wide py-4 px-8 rounded-full shadow-lg shadow-indigo-500/50 transition-all duration-300 animate-pulse border-4 border-indigo-900";
    }

    if (variant === "update") {
      return "bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-lg tracking-wide py-4 px-8 rounded-full shadow-lg shadow-emerald-500/50 transition-transform duration-300 hover:rotate-1 border-4 border-emerald-900";
    }

    if (variant === "toggle") {
      return "bg-gradient-to-r from-blue-700 to-slate-700 hover:from-slate-700 hover:to-blue-700 text-white font-extrabold text-lg tracking-wide py-4 px-8 rounded-full shadow-lg shadow-blue-500/50 transition-all duration-300 border-4 border-blue-900 flex items-center gap-3";
    }
  });
</script>

{#if showButton}
  <button onclick={buttonCallback} class={buttonStyle}>
    {buttonText}
  </button>
{/if}
