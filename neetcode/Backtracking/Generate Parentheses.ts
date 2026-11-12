export function generateParenthesis(n: number): string[] {
  if (n <= 0) {
    return []
  }

  const result: string[] = []
  const current: string[] = []
  const maxLength = n * 2

  function backtrack(openCount: number, closeCount: number): void {
    if (current.length === maxLength) {
      result.push(current.join(""))
      return
    }

    if (openCount < n) {
      current.push("(")
      backtrack(openCount + 1, closeCount)
      current.pop()
    }

    if (closeCount < openCount) {
      current.push(")")
      backtrack(openCount, closeCount + 1)
      current.pop()
    }
  }

  backtrack(0, 0)
  return result
}
