export function createInitialBoard(): (number | null)[][] {
    const size = 4;
    //   const board: (number | null)[][] = Array(size)
    //     .fill(null)
    //     .map(() => Array(size).fill(null));



    const board: (number | null)[][] = [];

    for (let i = 0; i < size; i++) {
        const row: (number | null)[] = [];

        for (let j = 0; j < size; j++) {
            row.push(null);
        }

        board.push(row);
    }
    // Place two random tiles (2 or 4)
    addRandomTile(board);
    addRandomTile(board);

    return board;
}

export function addRandomTile(board: (number | null)[][]) {
  const emptyCells: [number, number][] = [];

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === null) {
        emptyCells.push([row, col]);
      }
    }
  }

  if (emptyCells.length === 0) return;

  const [row, col] = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  board[row][col] = Math.random() < 0.9 ? 2 : 4;
}