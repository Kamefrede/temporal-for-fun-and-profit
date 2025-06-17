import * as activities from '../activities/index.ts';
import type { Grid } from '../types/board';
import { allHandlersFinished, condition, defineUpdate, proxyActivities, setHandler, sleep } from '@temporalio/workflow';
import { gridQuery } from '../common/workflows.ts';

const { tickBoard } = proxyActivities<typeof activities>({
  scheduleToCloseTimeout: '1 day'
});

export const boardUpdate = defineUpdate<Grid, [Grid]>('board');

export async function gameOfLifeUpdate(initialGrid: Grid): Promise<void> {
  let currentGrid = initialGrid;

  setHandler(gridQuery, () => {
    return currentGrid;
  });

  setHandler(boardUpdate, newGrid => {
    currentGrid = newGrid;

    return currentGrid;
  });

  while (true) {
    await condition(allHandlersFinished);

    currentGrid = await tickBoard(currentGrid);

    await sleep('2 seconds');
  }
}
