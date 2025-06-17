export async function signalWorkflow({
  workflowId,
  runId,
  iterations = 1,
}: {
  workflowId: string;
  runId: string;
  iterations?: number;
}): Promise<{ errorMessage?: string; success: boolean }> {
  let success = true;
  let errorMessage = undefined;

  try {
    const response = await fetch(
      `http://localhost:3000/workflows/${workflowId}/${runId}/step`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ iterations }),
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to signal workflow: ${response.status} ${response.statusText}`
      );
    }
  } catch (error) {
    console.error("Error signaling workflow workflow:", error);
    errorMessage =
      error instanceof Error ? error.message : "An unexpected error occurred";
    success = false;
  }

  return { errorMessage, success };
}
