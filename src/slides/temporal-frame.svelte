<script lang="ts">
  import { tick } from "svelte";
  import { queryWorkflow } from "../actions/queryWorkflow.svelte";
  import { signalWorkflow } from "../actions/signalWorkflow.svelte";
  import { startWorkflow } from "../actions/startWorkflow.svelte";
  import { updateWorkflow } from "../actions/updateWorkflow.svelte";
  import { deckState } from "../state/deck.svelte";
  import type { Grid } from "../types/grid";
  import Button from "./button.svelte";
  import ErrorModal from "./error-modal.svelte";
  import Iframe from "./iframe.svelte";
  import WorkflowQuery from "./workflow-query.svelte";

  type WorfklowType =
    | "sleep"
    | "signal"
    | "query"
    | "start"
    | "update"
    | "reset";

  let {
    type,
    maxGenerations,
    title,
  }: { type: WorfklowType; maxGenerations?: number; title: string } = $props();

  let shouldShowIframe = $state(false);
  let errorMessage: string | undefined = $state();
  let workflowId: string | undefined = $state();
  let runId: string | undefined = $state();
  let workflowLaunched = $state(false);
  let grid: Grid | undefined = $state();
  let timeout: number | undefined = $state();
  let toggleButtonText = $derived(
    shouldShowIframe ? "🧭 Switch to Grid View" : "Switch to Temporal UI"
  );
  let src: string | undefined = $derived.by(() => {
    if (!workflowId || !runId) {
      return undefined;
    }

    return `http://localhost:8080/namespaces/temporal-for-fun-and-profit/workflows/${workflowId}/${runId}/history`;
  });

  const onClickLaunchButton = async () => {
    const result = await startWorkflow({ type, maxGenerations });

    shouldShowIframe = result.success;
    errorMessage = result.errorMessage;
    workflowId = result.workflowId;
    runId = result.runId;
    workflowLaunched = true;
  };

  const onClickSignalButton = async () => {
    if (!workflowId || !runId) {
      return;
    }

    const result = await signalWorkflow({ workflowId, runId });

    errorMessage = result.errorMessage;
  };

  const onClickUpdateButton = async () => {
    if (!workflowId || !runId) {
      return;
    }

    const result = await updateWorkflow({ workflowId, runId });

    errorMessage = result.errorMessage;

    if (grid) {
      grid = result.grid;
    }
  };

  $effect(() => {
    if (errorMessage) {
      if (timeout) {
        clearTimeout(timeout);
      }
    }
  });

  $effect(() => {
    if (workflowId && runId && !timeout && !errorMessage && type !== "sleep") {
      timeout = setInterval(async () => {
        if (workflowId && runId && !errorMessage) {
          const result = await queryWorkflow({ workflowId, runId });

          grid = result.grid;
          errorMessage = result.errorMessage;

          await tick();

          deckState.deck?.sync();
        }
      }, 1000);
    }
  });
</script>

<section id="frame">
  <ErrorModal {errorMessage}></ErrorModal>

  <div class="flex flex-col items-center space-y-8 w-full h-full">
    <h1 class="text-5xl font-bold mb-8 mt-8">{title}</h1>

    <div class={workflowLaunched ? "hidden" : "self-center mt-64"}>
      <Button
        variant="launch"
        showButton={!workflowLaunched}
        buttonCallback={onClickLaunchButton}
        buttonText={`🚨 Launch ${type.toUpperCase()} Workflow (Start simulation)`}
      ></Button>
    </div>

    <Iframe {src} showIFrame={shouldShowIframe}></Iframe>

    <WorkflowQuery
      bind:errorMessage
      bind:grid
      shouldShowQuery={!shouldShowIframe &&
        workflowLaunched &&
        type !== "sleep"}
    ></WorkflowQuery>

    <div class="flex flex-row justify-between items-center space-x-4">
      {#if type === "signal"}
        <Button
          variant="signal"
          showButton={workflowLaunched}
          buttonCallback={onClickSignalButton}
          buttonText="📡 Signal Workflow (Step simulation)"
        ></Button>
      {/if}

      {#if type === "update"}
        <Button
          variant="update"
          showButton={workflowLaunched}
          buttonCallback={onClickUpdateButton}
          buttonText="✏️ Update Workflow (Randomize grid)"
        ></Button>
      {/if}

      <Button
        variant="toggle"
        showButton={workflowLaunched && type !== "sleep"}
        buttonCallback={() => (shouldShowIframe = !shouldShowIframe)}
        buttonText={toggleButtonText}
      ></Button>
    </div>
  </div>
</section>

<style>
  #frame {
    top: 0px !important;
    width: 100% !important;
    height: 100% !important;
  }
</style>
