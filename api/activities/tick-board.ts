import type { Grid, Position } from '../types/board';

function countNeighbours(grid: Grid, position: Position): number {
  /**
   * Constructs an array of the neighbouring positions to check.
     +------------+------------+------------+.
     |            |            |            |
     |  Row - 1   |    Row     |  Row + 1   |
     |            |            |            |
     | Column - 1 | Column - 1 | Column - 1 |
     |            |            |            |
     +------------+------------+------------+.
     |            |            |            |
     |  Row - 1   |     Row    |  Row + 1   |
     |            |            |            |
     |  Column    |   Column   |   Column   |
     |            |            |            |
     +------------+------------+------------+.
     |            |            |            |
     |  Row - 1   |     Row    |   Row + 1  |
     |            |            |            |
     | Column + 1 | Column + 1 | Column + 1 |
     |            |            |            |
     +------------+------------+------------+.
   */

  const neighbourPositions: Position[] = [
    { column: position.column - 1, row: position.row - 1 },
    { column: position.column - 1, row: position.row },
    { column: position.column - 1, row: position.row + 1 },
    { column: position.column, row: position.row - 1 },
    { column: position.column, row: position.row + 1 },
    { column: position.column + 1, row: position.row - 1 },
    { column: position.column + 1, row: position.row },
    { column: position.column + 1, row: position.row + 1 }
  ];

  let neighbours = 0;

  for (const neighbourPosition of neighbourPositions) {
    /**
     * If the value at the row of column is undefined, assume that we're out of bounds and that we don't have a neighbour.
     */

    const neighbour = grid.board[neighbourPosition.row]?.[neighbourPosition.column] ?? false;
    const isNeighbourAlive = neighbour === true;

    if (!isNeighbourAlive) {
      continue;
    }

    neighbours += 1;
  }

  return neighbours;
}

export async function tickBoard(oldGrid: Grid): Promise<Grid> {
  const newGrid: Grid = {
    ...oldGrid,
    board: Array.from({ length: oldGrid.boardSize }, () => new Array(oldGrid.boardSize).fill(false)),
    generation: oldGrid.generation + 1,
    population: 0
  };

  for (const [row, rowArray] of oldGrid.board.entries()) {
    for (const [column, cell] of rowArray.entries()) {
      const isAlive = cell === true;
      const neighbours = countNeighbours(oldGrid, { column, row });

      /**
       * Any live cell with fewer than two live neighbours dies, as if by underpopulation.
       */

      if (isAlive && neighbours < 2) {
        newGrid.board[row]![column] = false;
      }

      /**
       * Any live cell with two or three live neighbours lives on to the next generation.
       */

      if (isAlive && (neighbours === 2 || neighbours === 3)) {
        newGrid.board[row]![column] = true;
        newGrid.population += 1;
      }

      /**
       * Any live cell with more than three live neighbours dies, as if by overpopulation.
       */

      if (isAlive && neighbours > 3) {
        newGrid.board[row]![column] = false;
      }

      /**
       * Any dead cell with exactly three live neighbours becomes a live cell, as if by reproduction.
       */

      if (!isAlive && neighbours === 3) {
        newGrid.board[row]![column] = true;
        newGrid.population += 1;
      }
    }
  }

  return newGrid;
}
