import * as activities from '../activities/index.ts';
import type { Grid } from '../types/board';
import { defineQuery, proxyActivities, setHandler, sleep } from '@temporalio/workflow';

const { tickBoard } = proxyActivities<typeof activities>({
  scheduleToCloseTimeout: '1 day'
});

export const gridQuery = defineQuery<Grid, []>('grid');

export async function gameOfLifeQuery(initialGrid: Grid): Promise<void> {
  let currentGrid = initialGrid;

  setHandler(gridQuery, () => {
    return currentGrid;
  });

  while (true) {
    currentGrid = await tickBoard(currentGrid);

    await sleep('2 seconds');
  }
}
