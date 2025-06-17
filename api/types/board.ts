export interface Grid {
  generation: number;
  population: number;
  boardSize: number;
  board: boolean[][];
}

export interface Position {
  row: number;
  column: number;
}
