export function combinationSum2(
  candidates: number[],
  target: number,
): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b)
  const result: number[][] = []
  const current: number[] = []

  function backtrack(startIndex: number, remaining: number): void {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = startIndex; i < sorted.length; i++) {
      const candidate = sorted[i]
      if (candidate === undefined) {
        continue
      }

      if (candidate > remaining) {
        break
      }

      if (i > startIndex && candidate === sorted[i - 1]) {
        continue
      }

      current.push(candidate)
      backtrack(i + 1, remaining - candidate)
      current.pop()
    }
  }

  backtrack(0, target)
  return result
}
