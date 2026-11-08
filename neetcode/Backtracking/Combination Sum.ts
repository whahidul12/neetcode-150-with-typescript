export function combinationSum(nums: number[], target: number): number[][] {
  const result: number[][] = []
  const current: number[] = []

  function backtrack(startIndex: number, remaining: number): void {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    if (remaining < 0) {
      return
    }

    for (let i = startIndex; i < nums.length; i++) {
      const candidate = nums[i]
      if (candidate === undefined) {
        continue
      }

      current.push(candidate)
      backtrack(i, remaining - candidate)
      current.pop()
    }
  }

  backtrack(0, target)
  return result
}
