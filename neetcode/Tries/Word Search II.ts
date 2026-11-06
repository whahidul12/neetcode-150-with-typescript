class TrieNode {
  children: Map<string, TrieNode> = new Map()
  word?: string | undefined
}

function buildTrie(words: string[]): TrieNode {
  const root = new TrieNode()

  for (const word of words) {
    let curr = root
    for (let i = 0; i < word.length; i++) {
      const ch = word.charAt(i)
      let next = curr.children.get(ch)
      if (!next) {
        next = new TrieNode()
        curr.children.set(ch, next)
      }
      curr = next
    }
    curr.word = word
  }

  return root
}

export function findWords(board: string[][], words: string[]): string[] {
  if (board.length === 0 || words.length === 0) {
    return []
  }

  const firstRow = board[0]
  if (!firstRow || firstRow.length === 0) {
    return []
  }

  const rows = board.length
  const cols = firstRow.length
  const root = buildTrie(words)
  const result: string[] = []
  const directions: ReadonlyArray<readonly [number, number]> = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]

  function dfs(r: number, c: number, parent: TrieNode): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols) {
      return
    }

    const row = board[r]
    if (!row) {
      return
    }

    const ch = row[c]
    if (!ch || ch === "#") {
      return
    }

    const curr = parent.children.get(ch)
    if (!curr) {
      return
    }

    if (curr.word !== undefined) {
      result.push(curr.word)
      curr.word = undefined
    }

    row[c] = "#"

    for (let i = 0; i < directions.length; i++) {
      const dir = directions[i]
      if (dir) {
        dfs(r + dir[0], c + dir[1], curr)
      }
    }

    row[c] = ch

    if (curr.children.size === 0 && curr.word === undefined) {
      parent.children.delete(ch)
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root)
    }
  }

  return result
}
