export function subsetsWithDup(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b)
  const result: number[][] = []
  const current: number[] = []

  function backtrack(startIndex: number): void {
    result.push([...current])

    for (let i = startIndex; i < sorted.length; i++) {
      const value = sorted[i]
      if (value === undefined) {
        continue
      }

      if (i > startIndex && value === sorted[i - 1]) {
        continue
      }

      current.push(value)
      backtrack(i + 1)
      current.pop()
    }
  }

  backtrack(0)
  return result
}
