import type { Grid } from "../types/grid";

export async function queryWorkflow({ workflowId, runId }: { workflowId: string, runId: string}): Promise<{ grid?: Grid, errorMessage?:string }> {
  let errorMessage;
  let grid;

  try {
    const response = await fetch(
      `http://localhost:3000/workflows/${workflowId}/${runId}/grid`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to start workflow: ${response.status} ${response.statusText}`
      );
    }

    const json = await response.json();

    grid = json;
  } catch (error) {
    console.error("Error starting workflow:", error);
    errorMessage =
      error instanceof Error ? error.message : "An unexpected error occurred";
  }

  return { grid, errorMessage }
}
