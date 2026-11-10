export function permute(nums: number[]): number[][] {
  const result: number[][] = []
  const working = [...nums]

  function swap(i: number, j: number): void {
    const a = working[i]
    const b = working[j]
    if (a === undefined || b === undefined) {
      return
    }
    working[i] = b
    working[j] = a
  }

  function backtrack(startIndex: number): void {
    if (startIndex === working.length) {
      result.push([...working])
      return
    }

    for (let i = startIndex; i < working.length; i++) {
      swap(startIndex, i)
      backtrack(startIndex + 1)
      swap(startIndex, i)
    }
  }

  backtrack(0)
  return result
}
