import * as activities from '../activities/index.ts';
import type { Grid } from '../types/board';
import { proxyActivities, sleep } from '@temporalio/workflow';

const { tickBoard } = proxyActivities<typeof activities>({
  scheduleToCloseTimeout: '1 day'
});

export async function gameOfLifeSleep(initialGrid: Grid): Promise<void> {
  let currentGrid = initialGrid;

  while (true) {
    currentGrid = await tickBoard(currentGrid);

    await sleep('2 seconds');
  }
}
