import * as activities from '../activities/index.ts';
import type { Grid } from '../types/board';
import { gridQuery } from '../common/workflows.ts';
import { proxyActivities, setHandler, sleep } from '@temporalio/workflow';

const { notifyEndGame, tickBoard } = proxyActivities<typeof activities>({
  scheduleToCloseTimeout: '1 day'
});

export async function gameOfLifeReset(initialGrid: Grid, maxGenerations: number): Promise<void> {
  let currentGrid = initialGrid;

  setHandler(gridQuery, () => {
    return currentGrid;
  });

  while (currentGrid.generation < maxGenerations) {
    currentGrid = await tickBoard(currentGrid);

    await sleep('2 seconds');
  }

  sleep('5 seconds');

  await notifyEndGame(currentGrid);
}
