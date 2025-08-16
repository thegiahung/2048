export function moveLeft(board: (number | null)[][]): {
    newBoard: (number | null)[][];
    points: number;
} {
    const newBoard: (number | null)[][] = [];
    let totalPoints = 0;
    for (let row of board) {
        const filtered = row.filter((val) => val !== null);
        const merged: (number | null)[] = []

        let i = 0;
        while (i < filtered.length) {
            if (filtered[i] === filtered[i + 1]) {
                const mergedValue = filtered[i]! * 2;
                merged.push(mergedValue);
                totalPoints += mergedValue;
                i += 2;
            } else {
                merged.push(filtered[i]!);
                i += 1;
            }
        }

        while (merged.length < board.length) {
            merged.push(null)
        }

        newBoard.push(merged)
    }

    return { newBoard, points: totalPoints };
}

export function moveRight(board: (number | null)[][]): {
  newBoard: (number | null)[][];
  points: number;
} {
  const newBoard: (number | null)[][] = [];
  let totalPoints = 0;

  for (let row of board) {
    const filtered = row.filter((val) => val !== null);
    const merged: (number | null)[] = [];

    let i = filtered.length - 1;
    while (i >= 0) {
      if (i > 0 && filtered[i] === filtered[i - 1]) {
        const mergedValue = filtered[i]! * 2;
        merged.push(mergedValue);
        totalPoints += mergedValue;
        i -= 2;
      } else {
        merged.push(filtered[i]!);
        i -= 1;
      }
    }

    while (merged.length < board.length) {
      merged.push(null);
    }

    newBoard.push(merged.reverse());
  }

  return { newBoard, points: totalPoints };
}

export function moveUp(board: (number | null)[][]): {
  newBoard: (number | null)[][];
  points: number;
} {
  const size = 4;
  const newBoard: (number | null)[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(null));

  let totalPoints = 0;

  for (let col = 0; col < size; col++) {
    const colValues: (number | null)[] = [];
    for (let row = 0; row < size; row++) {
      colValues.push(board[row][col]);
    }

    const filtered = colValues.filter((val) => val !== null);
    const merged: (number | null)[] = [];

    let i = 0;
    while (i < filtered.length) {
      if (filtered[i] === filtered[i + 1]) {
        const mergedValue = filtered[i]! * 2;
        merged.push(mergedValue);
        totalPoints += mergedValue;
        i += 2;
      } else {
        merged.push(filtered[i]!);
        i += 1;
      }
    }

    while (merged.length < size) {
      merged.push(null);
    }

    for (let row = 0; row < size; row++) {
      newBoard[row][col] = merged[row];
    }
  }

  return { newBoard, points: totalPoints };
}

export function moveDown(board: (number | null)[][]): {
  newBoard: (number | null)[][];
  points: number;
} {
  const size = 4;
  const newBoard: (number | null)[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(null));

  let totalPoints = 0;

  for (let col = 0; col < size; col++) {
    const colValues: (number | null)[] = [];
    for (let row = 0; row < size; row++) {
      colValues.push(board[row][col]);
    }

    const filtered = colValues.filter((val) => val !== null);
    const merged: (number | null)[] = [];

    let i = filtered.length - 1;
    while (i >= 0) {
      if (i > 0 && filtered[i] === filtered[i - 1]) {
        const mergedValue = filtered[i]! * 2;
        merged.push(mergedValue);
        totalPoints += mergedValue;
        i -= 2;
      } else {
        merged.push(filtered[i]!);
        i -= 1;
      }
    }

    while (merged.length < size) {
      merged.push(null);
    }

    const reversed = merged.reverse();
    for (let row = 0; row < size; row++) {
      newBoard[row][col] = reversed[row];
    }
  }

  return { newBoard, points: totalPoints };
}