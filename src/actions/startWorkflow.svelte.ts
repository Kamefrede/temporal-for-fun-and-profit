import { tick } from "svelte";
import { deckState } from "../state/deck.svelte";

export async function startWorkflow({ type, maxGenerations }: { type: string, maxGenerations?: number}): Promise<{errorMessage?: string, success: boolean, workflowId?: string; runId?: string}> {
  let success = true;
  let errorMessage, workflowId, runId;

  await tick();

  deckState.deck?.sync();

  try {
    const response = await fetch("http://localhost:3000/workflows", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type,
        ...(maxGenerations ? { maxGenerations } : {}),
        initialGrid: {
          board: Array.from({ length: 10 }, () =>
            Array.from({ length: 10 }, () => Math.random() < 0.3)
          ),
          boardSize: 10,
          generation: 0,
          population: 0,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Failed to start workflow: ${response.status} ${response.statusText}`
      );
    }

    const json = await response.json();

    workflowId = json.workflowId;
    runId = json.runId;
  } catch (error) {
    console.error("Error starting workflow:", error);
    errorMessage =
      error instanceof Error ? error.message : "An unexpected error occurred";
    success = false;
  }

  return { errorMessage, success, workflowId, runId}
}
