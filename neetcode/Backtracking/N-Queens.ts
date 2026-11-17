function solveNQueens(n: number): string[][] {
  const results: string[][] = [];
  const fullMask = (1 << n) - 1;

  const rowTemplates: string[] = Array.from({ length: n }, (_, col) =>
    ".".repeat(col) + "Q" + ".".repeat(n - 1 - col));

  const board: string[] = new Array(n);

  function backtrack(
    row: number,
    cols: number,
    diag1: number,
    diag2: number
  ): void {
    if (row === n) {
      results.push(board.slice());
      return;
    }

    let available = fullMask & ~(cols | diag1 | diag2);

    while (available !== 0) {
      const bit = available & -available;
      available ^= bit;

      const col = 31 - Math.clz32(bit);
      const rowStr = rowTemplates[col];
      if (rowStr === undefined) continue;

      board[row] = rowStr;
      backtrack(
        row + 1,
        cols | bit,
        (diag1 | bit) << 1,
        (diag2 | bit) >> 1
      );
    }
  }

  backtrack(0, 0, 0, 0);
  return results;
}
