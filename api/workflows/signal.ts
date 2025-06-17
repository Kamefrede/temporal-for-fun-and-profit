import * as activities from '../activities/index.ts';
import type { Grid } from '../types/board';
import { condition, defineSignal, proxyActivities, setHandler, sleep } from '@temporalio/workflow';
import { gridQuery } from '../common/workflows.ts';

const { tickBoard } = proxyActivities<typeof activities>({
  scheduleToCloseTimeout: '1 day'
});

export interface StepRequest {
  iterations: number;
}

export const stepSignal = defineSignal<[StepRequest]>('step');

export async function gameOfLifeSignal(initialGrid: Grid): Promise<void> {
  let currentGrid = initialGrid;
  let iterationsToDo = 0;

  setHandler(gridQuery, () => {
    return currentGrid;
  });

  setHandler(stepSignal, request => {
    iterationsToDo += request.iterations;
  });

  while (true) {
    await condition(() => iterationsToDo > 0);

    currentGrid = await tickBoard(currentGrid);

    iterationsToDo -= 1;

    await sleep('2 seconds');
  }
}
