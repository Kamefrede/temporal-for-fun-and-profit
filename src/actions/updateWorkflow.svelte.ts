import type { Grid } from "../types/grid";

export async function updateWorkflow({ workflowId, runId }: { workflowId: string, runId: string}): Promise<{errorMessage?: string, success: boolean, grid: Grid}> {
  let success = true;
  let errorMessage, grid;

  try {
    const response = await fetch(`http://localhost:3000/workflows/${workflowId}/${runId}/update`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        grid: {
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

    grid = json
  } catch (error) {
    console.error("Error starting workflow:", error);
    errorMessage =
      error instanceof Error ? error.message : "An unexpected error occurred";
    success = false;
  }

  return { errorMessage, success, grid}
}
