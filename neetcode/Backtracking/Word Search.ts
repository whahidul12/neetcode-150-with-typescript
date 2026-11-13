export function exist(board: string[][], word: string): boolean {
  if (board.length === 0 || word.length === 0) {
    return false
  }

  const firstRow = board[0]
  if (!firstRow || firstRow.length === 0) {
    return false
  }

  const rows = board.length
  const cols = firstRow.length
  const directions: ReadonlyArray<readonly [number, number]> = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]

  function dfs(r: number, c: number, index: number): boolean {
    if (r < 0 || r >= rows || c < 0 || c >= cols) {
      return false
    }

    const row = board[r]
    if (!row) {
      return false
    }

    const ch = row[c]
    const target = word.charAt(index)
    if (!ch || ch === "#" || ch !== target) {
      return false
    }

    if (index === word.length - 1) {
      return true
    }

    row[c] = "#"

    for (let i = 0; i < directions.length; i++) {
      const dir = directions[i]
      if (dir && dfs(r + dir[0], c + dir[1], index + 1)) {
        row[c] = ch
        return true
      }
    }

    row[c] = ch
    return false
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) {
        return true
      }
    }
  }

  return false
}
