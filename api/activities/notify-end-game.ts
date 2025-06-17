import type { Grid } from '../types/board';
import { log } from '@temporalio/activity';

export async function notifyEndGame(grid: Grid) {
  const { population } = grid;
  const maxPopulation = grid.boardSize * grid.boardSize;
  const percentage = (population / maxPopulation) * 100;

  log.info('Game ended with the following statistics', { maxPopulation, percentage, population });
}
